// age | situation | three choices with signed changes to money, joy, health, skill, ties
const scenes =
  `6|搬家那天，纸箱只剩一个空位。你带走什么？/One last space in the moving box. What goes in?|旧相机/Old camera 03020|足球/Football 01401|存钱罐/Piggy bank 40000
6|外婆给你留了一个抽屉。里面藏着什么？/Grandma saved a drawer for you. What's inside?|一摞画册/Sketchbooks 02030|一袋弹珠，叫上邻居/Marbles to share 01203|压岁钱/New Year money 50000
6|放学后，爸妈还没下班。去哪等他们？/Your parents work late. Where do you wait?|图书馆/Library 02040|操场/Playground 02302|帮小卖部数零钱/Count change at the shop 30020
12|暑假很长，零花钱很少。/A long summer with very little pocket money.|跟同桌做校刊/Start a school paper 01043|骑车去看海/Cycle to the sea -15300|摆摊卖冰棍/Sell ice pops 50-102
12|班主任要选一个代表参加区里的比赛。/Your teacher needs a contestant for the district fair.|做个会说话的垃圾桶/Build a talking bin -12050|报名长跑/Run the race 01501|替大家拍纪念照/Take team portraits 22003
12|学校突然停电，全班欢呼。/Power cut! The whole class cheers.|在黑板画连环画/Draw a comic 03032|组织捉迷藏/Organize hide-and-seek 03303|出租手电筒/Rent out flashlights 5000-2
16|凌晨一点，班级群还在讨论最后一道题。/At 1 AM the class chat is stuck on one last problem.|再算一遍/Keep trying 0-2-350|关机睡觉/Switch off and sleep 03500|开语音给大家讲题/Tutor the class 01-234
16|校园乐队缺一个人，离期末考还有七天。/The band needs a member a week before finals.|留校复习/Study 0-1-150|登台，哪怕只会敲三角铁/Play the triangle 050-24|帮忙卖票/Sell tickets 40013
16|你喜欢的人递来一本同学录。/Your crush hands you a yearbook.|写下目标大学/Write your dream college 01040|夹一封信/Slip in a letter 05004|贴上自己小店的二维码/Plug your online store 50-10-2
18|录取通知书到了。表哥也发来一张去深圳的车票。/An admission letter arrives with a ticket to join your cousin in Shenzhen.|读大学/Go to college -61-272|跟表哥做生意/Join your cousin 80-223|带上背包去远方/Take a gap year -57412
18|家里只够支持你做一件事。/Your family can fund one big move.|学一门技术/Learn a trade -41080|进城当学徒/Apprentice in town 60-133|去山村支教/Teach in a village -25325
18|毕业典礼上，校长说世界很大。你想先去哪里？/The principal says the world is vast. First stop?|省城的大学/City university -52070|海边的工厂/Coastal factory 71-321|巡演的大巴/Tour bus -36024
22|第一张工牌挂在胸前。上面印着什么？/Your first work badge. What does it say?|研发部/Research 30-250|销售部/Sales 60-215|创意工作室/Creative studio -15032
22|招聘会快散场了，手里有三张名片。/Three business cards left at the job fair.|实验室/Laboratory 2-1-160|贸易公司/Trading company 71-303|独立杂志/Indie magazine 14033
22|房租明天到期，今天收到三份邀请。/Rent is due tomorrow. Three offers arrive.|软件工程师/Developer 50-340|房产经纪/Broker 70-314|摄影助理/Photo assistant 24023
25|合租的室友要搬走了。/Your flatmate is moving out.|独住，书房终于归我/Keep a private study -63030|搬回家住/Move home 6-1202|邀请朋友合租/Share with friends 03004
25|你第一次拿到年终奖。/Your first annual bonus.|报夜校/Take night classes -30-260|存首付/Save for a home 70000|带爸妈坐飞机/Fly with your parents -45405
25|周末的闹钟响了，手机有三条未读。/Saturday alarm. Three unread messages.|去听行业讲座/Attend a seminar 00043|接个急单/Take a rush job 7-2-300|赴一场久违的约/Meet an old flame -25205
28|朋友想拉你创业。办公室在他家厨房，会议室是阳台。/A friend wants to start up in his kitchen. Meetings on the balcony.|辞职入伙/Go all in -82-443|保住工资/Keep the salary 70-110|只做周末顾问/Advise on weekends 32-224
28|你写的工具一夜爆红，有人愿意收购。/Your little app went viral. Someone wants to buy it.|自己成立公司/Found a company -73-442|卖掉版权/Sell the rights 92000|免费开源/Open source it 04046
28|巷口的老店要转让，老板连猫一起送。/The corner shop is for sale. Cat included.|接手小店/Buy the shop -94-323|继续上班/Stay employed 60110|领养猫，店就算了/Just take the cat -26202
32|一张两人份的车票，目的地由你决定。/A ticket for two. Pick a destination.|去外地谈大单/Pitch a big client 7-1-32-2|回老家看父母/Visit family -24206|去海岛休个长假/Island break -66501
32|亲友群突然安静了，今天是妈妈生日。/The family chat goes quiet. It's Mum's birthday.|转大红包，继续开会/Send cash, keep working 40-12-2|买菜回家做饭/Cook at home -14207|带她去泡温泉/Hot springs -45503
32|婚礼请柬和出差通知撞了日期。/A wedding and a work trip clash.|赶飞机/Take the flight 80-22-4|给老友当证婚人/Toast the couple -15006|两头都去/Do both 43-514
36|公司要用 AI 接管你的工作，请你负责培训它。/Train the AI taking over your job.|教完拿补偿/Take severance 9-2000|转去开发 AI/Build AI 30-370|开课教大家跟 AI 相处/Teach AI etiquette 34024
36|行业洗牌，老板把你叫进办公室。/A shake-up. The boss calls you in.|拿钱离开/Take a payout 81-100|接手最难的项目/Lead the hardest project 4-1-56-1|带团队独立/Spin out a team -33045
36|你被邀请去母校讲成功经验，可你昨晚刚失业。/Your old school wants a success story. You lost your job yesterday.|接下带货广告/Sell sponsored goods 8-100-3|闭关学习/Go back to school -32080|讲一次失败的经验/Talk about failure 05036
41|银行说你可以提前还贷。孩子说你可以早点回家。/The bank wants early repayment. Your kid wants you home early.|多接项目/Work double shifts 9-2-41-3|每天六点离开/Leave at six -25306|换去郊区生活/Move out of town -44512
41|镜子里发现第一根白头发。/Your first grey hair.|拍成短视频接广告/Monetize the moment 62001|和伴侣染一头蓝发/Go blue together -26005|开始晨跑/Start jogging 02700
41|你在医院排队时接到客户电话。/A client calls while you wait at the clinic.|改天再来/Come back later 70-600|请朋友替班/Ask a friend to cover -12304|关机做全面检查/Get a full checkup -41800
48|老家的院子要拆了，门框上还有你小时候的身高。/Your childhood home faces demolition. Your height marks are still there.|签字拿钱/Take the money 9-300-2|拆下门框带回家/Save the doorframe -14004|拍一部纪录片/Film a documentary -35053
48|小学同学群里有人发了一张模糊的合影。/A blurry school photo appears in the group chat.|顺手发名片/Send a business card 50-10-1|组织聚会/Plan a reunion -25006|修复旧照片/Restore the photo 04042
48|一位年轻人问你，怎样才能少走弯路？/A young colleague asks for a shortcut.|推荐付费课程/Sell a course 6-100-2|做他的导师/Become a mentor 03-136|约他一起去爬山/Hike together -14502
55|新来的主管比你小了整整一轮。/Your new boss is twelve years younger.|再拼一次晋升/Push for promotion 9-2-44-1|改成每周工作三天/Work three days a week -45403|开一家社区书店/Open a bookshop -75035
55|体检报告和猎头邮件同时到达。/A health report and a job offer arrive together.|接受外派/Relocate for work 90-42-3|开始游泳/Take up swimming -23701|做独立顾问/Consult independently 33033
55|一笔定期存款到期了。/Your savings mature.|继续存钱/Keep saving 70000|买辆房车/Buy a camper -86404|资助学生/Fund a scholarship -65026
62|退休第一天，早上六点自然醒了。/First day retired. Wide awake at six.|回去返聘/Go back part time 60-220|去公园练拳/Try tai chi 03603|写回忆录/Write a memoir 05051
62|老年大学报名，只剩三个名额。/Three spots left in community college.|直播卖货/Live selling 61-101|广场舞/Dance 04505|天文学/Astronomy -15050
62|邻居请你帮忙照顾一周的狗。/The neighbour needs a dog sitter.|开宠物寄养店/Board pets for pay 52-102|每天遛三遍/Walk three times daily 04503|给狗画肖像/Paint dog portraits -14042
70|孙辈说你的表情包过时了。/The kids say your memes are ancient.|成立银发自媒体/Launch a senior channel 43-123|让他们教你/Learn from them 04125|继续发开花的早安图/Keep sending flowers 05200
70|院子里那棵树今年结了好多果子。/A bumper crop on your old tree.|上网卖果酱/Sell jam online 52020|挨家挨户送/Share with neighbours 03206|树下搭个吊床/Put up a hammock -15300
70|电梯里有人认出你，说是你年轻时的粉丝。/Someone in the lift remembers your glory days.|签名收费/Charge for autographs 5-100-2|请他喝茶/Invite them for tea -15005|笑着走楼梯回家/Smile and take the stairs 03500
78|整理抽屉时，翻出一封写给未来的信。/A letter to your future self turns up.|给下一代留一封/Write to the next generation 03025|寄给失联的老朋友/Mail an old friend 05006|折成纸飞机放飞/Fold a paper plane 06300
78|最后一本相册还差一张照片。/One empty space in the last album.|拍下毕生作品/Photograph your life's work 04041|拍一张全家福/Gather the family 05005|拍窗外的日落/Capture the sunset 06300
78|小区征集一句话，刻在新长椅上。/The park needs words for a new bench.|好奇心没有退休年龄/Curiosity never retires 04040|坐近一点，听你说说/Come closer, tell me more 04006|今天也值得晒太阳/Enjoy the sun today 05400`
    .split("\n")
    .map((s) => s.split("|"));
const names = "财富/Money|幸福/Joy|健康/Health|学识/Skill|人缘/Bonds".split(
  "|",
);
const talents =
  "理财高手/Saver|乐天派/Optimist|铁人/Iron lungs|神童/Prodigy|万人迷/Charmer|点石成金/Midas|笑口常开/Joker|耐力王/Runner|书虫/Bookworm|热心肠/Helper|继承人/Heir|松弛感/Zen|运动健将/Athlete|过目不忘/Recall|社交达人/Connector|商业鬼才/Trader|浪漫主义/Romantic|养生专家/Wellness|研究狂/Scholar|天生领袖/Leader|精打细算/Thrifty|开心果/Sunshine|早睡达人/Early bird|自学成才/Self-taught|好邻居/Neighbour|金饭碗/Job security|幽默感/Wit|长寿基因/Longevity|好奇心/Curiosity|人脉王/Networker|创业家/Founder|知足常乐/Contentment|健身狂/Fitness fan|发明家/Inventor|老好人/Kind soul|财运亨通/Fortune|大器晚成/Late bloom|越老越强/Second wind|终身学习/Lifelong learner|忘年交/Old soul".split(
    "|",
  );
const echoes = [
  "多年后，你还在用童年的画面讲故事。/Childhood images still feed your stories.|你在操场认识的人拉你进了球队。/Playground friends recruit you.|第一笔积蓄成了你的应急金。/Early savings become a safety net.",
  "老师保存的作品帮你拿到了推荐信。/Your teacher writes a reference.|同伴至今记得那个夏天。/Your friends still talk about that summer.|当年的小买卖让你学会了谈价。/Your first deal taught you to negotiate.",
  "那晚学会的方法，今天派上了用场。/That late lesson pays off.|你学会了为喜欢的事留时间。/You make time for what you love.|老同学成了你的第一批顾客。/Classmates become your first customers.",
  "当年的学习让你跨过招聘门槛。/Your training gets you through screening.|早几年上班，攒出了第一桶金。/Starting early earns a nest egg.|远方结交的朋友寄来了邀请函。/Friends from afar invite you back.",
  "技术积累换来专利费。/Your technical experience earns royalties.|老客户带来了新订单。/A client sends new orders.|你的作品被印上城市明信片。/Your work appears on postcards.",
  "独立学习终于有了回报。/Private study pays off.|省下的钱救了一次急。/Savings cover an emergency.|身边有人记得你的生日。/Someone remembers your birthday.",
  "你创办的生意终于有了回头客。/Your venture wins repeat customers.|稳定的收入帮你渡过淡季。/Steady income gets you through a slow season.|留给自己的时间慢慢有了回报。/Time for yourself starts to pay off.",
  "客户记得你当年的那次奔波。/Your client remembers your effort.|一家人还在聊那次相聚。/The reunion still comes up at dinner.|短暂的喘息让你重新有了精神。/A break restores your energy.",
  "手头的现金帮你抓住一次低价转让。/Cash lets you seize a bargain.|新技术成了你的护城河。/New skills protect your job.|同行开始主动找你合作。/Peers seek you out.",
  "加班费到账，腰也开始抗议。/Overtime pays. Your back protests.|有人愿意陪你去医院排队。/Someone waits with you at the clinic.|身体记住了你做的改变。/Your body rewards the change.",
  "那笔收入还在生利息。/That money still earns interest.|有人把你当年说过的话写进了书里。/Someone quotes you in a book.|旧日的兴趣找到了新观众。/An old passion finds an audience.",
  "账上的数字成了退休底气。/Your balance makes retirement easier.|你又能一口气爬六层楼了。/You can climb six flights again.|后来有个年轻人专程来感谢你。/A young visitor comes to thank you.",
  "养老金之外又有了收入。/Extra income supplements your pension.|你认识了一群每天见面的朋友。/You now meet friends every day.|你第一次收到陌生人的读者来信。/Your first fan letter arrives.",
  "第一次有人用手机给你打赏。/Your first digital tip arrives.|门口多了几双常来的拖鞋。/More slippers for regular visitors.|悠闲的午后成了习惯。/Slow afternoons become a habit.",
].map((x) => x.split("|"));
const bonuses = [
  "00040 00303 50000",
  "00050 03003 50000",
  "00040 04000 30002",
  "50030 70000 03004",
  "60000 50002 04003",
  "00050 50000 04003",
  "90000 60000 04300",
  "60000 04004 03500",
  "60000 40040 30005",
  "70-400 03005 00600",
  "50000 04004 03004",
  "60000 00600 03005",
  "50000 00205 05010",
  "40000 03005 04300",
];
const surprises =
  `你随手发的猫照赚了第一笔稿费。/A cat photo earns royalties.|40000
自行车丢了，走路一个月倒是睡得更好了。/Bike stolen. Walking helps you sleep.|-20300
你在雨天借出一把伞，收回两把。/You lend one umbrella and get two back.|02002
你抢到一个大红包，是群主发错了。/A generous gift. Wrong group chat.|0-1000
路边旧书里有一张写满批注的地图。/A used book hides an annotated map.|01030
牙医说你该少吃糖，钱包也同意。/Your dentist and wallet agree on less sugar.|-30200
小区停电，你第一次看清银河。/A blackout reveals the Milky Way.|03000
老同学借走的钱终于到账，备注是「忘了」。/A debt repaid. Memo reads “Forgot.”|30001
连续下雨，晒在阳台的衣服又洗了三遍。/Rain washes your laundry three more times.|0-2000
隔壁装修，你被迫成为早起冠军。/Renovations next door make you an early bird.|0-1-200
社区义卖，你的手作第一个售罄。/Your crafts sell out first at the fair.|21002
你帮人修好了打印机，从此拥有终身售后工作。/You fix a printer and earn a lifetime support job.|00-123
公交坐过站，发现一家绝好的面馆。/You miss your stop and discover perfect noodles.|02000
手机碎屏，意外戒掉了睡前刷视频。/A broken screen cures midnight scrolling.|-20300
你在公园捡到一枚来自明年的硬币。/A coin in the park bears next year's date.|03020`
    .split("\n")
    .map((x) => x.split("|"));
const jobs =
  "工程师/Engineer|研究员/Researcher|开发者/Developer|销售经理/Sales manager|贸易商/Trader|经纪人/Broker|设计师/Designer|编辑/Editor|摄影师/Photographer|创始人/Founder|软件老板/App owner|店主/Shopkeeper|讲师/Lecturer|顾问/Consultant|作家/Writer".split(
    "|",
  );
const titles =
  "另一扇门/The other door|百岁来信/Century letter|白手起家/Self-made|家有灯火/Home lights|人间锦鲤/Lucky star|一代宗师/Master|自在如风/Free spirit|老当益壮/Still strong|朋友遍天下/Friends everywhere|金色年华/Golden years|心有余晖/Afterglow|街角传奇/Local legend|纸上春秋/Ink and time|技术先锋/Pioneer|商海浮沉/Tides of trade|创造之手/Maker|退而不休/Encore|满园桃李/Mentor|山海之间/Far horizons|平凡之光/Everyday light".split(
    "|",
  );
const vec = (s) => s.match(/-?\d/g).map(Number);
const ages = scenes.filter((_, i) => i % 3 === 0).map((r) => +r[0]);
function rand(seed, i) {
  let x = (seed + Math.imul(i + 1, 0x9e3779b9)) | 0;
  x = Math.imul(x ^ (x >>> 16), 0x21f0aaad);
  x = Math.imul(x ^ (x >>> 15), 0x735a2d97);
  return ((x ^ (x >>> 15)) >>> 0) / 4294967296;
}
function talent(t, i) {
  const phase = Math.floor(t / 5);
  return (
    [10, 7, 5, 4, 3, 2, 1, 0][phase] * (i === -1) +
    (i >= 0 &&
    [
      false,
      i === 3,
      i === 6,
      i === 9,
      i % 5 === 0,
      i % 4 === 0,
      i % 3 === 0,
      i >= 9,
    ][phase]
      ? [0, 5, 8, 10, 4, 4, 4, 4][phase]
      : 0)
  );
}
function run(g, path) {
  const r = (i) => rand(g.seed, i),
    variant = (i) => Math.floor(r(i) * 3);
  const stats = [10, 34, 65, 8, 15].map((x, j) => x + g.points[j] * 2);
  function boost(i) {
    for (const t of g.cards) stats[t % 5] += talent(t, i);
  }
  boost(-1);
  let failed = false,
    job,
    rows = [],
    start = stats.slice(),
    end,
    life;
  const deck = surprises
    .slice(0, 14)
    .sort(
      (a, b) => r(90 + surprises.indexOf(a)) - r(90 + surprises.indexOf(b)),
    );
  function add(s) {
    vec(s).forEach((x, j) => (stats[j] += x));
  }
  for (let i = 0; i <= path.length && i < 15; i++) {
    let c = path[i],
      v = variant(i),
      scene = scenes[i * 3 + v],
      before = stats.slice(),
      notes = [];
    const link = g.rules === 2 && linked[i] ? chapter(i, path, failed) : null;
    if (link) scene = link.scene;
    const combo = g.rules === 2 && i === 5 ? affinity(g.cards) : null;
    if (combo) {
      const effects = ["60-213", "-26102", "-12401", "-22-160", "-13016"];
      scene = [
        ...scene,
        "✦ " + combo + " " + effects[Math.min(...g.cards.map((t) => t % 5))],
      ];
    }
    const source = link?.source;
    if (c === undefined) return { stats, rows, scene, start, job, source };
    if (!Number.isInteger(c) || c < 0 || !scene[c + 2])
      throw Error("Invalid decision");
    notes.push([
      -1,
      link
        ? link.answers[c]
        : c === 3
          ? "你们的第一笔经费来自一场旧物义卖。/A jumble sale funds your first project."
          : replies[i * 3 + v][c],
    ]);
    add(scene[c + 2].split(" ").pop());
    boost(i);
    if (i === 4) job = c * 3 + v;
    if (i === 6 && !c) job = 9 + v;
    if (i === 8 && c === 2) job = 12;
    if (link && i === 10 && c === 0) job = 13;
    if (i === 11 && c === 2 && v === 1) job = 13;
    if (i === 12 && c === 2 && (link || !v)) job = 14;
    // Resolve old decisions three stops later. Final choices echo at the next stop.
    for (const k of [i - 3, ...(i === 7 ? [6] : i === 14 ? [12, 13] : [])]) {
      if (k < 0 || (k === 6 && i !== 7)) continue;
      const a = path[k];
      if (g.rules === 2 && [8, 10, 12].includes(k)) {
        if (k === 12)
          notes.push([
            62,
            [
              "最后一张工资单背面，写满了同事的祝福。/Your last payslip is covered in good wishes.",
              "那张合影里，已经有了三代人。/Three generations in one reunion photo.",
              "邮差送来第一个陌生读者的手写信。/A handwritten letter from a reader arrives.",
            ][a],
          ]);
        continue;
      }
      if (k === 5 && a === 3) {
        notes.push([
          25,
          "你们的小项目收到第一笔续约金。/The first renewal arrives for your side project.",
        ]);
        add("43002");
        continue;
      }
      let note = echoes[k][a],
        gain = bonuses[k].split(" ")[a];
      if (k === 6 && !a) {
        const score = stats[3] + stats[4] + r(55) * 45;
        if (score < 79) {
          failed = true;
          note =
            "订单没续上，你关了店，用了两年还债。/Orders dry up. Two years paying debts.";
          gain = "-9-5-102";
          job = path[4] * 3 + variant(4);
        } else if (score > 106) {
          note =
            "老顾客带来一笔大单，你开了第二家分店。/A referral funds a second location.";
          gain = "94003";
          stats[0] += 14;
        }
      }
      notes.push([ages[k], note]);
      add(gain);
    }
    if (g.rules === 2 && [10, 12, 14].includes(i)) {
      const friend = companionEffect(path, failed, i, c);
      notes.push([28, friend.text]);
      add(friend.gain);
      if (friend.resonates) {
        add("02001");
        notes.push([0, "默契 · 幸福 +2，人缘 +1/In sync · Joy +2, Bonds +1"]);
      }
    }
    if (i % 2 === 1) {
      const event = deck[i >> 1];
      notes.push([0, event[0]]);
      add(event[1]);
    }
    if (i === 13 && r(42) < 0.08) notes.push([0, surprises[14][0]]);
    if (i === 14 && path[3] === 2 && path[6] === 2 && c === 2)
      notes.push([
        0,
        "纸页背面印着你另一生的指纹。/On the back, fingerprints from your other life.",
      ]);
    // Time passes between scenes. Daily demands offset cumulative gains.
    stats[1] -= i < 4 ? 1 : 2;
    stats[4] -= i < 4 ? 0 : 1;
    stats[2] -= i < 8 ? 0 : 3;
    stats.forEach(
      (n, j) => (stats[j] = Math.max(0, Math.min(j === 0 ? 999 : 100, n))),
    );
    rows.push({
      scene,
      source,
      c,
      notes,
      stats: stats.slice(),
      delta: stats.map((x, j) => x - before[j]),
    });
  }
  if (path.length === 15) {
    const [m, h, b, s, f] = stats;
    life = 79 + Math.floor((b - 30) * 0.29 + r(65) * 5);
    life = Math.max(79, life);
    end = [
      path[3] === 2 && path[6] === 2 && path[14] === 2,
      life >= 100,
      m >= 90 && start[0] <= 18,
      g.rules === 2 ? f >= 86 && h >= 82 : f >= 80 && h >= 78,
      h >= 93,
      s >= 81,
      h >= 76 && m < 67,
      b >= 83,
      f >= 78,
      m >= 100,
      h >= 86,
      job >= 9 && job <= 11,
      job === 14,
      job < 3 && s >= 60,
      job >= 3 && job < 6 && m >= 65,
      job >= 6 && job < 9 && h >= 70,
      job === 13,
      job === 12,
      path[3] === 2,
      true,
    ].findIndex(Boolean);
  }
  return { rows, stats, start, end, life, job };
}
// Immediate consequences in the same order as the choices.
const replies =
  `第一卷胶卷全是爸妈的背影。/Your first roll is all photos of your parents walking ahead.|新家的墙上多了一个球印。/A ball print christens the new wall.|搬家路上，箱子响了一路。/The box jingles all the way.
你给每个人都画了两颗虎牙。/You draw everyone with fangs.|你输了弹珠，赢了三个朋友。/You lose the marbles and win three friends.|你给抽屉上了两把锁。/Two locks on one drawer.
管理员替你留了靠窗的座位。/The librarian saves you a window seat.|回家时膝盖上多了块创可贴。/You go home with a bandaged knee.|老板给你的工资是一根烤肠。/Your pay is a sausage.
创刊号印了六份，爸妈各买三份。/Six copies sold. Three to each parent.|海比课本里的蓝得多。/Bluer than any textbook.|最后两根融化前被你抢救进了嘴里。/You save the last two from melting by eating them.
它只会说「别扔了」。/It only says “Stop littering.”|冲线时鞋带已经散了。/You cross the line with untied laces.|合照里唯一缺席的人是你。/You're missing from the group picture.
来电时，老师也在等结局。/Even the teacher wants the next panel.|最后一个同学藏到了上课。/One kid hides until class.|班主任成了你的最大客户。/Your teacher rents the most.
答案是零。睡眠时间也是。/Answer zero. Sleep also zero.|第二天，老师说这题超纲了。/It wasn't even on the syllabus.|讲到最后，只有暗恋的人还在线。/Only your crush stays online.
你听着楼下的鼓声背完了单词。/You learn vocabulary to the beat downstairs.|一共敲了三下，掌声比歌还长。/Three notes. Applause longer than the song.|你第一次在一张表里算清了盈亏。/Your first profit and loss sheet.
对方在旁边写了「我也是」。/They add “Me too.”|第二天你的桌上也多了封信。/A reply awaits on your desk.|对方下单一支笔，要求当面交付。/They order a pen. In-person delivery only.
宿舍六个人，五种口音。/Six roommates. Five accents.|表哥把仓库钥匙交给了你。/Your cousin hands you the warehouse keys.|第一晚就在车站睡过了头。/You oversleep at the station.
你第一次修好了家里的旧电扇。/The old family fan works again.|师傅说先学会听机器的声音。/Your mentor teaches you to listen to machines.|第一个学生教你认了十二种鸟。/Your first student teaches you twelve bird calls.
你成了家里第一个大学生。/First in the family at university.|夜班结束，海上刚好日出。/Sunrise at sea after the night shift.|第一场演出观众比演员少。/More performers than spectators.
第一项研究是怎么开打印机。/Your first study concerns the printer switch.|第一单是卖给自己的。/Your first customer is you.|你给客户做了十八版初稿。/Eighteen first drafts for one client.
实验失败，记录却被导师表扬。/Failed test. Excellent notes.|你学会了用三种语言催款。/You learn to chase invoices in three languages.|第一次看到自己的名字印在纸上。/Your first printed byline.
上线第一天，修复了自己写的漏洞。/First launch. First bug fix.|你记住了半座城的户型。/You memorize half the city's floor plans.|你扛了三个月灯架才摸到快门。/Three months carrying lights before your first shot.
书桌到货，钱包空了。/Desk delivered. Wallet empty.|省了房租，多了晚归门禁。/No rent. New curfew.|冰箱开始有两种口味的牛奶。/Two kinds of milk in the fridge.
下班的地铁成了自习室。/Your train becomes a study hall.|你给存款账户取名叫客厅。/You name the account Living Room.|妈妈拍了一百张云。/Mum takes a hundred photos of clouds.
散场时，你拿到了讲师的邮箱。/You get the speaker's email.|交稿那一刻，周一也到了。/Deadline met. Monday arrives.|你们聊到店员把椅子搬上桌。/You talk until the chairs go up.
冰箱贴上了第一张营业执照。/A business licence goes on the fridge.|你按时领到奖金，请朋友吃了顿饭。/You buy dinner with the bonus.|周日的阳台上多了一张折叠椅。/A folding chair joins the balcony.
你从写代码改成了写工资单。/You now write paychecks too.|尾款到账，你卸载了自己的软件。/Final payment in. App uninstalled.|凌晨有人从地球另一端提交了更新。/A stranger overseas ships a fix.
开张第一天，猫比你先有了粉丝。/The cat gets fans before you do.|每天上班还是绕路看猫。/You detour past the cat before work.|猫占了床，你分到了沙发。/The cat gets the bed. You get the sofa.
签字那支笔被你带回了家。/You keep the pen from the signing.|爸妈把两张车票压在玻璃下。/Your parents frame the tickets.|三天没有打开工作群。/Three days without work chat.
会议结束时，蛋糕已经切完。/The cake is gone by meeting's end.|妈妈说咸，还是吃了两碗。/Mum calls it salty and takes seconds.|她把腕带留作纪念。/She keeps the wristband.
你在登机口录完祝福视频。/You record a toast at the gate.|念到一半，你先哭了。/You cry halfway through the toast.|西装里还揣着登机牌。/A boarding pass in your suit.
AI 学会的第一句话是「收到」。/The AI learns to say “On it.”|模型最擅长的是模仿你叹气。/It perfectly imitates your sigh.|第一排坐满了你的前同事。/Former colleagues fill the front row.
你第一次在工作日看了午场电影。/Your first weekday matinee.|办公桌下多了张折叠床。/A folding bed under your desk.|会议室设在楼下面馆。/Meetings at the noodle shop.
评论区都在问链接。/Everyone asks for the link.|你的学生证又能买半价票了。/Student discounts again.|讲完后，全场站起来鼓掌。/The room rises to applaud.
房贷少了一截，睡眠也少了一截。/Smaller mortgage. Shorter nights.|你终于知道小区的晚霞是什么颜色。/You finally see the sunset at home.|窗外的喇叭变成了鸟叫。/Birdsong replaces traffic.
视频爆了，广告却是卖假发的。/Viral clip. Wig sponsor.|你们成了菜市场最亮眼的一对。/Brightest couple at the market.|第一个月只跑赢了遛狗的邻居。/Only the dog walker is slower.
合同签完，挂号也过期了。/Deal signed. Appointment missed.|朋友还替你带了早饭。/Your friend brings breakfast too.|医生给你开了一张散步处方。/A prescription for walks.
到账短信只有一行。/One line to confirm the transfer.|新家多了一把木头做的尺。/A wooden ruler for the new home.|片尾是风吹过空院的声音。/Wind in the empty yard over the credits.
群里再次陷入沉默。/The group falls silent again.|三十年了，你们还坐老位置。/Same seats after thirty years.|终于看清了后排偷偷比耶的人。/You spot a secret peace sign.
他领了优惠券，没下单。/Coupon claimed. No sale.|你也开始重新整理自己的笔记。/You revisit your own notes.|山顶上，你们都忘了那个问题。/At the summit you forget the question.
新名片终于印上了总监两个字。/Director on the new cards.|星期四成了小周末。/Thursday starts your weekend.|第一张借书证发给了自己。/You issue yourself card number one.
行李箱又成了半个家。/Back to living out of a suitcase.|从害怕呛水到游完第一个来回。/Your first full lap.|你自己定了个规矩，周末不接电话。/Your own rule. No weekend calls.
你记得利率，忘了密码。/You remember the rate but forget the password.|第一个目的地是附近的停车场。/First destination, a nearby car park.|信箱里多了几张手写明信片。/Handwritten postcards arrive.
工号没变，午休变长了。/Same badge. Longer lunches.|老师比你大二十岁，腿抬得比你高。/Your teacher is twenty years older and twice as limber.|写到小学就用了两万字。/Twenty thousand words by primary school.
第一场直播，家里人买光了货。/Family buys out your first stream.|你被推举为音响管理员。/You are elected speaker operator.|你终于知道了儿时那颗星的名字。/A name for your childhood star.
沙发从此换成了防水的。/Waterproof sofa from now on.|狗先累了。/The dog tires first.|邻居把画挂在了客厅中央。/Pride of place in the neighbour's lounge.
第一条视频教人如何使用表情包。/Your first tutorial covers memes.|你们有了第一个共同的群聊。/Your first shared group chat.|每天早晨都有老朋友回复。/Old friends reply every morning.
快递员成了熟人。/The courier knows you by name.|家里陆续收到七种回礼。/Seven different gifts in return.|你发现午睡不用定闹钟了。/No alarm needed for naps.
对方说没带现金，电梯刚好到了。/No cash. The lift doors open.|茶凉了两次，往事还没说完。/Two cold pots of tea and still more stories.|走到三楼，你决定歇一会儿。/You pause on the third floor.
你在信封上写了「迷路时拆」。/You write “Open when lost.”|回信说，号码一直没换。/Same number all these years.|风把它带过了院墙。/It sails over the wall.
翻到最后一页，你笑了。/You smile on the last page.|定时器响了，大家还没站好。/The timer beats everyone into position.|这一次你没有加滤镜。/No filter this time.
有人坐在那里读完了第一本书。/Someone finishes a first book there.|两位陌生人聊到了天黑。/Two strangers talk until dark.|午后的阳光恰好落在那几个字上。/Afternoon light falls on the words.`
    .split("\n")
    .map((s) => s.split("|"));

// Rules 2. At each linked crossroads both worlds offer identical actions.
// The people, costs and consequences depend on the preceding decision.
const pairNames = [
  "合伙人/Partners",
  "热爱变现/Passion project",
  "长跑计划/Endurance",
  "专利搭档/Patent team",
  "街坊众筹/Crowdfunding",
  "快乐研究室/Joy lab",
  "流动剧团/Touring troupe",
  "故事电台/Story radio",
  "朋友餐桌/Supper club",
  "运动社团/Sports club",
  "山野考察/Field work",
  "公益接力/Relay",
  "发明工坊/Workshop",
  "师友计划/Mentorship",
  "社区客厅/Common room",
];
function affinity(cards) {
  if (cards.length < 2) return;
  const [a, b] = cards.map((t) => t % 5).sort((x, y) => x - y);
  return pairNames[a * 5 - (a * (a - 1)) / 2 + b - a];
}
const linked = {
  8: {
    source: 6,
    actions:
      "收下预付款/Take the advance|亲自做原型/Build a prototype|把项目交给新人/Let a newcomer lead",
    variants: [
      "第一位老客户带来一份独家合同，要把你当年的产品做成全国版。/Your first customer offers an exclusive national deal.|90-40-2 全国铺货，你却失去了定价权。/Nationwide reach costs you pricing power.|-42-460 你把旧产品拆了，留下最受欢迎的功能。/You rebuild around one beloved feature.|-24025 实习生把项目带进了第一百家门店。/An intern wins your hundredth outlet.",
      "当年留下的同事找到你。部门要拆分，他想带走你们的内部工具。/An old colleague wants to spin out your team's tools.|70-10-1 你签了授权，工位第一次空了下来。/You license the tools and clear your desk.|-31-270 你把十年的工作简化成了一个按钮。/Ten years of work become one button.|03036 新人把你写的说明书当成第一本教材。/Your manual becomes a recruit's first textbook.",
      "周末认识的邻居带来一个点子，想给独居老人做一键求助器。/A neighbour proposes a one-button call for help for seniors.|61-100 第一批机器印上了赞助商的名字。/The first batch bears a sponsor's logo.|-53160 你把按钮放大到手掌那么大。/You make the button palm-sized.|-15017 年轻志愿者挨家挨户试用了设备。/Young volunteers test devices door to door.",
      "当年的生意倒了，曾经催债最凶的供货商却拿着一份新项目来找你。/Your toughest creditor offers a fresh start after the collapse.|80-200 这回你先把账期写在合同第一页。/This time payment terms come first.|-32-260 旧仓库又亮了一夜的灯。/The old warehouse glows all night.|-13026 你把踩过的坑写给新人，足足六页。/Six pages of mistakes for a new team.",
    ],
  },
  10: {
    source: 8,
    actions:
      "接受收购/Accept a buyout|留下来守住它/Stay and protect it|交给社区/Hand it to the community",
    variants: [
      "出资方要撤走。靠预付款建起来的团队，还能撑三个月。/Your backer is leaving. The advance covers three more months.|9-300-2 团队散了，最后一笔款准时到账。/The team splits. The last cheque arrives on time.|-93-304 你卖了车，保住了十二个岗位。/You sell your car to save twelve jobs.|-43016 图书馆接管了项目，周六免费开放。/The library opens the project on Saturdays.",
      "当年的原型机还在运转。买家想连你手绘的图纸一起买下。/The prototype still runs. A buyer wants your sketches too.|91-100 你只留下了第一颗拧坏的螺丝。/You keep the first stripped screw.|-54-240 你给机器换上了第三代零件。/You fit third-generation parts.|-15044 公开图纸后，修理铺多了十几位小徒弟。/Open plans attract a dozen apprentices.",
      "你带过的新人回来了。他们攒够了钱，想接手整个项目。/Your former trainees return with enough money to take over.|73003 你签字时，年轻人郑重叫了声老师。/They call you teacher as you sign.|-42035 每周三，你们一起给新人上课。/You teach the next class together.|-26017 他们把第一间教室用你的名字命名。/The first classroom bears your name.",
    ],
  },
  12: {
    source: 10,
    actions:
      "签一份返聘合同/Return on contract|办一场重聚/Host a reunion|写下这段往事/Write the story",
    variants: [
      "收购方换了三次名字，今天寄来退休纪念邀请函，称你为「前任前任」。/After three name changes the buyer invites its “ex-ex-owner” back.|80-200 你第一次按小时向老东家收费。/You bill the new owners by the hour.|-35005 老同事带来了没舍得扔的工牌。/Old colleagues bring faded badges.|04030 书名就叫《卖掉以后》。/Your title is After the Sale.",
      "你守了十四年的项目，终于能在没有你的时候运转。/After fourteen years your project can run without you.|52-102 每周只去一天，大家还是给你留了茶杯。/One day a week. Your mug stays.|-25006 退休宴变成了一场热闹的交接仪式。/Dinner becomes a joyful handover.|03050 你的笔记成了接班人的工具书。/Your notes become a successor's field guide.",
      "社区活动室搬家，墙里掉出一张你签过字的旧捐赠单。/A renovation uncovers your old donation receipt.|43002 社区请你回来做顾问。/The community hires you as an adviser.|-16007 当年的孩子带着自己的孩子来了。/The children return with their children.|05033 手写的小册子被借走了一百次。/Your booklet is borrowed a hundred times.",
    ],
  },
};
function chapter(i, path, failed) {
  const item = linked[i],
    index = i === 8 && failed ? 3 : path[item.source];
  const [question, ...effects] = item.variants[index].split("|");
  const actions = item.actions
    .split("|")
    .map((label, j) => label + " " + effects[j].split(" ")[0]);
  return {
    scene: [String(ages[i]), question, ...actions],
    answers: effects.map((s) => s.slice(s.indexOf(" ") + 1)),
    source: ages[item.source],
  };
}

// A person from the original fork comes back even if later choices are identical.
const companions = [
  [
    "第一位客户把当年的收据摆在桌上，说他想再下一单。/Your first customer brings the original receipt and asks for another order.",
    "纪念册第一页是老顾客寄来的照片，产品已经用到掉漆。/The first page shows a loyal customer's paint-worn purchase.",
    "门铃响了。那位顾客的女儿来问，这件老东西还能修吗？/Your customer's daughter asks if you can still fix the old thing.",
  ],
  [
    "老同事递来一本账本，圈出每一笔不该花的钱。/Your colleague circles every unnecessary expense in the ledger.",
    "原来的部门早没了，老同事却还记得你的分机号。/The department is gone. A colleague remembers your extension.",
    "曾经坐在隔壁的人寄来一张拼好的办公桌模型。/Your old deskmate sends a miniature of your shared desk.",
  ],
  [
    "邻居带着三十户人的手写意见来了，纸边沾着葱花。/A neighbour brings thirty handwritten reviews with a trace of scallion.",
    "社区把第一台求助器挂在入口，上面贴着一颗红心。/The first emergency button hangs by the entrance with a red heart.",
    "隔壁的小孩按响了求助器。他的紧急情况是不会做分数题。/A child presses the help button. The emergency is fractions.",
  ],
  [
    "当年追债的供货商主动把付款期限延了半年。/Your old creditor offers six more months to pay.",
    "供货商退休了。他把第一次催款的信折成了纸鹤。/Your supplier retires and folds the first overdue notice into a crane.",
    "那只纸鹤还在。翅膀内侧有行小字，写着「谢谢你没躲」。/Inside the paper crane you find a note. Thanks for facing me.",
  ],
];
function companionEffect(path, failed, i, c) {
  const who = failed ? 3 : path[6],
    step = [10, 12, 14].indexOf(i);
  const gains = [
    ["50000", "02002", "03000"],
    ["30020", "01004", "02010"],
    ["00015", "04002", "01004"],
    ["60000", "02003", "04000"],
  ];
  return {
    text: companions[who][step],
    gain: gains[who][step],
    resonates: c === [0, 1, 2, 1][who],
  };
}
function drawCards(seed) {
  return talents
    .map((_, i) => i)
    .sort((a, b) => priority(a) - priority(b))
    .slice(0, 10);
  function priority(i) {
    return rand(seed, 150 + i) * (i >= 35 ? 2.2 : i >= 25 ? 1.4 : 1);
  }
}
const en = document.documentElement.lang === "en",
  L = (x) => x.split("/")[+en],
  age = (n) => (en ? "Age " + n : n + " 岁");
const key = "life-reboot.v1";
let db = { count: 0, history: [], unlocked: [], badges: [], mute: false },
  temp = false,
  raw;
try {
  raw = localStorage.getItem(key);
  if (raw) {
    const data = JSON.parse(raw);
    if (
      !Array.isArray(data.history) ||
      !Array.isArray(data.badges) ||
      !Array.isArray(data.unlocked) ||
      !Number.isInteger(data.count)
    )
      throw Error();
    const ids = (v, max) =>
      Array.isArray(v) &&
      v.every((n) => Number.isInteger(n) && n >= 0 && n < max);
    if (!ids(data.badges, 30) || data.count < 0) throw Error();
    for (const g of [
      ...data.history,
      ...(data.active == null ? [] : [data.active]),
    ]) {
      const active = g === data.active;
      if (
        !Number.isInteger(g.seed) ||
        ![undefined, 2].includes(g.rules) ||
        !ids(g.deck, 40) ||
        new Set(g.deck).size !== 10 ||
        g.deck.length !== 10 ||
        !ids(g.cards, 40) ||
        g.cards.length > 3 ||
        new Set(g.cards).size !== g.cards.length ||
        g.cards.some((t) => !g.deck.includes(t)) ||
        !ids(g.points, 11) ||
        g.points.length !== 5 ||
        !ids(g.path, 4) ||
        g.path.length > (active ? 14 : 15) ||
        (!active &&
          (g.path.length !== 15 ||
            !Number.isInteger(g.id) ||
            !ids(g.earned, 30)))
      )
        throw Error();
      if (active && ![0, 1, 2].includes(g.stage))
        g.stage = g.path.length ? 2 : g.cards.length === 3 ? 1 : 0;
      const total = g.points.reduce((a, b) => a + b, 0);
      if (
        total > 20 ||
        ((!active || g.stage > 0) && g.cards.length !== 3) ||
        (active && g.stage < 2 && g.path.length) ||
        ((!active || g.stage === 2) && total !== 20)
      )
        throw Error();
      if (g.base != null) {
        if (
          !ids(g.base, 4) ||
          g.base.length > 15 ||
          !Number.isInteger(g.fork) ||
          g.fork < 0 ||
          g.fork >= Math.min(g.path.length, g.base.length)
        )
          throw Error();
        run(g, g.base);
      }
      run(g, g.path);
    }
    if(data.firstSteps && !Array.isArray(data.firstSteps)) throw Error();
    db = data;
  }
} catch {
  temp = true;
}
const app = document.querySelector("main");
let timer,
  ctx,
  actions = [],
  view,
  lockedUntil = 0;
function toast(s) {
  clearTimeout(timer);
  document.querySelector("output").textContent = s;
  timer = setTimeout(
    () => (document.querySelector("output").textContent = ""),
    2800,
  );
}
function save() {
  try {
    if (temp || localStorage.getItem(key) !== raw) throw Error();
    const next = JSON.stringify(db);
    localStorage.setItem(key, next);
    raw = next;
  } catch {
    temp = true;
    toast(
      L(
        "存档不可用或已变更，本页仅临时游玩/Save unavailable or changed. Session only.",
      ),
    );
  }
}
function ding() {
  if (db.mute) return;
  try {
    ctx ??= new AudioContext();
    let o = ctx.createOscillator(),
      a = ctx.createGain();
    o.frequency.value = 620;
    a.gain.value = 0.045;
    a.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.14);
    o.connect(a).connect(ctx.destination);
    o.start();
    o.stop(ctx.currentTime + 0.15);
  } catch {}
}
function btn(label, fn, cls = "", off = false) {
  return (
    '<button class="' +
    cls +
    '" data-id="' +
    (actions.push(fn) - 1) +
    '" ' +
    (off ? "disabled" : "") +
    ">" +
    label +
    "</button>"
  );
}
app.onclick = (e) => {
  const b = e.target.closest("button");
  if (!b || b.disabled) return;
  // Reversible edits must accept rapid taps. Guard transitions against double submission.
  const edit = b.matches(".tile, .line .round, .stats button");
  if (!edit && performance.now() < lockedUntil) return;
  lockedUntil = edit ? 0 : performance.now() + 220;
  ding();
  actions[b.dataset.id]();
};
function show(fn, keep = false) {
  view = fn;
  actions = [];
  app.innerHTML = fn();
  document.body.toggleAttribute("data-life-playing", [draft,points,play].includes(fn)||!!app.querySelector(".option")&&!!db.active);
  window.dispatchEvent(new Event("life:screen"));
  if (!keep) scrollTo(0, 0);
}
const page = (s) => '<section class="page">' + s + "</section>";
const topLine = (s, b = "") =>
  '<div class="row"><small>' + s + "</small>" + b + "</div>";
const tag = (s, on = true) =>
  '<span class="tag ' + (on ? "new" : "") + '">' + s + "</span>";
const pick = (row) => L(row.scene[row.c + 2].replace(/ [\d-]+$/, ""));
function homePage() {
  const a = db.active;
  return (
    '<div class="cover"><div class="art"><span>01　／　THE FORK</span></div><div class="intro"><div class="eyebrow">✦　' +
    (en ? "THE LIFE ARCHIVE" : "LIFE REBOOT") +
    "</div><h1>" +
    L("人生重启局/Life Reboot") +
    "</h1><h3>" +
    L("如果人生可以重新选择。/What if you chose differently?") +
    "</h3><p>" +
    L(
      "走过十五个路口，回到那一年。<br>只改一个决定，看看另一种人生。/Fifteen crossroads. Turn back once and see where the other road leads.",
    ) +
    "</p>" +
    (a ? btn(L("继续人生/Continue") + "　→", resume, "primary") : "") +
    btn(
      L("开启新的人生/Start a new life") + "　→",
      start,
      a ? "alt" : "primary",
    ) +
    (db.history.length
      ? btn(
          L("回溯上次人生/Rewind last life") + "　↶",
          () => show(() => rewind(db.history[0])),
          "alt",
        )
      : "") +
    '<div class="row">' +
    btn(L("人生档案/Archive") + " · " + db.count, () => show(archive)) +
    btn(L("成就图鉴/Badges") + " · " + db.badges.length, () =>
      show(collection),
    ) +
    "</div></div></div>"
  );
}
// First-run milestones persist across reloads and both languages.
function milestone(name) {
  if (!db.firstSteps || db.firstSteps.includes(name) || temp) return;
  db.firstSteps.push(name);
  save();
  if (!temp) window.bublaxyEvent?.("life_first_" + name);
}
async function start() {
  if (!db.active && window.GameAds) await window.GameAds.next()
  if (
    db.active &&
    !confirm(
      L(
        "放弃当前未完成人生？已结算的人生会保留。/Discard the unfinished run? Completed lives stay saved.",
      ),
    )
  )
    return;
  const seed = crypto.getRandomValues(new Uint32Array(1))[0];
  const debut = !db.count && !db.active && !db.firstSteps;
  if (debut) db.firstSteps = [];
  window.bublaxyEvent?.(db.count ? "life_replay" : "life_start");
  db.active = {
    debut,
    rules: 2,
    seed,
    deck: drawCards(seed),
    cards: [],
    points: [4, 4, 4, 4, 4],
    path: [],
    stage: 0,
  };
  save();
  if(debut) milestone("start");
  else if(db.firstSteps?.includes("complete")) milestone("replay");
  resume();
}
function resume() {
  show([draft, points, play][db.active.stage]);
}
function draft() {
  const g = db.active,
    a = g.cards;
  return page(
    topLine("01　/　02", a.length + " / 3") +
      "<h2>" +
      L("选三张天赋/Choose three talents") +
      "</h2>" +
      (window.GameAds && !a.length && !g.adReroll ? btn(window.GameAds.label(), async () => {
        if (!await window.GameAds.reward() || db.active !== g) return;
        g.deck = drawCards(crypto.getRandomValues(new Uint32Array(1))[0]);
        g.adReroll = true;
        save();
        show(draft);
      }) : "") +
      (g.rules === 2
        ? '<div class="ribbon">' +
          (affinity(a)
            ? "✦ " +
              L(affinity(a)) +
              " · " +
              L("25 岁解锁第四条路/Extra option at 25")
            : L(
                "选两张预览组合，第三张可能改变结果/Pick two to preview. The third may change the combo.",
              )) +
          "</div>"
        : "") +
      '<div class="grid">' +
      g.deck
        .map((t) => {
          const yes = a.includes(t);
          const times = ages
            .map((x, i) => (talent(t, i) ? x : null))
            .filter(Boolean);
          return btn(
            (yes ? "✓ " : "✧ ") +
              L(talents[t]) +
              (g.rules === 2
                ? '<small class="rank">' +
                  L(
                    t >= 35
                      ? "传说/Legendary"
                      : t >= 25
                        ? "稀有/Rare"
                        : "普通/Common",
                  ) +
                  "</small>"
                : "") +
              "<span>" +
              L(names[t % 5]) +
              " +" +
              talent(t, -1) +
              (times.length
                ? " · " +
                  times.join("·") +
                  L(" 岁各 +/ yrs +") +
                  talent(t, ages.indexOf(times[0]))
                : "") +
              "</span>",
            () => {
              yes ? a.splice(a.indexOf(t), 1) : a.push(t);
              save();
              show(draft, true);
            },
            "tile " + (yes ? "selected" : ""),
            !yes && a.length === 3,
          );
        })
        .join("") +
      "</div>" +
      btn(
        L("分配属性/Allocate points") + " →",
        () => {
          g.stage = 1;
          save();
          resume();
        },
        "primary",
        a.length !== 3,
      ),
  );
}
function points() {
  const g = db.active,
    left = 20 - g.points.reduce((x, y) => x + y);
  return page(
    topLine(
      L("起点/Origin") + "　02 / 02",
      btn(
        L("重选天赋/Change cards"),
        () => {
          g.stage = 0;
          save();
          resume();
        },
        "round",
      ),
    ) +
      "<h2>" +
      L("你想怎样出发？/Where will you begin?") +
      "</h2><p>" +
      L("每点增加 2 属性。剩余/Each point adds 2. Remaining") +
      " " +
      left +
      "</p>" +
      names
        .map((n, i) => {
          const adjust = (d) => {
            g.points[i] += d;
            save();
            show(points, true);
          };
          return (
            '<div class="row line">' +
            L(n) +
            "<div>" +
            btn("−", () => adjust(-1), "round", !g.points[i]) +
            "　" +
            g.points[i] +
            "　" +
            btn("+", () => adjust(1), "round", !left || g.points[i] >= 10) +
            "</div></div>"
          );
        })
        .join("") +
      stats(run(g, [])) +
      btn(
        L("出生，开启人生/Begin my story"),
        () => {
          g.stage = 2;
          save();
          resume();
        },
        "primary",
        left !== 0,
      ),
  );
}
const signed = (x) => (x > 0 ? "+" + x : x);
function stats(r) {
  const d = r.rows.at(-1)?.delta;
  return (
    '<div class="stats">' +
    names
      .map(
        (n, i) =>
          "<div>" +
          L(n) +
          "<b>" +
          r.stats[i] +
          "</b>" +
          (d
            ? '<small class="' +
              (d[i] >= 0 ? "good" : "") +
              '">' +
              (d[i] ? signed(d[i]) : "·") +
              "</small>"
            : "") +
          "</div>",
      )
      .join("") +
    "</div>"
  );
}
function notes(row) {
  return row.notes
    .map(
      ([n, s]) =>
        "<div><small>" +
        (n === -1 ? "›" : n ? "↩ " + age(n) : "✦") +
        "　</small>" +
        L(s) +
        "</div>",
    )
    .join("");
}
function play() {
  const g = db.active,
    i = g.path.length,
    r = run(g, g.path),
    last = r.rows.at(-1),
    old = g.base && run(g, g.base).rows[i];
  return page(
    topLine(
      (g.base ? "B · " : "") + age(ages[i]) + "　" + (i + 1) + " / 15",
      i
        ? btn(L("↶ 命运回溯/↶ Rewind"), () => show(() => rewind(g)), "round")
        : "",
    ) +
      '<div class="timeline">' +
      ages
        .map(
          (_, k) =>
            '<div class="' +
            (k < i ? "done" : k === i ? "now" : "") +
            '"></div>',
        )
        .join("") +
      "</div>" +
      stats(r) +
      (last
        ? "<aside>" +
          age(ages[i - 1]) +
          " · " +
          pick(last) +
          notes(last) +
          "</aside>"
        : "<aside>" +
          L(
            [
              "你出生在海边。父亲修船，母亲卖花。/Born by the sea to a shipwright and a florist.",
              "你在小城的五金店里长大。第一件玩具是卷尺。/You grew up in a hardware store. Your first toy was a tape measure.",
              "你家住在车站旁。小时候你以为，火车都是去看外婆的。/You grew up by a station, certain all trains led to Grandma.",
            ][Math.floor(rand(g.seed, 60) * 3)],
          ) +
          "</aside>") +
      (old
        ? '<div class="ribbon">A · ' +
          pick(old) +
          (old.scene[1] !== r.scene[1] ? "<br>" + L(old.scene[1]) : "") +
          "</div>"
        : "") +
      (r.source
        ? "<small>↳ " +
          age(r.source) +
          " · " +
          pick(r.rows[ages.indexOf(r.source)]) +
          "</small>"
        : "") +
      (i === 6
        ? "<small>" +
          L(
            "创业风险受学识和人缘影响，32 岁见分晓。/Skill and bonds affect venture risk. Results at 32.",
          ) +
          "</small>"
        : "") +
      "<h3>" +
      L(r.scene[1]) +
      "</h3>" +
      options(r.scene, (c) => choose(g, c), g.must) +
      '<div class="note">' +
      L(
        "选项显示即时变化。年龄、天赋和后续事件也会影响总值。/Immediate effects shown. Age, talents and events also affect totals.",
      ) +
      "</div>",
  );
}
function options(scene, fn, exclude) {
  return scene
    .slice(2)
    .map((s, c) => {
      const v = vec(s.split(" ").pop());
      return btn(
        "<i>" +
          String.fromCharCode(65 + c) +
          "</i><b>" +
          pick({ scene, c }) +
          "</b><span>" +
          v
            .map((x, i) =>
              x ? "<em>" + L(names[i]) + " " + signed(x) + "</em>" : "",
            )
            .filter(Boolean)
            .join(" ") +
          "</span>",
        () => fn(c),
        "option",
        c === exclude,
      );
    })
    .join("");
}
function choose(g, c) {
  g.path.push(c);
  delete g.must;
  if (g.path.length === 15) finish(g);
  else {
    save();
    resume();
  }
}
function nextAge(i) {
  return { 5: 36, 6: 32, 7: 36, 8: 48, 10: 62, 12: 78 }[i];
}
function rewind(g) {
  const r = run(g, g.path);
  return page(
    topLine(
      L("命运回溯/Rewind"),
      btn(
        L("返回/Back"),
        () => (g.path.length === 15 ? show(() => result(g)) : resume()),
        "round",
      ),
    ) +
      "<h2>" +
      L("想回到哪一年？/Which year would you revisit?") +
      "</h2><p>" +
      L(
        "原路线会保留。出生、天赋和每年的运气不变。/Keep your original path, birth, talents and luck.",
      ) +
      "</p>" +
      r.rows
        .map((row, i) =>
          btn(
            age(ages[i]) +
              "　" +
              pick(row) +
              "　↶<span>" +
              L(row.scene[1]) +
              (g.rules === 2 && nextAge(i)
                ? "<br><small>↳ " +
                  L("牵动/Affects") +
                  " " +
                  age(nextAge(i)) +
                  "</small>"
                : "") +
              "</span>",
            () => show(() => fork(g, i)),
            "option",
          ),
        )
        .join(""),
  );
}
function fork(g, i) {
  const row = run(g, g.path).rows[i];
  function branch(c, auto) {
    if (
      db.active &&
      db.active !== g &&
      !confirm(L("替换未完成的进度？/Replace unfinished progress?"))
    )
      return;
    window.bublaxyEvent?.("life_rewind");
    const b = {
      ...g,
      path: g.path.slice(0, i),
      base:
        g.base?.length === 15 && g.path.length < 15 ? g.base : g.path.slice(),
      fork: i,
      stage: 2,
    };
    if (g.id && g.debut) milestone("rewind");
    b.afterEnding = Boolean(g.id || g.afterEnding);
    delete b.compared;
    delete b.id;
    delete b.must;
    if (auto) {
      b.path = [...g.path];
      b.path[i] = c;
    } else b.path.push(c);
    if (b.base !== undefined && g.path.length < 15 && b.base.length === 15) {
      const first = b.path.findIndex((x, j) => x !== b.base[j]);
      if (first < 0) b.base = g.path.slice();
      else b.fork = first;
    }
    if (b.path.length === 15) finish(b);
    else {
      db.active = b;
      save();
      resume();
    }
  }
  let auto = g.path.length === 15;
  const render = () =>
    page(
      topLine(
        "↶ " + age(ages[i]),
        btn(L("返回/Back"), () => show(() => rewind(g)), "round"),
      ) +
        (g.rules === 2 && nextAge(i)
          ? '<div class="ribbon">' +
            L("可能影响/May affect") +
            " · " +
            [
              ages[i],
              ...({
                6: [32, 36, 48, 62, 78],
                7: [36, 48, 62, 78],
                8: [48, 62, 78],
                10: [62, 78],
              }[i] || [nextAge(i)]),
            ].join(" → ") +
            "</div>"
          : "") +
        "<h2>" +
        L(row.scene[1]) +
        "</h2><aside>A · " +
        pick(row) +
        "</aside>" +
        (g.path.length === 15 && i < 14
          ? '<div class="pair">' +
            [L("只改这一次/Change one"), L("亲自重走/Replay manually")]
              .map((v, k) =>
                btn(
                  v,
                  () => {
                    auto = !k;
                    show(render);
                  },
                  auto === !k ? "primary" : "alt",
                ),
              )
              .join("") +
            "</div>"
          : "") +
        "<p>" +
        L(
          auto
            ? "选一个不同的决定，其余年份沿用原选择。/Choose differently. Keep every later choice."
            : "选另一条路，接下来由你亲自决定。/Pick another path and play on.",
        ) +
        "</p>" +
        options(row.scene, (c) => branch(c, auto), row.c),
    );
  return render();
}
const badges = [
  "初次人生/First life",
  "命运岔路/Fork in time",
  "蝴蝶效应/Butterfly",
  "三次重启/Three lives",
  "十世轮回/Ten lives",
  "不惑创业/Founder",
  "全能选手/All-rounder",
  "知足常乐/Enough",
  "第二春/Second wind",
  "孤注一掷/All in",
  ...titles,
];
function finish(g) {
  const r = run(g, g.path);
  g.id = ++db.count;
  const branch = g.afterEnding ?? (g.base?.length === 15);
  window.bublaxyEvent?.(branch ? "life_rewind_complete" : "life_run_complete");
  const flags = [
    true,
    !!g.base,
    g.base?.length === 15 && run(g, g.base).end !== r.end,
    g.id >= 3,
    g.id >= 10,
    g.path[6] === 0,
    r.stats.every((x) => x >= 50),
    r.stats[1] >= 80 && r.stats[0] < 45,
    r.life >= 95,
    g.path[3] === 1 && g.path[6] === 0,
  ];
  const earned = [...flags.flatMap((x, i) => (x ? [i] : [])), 10 + r.end];
  g.earned = earned.filter((x) => !db.badges.includes(x));
  db.badges.push(...g.earned);
  db.history.unshift(g);
  db.history.length = Math.min(db.history.length, 20);
  delete db.active;
  save();
  if(g.debut) milestone(branch ? "branch" : "complete");
  show(() => result(g));
}
function highlights(g, r) {
  const peak = Math.max(...r.rows.map((row) => row.stats[0]));
  const rise = r.rows.reduce(
    (best, row, i) => (row.delta[1] > r.rows[best].delta[1] ? i : best),
    0,
  );
  return [
    [L("财富峰值/Peak wealth"), peak],
    [
      L("幸福涨幅最大/Biggest joy gain"),
      age(ages[rise]) + " · " + pick(r.rows[rise]),
    ],
    [
      L("人生路口/Crossroads"),
      age(ages[g.fork ?? 6]) + " · " + pick(r.rows[g.fork ?? 6]),
    ],
  ];
}
function report(g, r) {
  return (
    '<section class="report">' +
    highlights(g, r)
      .map(
        ([title, v]) =>
          "<div><small>" + title + "</small><b>" + v + "</b></div>",
      )
      .join("") +
    "</section>"
  );
}
async function poster(g, r) {
  const canvas = document.createElement("canvas");
  canvas.width = 1080;
  canvas.height = 1440;
  const c = canvas.getContext("2d");
  c.fillStyle = "#f6eedb";
  c.fillRect(0, 0, 1080, 1440);
  const art = new Image();
  art.src = "valley.svg";
  try {
    await art.decode();
    c.drawImage(art, 0, 312, 800, 440, 0, 0, 1080, 594);
  } catch {}
  function label(s, y, size, color = "#144c44") {
    c.fillStyle = color;
    c.font = "bold " + size + "px system-ui";
    c.fillText(s, 66, y, 950);
  }
  label(L("人生重启局/Life Reboot") + "   ·   № " + g.id, 677, 34, "#ac4727");
  label(L(titles[r.end]), 790, 84);
  label(L(jobs[r.job]) + "   /   " + age(r.life), 862, 43);
  highlights(g, r).forEach(([title, v], i) => {
    label(title, 952 + i * 130, 30, "#ac4727");
    label(v, 1007 + i * 130, 42);
  });
  label(names.map((n, i) => L(n) + " " + r.stats[i]).join("    "), 1370, 32);
  try {
    const download = document.createElement("a");
    download.href = canvas.toDataURL("image/png");
    download.download = "life-" + g.id + ".png";
    download.click();
  } catch {
    toast(L("无法导出，请复制小传/Export failed. Copy the story instead."));
  }
}
function result(g) {
  const r = run(g, g.path);
  return page(
    '<div class="strip"></div>' +
      topLine(
        "№ " +
          String(g.id).padStart(3, "0") +
          "　·　" +
          L(jobs[r.job]) +
          "　·　" +
          age(r.life),
        btn(L("档案/Archive"), () => show(archive), "round"),
      ) +
      "<h2>" +
      L(titles[r.end]) +
      "</h2><aside>" +
      age(78) +
      " · " +
      pick(r.rows[14]) +
      notes(r.rows[14]) +
      "</aside>" +
      stats(r) +
      (g.base
        ? btn(
            L("对照两条人生/Compare both paths") + "　⇄",
            () => {
              show(() => compare(g));
              if (g.compared) return;
              g.compared = true;
              save();
              window.bublaxyEvent?.("life_compare");
              if(g.debut && g.afterEnding) milestone("compare");
            },
            "primary",
          )
        : "") +
      btn(
        L("↶ 回到那一年/Rewind a decision"),
        () => show(() => rewind(g)),
        g.base ? "alt" : "primary",
      ) +
      report(g, r) +
      btn(L("下载人生海报/Download poster"), () => poster(g, r), "alt poster") +
      (g.earned.length
        ? "<p>" +
          L("本局新成就/Unlocked this run") +
          "</p>" +
          g.earned.map((i) => tag("✧ " + L(badges[i]))).join("")
        : "") +
      '<div class="row">' +
      btn(L("再活一次/Play again") + " →", start) +
      btn(L("复制人生小传/Copy story"), () =>
        copy(
          [
            L(titles[r.end]),
            L(jobs[r.job]),
            age(r.life),
            ...r.rows.map((row, i) => age(ages[i]) + " · " + pick(row)),
          ].join("\n"),
        ),
      ) +
      "</div>" +
      "<details><summary>" +
      L("展开人生年表/Life timeline") +
      "</summary>" +
      r.rows
        .map(
          (row, i) =>
            "<aside>" +
            age(ages[i]) +
            " · " +
            pick(row) +
            notes(row) +
            "</aside>",
        )
        .join("") +
      "</details>",
  );
}
function compare(g, k) {
  const a = run(g, g.base),
    b = run(g, g.path),
    len = a.rows.length,
    idx = g.fork,
    both = [a, b],
    at = b.rows[len - 1].stats;
  k ??= at
    .map((x, j) => Math.abs(x - a.stats[j]))
    .reduce((best, d, j, arr) => (d > arr[best] ? j : best), 0);
  const changed = a.rows.flatMap((row, i) =>
    i > idx &&
    (row.scene[1] !== b.rows[i].scene[1] ||
      JSON.stringify(row.notes) !== JSON.stringify(b.rows[i].notes))
      ? [i]
      : [],
  );
  const echo = (r) => {
    const reaction = r.rows.find((row) => row.source === ages[idx]);
    if (reaction && idx !== 6) return reaction.notes[0][1];
    return r.rows
      .slice(idx)
      .flatMap((row) => row.notes)
      .find((n) => n[0] === ages[idx])?.[1];
  };
  const pair = (f) =>
    '<div class="pair">' +
    both.map((r, i) => '<div class="sheet">' + f(r, i) + "</div>").join("") +
    "</div>";
  const ceiling = Math.max(
    100,
    Math.ceil(
      Math.max(
        ...both.flatMap((r) => [
          r.start[k],
          ...r.rows.map((row) => row.stats[k]),
        ]),
      ) / 25,
    ) * 25,
  );
  const line = (r, i) =>
    '<polyline fill="none" stroke="' +
    (i ? "#b7552b" : "#216a60") +
    '" stroke-width="3" ' +
    (i ? "" : 'stroke-dasharray="6 4"') +
    ' points="' +
    [r.start, ...r.rows.map((row) => row.stats)]
      .map((s, j) => 8 + j * 23 + "," + (123 - (s[k] * 100) / ceiling))
      .join(" ") +
    '"/>';
  return page(
    topLine(
      L("平行人生/Parallel lives"),
      btn(L("返回/Back"), () => show(() => result(g)), "round"),
    ) +
      "<h2>" +
      age(ages[idx]) +
      " · " +
      L("那一年的分岔/The turning point") +
      "</h2><p>" +
      L(a.rows[idx].scene[1]) +
      "</p>" +
      '<svg class="fork" viewBox="0 0 320 42" aria-hidden="true"><path d="M160 3C160 28 78 8 78 39" stroke="#247265"/><path d="M160 3C160 28 242 8 242 39" stroke="#b7552b"/><circle cx="160" cy="5" r="5" fill="#c27c39"/></svg>' +
      pair(
        (r, i) =>
          (i ? "B · " : "A · ") +
          pick(r.rows[idx]) +
          "<h3>" +
          (r.life ? L(titles[r.end]) : L("未完待续/Unfinished")) +
          "</h3>" +
          (r.job != null ? L(jobs[r.job]) + " · " : "") +
          age(r.life || ages[len - 1]) +
          (echo(r) ? "<p>" + L(echo(r)) + "</p>" : ""),
      ) +
      (changed.length
        ? '<div class="jumps"><small>' +
          L("后续变化/Effects") +
          "</small>" +
          changed
            .map((i) =>
              btn(
                age(ages[i]),
                () =>
                  document
                    .getElementById("year" + i)
                    .scrollIntoView({ block: "center" }),
                "round",
              ),
            )
            .join("") +
          "</div>"
        : "") +
      "<p>" +
      age(ages[len - 1]) +
      " · " +
      L("选择属性查看走势，虚线为 A/Choose a metric. Dashed line is A.") +
      "</p>" +
      '<div class="stats">' +
      names
        .map((n, i) =>
          btn(
            L(n) +
              "<b>" +
              signed(at[i] - a.stats[i]) +
              "</b>" +
              a.stats[i] +
              "→" +
              at[i],
            () => show(() => compare(g, i), true),
            i === k ? "selected" : "",
          ),
        )
        .join("") +
      "</div>" +
      '<svg viewBox="0 0 360 135"><text x="5" y="14" font-size="12" fill="#51665d">' +
      ceiling +
      '</text><path stroke="#d8cbb3" d="M8 124H353M' +
      (8 + (idx + 1) * 23) +
      ' 5V124"/>' +
      line(a, 0) +
      line(b, 1) +
      '<text x="8" y="134" font-size="10">0</text><text text-anchor="middle" x="' +
      (8 + (idx + 1) * 23) +
      '" y="134" font-size="10">' +
      ages[idx] +
      "</text>" +
      (idx < 14 ? '<text x="347" y="134" font-size="10">78</text>' : "") +
      "</svg>" +
      btn(
        L("再试一个决定/Try another decision"),
        () => show(() => rewind(g)),
        "primary",
      ) +
      a.rows
        .slice(idx)
        .map((row, j) => {
          const i = j + idx,
            other = b.rows[i];
          const shared = row.notes.filter(([from, text]) =>
            other.notes.some(([n, t]) => n === from && t === text),
          );
          const isShared = ([from, text]) =>
            shared.some(([n, t]) => n === from && t === text);
          const changes =
            row.scene[1] !== other.scene[1] ||
            row.c !== other.c ||
            JSON.stringify(row.notes) !== JSON.stringify(other.notes);
          return (
            '<div class="line" id="year' +
            i +
            '"><small>' +
            age(ages[i]) +
            "　·　" +
            L(names[k]) +
            "　" +
            row.stats[k] +
            " → " +
            other.stats[k] +
            "</small>" +
            (changes
              ? (row.c === other.c
                  ? "<p>" +
                    L("同一决定/Same decision") +
                    " · " +
                    pick(row) +
                    "</p>"
                  : "") +
                pair(
                  (r, j) =>
                    "<small>" +
                    (j ? "B" : "A") +
                    "</small> " +
                    (row.scene[1] !== other.scene[1]
                      ? L(r.rows[i].scene[1]) + "<br>"
                      : "") +
                    (row.c === other.c ? "" : pick(r.rows[i])) +
                    notes({
                      notes: r.rows[i].notes.filter((n) => !isShared(n)),
                    }),
                ) +
                (shared.length
                  ? '<details class="common"><summary>' +
                    L("共同经历/Shared events") +
                    " · " +
                    shared.length +
                    "</summary>" +
                    notes({ notes: shared }) +
                    "</details>"
                  : "")
              : "　" + pick(row)) +
            "</div>"
          );
        })
        .join("") +
      btn(L("↑ 返回对照图/↑ Back to chart"), () => scrollTo(0, 0), "alt"),
  );
}
function archive() {
  return page(
    topLine(
      L("最近 20 条人生/Latest 20 lives"),
      btn(L("首页/Home"), () => show(homePage), "round"),
    ) +
      "<h2>" +
      L("人生档案/Archive") +
      "</h2>" +
      (db.history
        .map((g) => {
          const r = run(g, g.path);
          return btn(
            "№ " +
              g.id +
              "　" +
              L(titles[r.end]) +
              (g.base ? "　⇄" : "") +
              "<span>" +
              L(jobs[r.job]) +
              " · " +
              age(r.life) +
              "</span>",
            () => show(() => result(g)),
            "option",
          );
        })
        .join("") || btn(L("开启新的人生/Start a new life"), start, "primary")),
  );
}
function collection() {
  return page(
    topLine(
      db.badges.length + " / 30",
      btn(L("首页/Home"), () => show(homePage), "round"),
    ) +
      "<h2>" +
      L("成就图鉴/Badges") +
      "</h2>" +
      badges
        .map(
          (x, i) =>
            (i === 10 ? "<h2>" + L("人生结局/Endings") + "</h2>" : "") +
            tag(
              db.badges.includes(i) ? "✦ " + L(x) : i === 10 ? "???" : L(x),
              db.badges.includes(i),
            ),
        )
        .join("") +
      "<aside>" +
      L(
        "隐藏线索 · 十八岁去远方，二十八岁留点自由，最后一次也选第三条路。/Secret clue · Seek distance at 18, freedom at 28, then the third path at 78.",
      ) +
      "</aside>",
  );
}
async function copy(s) {
  try {
    await navigator.clipboard.writeText(s);
    toast(L("已复制/Copied"));
  } catch {
    prompt(L("手动复制/Copy manually"), s);
  }
}
document.querySelector("#share").onclick = () =>
  document.querySelector("#copy-game") ? document.querySelector("#copy-game").click() : copy(location.origin + location.pathname);
document.querySelector("#home").onclick = () => show(homePage);
document.querySelector("#lang").onclick = () =>
  (location.href = document.querySelector(".lobby") ? (en ? "/life-reboot/" : "/en/life-reboot/") : (en ? "index.html" : "en.html"));
const mute = document.querySelector("#mute");
function sound() {
  mute.textContent = db.mute ? "× ♫" : "♫";
  mute.ariaLabel = L(db.mute ? "开启音效/Enable sound" : "静音/Mute");
}
mute.onclick = () => {
  db.mute = !db.mute;
  sound();
  save();
  ding();
};
sound();
show(homePage);
if (temp)
  toast(L("存档无法读取，已启用临时模式/Save unavailable. Temporary mode."));
