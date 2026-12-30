import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
const read=p=>readFileSync('src/'+p,'utf8')
const data=p=>'data:image/'+p.split('.')[1]+';base64,'+readFileSync('src/'+p).toString('base64')
mkdirSync('dist',{recursive:true})
writeFileSync('dist/index.html',read('page.html').replace('</style>',read('site.css')+'</style>').replace('sky.webp',data('sky.webp')).replace('cloud.png',data('cloud.png')).replace('/*game*/',()=>read('game.js').replaceAll('export ','')+read('main.js')))
