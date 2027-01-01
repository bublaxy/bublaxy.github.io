(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))a(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const i of r.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&a(i)}).observe(document,{childList:!0,subtree:!0});function t(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function a(o){if(o.ep)return;o.ep=!0;const r=t(o);fetch(o.href,r)}})();const ke="modulepreload",xe=function(e,n){return new URL(e,n).href},oe={},Se=function(n,t,a){let o=Promise.resolve();if(t&&t.length>0){let i=function(c){return Promise.all(c.map(u=>Promise.resolve(u).then(m=>({status:"fulfilled",value:m}),m=>({status:"rejected",reason:m}))))};const s=document.getElementsByTagName("link"),d=document.querySelector("meta[property=csp-nonce]"),l=(d==null?void 0:d.nonce)||(d==null?void 0:d.getAttribute("nonce"));o=i(t.map(c=>{if(c=xe(c,a),c in oe)return;oe[c]=!0;const u=c.endsWith(".css"),m=u?'[rel="stylesheet"]':"";if(!!a)for(let g=s.length-1;g>=0;g--){const x=s[g];if(x.href===c&&(!u||x.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${m}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":ke,u||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((g,x)=>{f.addEventListener("load",g),f.addEventListener("error",()=>x(new Error(`Unable to preload CSS for ${c}`)))})}))}function r(i){const s=new Event("vite:preloadError",{cancelable:!0});if(s.payload=i,window.dispatchEvent(s),!s.defaultPrevented)throw i}return o.then(i=>{for(const s of i||[])s.status==="rejected"&&r(s.reason);return n().catch(r)})},K={__proto__:null,led:"带路",returned:"还给",found:"找回",searching:"寻找",whale:"鲸鱼",sea:"海",ocean:"海",water:"水",lake:"湖",rain:"雨",forest:"森林",tree:"树",cat:"猫",dog:"狗",owl:"猫头鹰",deer:"白鹿",snow:"雪夜",cherry:"樱花",coast:"海岸",lighthouse:"灯塔",autumn:"秋天",windmill:"风车",castle:"城堡",fox:"狐狸",sunset:"晚霞",fly:"飞",flew:"飞",flying:"飞",moon:"月",star:"星星",sky:"天空",home:"家",family:"家人",friend:"朋友",lost:"丢失",happy:"开心",sad:"难过",scared:"害怕",key:"钥匙",sister:"妹妹",brother:"弟弟",grandma:"奶奶",grandpa:"爷爷",mother:"妈妈",father:"爸爸",wizard:"魔法师",witch:"女巫",princess:"公主",prince:"王子",sailor:"水手",fairy:"小精灵",rabbit:"兔子",bunny:"兔子",cabin:"木屋",shrine:"神社",white:"白",black:"黑",golden:"金",rescued:"救了",trapped:"被困",hurt:"受伤",dancing:"跳舞",danced:"跳舞",waved:"挥手",sleeping:"睡觉",letter:"一封信",shell:"贝壳",lantern:"灯笼",ring:"戒指",flower:"花",night:"夜",wind:"风",cloud:"云",gave:"交给",then:"然后",beach:"海边",dolphin:"海豚",puppy:"小狗",kitten:"小猫",tower:"星塔"};function de(e){return(String(e||"").toLowerCase().match(/[a-z]+/g)||[]).map(n=>K[n]||K[n.replace(/es$/,"")]||K[n.replace(/s$/,"")]||"").join("")}const Te=Object.entries({织夜:"Nightweaver",霜铃兔:"Frost Hare",樱羽雀:"Bloom Finch",潮汐鲸:"Tide Whale",枫灯狐:"Maple Fox","潮水把我的信拆成了两半。":"The tide tore my letter in two.","我捡到了另一半，拼起来就是回家的地图。":"I found the other half. Put them together to find our way home.","我听得见钟声，却找不到钟摆。":"I hear the bell, but where is the pendulum?","你的影子就是钟摆。跟着我一起摇晃吧。":"Your shadow is the pendulum. Sway with me.","树上只剩一颗果实，我们该分给谁？":"Only one fruit remains. Who should have it?","把果核种下，明年每个人都能尝到。":"Plant the seed. Next year everyone can have one.",吹响羽笛:"Play the feather flute",收起羽笛:"Put the flute away",轻敲两下心口:"Tap your heart twice",屏住呼吸:"Hold your breath",伸手触碰水面:"Touch the water",背向井口:"Turn away",让它安睡:"Let it sleep","嘘，我发现了一条没人走过的小路！":"Look, a hidden path!","别怕，我会等你一起走。":"I will wait for you.","听，那是旧梦的回声。":"Listen to the echo of our old dream.","乘风 · 双倍引路速度":"Double speed","花域 · 远距互动，错纹保留进度":"Long reach and rune guard","月读 · 一次解开全部星纹":"Unlock all runes","入梦后，在首次对话中寻找「":"In your first conversation, seek ","」":"","「":" ",潮汐邮差:"Tide Courier",远洋来信:"Letters from Afar",午夜和弦:"Midnight Chord",黎明回响:"Echo of Dawn",双生树:"Twin Trees",漫山花雨:"Petal Rain","巢里的雏鸟害怕第一次起飞。我去托住它，你来唤风。":"The chick is afraid to fly. Call the wind while I hold it.","这里的花忘了怎么开。我来护住花根，你能把心跳借给它吗？":"The flowers forgot how to bloom. Lend them your heartbeat.","井底的月亮被锁在昨天。我来读出星纹，你把它从倒影里接出来。":"The moon is trapped in yesterday. Reach into its reflection.","每场梦首次对话 +1，赠礼 +1，完成同行 +2。相遇至少两场梦并达到 5 ♥，即可邀请星灵。":"Talk +1, gift +1, finish together +2 per dream. Meet in two dreams and earn 5 ♥ to invite a spirit.","试着写下「我陪白狐狸回家」，在梦里和它说说话。":"Write “I walked home with a white fox” and talk to it.",查看星契手册:"View companions",星契手册:"Companions",关闭:"Close",探索小队:"Party ",等待邀请:"Invite a spirit",伙伴家园:"Spirit haven",月湾家园:"Moon Bay",召集:"Gather",星契组队:"Party",下一组:"Next",回馆:"Museum",位居民:"residents","轻触星灵，听听它的心事":"Tap a spirit to chat","在两场梦里结识同一位伙伴，积累 5 ♥ 后入住":"Meet a spirit in two dreams and earn 5 ♥ to move in",围在月泉边分享星果:" share star fruit at the spring",邀请同行:"Invite",替换队员:"Replace ally",队长:"Leader",队员:"Ally",设为队长:"Lead",休息:"Rest",查看记忆:"Memories",场新梦:"new dreams",场梦:"dreams",还需:"Need ",初识:"New",知心:"Friend",星契伙伴:"Spirit",灵犀:"Soulmates",初遇:"New pair",共鸣:"Harmony",星潮疾行:"Tidal Rush",月镜共鸣:"Moon Mirror",繁花结界:"Bloom Shield",逐风翼:"Wind Wings",绽花冠:"Blossom Crown",映月轮:"Moon Halo",星耀:"Radiant",觉醒:"Awakened",幼星:"Starling",好奇:"Curious",温柔:"Gentle",沉静:"Calm",星术引路:"Guide",月读解印:"Unseal",点亮一纹:"Light rune",乘风追踪:"Wind rush",花域寻踪:"Bloom trail",三术合一:"Trinity",双人秘境:"Duo story",漂流邮局:"Tidal Post Office",失声钟楼:"Silent Bell Tower",沉睡果园:"Sleeping Orchard",逆风巢:"Wind Nest",无声花园:"Quiet Garden",倒影之井:"Mirror Well",白狐狸:"White fox",狐狸:"Fox",白鹿:"Deer",猫头鹰:"Owl",鲸鱼:"Whale",妹妹:"Sister",小狗:"Pup",小猫:"Kitten",白兔:"Rabbit",守梦人:"Dreamkeeper",一起继续走:"Walk together",问起另一条路:"Ask about a detour",先完成约定:"Stay on track",再试一次:"Try again",留待下次:"Another time",请跟我来:"Follow me",把它交给你:"Give it to you",一起守护它:"Guard the light",把光送回过去:"Send it back",留在此刻:"Stay here",接起两场梦:"Connect the dreams",结局图鉴:"Endings",枚:"",场施术:"spells","飞翔、云海或远行":"Flight or travel","赠礼、花林或救助":"Gifts or rescue","月夜、星光或钥匙":"Stars or keys",完整解印:"Unlock seals",三倍引路:"Triple speed",远距互动与星纹保护:"Reach and rune guard",场共同冒险:"quests together","相遇 3 场梦并施术 1 场后，根据记忆觉醒":"Meet in 3 dreams and use a spell to awaken","共同完成一场梦，解锁双人剧情":"Finish a dream together to unlock a duo story",去找:"Find ",追寻:"Recall ",的旧梦:"’s dream",缔结星契:" · Make a pact",与:"With ",星纹:"rune",听听:"Ask ",的想法:" for advice",拼起潮湿的信纸:"Piece the letter together",让两道影子重叠:"Align the shadows",一起种下果核:"Plant the seed",星耀特典已开启:"Radiance unlocked","5 场开启星耀特典":"Radiance at 5",首次对话可探索:"Explore ","3 场解锁灵犀强化":"Soulmates after 3 adventures"}).sort((e,n)=>n[0].length-e[0].length),G=new Map(Te),Me=`潮汐深处|the tidal depths
林间|the woods
夜空|the night sky
雪中火种|Ember in the Snow
积雪下面，有一团火一直没有熄灭。|A fire has been burning beneath the snow.
潮汐贝壳|Tide Shell
退潮的时候，有只贝壳叫了你的名字。|When the tide went out, a shell called your name.
月下花种|Moon Seed
有一颗种子只在月光下发芽。|One seed will only sprout in moonlight.
迷途星核|Lost Star
有颗星星一直找不到回家的路。|A star has lost its way home.
嘘，听听我尾巴上的铃声。|Hush. Hear the little bells on my tail?
我角上的光，能照见藏起来的路。|My antlers shine a light on hidden paths.
咕，我在树梢看见了另一条路。|Hoot! I spotted another path from the treetops.
喵，月亮把秘密藏在了爪印里。|Meow. The moon hid a secret in my paw prints.
汪！我闻到一条熟悉的小路。|Woof! I know the scent of this trail.
我的耳朵听见了地下的回声。|I can hear echoes underground.
跟着我的歌声，别怕深水。|Follow my song. The deep water won’t hurt you.
慢些走，我还记得你小时候的愿望。|Slow down. I still remember what you wished for as a child.
你终于来了！我想给你看个秘密。|At last! I have a secret to show you.
我在|I’ve been waiting for you in
等你很久了。|for a long time.
我一路走到这里，却找不到回去的路。|I came all this way and now I can’t find my way back.
你不用一个人走完这段路。|You don’t have to walk this path alone.
你也听见那阵回声了吗？|Did you hear that echo too?
如果绕道去找它，你愿意吗？|Will you take a detour with me to find it?
探查|Investigate
那场梦留下了一盏灯。我们把它带来吧。|That dream left a lantern behind. Let’s bring it here.
旧梦之灯|Lantern of Memories
唤回|Recall
的光落在这里。|cast its light here.
光慢慢暗了下去。要不要再试一次？|The light faded. Shall we try again?
你送的|Your gift of
那束星光|That starlight
还在。要把它带到下一场梦吗？|is still here. Shall we take it into the next dream?
它在你手心里发亮。你想把这点光留给谁？|It glows in your palm. Who should have this light?
送给|Give it to
让它照亮|Light up
许愿台|Wishing Altar
在许愿台点灯|Light the Wishing Altar
这是给我的|Did you bring me the
吗？我还以为再也见不到它了。|? I thought I’d never see it again.
要我陪你走一段吗？|Would you like some company?
说起|Talk about
我认得那束光。|I know that light.
原来你们遇见了。|So you two have met.
我会在这里留一盏灯。|I’ll leave a light here for you.
点亮约定之灯|Light the Lantern of Promises
约定之灯|Lantern of Promises
下一步去哪儿？|Where do we go next?
吧。青色星芒会指路。|. Follow the blue glow.
你的故事已经走到尽头，下次也许会不同。|This story has ended. Next time it might unfold differently.
谢谢你|Thank you
晚点见|See you later
你把这段回忆带回了伙伴家园。|You brought the memory home to Moon Bay.
它化作星光，为后来的人指路。|It became starlight to guide those who follow.
与你唤醒了|and you awakened
从此，两场梦之间多了一扇只有你们能打开的星门。|A star gate now links the two dreams. Only you and your companion can open it.
昨日来信|A Letter from Yesterday
隔梦相望|Across Two Dreams
回声邮局|The Echo Post Office
逆流的星|A Star Against the Tide
双梦守望者|Keepers of Two Dreams
并翼星河|Wings Across the Milky Way
归途灯塔|The Beacon Home
穿梦信使|Dream Messenger
把灯送回了|returned the lantern to
两场梦在瓶中相连。|Two dreams meet inside the bottle.
天上多了一道星桥。|A new bridge of stars spans the sky.
掌心的约定|A Promise in Your Palm
两颗同行星|Stars Side by Side
不灭的灯|The Everlasting Light
星河归途|The Milky Way Home
瓶底留光|Light in a Bottle
夜空来信|A Letter from the Night Sky
收下了|accepted the
把一半光藏进了你的口袋。|and slipped half its light into your pocket.
你们的影子化作并肩的双星。|Your shadows became twin stars, shining side by side.
从此有了一盏永不熄灭的灯。|now has a lamp that will never go out.
亮起了一条通向银河的小路。|now has a glowing path to the Milky Way.
在瓶底留下一枚印记。|left a mark at the bottom of the bottle.
抬头看着光点飞回星空。|looked up as the light flew back to the stars.
双人同行|Dreams together:
场 ·|·
小队羁绊未保存|Could not save team progress
羁绊未保存|Could not save friendship
可邀请同行|Ready to invite
花冠护住了已点亮的星纹|The flower crown protected your lit runes.
星纹熄灭了，按顺序再试一次|The runes went dark. Try again in order.
放松下来，跟上了你|relaxed and followed you.
回应了你，与你同行|answered and joined you.
伙伴接住了光，身边亮起一圈星尘。|Your friend caught the light. Stardust swirled around them.
远处浮现了一座许愿台。|A wishing altar appeared in the distance.
暖光穿过了整片夜空。|Warm light swept across the sky.
接过了|took the
，向你点头|and nodded to you.
你拾起了|You picked up the
门后传来你自己的回声|Your voice echoes beyond the gate.
暖光照亮了归途，伙伴平安到家了|A warm light guided your friend safely home.
亮起了引路的光|lit up to guide you.
收藏|Keep
放飞|Release
已写入档案|Saved to your journal.
你送我的|The gift you gave me,
还在发光。|, still glows.
我们一起施展过星术。|we cast a spell together.
你选择了「|I remember you chose “
」，我还记得。|”.
你对我说过「|you told me, “
在《|In “
》里，|”,
一起施展的星术|the spell we cast
我们一起找到的「|our discovery of “
你说的那句「|your words, “
昨晚潮水把|Last night the tide washed
送上了岸。要来灯塔看日出吗？|ashore. Meet me at the lighthouse at sunrise?
我把|I hid
藏进了一个雪人肚子里。来雪夜的小屋找我吧。|inside a snowman. Meet me at the cabin tonight.
樱花开了。我想起|The cherry blossoms remind me of
，在神社门口等你。|. I’ll wait by the shrine.
风车每转一圈，我就想起|Each turn of the windmill reminds me of
。今天一起去秋林吧。|. Let’s explore the autumn woods today.
记得|Remember
吗？今晚我们飞过晚霞，去看云上的城堡。|? Let’s fly past the sunset to the castle in the clouds tonight.
收到|Received
未保存，请检查存储空间|Couldn’t save. Check browser storage.
三术合一 · 疾行、解印与结界|Trinity · Rush, unseal and shield
云端筑巢|A Nest in the Clouds
万羽归航|A Thousand Wings Return
雏鸟在你的瓶口筑巢，每晚替你收集云朵。|The chick builds a nest on your bottle and gathers clouds for you each night.
雏鸟追上了迁徙的鸟群，留下一道横跨两场梦的风。|The chick rejoins its flock, leaving a breeze that crosses both dreams.
心跳花房|The Heartbeat Garden
春归长夜|Spring in the Endless Night
每次心跳，窗台就多开出一朵花。|With every heartbeat, another flower blooms on your windowsill.
花瓣乘夜风回到旧梦，荒地长成了森林。|Petals ride the night wind back to your old dream. A forest rises from the barren ground.
掌中满月|A Full Moon in Your Palm
潮汐信使|Tidal Messenger
一枚小小的月亮睡在掌心，照亮遗忘的名字。|A tiny moon sleeps in your palm, lighting up forgotten names.
井水涌成潮汐，把一封迟到的信送回昨天。|The well swells into a tide, carrying a long overdue letter back to yesterday.
一起走过|and I have shared
场梦了。下次去|dreams. Next time let’s visit
吧！」|!”
「和|: “
「|“
」|”
《|“
》|”
。|.
，|,
、|,
点亮|Light
转动|Turn
唤醒|Awaken
安抚|Comfort
轻唤|Gently call
找回|Recover
拾取|Collect
交给|Give it to
解锁|Unlock
穿过|Cross
迷途相遇|A Chance Encounter
失落的|The Lost
逐风之旅|Chasing the Wind
拾光之旅|Gathering Light
之约|Rendezvous
的邀请|’s Invitation
的归途|’s Journey Home
云上星环|Cloud Ring
回声之门|Echo Gate
暖光|warm light
星砂|stardust
松林小屋|Pine Cabin
小屋|Cabin
木屋|Wooden Cabin
引航灯塔|Guiding Lighthouse
灯塔|Lighthouse
朱砂鸟居|Vermilion Gate
神社|Shrine
鸟居|Shrine Gate
风车|Windmill
星塔|Star Tower
愿灯|Wishing Lamp
星瓶|Star Bottle
星角鹿|Star Stag
月光猫头鹰|Moon Owl
星鲸|Star Whale
钥匙|key
项链|necklace
花束|bouquet
戒指|ring
贝壳|shell
羽毛|feather
信封|envelope
信笺|letter
宝石|gem
星星|star
月亮|moon
灯笼|lantern
提灯|hand lantern
水晶|crystal
铃铛|bell
蝴蝶|butterfly
花瓣|petal
星光回应了你|The starlight answered
暮光飞行|Twilight Flight
潮汐来信|Tidal Letters
林间秘语|Forest Secrets
失重漫游|Weightless
午夜迷宫|Midnight Maze
旧日放映厅|Old Cinema
奇遇手记|Unexpected Encounters
樱雨回廊|Petal Lane
雪灯夜话|Snow Lanterns
守灯人的海|The Lighthouse
风的信笺|Autumn Letters`;for(const e of Me.split(`
`))G.set(...e.split("|"));const Ce="小魔女|Young Witch,魔法师|Wizard,巫师|Sorcerer,女巫|Witch,星术师|Stargazer,王子|Prince,公主|Princess,女王|Queen,国王|King,小精灵|Fairy,精灵|Sprite,旅人|Traveler,探险家|Explorer,水手|Sailor,妈妈|Mom,爸爸|Dad,奶奶|Grandma,爷爷|Grandpa,朋友|Friend,同学|Classmate,姐姐|Older Sister,妹妹|Little Sister,哥哥|Older Brother,弟弟|Little Brother,陌生人|Stranger,小女孩|Little Girl,小男孩|Little Boy,老师|Teacher,外婆|Grandmother,外公|Grandfather,伙伴|Companion,小孩|Kid,孩子|Child,夜枭|Night Owl,小鹿|Fawn,梅花鹿|Sika Deer,鹿|Deer,鲸|Whale,海豚|Dolphin,白鹿|White Deer,海岸|Coast,山林|Woods,星空|Starry Sky,深海蓝|Ocean blue,星云紫|Nebula violet,薄荷绿|Mint,暮光靛|Indigo,蔷薇粉|Rose,琥珀金|Amber,樱花粉|Blush,冰晶蓝|Ice blue,月湾蓝|Moon blue,枫叶橙|Maple,紧张|Tense,不安|Uneasy,欣喜|Joyful,轻盈|Light,感伤|Wistful,低落|Sad,宁静|Calm,向往|Longing,自在|Free,自由|Freedom,惊喜|Wonder,期待|Hopeful,温暖|Warm,怀念|Nostalgic";for(const e of Ce.split(","))G.set(...e.split("|"));for(const[e,n]of Object.entries({猫咪:"Kitty",猫:"Cat",狗狗:"Puppy",狗:"Dog",狐狸:"Fox",兔子:"Bunny",兔:"Rabbit"}))for(const[t,a]of Object.entries({"":"",黑:"Black ",白:"White ",橙:"Orange ",橘:"Ginger ",金:"Golden ",灰:"Gray "}))for(const[o,r]of Object.entries({"":"",色:"",色的:"",小:"Little "}))G.set(t+o+e,r+a+n);const Ae=new RegExp([...G.keys()].sort((e,n)=>n.length-e.length).map(e=>e.replace(/[.*+?^$()|[\]\\]/g,"\\$&")).join("|"),"g"),N=new Map;function w(e){if(!e||!/[一-龥「」《》]/.test(e))return e;if(N.has(e))return N.get(e);let n=e.replace(/✉ (.+?)的来信 · (\d+)月(\d+)日/,"✉ From $1 · $2/$3").replace(/我知道([^。]+?)掉在哪里了。/g,"I know where you dropped the $1. ").replace(/把《([^》]+)》的灯带到了这里。/g," brought the lantern from “$1” here. ").replace(/([^。\n]+?)和([^。\n]+?)在(漂流邮局|失声钟楼|沉睡果园)一同([^。]+)。/g,(t,a,o,r,i)=>a+" and "+o+" met at "+r+" to "+w(i).toLowerCase()+". ").replace(/和([^。]+?)一起走过/g,"$1 and I have shared ").replace(/与([^ ·→\n]+?)探查/g,"Explore with $1 · ").replace(/(你送我的)(.+?)还在发光。/g,"the $2 you gave me still glows.").replace(/你的故事已经走到尽头，下次也许会不同。/g,"This story has ended. Next time it might unfold differently.").replace(/✦ 与([^\n]+?)缔结星契/g,"✦ Make a pact with $1").replace(/听听(.+?)的想法/g,"Ask $1 for advice").replace(/把([^ ·→\n]+?)还给/g,"Return the $1 to ").replace(/邀请([^ ·→\n]+?)同行/g,"Invite $1 along").replace(/与([^ ·→\n]+?)共舞/g,"Dance with $1").replace(/向([^ ·→\n]+?)挥手/g,"Wave to $1").replace(/敲响([^ ·→\n]+?)的门/g,"Knock on the door of $1").replace(/护送([^ ·→\n]+?)到/g,"Escort $1 to ").replace(Ae,t=>" "+G.get(t)+" ").replace(/[ \t　]+/g," ").replace(/ +([.,?!:’”])/g,"$1").replace(/“ +/g,"“").replace(/ *\n */g,`
`).replace(/\b1 (quests|dreams|spells)\b/g,(t,a)=>"1 "+a.slice(0,-1)).replace(/The Lost ([a-z])/g,(t,a)=>"The Lost "+a.toUpperCase()).trim();return N.size>400&&N.clear(),N.set(e,n),n}function J(e){const n=document.createTreeWalker(e,NodeFilter.SHOW_TEXT);for(;n.nextNode();)n.currentNode.data=w(n.currentNode.data)}const Z=[{id:"wind",name:"逐风翼",color:"#88efff",hint:"飞翔、云海或远行",test:/飞|风|云|天空|远行|奔跑|海/,skill:"乘风 · 双倍引路速度",site:"逆风巢",story:"巢里的雏鸟害怕第一次起飞。我去托住它，你来唤风。",answers:["吹响羽笛","收起羽笛"],ending:["云端筑巢","万羽归航"],result:["雏鸟在你的瓶口筑巢，每晚替你收集云朵。","雏鸟追上了迁徙的鸟群，留下一道横跨两场梦的风。"]},{id:"bloom",name:"绽花冠",color:"#ffacc9",hint:"赠礼、花林或救助",test:/花|林|救|陪|安抚|抱|守护/,skill:"花域 · 远距互动，错纹保留进度",site:"无声花园",story:"这里的花忘了怎么开。我来护住花根，你能把心跳借给它吗？",answers:["轻敲两下心口","屏住呼吸"],ending:["心跳花房","春归长夜"],result:["每次心跳，窗台就多开出一朵花。","花瓣乘夜风回到旧梦，荒地长成了森林。"]},{id:"moon",name:"映月轮",color:"#c8adff",hint:"月夜、星光或钥匙",test:/月|星|夜|钥匙|门|谜|寻找/,skill:"月读 · 一次解开全部星纹",site:"倒影之井",story:"井底的月亮被锁在昨天。我来读出星纹，你把它从倒影里接出来。",answers:["伸手触碰水面","背向井口"],ending:["掌中满月","潮汐信使"],result:["一枚小小的月亮睡在掌心，照亮遗忘的名字。","井水涌成潮汐，把一封迟到的信送回昨天。"]}];function Le(e,n,t){const a=n.filter(c=>c.skill).length,o=n.length>=3&&a>0,r=Z.filter(c=>o&&n.some(u=>{var m;return((m=u.affinity)==null?void 0:m.includes(c.id))||c.test.test(u.title+u.choice)||c.id==="bloom"&&u.gift})),i=r.find(c=>c.id===t)||r[0],s=!!i&&a>=5,[d,l]=/狐|猫|鸟|兔/.test(e)?["好奇","嘘，我发现了一条没人走过的小路！"]:/鲸|鹿|狗/.test(e)?["温柔","别怕，我会等你一起走。"]:["沉静","听，那是旧梦的回声。"];return{practice:a,forms:r,form:i,master:s,nature:d,voice:l,stage:s?"星耀":i?"觉醒":"幼星"}}const ue="bublaxy:moonbay:v1",z=(e,n)=>typeof document<"u"&&document.documentElement.lang==="en"?n:e,Ee=[["星木","Wood"],["月露","Dew"],["星砂","Dust"]],re={cottage:[0,"松果屋","Pine lodge",[4,0,1]],observatory:[0,"观星塔","Star tower",[3,0,3]],lily:[1,"月光百合","Moon lily",[0,2,0]],sage:[1,"萤火草","Glow sage",[0,1,1]],lamp:[2,"琥珀灯","Amber lamp",[1,0,1]],crystal:[2,"极光石","Aurora gem",[0,1,2]],chime:[2,"风铃架","Wind chime",[2,1,0]]},Q=[[[-2.04,-1.8],[2.04,-1.8]],[[-1.52,1.25],[0,2.36],[1.52,1.25]],[[-2.8,.08],[0,-2.34],[2.8,.08]]],We=[["窗边的信","Window Letter","伙伴搬进了新家，在窗台留下一袋星木。","A spirit moved in and left a bundle of wood on the sill.",[2,0,0]],["花间访客","Garden Visitor","伙伴为花朵引来一群萤火虫，翅膀上凝着月露。","Your gardener led fireflies to the blooms. Their wings shimmer with dew.",[0,3,0]],["月湾合奏","Moon Bay Duet","两位伙伴在装饰旁合唱，月泉升起一圈星环。","Two friends sang beside your decorations. A halo rose from the spring.",[0,0,4]]],Ie=e=>e.map((n,t)=>n?n+" "+z(...Ee[t]):"").filter(Boolean).join(" · ");function he(){return JSON.parse(localStorage.getItem(ue)||"null")||{bag:[2,2,1],plots:Q.map(n=>n.map(()=>null)),events:[],claims:{}}}function Pe(e){try{const n=he();return e(n)?(localStorage.setItem(ue,JSON.stringify(n)),n):null}catch{return!1}}function W(e,n){e.bag=e.bag.map((t,a)=>t+n[a])}function _e(e,n){if(!e.id||e.id==="SKY")return"";const t=e.id+"."+n,a=n==="end"?[4,3,3]:n.startsWith("gate")?[0,0,1]:/花|林|树|forest|tree|flower/i.test(e.text)?[3,1,0]:/海|雨|水|sea|rain|water/i.test(e.text)?[1,3,0]:[1,1,1],o=Pe(r=>r.claims[t]?!1:(r.claims[t]=!0,W(r,a),!0));return o===!1?z("家园未保存","Could not save supplies"):o?"✧ "+z("家园","Haven")+" +"+Ie(a):""}const Y=(e,n=Date.now())=>(e==null?void 0:e.due)<=n;function Ue(e,n,t,a,o=Date.now()){var s;const r=e.plots[n][t],i=re[a];if(i&&i[0]===n&&!r){if(i[3].some((l,c)=>e.bag[c]<l))return!1;const d=Ne(e,n,t);if(!d)return!1;W(e,i[3].map(l=>-l)),e.plots[n][t]={id:a,pos:d,...n===1?{due:o+6e4}:{}}}else if(r&&n===1&&a==="water"&&!r.water&&!Y(r,o))r.water=!0,r.due-=3e4;else if(r&&n===1&&a==="tend"&&!r.tended&&!Y(r,o))r.tended=!0,r.due-=15e3;else if(r&&n===1&&a==="harvest"&&Y(r,o))W(e,r.id==="lily"?[0,3,1]:[2,1,1]),e.plots[n][t]=null;else if(r&&n!==1&&a==="store"){if((s=r.room)!=null&&s.some(Boolean))return!1;W(e,re[r.id][3]),e.plots[n][t]=null}else return!1;return!0}function Ke(e,n,t){if(e.events.some(s=>s.which===n))return!1;const[a,o,r]=e.plots,i=[a.some(Boolean),o.some(s=>Y(s)),r.some(Boolean)&&t.length>=2];return!t.length||!i[n]?!1:(e.events.push({which:n,actors:t.slice(0,n===2?2:1)}),W(e,We[n][4]),!0)}const ae={totem5:["传说 · 织星仪","Legendary star loom",.48,!0],totem6:["传说 · 晨曦之心","Legendary dawn heart",.48,!0],totem0:["浮云天钟","Cloud chime",.48,!0],totem1:["潮音珍珠","Tidal pearl",.48,!0],totem2:["花灵夜灯","Bloom light",.48,!0],totem4:["永夜星灯","Midnight lantern",.48,!0],totem3:["霜雪王座","Frost throne",.48,!0],relic:["秘钥座","Key shrine",.5,!0],beacon0:["冰湖灯塔","Frost beacon",.45,!0],beacon1:["樱雾灯塔","Bloom beacon",.45,!0],beacon2:["珊瑚灯塔","Coral beacon",.45,!0],beacon3:["枫林灯塔","Maple beacon",.45,!0],orrery:["星轨仪","Orrery",.54,!0],tree:["琉璃树","Prism tree",.53,!0],tank:["星海鱼缸","Star aquarium",.7,!0],clock:["潮汐钟","Tide clock",.48,!0],spring:["樱花灯","Bloom lantern",.4,!0],summer:["珊瑚灯","Coral lantern",.4,!0],fall:["枫叶灯","Maple lantern",.4,!0],winter:["冰晶灯","Frost lantern",.4,!0],bed:["云朵床","Cloud bed",.81],desk:["星图桌","Star desk",.66],shelf:["藏书架","Bookshelf",.76],light:["月球灯","Moon lamp",.33],seat:["贝壳椅","Shell seat",.48]},Oe=[[-1.8,-1.6],[.2,-1.65],[1.95,-1.65],[-1.95,.7],[1.7,.55],[0,.35]],De=[[4,2,2],[7,3,4]],Re=[[[4,-2],[-5.45,-2]],[[3.6,2.5],[-4.9,2.7]],[[-4.5,.1],[5.8,.6]]],fe=e=>4.3+(e.level||0)*1.65,me=(e,n,t)=>{var a;return((a=e.plots[n][t])==null?void 0:a.pos)||Q[n][t]||Re[n][t-Q[n].length]};function ie(e,n,t,[a,o],r=-1,i){if(!Number.isFinite(a+o))return!1;const s=r>=0,d=[.91,.43,.36],l=s?[e.plots[0][r].room||[]]:e.plots,c=s?ae[i||l[0][t].id][2]:d[n];return(s?Math.max(Math.abs(a),Math.abs(o))+c>3:Math.hypot(a,o)+c>fe(e)-.13||Math.hypot(a,o)<1+c)?!1:l.every((u,m)=>u.every((M,f)=>{if(!M||f===t&&(s||m===n))return!0;const[g,x]=s?M.pos:me(e,m,f);return Math.hypot(a-g,o-x)>=c+(s?ae[M.id][2]:d[m])}))}function Ne(e,n,t,a=-1,o){const r=a>=0?Oe[t]:me(e,n,t);if(ie(e,n,t,r,a,o))return r;const i=a>=0?3:fe(e);for(let s=.2;s<i;s+=.25)for(let d=0;d<48;d++){const l=[Math.sin(d*Math.PI/24)*s,Math.cos(d*Math.PI/24)*s];if(ie(e,n,t,l,a,o))return l}}function qe(e){const n=De[e.level||0];return!n||n.some((t,a)=>t>e.bag[a])?!1:(W(e,n.map(t=>-t)),e.level=(e.level||0)+1,e.plots.forEach(t=>t.push(null)),!0)}const j="dream.friendships.v1",Be={星角鹿:"白鹿",月光猫头鹰:"猫头鹰",星鲸:"鲸鱼",夜枭:"猫头鹰",小鹿:"白鹿",鹿:"白鹿",鲸:"鲸鱼"},pe=e=>Be[e]||e;function T(){var e,n,t,a,o;if(typeof window>"u")return{friends:{}};try{const r=JSON.parse(localStorage.getItem(j))||{friends:{}};let i;try{const s=he();Object.defineProperty(r,"ascended",{value:(e=s.saga)==null?void 0:e.ascended}),i=(n=s.starter)==null?void 0:n.name;for(const d of s.visitors||[])(t=r.friends)[d]??(t[d]={});Object.defineProperty(r,"visitors",{value:s.visitors}),Object.defineProperty(r,"skins",{value:(a=s.album)==null?void 0:a.skins})}catch{}return i&&((o=r.friends)[i]??(o[i]={}),r.active===void 0&&(r.active=i),Object.defineProperty(r,"starter",{value:i})),r}catch{return{friends:{}}}}function R(e,n=T()){var i,s,d;const t=pe(e),a=Object.values(n.friends[t]||{}).sort((l,c)=>c.time-l.time),o=a.reduce((l,c)=>l+1+(c.finish?2:0)+(c.gift?1:0),0),r=((i=n.visitors)==null?void 0:i.includes(t))||!!n.starter&&n.starter===t||o>=5&&a.length>=2;return{id:t,memories:a,score:o,ascended:t==="织夜"&&n.ascended,skin:(s=n.skins)==null?void 0:s[t],...Le(t,a,(d=n.forms)==null?void 0:d[t]),unlocked:r,rank:r?"星契伙伴":o>=3?"知心":"初识"}}function Je(e,n,t,a){var d,l,c;if(e.id==="SKY"||!n||n==="守梦人"||typeof window>"u")return;const o=T(),r=pe(n),i=(d=o.friends)[r]??(d[r]={}),s=i[l=e.id]??(i[l]={id:e.id,title:e.title});if(s.affinity=Z.filter(u=>u.test.test(e.text+de(e.text))).map(u=>u.id),s[t]===a&&t!=="finish")return!0;if(s[t]=a,s.time=Date.now(),!((c=o.forms)!=null&&c[r])){const u=R(r,o).form;u&&((o.forms??(o.forms={}))[r]=u.id)}try{localStorage.setItem(j,JSON.stringify(o))}catch{return!1}return!0}function se(e){const n=T();n.active=e[0]||null,n.mate=e[1]||null;try{return localStorage.setItem(j,JSON.stringify(n)),!0}catch{return!1}}function Qe(e,n){if(e.id==="SKY"||typeof window>"u")return null;const t=R(n),a=t.memories.find(r=>r.id!==e.id)||t.memories[0];if(!a)return null;const o=a.gift?"你送我的"+a.gift+"还在发光。":!a.finish&&!a.choice?"我们一起施展过星术。":a.finish?"你选择了「"+a.finish+"」，我还记得。":"你对我说过「"+a.choice+"」。";return{...t,m:a,line:"在《"+a.title+"》里，"+o}}function Ve(e){if(e.id==="SKY"||typeof window>"u")return null;const n=T();return n.active&&R(n.active,n).unlocked?n.active:null}function Fe(e,n=new Date){const t=Object.keys(e.friends);if(!t.length)return"";const a=Math.floor(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5),o=e.active||t[a%t.length],r=R(o,e),i=r.memories[a%r.memories.length];if(!i)return z("我在月湾等你，一起给新家点灯吧。","Meet me on Moon Bay. Let’s light up our new home.");const s=i.gift?"你送的"+i.gift:!i.finish&&!i.choice?"一起施展的星术":i.finish?"我们一起找到的「"+i.finish+"」":"你说的那句「"+i.choice+"」",d=["昨晚潮水把"+s+"送上了岸。要来灯塔看日出吗？","我把"+s+"藏进了一个雪人肚子里。来雪夜的小屋找我吧。","樱花开了。我想起"+s+"，在神社门口等你。","风车每转一圈，我就想起"+s+"。今天一起去秋林吧。","记得"+s+"吗？今晚我们飞过晚霞，去看云上的城堡。"];return"✉ "+o+"的来信 · "+(n.getMonth()+1)+"月"+n.getDate()+`日
`+d[a%d.length]}function ge(){const e=document.createElement("dialog");e.id="friends",document.body.append(e),e.onclose=()=>e.remove();function n(){const t=T(),a=e.scrollTop;e.innerHTML='<button id="closeBook">关闭</button><h2>星契手册</h2><p>每场梦首次对话 +1，赠礼 +1，完成同行 +2。相遇至少两场梦并达到 5 ♥，即可邀请星灵。</p>',e.querySelector("button").onclick=()=>e.close();const o=Ge(t),r=je(o,t),i=document.createElement("p");i.className="postcard",i.textContent="探索小队 "+o.length+"/2　"+(o.join(" × ")||"等待邀请")+(r?`
`+r.rank+" · "+r.count+" 场共同冒险　"+r.name+" · "+(r.count>=3?"三术合一 · 疾行、解印与结界":r.power)+`
`+(r.count?"首次对话可探索"+r.site+" · 3 场解锁灵犀强化":"共同完成一场梦，解锁双人剧情"):""),e.append(i);const s=Object.keys(t.friends);if(s.length){const d=document.createElement("p");d.className="postcard",d.innerText=Fe(t),e.append(d)}s.length||e.append("试着写下「我陪白狐狸回家」，在梦里和它说说话。");for(const d of s){const l=R(d,t),c=document.createElement("div"),u=document.createElement("strong");u.textContent=d+"　♥ "+l.score+" · "+l.rank;const m=document.createElement("details"),M=document.createElement("summary");M.textContent=l.memories.length+" 场梦 · 查看记忆",m.append(M);for(const f of l.memories){const g=document.createElement("p");g.textContent=["《"+f.title+"》",f.choice,f.gift&&"收到"+f.gift,f.finish].filter(Boolean).join(" · "),m.append(g)}if(c.append(u,m),l.unlocked){const f=document.createElement("button"),g=o.includes(d);if(f.textContent=g?(d===t.active?"队长":"队员")+" · 休息":r?"替换队员":"邀请同行",f.onclick=()=>{se(g?o.filter(p=>p!==d):[...o.slice(0,1),d])?n():f.textContent=w("未保存，请检查存储空间")},c.append(f),d===t.mate){const p=document.createElement("button");p.textContent="设为队长",p.onclick=()=>{se([...o].reverse())&&n()},c.append(p)}const x=document.createElement("p");x.textContent=l.nature+" · "+l.stage+"　✧ "+l.practice+" 场施术"+(l.master?" · 星耀特典已开启":l.form?" · 5 场开启星耀特典":" · 相遇 3 场梦并施术 1 场后，根据记忆觉醒"),c.append(x);for(const p of Z){const b=document.createElement("button");b.className="form",b.style.setProperty("--tint",p.color),b.disabled=!l.forms.includes(p),b.setAttribute("aria-pressed",String(l.form===p)),b.textContent=(b.disabled?"◇ ":l.form===p?"✦ ":"✧ ")+p.name+"　"+(b.disabled?p.hint:p.skill),b.onclick=()=>{(t.forms??(t.forms={}))[d]=p.id;try{localStorage.setItem(j,JSON.stringify(t)),n()}catch{b.textContent=w("未保存，请检查存储空间")}},c.append(b)}l.form&&c.append("入梦后，在首次对话中寻找「"+l.form.site+"」")}else c.append("还需 "+Math.max(0,5-l.score)+" ♥ · "+Math.max(0,2-l.memories.length)+" 场新梦");e.append(c)}J(e),e.scrollTop=a}n(),e.showModal()}const $e=[{name:"星潮疾行",power:"三倍引路",site:"漂流邮局",line:"潮水把我的信拆成了两半。",reply:"我捡到了另一半，拼起来就是回家的地图。",action:"拼起潮湿的信纸",ends:["潮汐邮差","远洋来信"]},{name:"月镜共鸣",power:"完整解印",site:"失声钟楼",line:"我听得见钟声，却找不到钟摆。",reply:"你的影子就是钟摆。跟着我一起摇晃吧。",action:"让两道影子重叠",ends:["午夜和弦","黎明回响"]},{name:"繁花结界",power:"远距互动与星纹保护",site:"沉睡果园",line:"树上只剩一颗果实，我们该分给谁？",reply:"把果核种下，明年每个人都能尝到。",action:"一起种下果核",ends:["双生树","漫山花雨"]}];function Ge(e=T()){return[...new Set([e.active,e.mate])].filter(n=>n&&R(n,e).unlocked)}function je(e,n=T()){var r;if(e.length!==2)return null;const t=JSON.stringify([...e].sort()),a=Object.keys(((r=n.pairs)==null?void 0:r[t])||{}).length,o=Array.from(t).reduce((i,s)=>i+s.codePointAt(0),0)%3;return{...$e[o],index:o,count:a,id:t,names:e,rank:a>=3?"灵犀":a?"共鸣":"初遇"}}function Xe(e,n){var o,r;const t=T(),a=(o=t.pairs??(t.pairs={}))[r=e.id]??(o[r]={});a[n.id]=!0;try{return localStorage.setItem(j,JSON.stringify(t)),Object.keys(a).length}catch{return null}}function He(e,n){if(/\b(?:i|we) (?:can fly|fly|flew|was flying|were flying|am flying)\b/i.test(e))return!0;const t=/(?:不能|不会|没能|无法|想要?|试着|希望|尝试|差点|没法|不敢|从未|没有)(?:再|自由|学会|起)?飞|飞不起|飞不动|飞不了/,a=e.split(/[。！？,，；\n]/);return a.some(o=>!t.test(o)&&/我(?:和|跟|带着|拉着|牵着)(?:妹妹|姐姐|朋友|家人|弟弟|哥哥|妈妈|爸爸|奶奶|他|她|小猫|小狗)(?:一起|正在|在|自由|地|空中|天空中)*(?:飞(?!机)|翱翔)|我骑着扫帚|我御剑/.test(o))||a.some(o=>!t.test(o)&&/(我|自己|我们)(?:突然|竟然|也|就|在|正在|能|会|可以|真的|开始|自由|地|空中|天空中|梦见|梦到|一直|慢慢|轻轻|向上|高高|展翅|一起|越|了|又|飞快地|朝天|从地上|离开地面)*(飞(?!机|船|鸟|艇|盘|驰)|腾空|翱翔|飘起来|浮空)|^(?:飞翔|自由飞行|飞起来了)$/.test(o))?!0:t.test(e)||/(?:看见|看到|望着|看着|遇见|目送|眺望)[^。！]{0,20}飞/.test(e)||/^(?:看|站|走|坐|望|观察|目送|跑)/.test((n==null?void 0:n.action)||"")?!1:!!(n!=null&&n.fly)}const h=e=>document.querySelector(e),ye=h("main"),L=h("#back"),V=h("#sound"),ee=h("#world"),B=h("#stars"),U=matchMedia("(prefers-reduced-motion:reduce)").matches,_=(()=>{try{return window.localStorage}catch{return{setItem(){throw Error()}}}})();let C=_["bublaxy:dream:mute"]==="1",k,te,E="",v=0;const A=Object.keys(_).filter(e=>e.startsWith("dream.v1.")).sort().reverse().flatMap(e=>{try{const n=JSON.parse(_[e]);return typeof(n==null?void 0:n.text)=="string"&&/^[A-Z0-9]+$/.test(n.id)?[n]:[]}catch{return[]}});function O(e=740){if(C||!window.AudioContext)return;k??(k=new AudioContext);const n=k.createOscillator(),t=k.createGain();n.frequency.value=e,t.gain.value=.07,t.gain.exponentialRampToValueAtTime(1e-4,k.currentTime+1.4),n.connect(t).connect(k.destination),n.start(),n.stop(k.currentTime+1.5)}function we(){V.textContent=C?"♩̸":"♫",V.setAttribute("aria-pressed",String(!C))}we();V.onclick=()=>{C=!C;try{_["bublaxy:dream:mute"]=+C}catch{}we(),C?(k==null||k.close(),k=null):O()};const Ye=Array.from({length:110},()=>[Math.random(),Math.random(),Math.random()*6]);function be(e){if(U||requestAnimationFrame(be),document.body.classList.contains("exploring"))return;(B.width!==innerWidth||B.height!==innerHeight)&&(B.width=innerWidth,B.height=innerHeight);const n=B.getContext("2d");n.clearRect(0,0,innerWidth,innerHeight);for(const[t,a,o]of Ye)n.fillStyle="#ffe5a2",n.globalAlpha=.5+.45*Math.sin(o+e/1100),n.fillRect(t*innerWidth,(a*innerHeight+innerHeight-e*.009%innerHeight)%innerHeight,o/3,o/3)}be(0);function D(e,n,t){F==null||F(),F=null,clearTimeout(te),ee.style.transform="",document.body.className=t===S?"":"inside",ye.innerHTML=e,L.textContent=n,L.onclick=()=>{O(),t()},scrollTo(0,0)}function I(){D('<section><small>✧　BUBLAXY · DREAM　✧</small><h1>Starlight Gallery</h1><p>Turn a dream into a world to explore</p><div class="doors"><button class="gold">✦ Write a dream</button><button id="visitMuseum">♜ My museum<span>Dreams · Island · Secrets</span></button></div></section>',"♜ My museum",S);const e=document.createElement("button");e.id="bonds",e.textContent=w("♡ 星契手册"),e.onclick=ge,ye.append(e);const n=document.createElement("button");n.id="demo",n.textContent="Try a flight  ↗",n.onclick=()=>{var a;(a=window.bublaxyEvent)==null||a.call(window,"dream_flight");const t=X("我和妹妹在飞，金色的晚霞映照着城堡，白狐狸陪我们穿越华灯初上的城市。");t.id="SKY",t.title="Twilight Flight",t.text="I flew with my sister and a white fox over a castle at sunset.",y={idx:0,pos:{x:0,y:1.56,z:-2},yaw:0,pitch:0,direct:!0},S(t)},h("#visitMuseum").onclick=()=>L.click(),h("section").append(n),h("section button").onclick=()=>{O(),ee.style.transform="scale(2.6)",h("section").hidden=!0,te=setTimeout(P,U?0:700)}}const H=[[/海|水|河|雨|湖|鲸|鱼|船|泳/,"Tidal Letters","Ocean blue","#48dbff","The tide carries unfinished words ashore. Look for a reply at low tide.","≈"],[/森林|树|草|山|花|猫|狗|兔/,"Forest Secrets","Mint","#63f6bc","A path appears as you walk. Let curiosity lead the way.","♧"],[/飞|天空|星|月|云|宇宙|鸟/,"Weightless","Nebula violet","#c4a1ff","You left gravity on the moon. Keep a little freedom when you wake.","☾"],[/考试|追|跑|掉|坠|迷路|逃|黑暗/,"Midnight Maze","Indigo","#909cff","The maze hides a door. Pause and look again.","◇"],[/家|朋友|爱|奶奶|妈妈|爸爸|同学|学校|爷爷/,"Old Cinema","Rose","#ff9dbb","Memory splices familiar faces and places into a single reel.","♡"],[/./s,"Unexpected Encounters","Amber","#ffcc72","A sleepy courier mixed up the letters and made you a treasure map.","✧"]];function X(e){const n=e+de(e),t=H.findIndex(u=>u[0].test(n)),[,a,o,r,i,s]=[[/樱花|鸟居|神社/,"Petal Lane","Blush","#ffa7d0","The petals remember your path. Listen for spring beyond the gate.","✿"],[/雪夜|雪村|冰雪|下雪/,"Snow Lanterns","Ice blue","#a3eaff","Snow softens your steps. A lamp waits in the window.","❄"],[/灯塔|海岸/,"The Lighthouse","Moon blue","#64dcff","A beam circles the sea and shows you the way home.","☾"],[/枫叶|秋天|风车/,"Autumn Letters","Maple","#ff995f","The wind folds a leaf and sends your words to another season.","✧"]].find(([u])=>u.test(n))??H[t],d=[...new Intl.Segmenter("zh",{granularity:"word"}).segment(e)].filter(u=>u.isWordLike&&!/^(i|we|a|an|the|over|under|in|by|to|my|and|of|at|was|with|is|am|a|on)$/i.test(u.segment)).map(u=>u.segment).filter(u=>!/^(我|在|梦见|梦到|昨晚|一个|了|有|和|的|是|很|突然|自己|然后|着|到|上|去|被|一直|又|一只|一片)$/.test(u)),l=[...new Set(d.sort((u,m)=>+H[t][0].test(m)-+H[t][0].test(u)))].slice(0,3).map(u=>Array.from(u).slice(0,15).join("")).join(" · ")||"Glimmer",c=/害怕|恐怖|惊|怕|焦虑/.test(n)?"Uneasy":/开心|快乐|高兴/.test(n)?"Joyful":/哭|难过|悲伤/.test(n)?"Wistful":["Serene","Curious","Surprised","Anticipation","Nostalgic","Hopeful"][t];return{text:e,title:a,color:o,hue:r,story:"「"+l.split(" · ")[0]+"」 is your clue.　"+i,mark:s,symbols:l,mood:c,id:Date.now().toString(36).toUpperCase(),date:new Date().toLocaleDateString("en-US"),n:t}}function $(e){const n=document.createElement("canvas");n.className="b",n.width=600,n.height=660;const t=n.getContext("2d"),a=e.hue;let o=Array.from(e.text).reduce((l,c)=>l*31+c.codePointAt(0)>>>0,123);const r=()=>(o=1664525*o+1013904223>>>0)/4294967296,i=t.createLinearGradient(190,0,410,0);["#633227","#ffdb87","#fff9cc","#ab622f","#ffda88"].forEach((l,c)=>i.addColorStop(c/4,l)),t.fillStyle=i,t.fillRect(231,16,138,116);const s=new Path2D("M215 90H385V155 A240 240 0 1 1 215 155Z"),d=t.createRadialGradient(300,430,10,300,380,250);[a,"#34418f","#0a103e",a].forEach((l,c)=>d.addColorStop([0,.55,.91,1][c],l)),t.fillStyle=d,t.fill(s),t.strokeStyle="#ffedc1",t.lineWidth=5,t.stroke(s),t.save(),t.clip(s);for(let l=0;l<125;l++)t.fillStyle="white",t.globalAlpha=r(),t.fillRect(r()*600,r()*600,4,4);if(t.globalAlpha=1,t.textAlign="center",t.font="135px serif",t.shadowBlur=28,t.shadowColor=a,t.fillStyle="#fff6db",e.n===0)t.fill(new Path2D("M150 322 Q161 255 270 289 Q379 327 410 298 Q396 252 363 242 Q412 232 427 274 Q454 240 484 255 Q451 275 439 310 Q348 407 211 363 Q156 351 150 322 M294 345 Q324 374 374 368 Q319 406 278 352")),t.fillStyle="#14224d",t.beginPath(),t.arc(199,315,5,0,7),t.fill(),t.strokeStyle="white",t.lineWidth=3,t.stroke(new Path2D("M236 274 Q220 214 190 245 M236 274 Q243 206 277 234"));else if(e.n===1){t.beginPath(),t.arc(332,298,75,0,7),t.fill();for(let l=110;l<500;l+=28){t.fillStyle="#093451";let c=270+r()*118;for(let u=0;u<4;u++){let m=18+u*6;t.beginPath(),t.moveTo(l,c),t.lineTo(l-m,c+78),t.lineTo(l+m,c+78),t.fill(),c+=32}t.fillRect(l-4,c,8,95)}}else e.n===2&&(t.strokeStyle=a,t.lineWidth=3,t.beginPath(),t.ellipse(300,315,174,43,-.38,0,7),t.stroke()),t.fillText(e.mark,300,365);for(let l=0;l<4;l++){t.fillStyle=["#5961ad","#333c83","#17245b","#0b163c"][l],t.beginPath();for(let c=0;c<=600;c+=10)t.lineTo(c,420+l*45+Math.sin(c/55+l)*24+r()*(e.n===0?4:40));t.lineTo(600,660),t.lineTo(0,660),t.fill()}return t.shadowBlur=0,t.strokeStyle="#ffffffad",t.lineWidth=13,t.beginPath(),t.arc(300,380,210,3.22,4.15),t.stroke(),t.fillStyle="#fff4ce",t.font="bold 38px serif",t.fillText(e.symbols.split(" · ")[0],300,505,300),t.restore(),t.fillStyle=i,t.fillRect(193,76,214,32),t.fillRect(207,135,186,14),t.font="65px serif",t.fillText("✦",271,184),n}function P(){D('<article><div class="page">✦　Dream journal　✦<figure></figure>BUBLAXY · DREAM</div><div class="page"><h2>What did you dream?</h2><textarea aria-label="Dream" maxlength="2000" placeholder="I met a flying whale under the stars…"></textarea><button class="gold">✦ Save dream</button><div style="margin-top:18px;font-size:13px">Saved only in this browser</div></div></article>',"‹ Back",I),h("figure").append($(X("月亮")));const e=h("textarea"),n=h("article button");e.value=E;const t=document.createElement("div");t.id="ideas";const a=[["Spring","A wizard met a white deer under cherry blossoms."],["Snow","A princess and an owl danced in the snow."],["Coast","A sailor stood by the lighthouse on the coast."],["Autumn","A fairy watched the windmill under autumn leaves."],["Lost key","A white deer led me to my lost key by the shrine. Then I gave it to my sister."]];for(const[o,r]of a){const i=document.createElement("button");i.textContent=o,i.title=r,i.onclick=()=>{e.value.trim()||(e.value=r,e.oninput(),e.focus())},t.append(i)}n.after(t),t.hidden=!!E.trim(),e.oninput=()=>{E=e.value,n.disabled=!E.trim(),t.hidden=!n.disabled},e.oninput(),n.onclick=async()=>{var r,i;if(n.disabled)return;(r=window.bublaxyEvent)==null||r.call(window,"dream_start");const o=X(E.trim());if(n.disabled=e.disabled=!0,n.textContent="✧ Reading…",!!n.isConnected){n.disabled=e.disabled=!1,n.textContent="✦ Save dream";try{localStorage.setItem("dream.v1."+o.id,JSON.stringify(o))}catch{alert("Check your browser storage to save dreams.");return}A.unshift(o),(i=window.bublaxyEvent)==null||i.call(window,"dream_complete"),y=null,v=0,E="",O(520),D('<div style="animation:rise 1.6s"><p></p></div>',"My museum",S),h("main div").prepend($(o)),h("main p").textContent=o.symbols,ee.style.transform="scale(1.35)",te=setTimeout(()=>{O(1040),ne(o)},U?0:1750)}}}function ne(e){if(D("<aside><small>NO. "+q(e.id)+"</small><h2>"+q(w(e.title))+'</h2><div></div><p></p><div id="story"></div><details><summary>Journal · '+q(e.date)+'</summary></details><button class="gold" style="padding:13px 19px">Save poster</button> <button id="again">New dream</button></aside>',"‹ My museum",S),h("aside div").append($(e)),h("aside p").innerText="Color ·　"+w(e.color)+`
Symbols ·　`+e.symbols+`
Mood ·　`+w(e.mood),h("#story").textContent=ve(e.story),e.adventure){const o=document.createElement("p");o.className="ending";const r=document.createElement("button");r.textContent=w("查看星契手册"),r.onclick=ge,h("aside").append(document.createElement("br"),r),o.innerText="✧ "+e.adventure.title+" · "+e.adventure.answer+`
`+e.adventure.route.join(" → ")+`
`+e.adventure.ending,J(o),h("#story").after(o);const i=document.createElement("details"),s=document.createElement("summary"),d=e.endings||[e.adventure];s.textContent="结局图鉴 · "+d.length+" 枚",i.append(s);for(const l of d){const c=document.createElement("p");c.innerText="✧ "+(l.named||l.answer)+`
`+(l.choices||[]).join("  /  ")+`
`+l.ending,i.append(c)}J(i),h("aside details").after(i)}const n=document.createElement("p");n.style="color:#a7dcff;font-size:14px",n.textContent=(e.plan?"Imagery · "+[...e.plan.places,e.plan.action,...e.plan.events].filter(Boolean).slice(0,4).join(" · "):"Made on device")+(He(e.text,e.plan)?"　✦ Flight enabled":""),h("#story").before(n),h("#story").style="line-height:1.8;text-align:left;margin:18px;font-size:16px",h("details").append(e.text),h("#again").onclick=()=>{var o;(o=window.bublaxyEvent)==null||o.call(window,"dream_replay"),P()},h("aside button").onclick=()=>ze(e);const t=document.createElement("button");t.id="archiveVisit",t.textContent="✧ Visit museum & island",t.onclick=()=>L.click(),h("#story").after(t);const a=document.createElement("button");a.textContent="✧ Explore dream",a.style="margin-top:12px",a.onclick=()=>{const o=A.indexOf(e),r=o%12*Math.PI/6;y={idx:o,yaw:-r,pitch:0,pos:{x:Math.sin(r)*2,y:1.56,z:-Math.cos(r)*2},direct:!0},S()},h("aside").append(document.createElement("br"),a)}function ze(e){const n=document.createElement("canvas");n.width=1080,n.height=1620;const t=n.getContext("2d");t.fillStyle="#081137",t.fillRect(0,0,1080,1620),t.strokeStyle="#e4c38c",t.strokeRect(40,40,1e3,1540),t.textAlign="center",t.fillStyle="#ffe9bb";function a(s,d,l=40){t.font=l+"px serif",t.fillText(s,540,d,900)}a("B U B L A X Y   ·   D R E A M",140,34),a(w(e.title),260,82),t.drawImage($(e),240,290),t.fillStyle=e.hue,a(w(e.color)+"　✦　"+w(e.mood),1030),a("Symbols ·　"+e.symbols,1115),t.fillStyle="#fff0cf";let o="",r=1240;for(const s of ve(e.story))t.measureText(o+s).width>870&&(a(o,r,38),o="",r+=62),o+=s;a(o,r,38),a(e.date+"　 ·　 NO. "+e.id,1500,32);const i=document.createElement("a");i.href=n.toDataURL(),i.download="Dream-"+e.id+".png",i.click()}function le(){const e=A.length;D('<nav><h2>Dream museum</h2><div id="gallery"></div><div id="controls"></div><p></p><button class="gold">✦ Write a dream</button></nav>',"‹ Back",I),h("nav .gold").onclick=P;const n=h("#gallery");if(!e){n.style.height="60px",h("nav p").textContent="Write your first dream to fill a bottle.";return}const t=A.map((i,s)=>{const d=document.createElement("button");return d.append(w(i.title)),d.onclick=()=>s===v?ne(i):a(s-v),n.append(d),d});h("#controls").innerHTML="<button>‹</button>　<span></span>　<button>›</button>";function a(i){v=Math.max(0,Math.min(e-1,v+i)),t.forEach((s,d)=>{var c;const l=d-v;Math.abs(l)<=2&&!s.querySelector("canvas")&&s.prepend($(A[d])),Math.abs(l)>2&&((c=s.querySelector("canvas"))==null||c.remove()),s.style.transform="translate(-50%,-50%) translate3d("+l*Math.min(350,innerWidth*.62)+"px,0,"+-Math.abs(l)*320+"px) rotateY("+-l*26+"deg)",s.style.opacity=Math.abs(l)>2?0:l?.65:1,s.style.zIndex=10-Math.abs(l),s.tabIndex=Math.abs(l)>1?-1:0}),h("#controls span").textContent=v+1+" / "+e,h("#controls button").disabled=!v,h("#controls button:last-child").disabled=v===e-1,h("nav p").textContent=A[v].date+" · Tap a bottle to read"}h("#controls button").onclick=()=>a(-1),h("#controls button:last-child").onclick=()=>a(1);let o,r=!1;n.onpointerdown=i=>{r=!1,o=i.clientX},n.onpointercancel=()=>o=null,n.onpointerup=i=>{o!=null&&Math.abs(i.clientX-o)>36&&(r=!0,a(Math.sign(o-i.clientX))),o=null},n.addEventListener("click",i=>{r&&i.detail&&i.stopPropagation()},!0),a(0)}let F,y;async function S(e=null){D(`<div id="room" class="loading"><canvas tabindex="0" aria-label="Dream library"></canvas>
 <div class="heading">✧　Dream museum　✧<div></div></div>
 <div id="aim">✧</div><div id="stick"><i></i></div>
 <footer><div id="help"></div>
 <button id="prev" aria-label="Previous">‹</button>
 <button id="focusDream"></button>
 <button id="next" aria-label="Next">›</button></footer>
 <button id="add">+ New</button></div>`,"‹ Back",I),document.body.className="exploring";const n=h("#room canvas"),t=h(".heading div");t.textContent="Lighting up…",L.onclick=()=>{y=null,I()};let a;try{({explore:a}=await Se(()=>import("./museum-C2i-THwl.js"),[],import.meta.url))}catch{n.isConnected&&(y=null,le());return}if(n.isConnected){if(t.textContent="",h("#room").classList.remove("loading"),!n.getContext("webgl2",{antialias:!0})){if(e){y=null,P();return}le();return}h("#add").onclick=()=>{y=null,P()},L.onclick=()=>{y=null,I()},F=a(n,e?[e]:A,y,U,O,(o,r)=>{if(e){y=null,P();return}y=r,ne(o),h("details").open=!0},o=>{if(e){y=null,S();return}y=o,S()}),e&&(L.textContent="‹ My museum",h("#add").textContent="Write")}}I();function q(e){const n=document.createElement("span");return n.textContent=e,n.innerHTML}var ce;(ce=window.bublaxyEvent)==null||ce.call(window,"game_ready");function ve(e){const n={"梦里的邮差把平凡的片段送错了地址，意外拼出了一张只属于你的藏宝图。":"A sleepy courier mixed up the letters and made you a treasure map.","潮水把没说完的话带回了岸边。下次退潮，记得看看沙滩上有没有回信。":"The tide carries unfinished words ashore. Look for a reply at low tide.","林间的小径只在你经过时出现。或许有个小小的好奇心，想带你去探路。":"A path appears as you walk. Let curiosity lead the way.","迷宫把出口藏在了暂停键里。下次不妨停下来，看看墙上有没有暗门。":"The maze hides a door. Pause and look again.","你暂时把重力寄存在了月亮上。醒来后，也可以给自己留一点自由。":"You left gravity on the moon. Keep a little freedom when you wake.","记忆偷偷当了一回放映员，把想念的人和地方剪进了同一卷胶片。":"Memory splices familiar faces and places into a single reel.","花瓣记住了你来时的路。穿过朱红的门，听听春天想说什么。":"The petals remember your path. Listen for spring beyond the gate.","灯光在海面画了一个圆。每一次转身，都让你重新看见来处。":"A beam circles the sea and shows you the way home.","白鹿带路，我在神社旁找回了丢失的钥匙，最后交给妹妹。":"A white deer led me to my lost key by the shrine. Then I gave it to my sister.","晚风折起一枚叶子，把还没说完的话寄到下一季。":"The wind folds a leaf and sends your words to another season.","雪地把脚步声藏了起来，窗里的灯还为你亮着。":"Snow softens your steps. A lamp waits in the window.","雪夜的木屋外，公主和猫头鹰在星光下跳舞。":"A princess and an owl danced in the snow.","樱花纷飞，魔法师在神社前遇到了白鹿。":"A wizard met a white deer under cherry blossoms.","小精灵在秋天的枫叶下，风车慢慢转动。":"A fairy watched the windmill under autumn leaves.","水手站在海岸，身后是灯塔和帆船。":"A sailor stood by the lighthouse on the coast.","这里还没有梦瓶，写下第一个梦吧。":"Write your first dream to fill a bottle.","是这场梦的线索。":" is your clue.　"};return e.replace(/^「(.*?)」是这场梦的线索。(.*)$/u,(t,a,o)=>"“"+a+"” is your clue. "+(n[o]||o)).replace(/^「(.*?)」/u,"“$1”")}export{Qe as A,Xe as B,Je as C,pe as D,_e as E,de as F,He as G,Ge as a,Ue as b,Pe as c,Ke as d,me as e,ae as f,ie as g,We as h,re as i,T as j,De as k,he as l,Ie as m,Y as n,fe as o,R as p,qe as q,Ee as r,z as s,w as t,Oe as u,Ne as v,J as w,ge as x,je as y,Ve as z};
