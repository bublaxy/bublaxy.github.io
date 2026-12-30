"""Audit game previews in local builds or on GitHub Pages without JavaScript."""
from concurrent.futures import ThreadPoolExecutor
from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path
from subprocess import check_output
import sys
from PIL import Image

origin = 'https://bublaxy.github.io'


class Tags(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.fields = {}
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        a = dict(attrs)
        if tag == 'meta':
            key = a.get('property') or a.get('name', '')
            if key.startswith(('og:', 'twitter:')):
                assert key not in self.fields and a.get('content','').strip(), key
                self.fields[key] = a['content']


def read(path, mime):
    file = Path('docs'+path)
    expected = (file/'index.html' if file.is_dir() else file).read_bytes()
    if '--live' in sys.argv:
        result = check_output(['curl','-fsS','--retry','2','--max-time','25',
                               '-w','%{content_type}',origin+path])
        assert result.startswith(expected), path
        assert result[len(expected):].decode().split(';')[0] == mime, path
    return expected


def audit(pair):
    game, lang = pair
    path = ('/en/' if lang=='en' else '/') + game + '/'
    tags = Tags(read(path,'text/html').decode()).fields
    image = '/social/'+game+'-'+lang+'.jpg'
    assert tags['og:url']==origin+path and tags['og:locale']=={'zh':'zh_CN','en':'en_US'}[lang]
    assert tags['twitter:card']=='summary_large_image'
    assert tags['og:image']==tags['twitter:image']==origin+image
    for field in ('title','description','image:alt'):
        assert tags['og:'+field]==tags['twitter:'+field]
    with Image.open(BytesIO(read(image,'image/jpeg'))) as card:
        assert card.size==(1200,630) and card.format=='JPEG'
        card.verify()
    print('PASS',path, image)


if __name__=='__main__':
    with ThreadPoolExecutor(4) as pool:
        list(pool.map(audit,[(g,l) for g in ('luna','claw') for l in ('zh','en')]))
