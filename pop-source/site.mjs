import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs'
import {resolve} from 'node:path'
import {fileURLToPath} from 'node:url'
const docs=resolve(process.argv[2]||'dist/site')
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const base='https://bublaxy.github.io'
const read=p=>readFileSync(p,'utf8')
mkdirSync(docs+'/pop',{recursive:true})
for(const asset of ['cloud.png','sky.webp'])copyFileSync('src/'+asset,docs+'/pop/'+asset)
writeFileSync(docs+'/pop/play.js',read('src/game.js')+'\n'+read('src/main.js'))
for(const en of [false,true]){
 const t=(zh,english)=>en?english:zh
 const prefix=t('/','/en/'),path=prefix+'pop/',url=base+path,lang=t('zh-CN','en')
 const title=t('BUBLAXY Pop 泡泡大合成｜在线玩云朵泡泡合成游戏','BUBLAXY Pop | Play the Bubble Merge Game Online')
 const desc=t('拖动瞄准，松手投下泡泡。相同泡泡碰到就升级，连续合成可得最高三倍积分。解锁 11 种造型，试试能不能合出皇冠云云！','Drag to aim and release to drop. Merge matching bubbles for up to triple points. Discover all 11 characters and try to make Crown Yunyun.')
 const image=base+'/social/pop-'+t('zh','en')+'.jpg'
 const meta=`<title>${title}</title>
<meta name="description" content="${desc}">
<link rel="canonical" href="${url}">
<link rel="alternate" hreflang="zh-CN" href="${base}/pop/">
<link rel="alternate" hreflang="en" href="${base}/en/pop/">
<meta property="og:title" content="${title}">
<meta property="og:description" content="${desc}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${image}">
<meta property="og:type" content="website">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:image" content="${image}">
<script type="application/ld+json">${JSON.stringify({'@context':'https://schema.org','@type':'VideoGame',name:'BUBLAXY Pop',url,description:desc,image,inLanguage:lang,gamePlatform:'Web browser',isAccessibleForFree:true})}</script>
<script src="/metrics.js"></script>`
 const html=read('src/page.html').replace('lang="zh"', 'lang="'+lang+'"').replace(/<title>.*?<\/title>/,meta)
 .replace('</style>',read('src/site.css')+'</style>').replace('sky.webp','/pop/sky.webp').replace('cloud.png','/pop/cloud.png')
 .replace('<header>',`<header><a id="home" aria-label="${t('返回大厅','Game lobby')}" href="${prefix}">⌂</a>`)
 .replace('id="title"></div>', 'id="title">'+t('泡泡大合成','Bubble Merge')+'</div>')
 .replace('id="how"></p>', 'id="how">'+t('拖动瞄准，松手落下。同款相碰就升级，越线两秒结束。','Drag and release to merge matching bubbles. Two seconds over the line ends play.')+'</p>')
 .replace('云云和朵朵',t('云云和朵朵','Yunyun and Duoduo')).replace('aria-label="暂停"','aria-label="'+t('暂停','Pause')+'"')
 .replace('<script type="module">/*game*/</script>','<script type="module" src="/pop/play.js"></script>')
 mkdirSync(docs+path,{recursive:true})
 writeFileSync(docs+path+'index.html',html)
}
