import {readFileSync, writeFileSync, existsSync} from 'node:fs'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'

const pages = ['/squishy/', '/', '/claw/', '/luna/', '/guide/', '/privacy/', '/terms/']
const descriptions = {
 '/guide/':['了解云朵玩偶小镇和塔罗小游戏的操作技巧、收藏与存档。','Learn how to play Plushie Town and Moonlit Wishes, collect plushies and keep your progress.'],
 '/terms/':['查看 BUBLAXY 网页小游戏的使用条款与娱乐说明。','Read the terms for playing BUBLAXY browser games.'],
 '/privacy/':['了解 BUBLAXY 的本地存档、访问统计和隐私设置。','Learn how BUBLAXY handles local saves, traffic analytics and privacy choices.']
}
const attr=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;')
const plain=s=>s.replaceAll('&amp;','&').replaceAll('&quot;','"')
export function metadata(html,path) {
 const en=path.startsWith('/en/'),route=en?path.slice(3):path
 if(!pages.includes(route))return html
 const lang=en?'en':'zh',slug=route.split('/')[1]||'home'
 const canonical=html.match(/<link rel="canonical" href="([^"]+)"/)?.[1]
 if(!canonical||new URL(canonical).pathname!==path) throw Error('Bad canonical '+path)
 const kind=['squishy','claw','luna'].includes(slug)?slug:'home'
 const img='/social/'+kind+'-'+lang+'.jpg'
 if(!existsSync('docs'+img))throw Error('Missing '+img)
 const image=new URL(img,canonical).href
 html=html.replace(/<!-- social:start -->[\s\S]*?<!-- social:end -->\s*/g,'')
   .replace(/<meta (?:property="og:[^"]+"|name="twitter:[^"]+")[^>]*>\s*/g,'')
 const title=plain(html.match(/<title>([^<]+)<\/title>/)?.[1]||'')
 const desc=plain(html.match(/<meta name="description" content="([^"]+)"/)?.[1]||descriptions[route]?.[+en]||'')
 if(!title||!desc)throw Error('Missing page copy '+path)
 const alt={
  squishy:['甜心捏捏坊的草莓猫爪','Strawberry paw in Sweet Squishy Studio'],
  home:['云朵泡泡的两只毛绒吉祥物','BUBLAXY plush mascots'],
  claw:['粉色抓娃娃机和七款毛绒公仔','Pink claw machine filled with plushies'],
  luna:['月光下的湖面、塔罗牌和许愿树','A moonlit lake, tarot cards and a wish tree']
 }[kind][+en]
 const fields={
  'og:type':'website','og:site_name':'BUBLAXY','og:locale':en?'en_US':'zh_CN',
  'og:locale:alternate':en?'zh_CN':'en_US','og:url':canonical,'og:title':title,
  'og:description':desc,'og:image':image,'og:image:width':'1200','og:image:height':'630',
  'og:image:type':'image/jpeg','og:image:alt':alt,'twitter:card':'summary_large_image',
  'twitter:title':title,'twitter:description':desc,'twitter:image':image,'twitter:image:alt':alt
 }
 const tags=['<!-- social:start -->']
 if(!html.includes('name="description"'))tags.push('<meta name="description" content="'+attr(desc)+'">')
 for(const [key,value] of Object.entries(fields)){
  tags.push('<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+attr(value)+'">')
 }
 if(['squishy','claw','luna','home'].includes(slug)&&!html.includes('application/ld+json')){
  const schema={'@context':'https://schema.org','@type':slug==='home'?'WebSite':'VideoGame',
   name:slug==='home'?'BUBLAXY':title.split(/[｜|]/)[0].trim(),url:canonical,
   description:desc,image,inLanguage:en?'en':'zh-CN'}
  if(slug!=='home')Object.assign(schema,{gamePlatform:'Web browser',isAccessibleForFree:true})
  tags.push('<script type="application/ld+json">'+JSON.stringify(schema).replaceAll('<','\\u003c')+'</script>')
 }
 tags.push('<!-- social:end -->')
 return html.replace('<title>',tags.join('\n')+'\n<title>')
}
export function publishMetadata(){
 for(const route of pages)for(const prefix of ['', '/en']){
  const path=prefix+route,file=resolve('docs'+path+'index.html')
  const source=readFileSync(file,'utf8')
  const result=metadata(source,path)
  if(result!==source)writeFileSync(file,result)
 }
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)publishMetadata()
