import { useState, useEffect, useRef, useCallback } from "react";

// ═══════════════════════════════════════════════════════════════════════════
// HSK 3.0 FULL VOCABULARY (Levels 1–6)
// ═══════════════════════════════════════════════════════════════════════════
const HSK_VOCAB = {
  1: [
    {h:"爱",p:"ài",e:"to love"},{h:"八",p:"bā",e:"eight"},{h:"爸爸",p:"bàba",e:"dad"},
    {h:"白天",p:"báitiān",e:"daytime"},{h:"百",p:"bǎi",e:"hundred"},{h:"半",p:"bàn",e:"half"},
    {h:"包子",p:"bāozi",e:"steamed bun"},{h:"杯子",p:"bēizi",e:"cup / glass"},
    {h:"病",p:"bìng",e:"illness"},{h:"不",p:"bù",e:"not / no"},
    {h:"菜",p:"cài",e:"dish / vegetable"},{h:"茶",p:"chá",e:"tea"},
    {h:"唱",p:"chàng",e:"to sing"},{h:"超市",p:"chāoshì",e:"supermarket"},
    {h:"车",p:"chē",e:"vehicle / car"},{h:"吃",p:"chī",e:"to eat"},
    {h:"出租车",p:"chūzūchē",e:"taxi"},{h:"穿",p:"chuān",e:"to wear"},
    {h:"大",p:"dà",e:"big"},{h:"大家",p:"dàjiā",e:"everyone"},
    {h:"大学",p:"dàxué",e:"university"},{h:"到",p:"dào",e:"to arrive"},
    {h:"的",p:"de",e:"possessive particle"},{h:"弟弟",p:"dìdi",e:"younger brother"},
    {h:"电话",p:"diànhuà",e:"telephone"},{h:"电脑",p:"diànnǎo",e:"computer"},
    {h:"电视",p:"diànshì",e:"television"},{h:"电影",p:"diànyǐng",e:"movie"},
    {h:"东西",p:"dōngxi",e:"thing / object"},{h:"都",p:"dōu",e:"all / both"},
    {h:"读",p:"dú",e:"to read"},{h:"对",p:"duì",e:"correct / toward"},
    {h:"对不起",p:"duìbuqǐ",e:"sorry"},{h:"多",p:"duō",e:"many / much"},
    {h:"多少",p:"duōshao",e:"how many"},{h:"儿子",p:"érzi",e:"son"},
    {h:"二",p:"èr",e:"two"},{h:"饭",p:"fàn",e:"meal / rice"},
    {h:"饭店",p:"fàndiàn",e:"restaurant"},{h:"房间",p:"fángjiān",e:"room"},
    {h:"非常",p:"fēicháng",e:"very / extremely"},{h:"飞机",p:"fēijī",e:"airplane"},
    {h:"分钟",p:"fēnzhōng",e:"minute"},{h:"高兴",p:"gāoxìng",e:"happy"},
    {h:"歌",p:"gē",e:"song"},{h:"哥哥",p:"gēge",e:"older brother"},
    {h:"个",p:"gè",e:"measure word"},{h:"给",p:"gěi",e:"to give"},
    {h:"公司",p:"gōngsī",e:"company"},{h:"工作",p:"gōngzuò",e:"work"},
    {h:"狗",p:"gǒu",e:"dog"},{h:"贵",p:"guì",e:"expensive"},
    {h:"还",p:"hái",e:"still / also"},{h:"孩子",p:"háizi",e:"child"},
    {h:"汉语",p:"Hànyǔ",e:"Chinese language"},{h:"汉字",p:"Hànzì",e:"Chinese character"},
    {h:"好",p:"hǎo",e:"good"},{h:"好吃",p:"hǎochī",e:"delicious"},
    {h:"喝",p:"hē",e:"to drink"},{h:"和",p:"hé",e:"and / with"},
    {h:"很",p:"hěn",e:"very"},{h:"后",p:"hòu",e:"behind / later"},
    {h:"回",p:"huí",e:"to return"},{h:"会",p:"huì",e:"can / able to"},
    {h:"火车",p:"huǒchē",e:"train"},{h:"鸡蛋",p:"jīdàn",e:"egg"},
    {h:"几",p:"jǐ",e:"how many / a few"},{h:"家",p:"jiā",e:"home / family"},
    {h:"见",p:"jiàn",e:"to see"},{h:"饺子",p:"jiǎozi",e:"dumpling"},
    {h:"叫",p:"jiào",e:"to be called"},{h:"姐姐",p:"jiějie",e:"older sister"},
    {h:"今天",p:"jīntiān",e:"today"},{h:"九",p:"jiǔ",e:"nine"},
    {h:"觉得",p:"juéde",e:"to feel / think"},{h:"开",p:"kāi",e:"to open"},
    {h:"看",p:"kàn",e:"to look / see"},{h:"可以",p:"kěyǐ",e:"can / may"},
    {h:"课",p:"kè",e:"class / lesson"},{h:"来",p:"lái",e:"to come"},
    {h:"老师",p:"lǎoshī",e:"teacher"},{h:"冷",p:"lěng",e:"cold"},
    {h:"两",p:"liǎng",e:"two"},{h:"六",p:"liù",e:"six"},
    {h:"妈妈",p:"māma",e:"mom"},{h:"买",p:"mǎi",e:"to buy"},
    {h:"卖",p:"mài",e:"to sell"},{h:"忙",p:"máng",e:"busy"},
    {h:"猫",p:"māo",e:"cat"},{h:"没有",p:"méiyǒu",e:"to not have"},
    {h:"妹妹",p:"mèimei",e:"younger sister"},{h:"米饭",p:"mǐfàn",e:"cooked rice"},
    {h:"面包",p:"miànbāo",e:"bread"},{h:"明天",p:"míngtiān",e:"tomorrow"},
    {h:"名字",p:"míngzi",e:"name"},{h:"哪",p:"nǎ",e:"which"},
    {h:"那",p:"nà",e:"that"},{h:"你",p:"nǐ",e:"you"},
    {h:"你好",p:"nǐhǎo",e:"hello"},{h:"年",p:"nián",e:"year"},
    {h:"女儿",p:"nǚér",e:"daughter"},{h:"朋友",p:"péngyou",e:"friend"},
    {h:"苹果",p:"píngguǒ",e:"apple"},{h:"七",p:"qī",e:"seven"},
    {h:"钱",p:"qián",e:"money"},{h:"去",p:"qù",e:"to go"},
    {h:"热",p:"rè",e:"hot"},{h:"人",p:"rén",e:"person"},
    {h:"认识",p:"rènshi",e:"to know / recognise"},{h:"三",p:"sān",e:"three"},
    {h:"上",p:"shàng",e:"up / on"},{h:"上班",p:"shàngbān",e:"to go to work"},
    {h:"谁",p:"shéi",e:"who"},{h:"什么",p:"shénme",e:"what"},
    {h:"生日",p:"shēngrì",e:"birthday"},{h:"十",p:"shí",e:"ten"},
    {h:"时候",p:"shíhou",e:"time / moment"},{h:"是",p:"shì",e:"to be"},
    {h:"书",p:"shū",e:"book"},{h:"水",p:"shuǐ",e:"water"},
    {h:"睡觉",p:"shuìjiào",e:"to sleep"},{h:"说",p:"shuō",e:"to speak"},
    {h:"四",p:"sì",e:"four"},{h:"岁",p:"suì",e:"years old"},
    {h:"他",p:"tā",e:"he / him"},{h:"她",p:"tā",e:"she / her"},
    {h:"太",p:"tài",e:"too / very"},{h:"天",p:"tiān",e:"day / sky"},
    {h:"听",p:"tīng",e:"to listen"},{h:"同学",p:"tóngxué",e:"classmate"},
    {h:"玩",p:"wán",e:"to play"},{h:"晚上",p:"wǎnshang",e:"evening"},
    {h:"我",p:"wǒ",e:"I / me"},{h:"我们",p:"wǒmen",e:"we / us"},
    {h:"五",p:"wǔ",e:"five"},{h:"西瓜",p:"xīguā",e:"watermelon"},
    {h:"喜欢",p:"xǐhuan",e:"to like"},{h:"下午",p:"xiàwǔ",e:"afternoon"},
    {h:"下雨",p:"xià yǔ",e:"to rain"},{h:"现在",p:"xiànzài",e:"now"},
    {h:"想",p:"xiǎng",e:"to want / think"},{h:"小",p:"xiǎo",e:"small"},
    {h:"写",p:"xiě",e:"to write"},{h:"谢谢",p:"xièxie",e:"thank you"},
    {h:"星期",p:"xīngqī",e:"week"},{h:"学生",p:"xuésheng",e:"student"},
    {h:"学习",p:"xuéxí",e:"to study"},{h:"学校",p:"xuéxiào",e:"school"},
    {h:"一",p:"yī",e:"one"},{h:"医生",p:"yīshēng",e:"doctor"},
    {h:"医院",p:"yīyuàn",e:"hospital"},{h:"有",p:"yǒu",e:"to have"},
    {h:"月",p:"yuè",e:"month / moon"},{h:"在",p:"zài",e:"at / in"},
    {h:"再见",p:"zàijiàn",e:"goodbye"},{h:"怎么",p:"zěnme",e:"how / why"},
    {h:"怎么样",p:"zěnmeyàng",e:"how about"},{h:"这",p:"zhè",e:"this"},
    {h:"中国",p:"Zhōngguó",e:"China"},{h:"住",p:"zhù",e:"to live / reside"},
    {h:"桌子",p:"zhuōzi",e:"table"},{h:"走",p:"zǒu",e:"to walk / go"},
    {h:"坐",p:"zuò",e:"to sit"},{h:"做",p:"zuò",e:"to do / make"},
    {h:"昨天",p:"zuótiān",e:"yesterday"}
  ],
  2: [
    {h:"啊",p:"a",e:"ah / oh"},{h:"爱好",p:"àihào",e:"hobby"},
    {h:"白色",p:"báisè",e:"white"},{h:"帮忙",p:"bāngmáng",e:"to help"},
    {h:"比",p:"bǐ",e:"to compare / than"},{h:"别",p:"bié",e:"don't"},
    {h:"不错",p:"búcuò",e:"not bad"},{h:"长",p:"cháng",e:"long"},
    {h:"车站",p:"chēzhàn",e:"station"},{h:"出国",p:"chūguó",e:"go abroad"},
    {h:"床",p:"chuáng",e:"bed"},{h:"从",p:"cóng",e:"from"},
    {h:"错",p:"cuò",e:"wrong"},{h:"打",p:"dǎ",e:"to hit / play"},
    {h:"但是",p:"dànshì",e:"but / however"},{h:"等",p:"děng",e:"to wait"},
    {h:"地铁",p:"dìtiě",e:"subway"},{h:"懂",p:"dǒng",e:"to understand"},
    {h:"饭馆",p:"fànguǎn",e:"restaurant"},{h:"高",p:"gāo",e:"tall / high"},
    {h:"告诉",p:"gàosu",e:"to tell"},{h:"跟",p:"gēn",e:"with / and"},
    {h:"公交车",p:"gōngjiāochē",e:"bus"},{h:"过",p:"guò",e:"to pass"},
    {h:"还是",p:"háishi",e:"still / or"},{h:"黑色",p:"hēisè",e:"black"},
    {h:"红色",p:"hóngsè",e:"red"},{h:"花",p:"huā",e:"flower / to spend"},
    {h:"坏",p:"huài",e:"bad / broken"},{h:"机场",p:"jīchǎng",e:"airport"},
    {h:"记得",p:"jìde",e:"to remember"},{h:"教",p:"jiāo",e:"to teach"},
    {h:"教室",p:"jiàoshì",e:"classroom"},{h:"介绍",p:"jièshào",e:"to introduce"},
    {h:"进",p:"jìn",e:"to enter"},{h:"近",p:"jìn",e:"near / close"},
    {h:"经常",p:"jīngcháng",e:"often"},{h:"就",p:"jiù",e:"just / then"},
    {h:"咖啡",p:"kāfēi",e:"coffee"},{h:"开始",p:"kāishǐ",e:"to start"},
    {h:"考试",p:"kǎoshì",e:"exam"},{h:"可能",p:"kěnéng",e:"possible / may"},
    {h:"快",p:"kuài",e:"fast / soon"},{h:"快乐",p:"kuàilè",e:"happy / joyful"},
    {h:"累",p:"lèi",e:"tired"},{h:"离",p:"lí",e:"away from"},
    {h:"楼",p:"lóu",e:"building / floor"},{h:"路",p:"lù",e:"road"},
    {h:"旅游",p:"lǚyóu",e:"to travel"},{h:"绿色",p:"lǜsè",e:"green"},
    {h:"慢",p:"màn",e:"slow"},{h:"每",p:"měi",e:"every / each"},
    {h:"门",p:"mén",e:"door / gate"},{h:"拿",p:"ná",e:"to take / hold"},
    {h:"那么",p:"nàme",e:"so / like that"},{h:"奶奶",p:"nǎinai",e:"grandmother"},
    {h:"跑步",p:"pǎobù",e:"to run"},{h:"让",p:"ràng",e:"to let / allow"},
    {h:"肉",p:"ròu",e:"meat"},{h:"商场",p:"shāngchǎng",e:"shopping mall"},
    {h:"身体",p:"shēntǐ",e:"body"},{h:"上网",p:"shàngwǎng",e:"go online"},
    {h:"虽然",p:"suīrán",e:"although"},{h:"所以",p:"suǒyǐ",e:"so / therefore"},
    {h:"疼",p:"téng",e:"painful"},{h:"踢",p:"tī",e:"to kick"},
    {h:"跳舞",p:"tiàowǔ",e:"to dance"},{h:"外面",p:"wàimiàn",e:"outside"},
    {h:"完",p:"wán",e:"to finish"},{h:"网上",p:"wǎngshang",e:"online"},
    {h:"忘",p:"wàng",e:"to forget"},{h:"为什么",p:"wèi shénme",e:"why"},
    {h:"希望",p:"xīwàng",e:"to hope"},{h:"洗",p:"xǐ",e:"to wash"},
    {h:"笑",p:"xiào",e:"to laugh / smile"},{h:"颜色",p:"yánsè",e:"color"},
    {h:"眼睛",p:"yǎnjing",e:"eye"},{h:"要",p:"yào",e:"to want / will"},
    {h:"一定",p:"yīdìng",e:"certainly / must"},{h:"一起",p:"yīqǐ",e:"together"},
    {h:"因为",p:"yīnwèi",e:"because"},{h:"用",p:"yòng",e:"to use"},
    {h:"游泳",p:"yóuyǒng",e:"to swim"},{h:"又",p:"yòu",e:"again / also"},
    {h:"鱼",p:"yú",e:"fish"},{h:"运动",p:"yùndòng",e:"exercise / sport"},
    {h:"再",p:"zài",e:"again"},{h:"早上",p:"zǎoshang",e:"morning"},
    {h:"找",p:"zhǎo",e:"to look for"},{h:"真",p:"zhēn",e:"really / true"},
    {h:"只",p:"zhǐ",e:"only"},{h:"知道",p:"zhīdào",e:"to know"},
    {h:"中午",p:"zhōngwǔ",e:"noon"},{h:"重要",p:"zhòngyào",e:"important"},
    {h:"周末",p:"zhōumò",e:"weekend"},{h:"准备",p:"zhǔnbèi",e:"to prepare"},
    {h:"自己",p:"zìjǐ",e:"oneself"},{h:"足球",p:"zúqiú",e:"football/soccer"}
  ],
  3: [
    {h:"安静",p:"ānjìng",e:"quiet"},{h:"帮助",p:"bāngzhù",e:"to help"},
    {h:"变化",p:"biànhuà",e:"change"},{h:"参加",p:"cānjiā",e:"to participate"},
    {h:"成功",p:"chénggōng",e:"to succeed"},{h:"迟到",p:"chídào",e:"to be late"},
    {h:"除了",p:"chúle",e:"except / besides"},{h:"传统",p:"chuántǒng",e:"tradition"},
    {h:"打扫",p:"dǎsǎo",e:"to clean"},{h:"打算",p:"dǎsuàn",e:"to plan"},
    {h:"大概",p:"dàgài",e:"probably"},{h:"带",p:"dài",e:"to bring / carry"},
    {h:"担心",p:"dānxīn",e:"to worry"},{h:"得到",p:"dédào",e:"to get / obtain"},
    {h:"地方",p:"dìfang",e:"place / area"},{h:"发现",p:"fāxiàn",e:"to discover"},
    {h:"方便",p:"fāngbiàn",e:"convenient"},{h:"放",p:"fàng",e:"to put / place"},
    {h:"复习",p:"fùxí",e:"to review"},{h:"感觉",p:"gǎnjué",e:"feeling"},
    {h:"感谢",p:"gǎnxiè",e:"to thank"},{h:"故事",p:"gùshi",e:"story"},
    {h:"关心",p:"guānxīn",e:"to care about"},{h:"关系",p:"guānxi",e:"relationship"},
    {h:"国家",p:"guójiā",e:"country"},{h:"好像",p:"hǎoxiàng",e:"seem / as if"},
    {h:"合适",p:"héshì",e:"suitable"},{h:"互相",p:"hùxiāng",e:"mutually"},
    {h:"环境",p:"huánjìng",e:"environment"},{h:"会议",p:"huìyì",e:"meeting"},
    {h:"活动",p:"huódòng",e:"activity"},{h:"或者",p:"huòzhě",e:"or"},
    {h:"机会",p:"jīhuì",e:"opportunity"},{h:"计划",p:"jìhuà",e:"plan"},
    {h:"继续",p:"jìxù",e:"to continue"},{h:"加油",p:"jiāyóu",e:"go for it!"},
    {h:"健康",p:"jiànkāng",e:"health / healthy"},{h:"见面",p:"jiànmiàn",e:"to meet"},
    {h:"结束",p:"jiéshù",e:"to end / finish"},{h:"解决",p:"jiějué",e:"to solve"},
    {h:"决定",p:"juédìng",e:"to decide"},{h:"可是",p:"kěshì",e:"but / however"},
    {h:"客人",p:"kèrén",e:"guest"},{h:"空气",p:"kōngqì",e:"air"},
    {h:"礼物",p:"lǐwù",e:"gift"},{h:"了解",p:"liǎojiě",e:"to understand"},
    {h:"马上",p:"mǎshàng",e:"immediately"},{h:"满意",p:"mǎnyì",e:"satisfied"},
    {h:"明白",p:"míngbai",e:"to understand / clear"},{h:"努力",p:"nǔlì",e:"to work hard"},
    {h:"其实",p:"qíshí",e:"actually"},{h:"轻松",p:"qīngsōng",e:"relaxed"},
    {h:"去年",p:"qùnián",e:"last year"},{h:"认为",p:"rènwéi",e:"to think / believe"},
    {h:"如果",p:"rúguǒ",e:"if"},{h:"生活",p:"shēnghuó",e:"life / to live"},
    {h:"时间",p:"shíjiān",e:"time"},{h:"收拾",p:"shōushi",e:"to tidy up"},
    {h:"特别",p:"tèbié",e:"special / especially"},{h:"提高",p:"tígāo",e:"to improve"},
    {h:"通知",p:"tōngzhī",e:"to notify"},{h:"同意",p:"tóngyì",e:"to agree"},
    {h:"突然",p:"tūrán",e:"suddenly"},{h:"图书馆",p:"túshūguǎn",e:"library"},
    {h:"完成",p:"wánchéng",e:"to complete"},{h:"文化",p:"wénhuà",e:"culture"},
    {h:"问题",p:"wèntí",e:"question / problem"},{h:"相信",p:"xiāngxìn",e:"to believe"},
    {h:"小心",p:"xiǎoxīn",e:"careful"},{h:"休息",p:"xiūxi",e:"to rest"},
    {h:"需要",p:"xūyào",e:"to need"},{h:"选择",p:"xuǎnzé",e:"to choose"},
    {h:"已经",p:"yǐjīng",e:"already"},{h:"以前",p:"yǐqián",e:"before"},
    {h:"影响",p:"yǐngxiǎng",e:"influence"},{h:"应该",p:"yīnggāi",e:"should"},
    {h:"有意思",p:"yǒu yìsi",e:"interesting"},{h:"语言",p:"yǔyán",e:"language"},
    {h:"原来",p:"yuánlái",e:"originally"},{h:"照顾",p:"zhàogù",e:"to take care of"},
    {h:"正在",p:"zhèngzài",e:"in the process of"},{h:"总是",p:"zǒngshì",e:"always"},
    {h:"最近",p:"zuìjìn",e:"recently"},{h:"认真",p:"rènzhēn",e:"serious / earnest"},
    {h:"仔细",p:"zǐxì",e:"careful / detailed"},{h:"数学",p:"shùxué",e:"mathematics"},
    {h:"普通话",p:"pǔtōnghuà",e:"Mandarin Chinese"}
  ],
  4: [
    {h:"按照",p:"ànzhào",e:"according to"},{h:"保持",p:"bǎochí",e:"to maintain"},
    {h:"必须",p:"bìxū",e:"must / have to"},{h:"比较",p:"bǐjiào",e:"to compare / relatively"},
    {h:"避免",p:"bìmiǎn",e:"to avoid"},{h:"表达",p:"biǎodá",e:"to express"},
    {h:"部分",p:"bùfen",e:"part / portion"},{h:"承认",p:"chéngrèn",e:"to admit"},
    {h:"成为",p:"chéngwéi",e:"to become"},{h:"出现",p:"chūxiàn",e:"to appear"},
    {h:"创造",p:"chuàngzào",e:"to create"},{h:"达到",p:"dádào",e:"to reach / achieve"},
    {h:"代表",p:"dàibiǎo",e:"representative"},{h:"当然",p:"dāngrán",e:"of course"},
    {h:"道理",p:"dàolǐ",e:"reason / truth"},{h:"等待",p:"děngdài",e:"to wait for"},
    {h:"调查",p:"diàochá",e:"to investigate"},{h:"独立",p:"dúlì",e:"independent"},
    {h:"发展",p:"fāzhǎn",e:"to develop"},{h:"方法",p:"fāngfǎ",e:"method / way"},
    {h:"方向",p:"fāngxiàng",e:"direction"},{h:"分析",p:"fēnxī",e:"to analyze"},
    {h:"丰富",p:"fēngfù",e:"rich / abundant"},{h:"服务",p:"fúwù",e:"service"},
    {h:"负责",p:"fùzé",e:"responsible"},{h:"改变",p:"gǎibiàn",e:"to change"},
    {h:"感情",p:"gǎnqíng",e:"emotion / feeling"},{h:"更",p:"gèng",e:"even more"},
    {h:"观点",p:"guāndiǎn",e:"viewpoint"},{h:"管理",p:"guǎnlǐ",e:"to manage"},
    {h:"规律",p:"guīlǜ",e:"rule / pattern"},{h:"过程",p:"guòchéng",e:"process"},
    {h:"合作",p:"hézuò",e:"to cooperate"},{h:"互联网",p:"hùliánwǎng",e:"the Internet"},
    {h:"基本",p:"jīběn",e:"basic / fundamental"},{h:"技术",p:"jìshù",e:"technology"},
    {h:"进步",p:"jìnbù",e:"progress"},{h:"经济",p:"jīngjì",e:"economy"},
    {h:"经验",p:"jīngyàn",e:"experience"},{h:"举行",p:"jǔxíng",e:"to hold (event)"},
    {h:"考虑",p:"kǎolǜ",e:"to consider"},{h:"科学",p:"kēxué",e:"science"},
    {h:"理解",p:"lǐjiě",e:"to understand"},{h:"理想",p:"lǐxiǎng",e:"ideal / dream"},
    {h:"利用",p:"lìyòng",e:"to use / utilize"},{h:"面对",p:"miànduì",e:"to face"},
    {h:"目标",p:"mùbiāo",e:"goal / objective"},{h:"能力",p:"nénglì",e:"ability"},
    {h:"批评",p:"pīpíng",e:"to criticize"},{h:"情况",p:"qíngkuàng",e:"situation"},
    {h:"取得",p:"qǔdé",e:"to obtain / achieve"},{h:"全部",p:"quánbù",e:"all / entirely"},
    {h:"确实",p:"quèshí",e:"indeed / really"},{h:"任何",p:"rènhé",e:"any"},
    {h:"社会",p:"shèhuì",e:"society"},{h:"实际",p:"shíjì",e:"actual / practical"},
    {h:"实现",p:"shíxiàn",e:"to realize"},{h:"同样",p:"tóngyàng",e:"same / similarly"},
    {h:"完全",p:"wánquán",e:"completely"},{h:"文章",p:"wénzhāng",e:"article / essay"},
    {h:"现代",p:"xiàndài",e:"modern"},{h:"效果",p:"xiàoguǒ",e:"effect / result"},
    {h:"心理",p:"xīnlǐ",e:"psychology / mind"},{h:"逐渐",p:"zhújiàn",e:"gradually"},
    {h:"自然",p:"zìrán",e:"nature / natural"},{h:"总结",p:"zǒngjié",e:"to summarize"},
    {h:"作用",p:"zuòyòng",e:"function / effect"},{h:"组织",p:"zǔzhī",e:"to organize"},
    {h:"意义",p:"yìyì",e:"meaning / significance"},{h:"不仅",p:"bùjǐn",e:"not only"},
    {h:"甚至",p:"shènzhì",e:"even / go so far as"}
  ],
  5: [
    {h:"摆脱",p:"bǎituō",e:"to break free"},{h:"彻底",p:"chèdǐ",e:"thorough"},
    {h:"承担",p:"chéngdān",e:"to bear / undertake"},{h:"程度",p:"chéngdù",e:"degree / extent"},
    {h:"持续",p:"chíxù",e:"to continue / persist"},{h:"促进",p:"cùjìn",e:"to promote"},
    {h:"大量",p:"dàliàng",e:"large quantity"},{h:"导致",p:"dǎozhì",e:"to lead to"},
    {h:"地位",p:"dìwèi",e:"position / status"},{h:"对象",p:"duìxiàng",e:"object / partner"},
    {h:"反对",p:"fǎnduì",e:"to oppose"},{h:"范围",p:"fànwéi",e:"scope / range"},
    {h:"否则",p:"fǒuzé",e:"otherwise"},{h:"负担",p:"fùdān",e:"burden"},
    {h:"公平",p:"gōngpíng",e:"fair / just"},{h:"贡献",p:"gòngxiàn",e:"contribution"},
    {h:"观念",p:"guānniàn",e:"concept / idea"},{h:"核心",p:"héxīn",e:"core"},
    {h:"后果",p:"hòuguǒ",e:"consequence"},{h:"激烈",p:"jīliè",e:"intense / fierce"},
    {h:"集中",p:"jízhōng",e:"to concentrate"},{h:"坚持",p:"jiānchí",e:"to persist"},
    {h:"建立",p:"jiànlì",e:"to establish"},{h:"交流",p:"jiāoliú",e:"to exchange"},
    {h:"接受",p:"jiēshòu",e:"to accept"},{h:"结合",p:"jiéhé",e:"to combine"},
    {h:"解释",p:"jiěshì",e:"to explain"},{h:"精神",p:"jīngshén",e:"spirit / energy"},
    {h:"控制",p:"kòngzhì",e:"to control"},{h:"扩大",p:"kuòdà",e:"to expand"},
    {h:"理论",p:"lǐlùn",e:"theory"},{h:"力量",p:"lìliàng",e:"strength / power"},
    {h:"内容",p:"nèiróng",e:"content"},{h:"判断",p:"pànduàn",e:"to judge"},
    {h:"培训",p:"péixùn",e:"to train"},{h:"评价",p:"píngjià",e:"to evaluate"},
    {h:"平衡",p:"pínghéng",e:"balance"},{h:"态度",p:"tàidu",e:"attitude"},
    {h:"体现",p:"tǐxiàn",e:"to embody / reflect"},{h:"提供",p:"tígōng",e:"to provide"},
    {h:"突破",p:"tūpò",e:"breakthrough"},{h:"危机",p:"wēijī",e:"crisis"},
    {h:"维护",p:"wéihù",e:"to maintain"},{h:"文明",p:"wénmíng",e:"civilization"},
    {h:"无论",p:"wúlùn",e:"no matter / regardless"},{h:"系统",p:"xìtǒng",e:"system"},
    {h:"效率",p:"xiàolǜ",e:"efficiency"},{h:"信任",p:"xìnrèn",e:"to trust"},
    {h:"要求",p:"yāoqiú",e:"requirement"},{h:"意识",p:"yìshí",e:"consciousness"},
    {h:"原则",p:"yuánzé",e:"principle"},{h:"责任",p:"zérèn",e:"responsibility"},
    {h:"增强",p:"zēngqiáng",e:"to strengthen"},{h:"正确",p:"zhèngquè",e:"correct"},
    {h:"支持",p:"zhīchí",e:"to support"},{h:"直接",p:"zhíjiē",e:"direct"},
    {h:"追求",p:"zhuīqiú",e:"to pursue"},{h:"财富",p:"cáifù",e:"wealth"},
    {h:"超过",p:"chāoguò",e:"to exceed"},{h:"尝试",p:"chángshì",e:"to try"},
    {h:"独特",p:"dútè",e:"unique"},{h:"格外",p:"géwài",e:"especially"},
    {h:"开心",p:"kāixīn",e:"happy"},{h:"连续",p:"liánxù",e:"consecutive"},
    {h:"年代",p:"niándài",e:"era / decade"}
  ],
  6: [
    {h:"辩证",p:"biànzhèng",e:"dialectical"},{h:"抽象",p:"chōuxiàng",e:"abstract"},
    {h:"传承",p:"chuánchéng",e:"to inherit"},{h:"颠覆",p:"diānfù",e:"to subvert"},
    {h:"繁荣",p:"fánróng",e:"prosperous"},{h:"反思",p:"fǎnsī",e:"to reflect"},
    {h:"复杂",p:"fùzá",e:"complex"},{h:"根本",p:"gēnběn",e:"fundamental"},
    {h:"格局",p:"géjú",e:"pattern / structure"},{h:"规范",p:"guīfàn",e:"norm / standard"},
    {h:"过渡",p:"guòdù",e:"transition"},{h:"机制",p:"jīzhì",e:"mechanism"},
    {h:"客观",p:"kèguān",e:"objective"},{h:"论证",p:"lùnzhèng",e:"to argue / prove"},
    {h:"矛盾",p:"máodùn",e:"contradiction"},{h:"内涵",p:"nèihán",e:"connotation / depth"},
    {h:"批判",p:"pīpàn",e:"to critique"},{h:"潜力",p:"qiánlì",e:"potential"},
    {h:"全面",p:"quánmiàn",e:"comprehensive"},{h:"融合",p:"rónghé",e:"to integrate"},
    {h:"生态",p:"shēngtài",e:"ecology"},{h:"实质",p:"shízhì",e:"substance / essence"},
    {h:"探索",p:"tànsuǒ",e:"to explore"},{h:"体系",p:"tǐxì",e:"system / framework"},
    {h:"趋势",p:"qūshì",e:"trend"},{h:"权衡",p:"quánhéng",e:"to weigh / balance"},
    {h:"认知",p:"rènzhī",e:"cognition"},{h:"升华",p:"shēnghuá",e:"to sublimate"},
    {h:"微妙",p:"wēimiào",e:"subtle / delicate"},{h:"现象",p:"xiànxiàng",e:"phenomenon"},
    {h:"演变",p:"yǎnbiàn",e:"to evolve"},{h:"整体",p:"zhěngtǐ",e:"whole / overall"},
    {h:"主观",p:"zhǔguān",e:"subjective"},{h:"自主",p:"zìzhǔ",e:"autonomous"},
    {h:"约束",p:"yuēshù",e:"to constrain"},{h:"运作",p:"yùnzuò",e:"to operate"},
    {h:"层次",p:"céngcì",e:"level / hierarchy"},{h:"独特性",p:"dútèxìng",e:"uniqueness"},
    {h:"多元",p:"duōyuán",e:"pluralistic / diverse"},{h:"底层",p:"dǐcéng",e:"grassroots"},
    {h:"概括",p:"gàikuò",e:"to summarize"},{h:"局限",p:"júxiàn",e:"limitation"},
    {h:"模式",p:"móshì",e:"model / pattern"},{h:"转化",p:"zhuǎnhuà",e:"to transform"},
    {h:"遵循",p:"zūnxún",e:"to follow"},{h:"承载",p:"chéngzài",e:"to carry / bear"},
    {h:"触发",p:"chùfā",e:"to trigger"},{h:"统筹",p:"tǒngchóu",e:"to plan overall"}
  ]
};

const LEVEL_SIZES = {1:300,2:500,3:1000,4:2000,5:3600,6:5400};
const LEVEL_NAMES = {1:"HSK 1",2:"HSK 2",3:"HSK 3",4:"HSK 4",5:"HSK 5",6:"HSK 6"};
const BASELINE_MS = 2 * 60 * 1000;
const DAILY_GOAL = 25; // cards per day

// ─── SM-2 Spaced Repetition ───────────────────────────────────────────────
function sm2Next(srs={}, rating) {
  const q = Math.max(0, rating - 1);
  let { ef=2.5, interval=1, repetitions=0 } = srs;
  if (q < 3) { repetitions=0; interval=1; }
  else {
    if (repetitions===0) interval=1;
    else if (repetitions===1) interval=6;
    else interval = Math.round(interval * ef);
    repetitions++;
  }
  ef = Math.max(1.3, ef + 0.1 - (4-q)*(0.08+(4-q)*0.02));
  const due = new Date(); due.setDate(due.getDate()+interval);
  return { ef, interval, repetitions, dueDate:due.toISOString(), lastReviewed:new Date().toISOString() };
}
function isDue(srs) { return !srs?.dueDate || new Date(srs.dueDate)<=new Date(); }

// ─── Learning queue builder ───────────────────────────────────────────────
function buildDailyQueue(data) {
  if (!data) return [];
  const lvl = data.currentLevel || 1;
  const cards = [];
  // Priority 1: due SRS cards
  for (let l=1; l<=Math.min(lvl+1,6); l++) {
    HSK_VOCAB[l].forEach((w,i) => {
      const key=`${l}-${i}`;
      const srs = data.srsData?.[key];
      const score = data.scores?.[key];
      if (srs && isDue(srs) && (score||0) < 5) cards.push({...w,level:l,idx:i,srs,isNew:false});
    });
  }
  // Priority 2: new words at current level not yet seen
  const newCards = [];
  for (let l=lvl; l<=Math.min(lvl+1,6); l++) {
    HSK_VOCAB[l].forEach((w,i) => {
      const key=`${l}-${i}`;
      if (!data.scores?.[key]) newCards.push({...w,level:l,idx:i,srs:null,isNew:true});
    });
  }
  // shuffle new cards for variety
  for (let i=newCards.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[newCards[i],newCards[j]]=[newCards[j],newCards[i]];}
  // due SRS cards first, then new words, capped at 25
  return [...cards, ...newCards].slice(0, 25);
}

// ─── Streak helpers ──────────────────────────────────────────────────────
function todayStr() { return new Date().toISOString().slice(0,10); }
function updateStreak(data) {
  const today = todayStr();
  const last = data.lastStudyDate;
  const yesterday = new Date(); yesterday.setDate(yesterday.getDate()-1);
  const yStr = yesterday.toISOString().slice(0,10);
  let streak = data.streak || 0;
  if (last===today) return { streak, lastStudyDate:today };
  if (last===yStr) streak++;
  else if (last && last!==today) streak=1;
  else streak=1;
  return { streak, lastStudyDate:today };
}

// ─── Storage ─────────────────────────────────────────────────────────────
async function save(d) { try { await window.storage.set("hsk-v3",JSON.stringify(d)); } catch{} }
async function load() { try { const r=await window.storage.get("hsk-v3"); return r?JSON.parse(r.value):null; } catch{return null;} }



// ═══════════════════════════════════════════════════════════════════════════
// DESIGN TOKENS — Black & Blue dark theme
// ═══════════════════════════════════════════════════════════════════════════
const T = {
  bg:        "#080C10",
  surface:   "#0E1520",
  surfaceAlt:"#111A28",
  border:    "#1A2E4A",
  borderMid: "#1E4080",
  accent:    "#2D7EFF",
  accentSoft:"#0D2340",
  text:      "#E8F0FF",
  textMid:   "#7AADFF",
  textSoft:  "#3A6099",
  green:     "#22C55E",
  greenSoft: "#052E16",
  amber:     "#F59E0B",
  amberSoft: "#1C1000",
  red:       "#EF4444",
  redSoft:   "#1F0505",
  lv: {
    1:"#22C55E", 2:"#2D7EFF", 3:"#F59E0B",
    4:"#EF4444", 5:"#A855F7", 6:"#EC4899"
  },
  lvSoft: {
    1:"#052E16", 2:"#0D2340", 3:"#1C1000",
    4:"#1F0505", 5:"#1A0533", 6:"#1F0518"
  }
};

const CSS = `
  @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+SC:wght@400;500;700&display=swap');
  *, *::before, *::after { box-sizing:border-box; margin:0; padding:0; }
  body { background:#080C10; font-family:'SimSun','宋体','Noto Sans SC',serif; color:#E8F0FF; }
  ::-webkit-scrollbar { width:4px; }
  ::-webkit-scrollbar-track { background:#080C10; }
  ::-webkit-scrollbar-thumb { background:#1A2E4A; border-radius:4px; }
  @keyframes fadeUp { from{opacity:0;transform:translateY(14px)} to{opacity:1;transform:none} }
  @keyframes pop { 0%{transform:scale(0.95)} 60%{transform:scale(1.04)} 100%{transform:scale(1)} }
  @keyframes spin { to{transform:rotate(360deg)} }
  @keyframes shimmer { 0%,100%{opacity:0.4} 50%{opacity:1} }
  @keyframes glow { 0%,100%{text-shadow:0 0 20px #2D7EFF55} 50%{text-shadow:0 0 40px #2D7EFFaa,0 0 80px #2D7EFF33} }
  .fadeUp { animation:fadeUp 0.3s ease forwards; }
  .pop { animation:pop 0.3s ease forwards; }
  .hanzi-glow { animation:glow 3s ease-in-out infinite; }
  button { font-family:'SimSun','宋体','Noto Sans SC',serif; }
`;

// ─── Sub-components ───────────────────────────────────────────────────────
function Card({children, style={}}) {
  return <div style={{background:T.surface,border:`1px solid ${T.border}`,borderRadius:20,
    padding:28,maxWidth:520,width:"100%",boxShadow:"0 4px 32px rgba(0,0,0,0.6)",...style}}>{children}</div>;
}

function Btn({children,variant="primary",onClick,disabled,style={}}) {
  const base={padding:"11px 22px",borderRadius:12,border:"none",cursor:disabled?"not-allowed":"pointer",
    fontSize:14,fontWeight:700,transition:"all 0.17s",opacity:disabled?0.45:1,...style};
  const variants={
    primary:{background:T.accent,color:"#fff",boxShadow:"0 2px 10px rgba(59,130,246,0.25)"},
    green:{background:T.green,color:"#fff",boxShadow:"0 2px 10px rgba(5,150,105,0.2)"},
    ghost:{background:T.surfaceAlt,color:T.textMid,border:`1px solid ${T.border}`},
    danger:{background:T.redSoft,color:T.red,border:`1px solid ${T.red}44`},
  };
  return <button style={{...base,...variants[variant]}} onClick={onClick} disabled={disabled}>{children}</button>;
}

function LevelBadge({level}) {
  return <span style={{display:"inline-block",padding:"3px 11px",borderRadius:20,
    fontSize:12,fontWeight:800,letterSpacing:"0.04em",
    background:T.lvSoft[level],color:T.lv[level],border:`1.5px solid ${T.lv[level]}55`}}>
    {LEVEL_NAMES[level]}
  </span>;
}

function Stars({value,onChange,size=34}) {
  const [hov,setHov]=useState(0);
  const labels=["","Saw it once","Vaguely know it","Know it roughly","Know it well","Mastered it!"];
  return (
    <div style={{display:"flex",flexDirection:"column",alignItems:"center",gap:6}}>
      <div style={{display:"flex",gap:6}}>
        {[1,2,3,4,5].map(s=>(
          <button key={s} onClick={()=>onChange(s)} onMouseEnter={()=>setHov(s)} onMouseLeave={()=>setHov(0)}
            style={{background:"none",border:"none",cursor:"pointer",fontSize:size,lineHeight:1,
              color:s<=(hov||value)?"#F59E0B":"#D1D5DB",
              transform:s<=(hov||value)?"scale(1.18)":"scale(1)",transition:"all 0.12s",padding:2}}>★</button>
        ))}
      </div>
      {(hov||value)>0&&<span style={{color:T.textSoft,fontSize:12,fontWeight:600}}>{labels[hov||value]}</span>}
    </div>
  );
}

function ProgressBar({pct,color,height=7}) {
  return <div style={{height,background:T.surfaceAlt,borderRadius:8,overflow:"hidden"}}>
    <div style={{height:"100%",width:`${Math.min(pct,100)}%`,background:color,
      borderRadius:8,transition:"width 0.7s ease"}}/>
  </div>;
}

function StreakFlame({count}) {
  const active = count>0;
  return (
    <div style={{display:"flex",alignItems:"center",gap:6,background:active?T.amberSoft:T.surfaceAlt,
      border:`1.5px solid ${active?"#F59E0B44":T.border}`,borderRadius:12,padding:"6px 14px"}}>
      <span style={{fontSize:20}}>{active?"🔥":"❄️"}</span>
      <div>
        <div style={{fontSize:18,fontWeight:900,color:active?T.amber:T.textSoft,lineHeight:1}}>{count}</div>
        <div style={{fontSize:10,color:active?T.amber:T.textSoft,fontWeight:700}}>day streak</div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════════════════════════
// MAIN APP
// ═══════════════════════════════════════════════════════════════════════════
export default function App() {
  const [screen,setScreen]=useState("loading");
  const [data,setData]=useState(null);

  // baseline
  const [bQueue,setBQueue]=useState([]);
  const [bIdx,setBIdx]=useState(0);
  const [bRevealed,setBRevealed]=useState(false);
  const [bPending,setBPending]=useState(0);
  const [bScores,setBScores]=useState({});
  const [bTimeLeft,setBTimeLeft]=useState(BASELINE_MS);

  // daily learn
  const [dQueue,setDQueue]=useState([]);
  const [dIdx,setDIdx]=useState(0);
  const [dRevealed,setDRevealed]=useState(false);
  const [dScore,setDScore]=useState(0);
  const [dSessionScores,setDSessionScores]=useState([]);

  const timerRef=useRef(null);

  // ── load ──
  useEffect(()=>{
    load().then(d=>{
      setData(d);
      // Only show baseline on first ever visit (no saved data).
      // Returning users always go straight to dashboard.
      setScreen(d ? "dashboard" : "welcome");
    });
  },[]);

  // ── baseline timer ──
  useEffect(()=>{
    if (screen!=="baseline") { clearInterval(timerRef.current); return; }
    timerRef.current=setInterval(()=>{
      setBTimeLeft(t=>{
        if(t<=1000){ clearInterval(timerRef.current); setScreen("baselineResult"); return 0; }
        return t-1000;
      });
    },1000);
    return ()=>clearInterval(timerRef.current);
  },[screen]);

  // ── start baseline ──
  const startBaseline = useCallback(()=>{
    const q=[];
    Object.entries(HSK_VOCAB).forEach(([l,words])=>words.forEach((w,i)=>q.push({...w,level:Number(l),idx:i})));
    for(let i=q.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[q[i],q[j]]=[q[j],q[i]];}
    setBQueue(q); setBIdx(0); setBRevealed(false); setBPending(0); setBScores({}); setBTimeLeft(BASELINE_MS);
    setScreen("baseline");
  },[]);

  // score 4-5 = fully known, 3 = partial credit (0.5), 1-2 = unknown
  const computeSummary = (scoreMap)=>{
    const s={};
    Object.entries(HSK_VOCAB).forEach(([l,words])=>{
      let seen=0, known=0;
      words.forEach((_,i)=>{
        const k=`${l}-${i}`;
        const rating=scoreMap[k];
        if(rating!==undefined){
          seen++;
          if(rating>=4) known+=1;
          else if(rating===3) known+=0.5;
          // 1-2: no credit
        }
      });
      s[Number(l)]={seen, known:Math.round(known), total:words.length};
    });
    return s;
  };

  // More accurate level derivation:
  // - Requires at least 3 seen cards per level to count it
  // - Uses 75% threshold (not 65%) for "passing" a level
  // - Weights mastery by score (4-5 = fully known, 3 = partially, 1-2 = unknown)
  // - Finds the highest level where the user has solid mastery before the drop-off
  const deriveLevel = (summary)=>{
    let bestLevel = 1;
    for(let l=1;l<=6;l++){
      const s=summary[l];
      if(!s || s.seen < 3) continue; // need at least 3 data points
      const pct = s.known / s.seen;
      if(pct >= 0.75) {
        bestLevel = l; // passed this level — keep going up
      } else {
        return bestLevel; // dropped below threshold — this is the ceiling
      }
    }
    return bestLevel;
  };

  const submitBaselineCard = ()=>{
    if(!bPending) return;
    const card=bQueue[bIdx];
    const key=`${card.level}-${card.idx}`;
    const ns={...bScores,[key]:bPending};
    setBScores(ns); setBPending(0); setBRevealed(false);
    if(bIdx+1>=bQueue.length){ clearInterval(timerRef.current); setScreen("baselineResult"); }
    else setBIdx(p=>p+1);
  };

  const saveBaseline = async ()=>{
    const summary=computeSummary(bScores);
    const level=deriveLevel(summary);
    const srsData={};
    Object.entries(bScores).forEach(([key,rating])=>{ srsData[key]=sm2Next({},rating); });
    const {streak,lastStudyDate}=updateStreak(data||{});
    const newData={
      scores:bScores, srsData, summary,
      currentLevel:level,
      weekStart:new Date().toISOString().slice(0,10),
      createdAt:new Date().toISOString(),
      streak, lastStudyDate,
      studyHistory: data?.studyHistory||[],
    };
    setData(newData); await save(newData); setScreen("dashboard");
  };

  // ── Daily learn ──
  const startDailyLearn = ()=>{
    const q=buildDailyQueue(data);
    if(!q.length){ alert("No cards due today! Come back tomorrow 🎉"); return; }
    setDQueue(q); setDIdx(0); setDRevealed(false); setDScore(0); setDSessionScores([]);
    setScreen("learn");
  };

  const handleLearnScore = (s)=>{ setDScore(s); };

  const submitLearnCard = async ()=>{
    const card=dQueue[dIdx];
    const key=`${card.level}-${card.idx}`;
    const newSrs=sm2Next(card.srs||{},dScore);
    const newScores={...data.scores,[key]:dScore};
    const newSrsData={...data.srsData,[key]:newSrs};
    const newSessionScores=[...dSessionScores,dScore];
    setDSessionScores(newSessionScores);
    const summary=computeSummary(newScores);
    const level=deriveLevel(summary);
    const {streak,lastStudyDate}=updateStreak(data);
    // track today's count
    const todayStudied=(data.todayStudied||0)+1;
    // add to history
    const today=todayStr();
    const history=[...(data.studyHistory||[])];
    const todayEntry=history.find(h=>h.date===today);
    if(todayEntry) todayEntry.count=(todayEntry.count||0)+1;
    else history.push({date:today,count:1,level});
    if(history.length>30) history.shift();

    const updated={...data,scores:newScores,srsData:newSrsData,summary,
      currentLevel:level,streak,lastStudyDate,todayStudied,studyHistory:history};
    setData(updated); await save(updated);
    setDScore(0); setDRevealed(false);
    if(dIdx+1>=dQueue.length) setScreen("learnComplete");
    else setDIdx(p=>p+1);
  };

  const resetApp = async ()=>{
    if(!window.confirm("Reset all progress?")) return;
    try { await window.storage.delete("hsk-v3"); } catch{}
    setData(null); setScreen("welcome");
  };

  // ─── Screens ────────────────────────────────────────────────────────────
  const root={minHeight:"100vh",background:T.bg,display:"flex",flexDirection:"column",
    alignItems:"center",padding:"24px 16px",gap:0};

  if(screen==="loading") return(
    <div style={{...root,justifyContent:"center"}}><style>{CSS}</style>
      <div style={{fontSize:36,animation:"spin 1s linear infinite",color:T.accent}}>⟳</div>
    </div>
  );

  // ─── WELCOME ────────────────────────────────────────────────────────────
  if(screen==="welcome") return(
    <div style={root}><style>{CSS}</style>
    <Card style={{marginTop:24}} className="fadeUp">
      <div style={{textAlign:"center",marginBottom:28}}>
        <div style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:72,color:T.accent,lineHeight:1,marginBottom:12,textShadow:"0 0 40px #2D7EFF66,0 0 80px #2D7EFF22"}}>汉字</div>
        <h1 style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:22,letterSpacing:"0.12em",color:T.textMid,margin:"0 0 6px"}}>HSK 掌握</h1>
        <p style={{color:T.textSoft,fontSize:12,letterSpacing:"0.05em"}}>New HSK 3.0 · Levels 1–6 · Spaced Repetition</p>
      </div>
      <div style={{background:T.surfaceAlt,borderRadius:14,padding:20,marginBottom:24}}>
        {[["⏱","2-min baseline","Self-rate words to instantly find your HSK level"],
          ["🃏","Daily flashcards","Targeted words to level up from your baseline"],
          ["🔁","SM-2 scheduling","Cards return exactly when you're about to forget"],
          ["🔥","Daily streak","Keep your streak going with a card session every day"]
        ].map(([ic,t,d])=>(
          <div key={t} style={{display:"flex",gap:12,alignItems:"flex-start",marginBottom:14}}>
            <span style={{fontSize:22,minWidth:28}}>{ic}</span>
            <div><div style={{fontWeight:700,fontSize:14,color:T.text}}>{t}</div>
            <div style={{color:T.textSoft,fontSize:12,marginTop:2}}>{d}</div></div>
          </div>
        ))}
      </div>
      <Btn style={{width:"100%",fontSize:16,padding:14}} onClick={startBaseline}>
        Start 2-Minute Baseline →
      </Btn>
    </Card>
    </div>
  );

  // ─── BASELINE ────────────────────────────────────────────────────────────
  if(screen==="baseline") {
    const card=bQueue[bIdx];
    if(!card) return null;
    const mins=Math.floor(bTimeLeft/60000);
    const secs=String(Math.floor((bTimeLeft%60000)/1000)).padStart(2,"0");
    const pct=(bTimeLeft/BASELINE_MS)*100;
    const tColor=bTimeLeft<20000?T.red:bTimeLeft<45000?T.amber:T.green;
    return(
    <div style={root}><style>{CSS}</style>
      <div style={{maxWidth:520,width:"100%",marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <span style={{fontSize:12,color:T.textSoft,fontWeight:700}}>Card {bIdx+1} of {bQueue.length}</span>
          <span style={{fontSize:14,fontWeight:800,color:tColor}}>⏱ {mins}:{secs}</span>
        </div>
        <ProgressBar pct={pct} color={tColor} height={6}/>
      </div>
      <Card className="fadeUp">
        <div style={{textAlign:"center"}}>
          <div style={{marginBottom:14}}><LevelBadge level={card.level}/></div>
          <div className="hanzi-glow" style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:96,color:T.accent,
            lineHeight:1.05,marginBottom:10}}>{card.h}</div>
          {!bRevealed?(
            <Btn variant="ghost" style={{marginTop:16}} onClick={()=>setBRevealed(true)}>
              Reveal Answer
            </Btn>
          ):(
            <div className="fadeUp">
              <div style={{fontSize:17,color:T.textMid,fontWeight:600,marginBottom:4}}>{card.p}</div>
              <div style={{fontSize:21,fontWeight:800,color:T.text,marginBottom:22}}>{card.e}</div>
              <p style={{color:T.textSoft,fontSize:13,fontWeight:600,marginBottom:14}}>How well do you know this?</p>
              <Stars value={bPending} onChange={setBPending}/>
              <Btn style={{width:"100%",marginTop:22,opacity:bPending?1:0.35}}
                onClick={submitBaselineCard} disabled={!bPending}>
                Next Card →
              </Btn>
            </div>
          )}
        </div>
      </Card>
    </div>
    );
  }

  // ─── BASELINE RESULT ──────────────────────────────────────────────────────
  if(screen==="baselineResult") {
    const summary=computeSummary(bScores);
    const level=deriveLevel(summary);
    return(
    <div style={root}><style>{CSS}</style>
    <Card style={{marginTop:24,textAlign:"center"}} className="fadeUp">
      <div style={{fontSize:48,marginBottom:8}}>🎯</div>
      <h2 style={{fontSize:22,fontWeight:900,color:T.text,margin:"0 0 4px"}}>Baseline Complete!</h2>
      <p style={{color:T.textSoft,fontSize:13,fontWeight:600,marginBottom:24}}>
        You rated {Object.keys(bScores).length} words
      </p>
      <div style={{background:T.accentSoft,border:`2px solid ${T.accent}33`,
        borderRadius:16,padding:22,marginBottom:24}}>
        <div style={{fontSize:11,color:T.textMid,fontWeight:800,letterSpacing:"0.1em",
          textTransform:"uppercase",marginBottom:6}}>Your Current Level</div>
        <div style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:42,color:T.accent}}>
          {LEVEL_NAMES[level]}
        </div>
        <div style={{fontSize:12,color:T.textMid,marginTop:4}}>
          Daily learning will focus on levelling up from here
        </div>
      </div>
      <div style={{marginBottom:24}}>
        {Object.entries(summary).map(([l,s])=>{
          if(!s.seen) return null;
          const pct=Math.round((s.known/s.seen)*100);
          return(
            <div key={l} style={{marginBottom:10}}>
              <div style={{display:"flex",justifyContent:"space-between",marginBottom:4}}>
                <LevelBadge level={Number(l)}/>
                <span style={{fontSize:13,fontWeight:700,color:T.lv[l]}}>{s.known}/{s.seen} known ({pct}%)</span>
              </div>
              <ProgressBar pct={pct} color={T.lv[l]}/>
            </div>
          );
        })}
      </div>
      <Btn style={{width:"100%",fontSize:15,padding:14}} onClick={saveBaseline}>
        Start Learning →
      </Btn>
    </Card>
    </div>
    );
  }

  // ─── DASHBOARD ────────────────────────────────────────────────────────────
  if(screen==="dashboard" && data) {
    const summary=data.summary||{};
    const dueCount=()=>{
      let n=0;
      for(let l=1;l<=6;l++) HSK_VOCAB[l].forEach((_,i)=>{ if(isDue(data.srsData?.[`${l}-${i}`])) n++; });
      return Math.min(n,999);
    };
    const due=dueCount();
    const today=todayStr();
    const todayDone=data.studyHistory?.find(h=>h.date===today)?.count||0;
    const progressPct=Math.min(Math.round((todayDone/DAILY_GOAL)*100),100);

    // 7-day history
    const last7=[];
    for(let i=6;i>=0;i--){
      const d=new Date(); d.setDate(d.getDate()-i);
      const ds=d.toISOString().slice(0,10);
      const entry=data.studyHistory?.find(h=>h.date===ds);
      last7.push({date:ds,count:entry?.count||0,label:["Su","Mo","Tu","We","Th","Fr","Sa"][d.getDay()]});
    }
    const maxCount=Math.max(...last7.map(d=>d.count),1);

    return(
    <div style={root}><style>{CSS}</style>
    <div style={{maxWidth:520,width:"100%",display:"flex",flexDirection:"column",gap:14,paddingTop:8}}>

      {/* Header */}
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start"}}>
        <div>
          <div style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:24,color:T.accent}}>我的进度</div>
          <div style={{fontSize:12,color:T.textSoft,fontWeight:700,marginTop:2}}>
            {new Date().toLocaleDateString("en-US",{weekday:"long",month:"long",day:"numeric"})}
          </div>
        </div>
        <StreakFlame count={data.streak||0}/>
      </div>

      {/* Today's progress */}
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:10}}>
          <div style={{fontWeight:800,fontSize:15,color:T.text}}>Today's Goal</div>
          <div style={{fontSize:13,fontWeight:700,color:T.textMid}}>
            {todayDone} / 25 cards
          </div>
        </div>
        <ProgressBar pct={progressPct} color={progressPct>=100?T.green:T.accent}/>
        {progressPct>=100&&<div style={{fontSize:12,color:T.green,fontWeight:700,marginTop:6,textAlign:"center"}}>
          🎉 Goal complete today!
        </div>}
      </Card>

      {/* Current level + action */}
      <Card>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:16}}>
          <div>
            <div style={{fontSize:11,color:T.textSoft,fontWeight:800,textTransform:"uppercase",
              letterSpacing:"0.08em",marginBottom:4}}>Current Level</div>
            <LevelBadge level={data.currentLevel}/>
          </div>
          <div style={{textAlign:"right"}}>
            <div style={{fontSize:11,color:T.textSoft,fontWeight:800,textTransform:"uppercase",
              letterSpacing:"0.08em",marginBottom:4}}>Due</div>
            <div style={{fontSize:20,fontWeight:900,color:due>0?T.accent:T.green}}>{due}</div>
          </div>
        </div>
        <Btn style={{width:"100%",fontSize:15,padding:13}} onClick={startDailyLearn}
          disabled={due===0&&todayDone>=DAILY_GOAL}>
          {todayDone>=DAILY_GOAL && due===0 ? "✅ All done for today!" : `📚 Start Today's 25 Cards`}
        </Btn>
      </Card>

      {/* 7-day chart */}
      <Card>
        <div style={{fontWeight:800,fontSize:14,color:T.text,marginBottom:16}}>7-Day Activity</div>
        <div style={{display:"flex",gap:6,alignItems:"flex-end",height:70,marginBottom:8}}>
          {last7.map((d,i)=>{
            const h=Math.max(6,Math.round((d.count/maxCount)*64));
            const isToday=d.date===today;
            return(
              <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",gap:4}}>
                <div style={{width:"100%",height:h,background:isToday?T.accent:d.count>0?T.accentSoft:T.surfaceAlt,
                  borderRadius:6,border:`1.5px solid ${isToday?T.accent:d.count>0?T.borderMid:T.border}`,
                  transition:"height 0.5s ease"}}/>
                <span style={{fontSize:9,fontWeight:700,color:isToday?T.accent:T.textSoft}}>{d.label}</span>
              </div>
            );
          })}
        </div>
        <div style={{display:"flex",justifyContent:"space-between",fontSize:11,color:T.textSoft,fontWeight:700}}>
          <span>0</span><span>Cards studied per day</span><span>{maxCount}</span>
        </div>
      </Card>

      {/* Level coverage */}
      <Card>
        <div style={{fontWeight:800,fontSize:14,color:T.text,marginBottom:16}}>Vocabulary Coverage</div>
        {[1,2,3,4,5,6].map(l=>{
          const s=summary[l]||{seen:0,known:0};
          const pct=s.seen>0?Math.round((s.known/s.seen)*100):0;
          return(
            <div key={l} style={{marginBottom:12}}>
              <div style={{display:"flex",justifyContent:"space-between",
                alignItems:"center",marginBottom:5}}>
                <LevelBadge level={l}/>
                <span style={{fontSize:12,fontWeight:700,color:T.lv[l]}}>
                  {s.seen>0
                    ? `${s.known} / ${s.seen} seen (${pct}%)`
                    : <span style={{color:T.textSoft,fontWeight:500}}>Not started</span>}
                </span>
              </div>
              {s.seen>0 && <ProgressBar pct={pct} color={T.lv[l]}/>}
            </div>
          );
        })}
      </Card>

      {/* Actions */}
      <Card>
        <div style={{display:"flex",gap:10}}>
          <Btn variant="ghost" style={{flex:1}} onClick={startBaseline}>⏱ Retest Baseline</Btn>
          <Btn variant="danger" style={{flex:1}} onClick={resetApp}>🗑 Reset</Btn>
        </div>
      </Card>

    </div>
    </div>
    );
  }

  // ─── DAILY LEARN ────────────────────────────────────────────────────────
  if(screen==="learn") {
    const card=dQueue[dIdx];
    if(!card) return null;
    const pct=Math.round(((dIdx)/dQueue.length)*100);
    return(
    <div style={root}><style>{CSS}</style>
      <div style={{maxWidth:520,width:"100%",marginBottom:14}}>
        <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:8}}>
          <button style={{background:"none",border:"none",cursor:"pointer",
            color:T.textMid,fontSize:13,fontWeight:700,padding:0}} onClick={()=>setScreen("dashboard")}>
            ← Back
          </button>
          <span style={{fontSize:13,fontWeight:700,color:T.textMid}}>{dIdx+1} / {dQueue.length}</span>
        </div>
        <ProgressBar pct={pct} color={T.accent}/>
      </div>
      <Card className="fadeUp">
        <div style={{textAlign:"center"}}>
          <div style={{display:"flex",gap:8,justifyContent:"center",alignItems:"center",marginBottom:14}}>
            <LevelBadge level={card.level}/>
            {card.isNew&&<span style={{background:T.greenSoft,color:T.green,border:`1px solid ${T.green}33`,
              borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:800}}>NEW</span>}
            {!card.isNew&&card.srs&&<span style={{background:T.surfaceAlt,color:T.textSoft,
              border:`1px solid ${T.border}`,borderRadius:20,padding:"2px 10px",fontSize:11,fontWeight:700}}>
              interval {card.srs.interval}d
            </span>}
          </div>
          <div className="hanzi-glow" style={{fontFamily:"'SimSun','宋体','Noto Sans SC',serif",fontSize:96,color:T.accent,
            lineHeight:1.05,marginBottom:10}}>{card.h}</div>
          {!dRevealed?(
            <Btn variant="ghost" style={{marginTop:16,padding:"12px 28px"}} onClick={()=>setDRevealed(true)}>
              Reveal Answer
            </Btn>
          ):(
            <div className="fadeUp">
              <div style={{fontSize:18,color:T.textMid,fontWeight:600,marginBottom:4}}>{card.p}</div>
              <div style={{fontSize:22,fontWeight:800,color:T.text,marginBottom:20}}>{card.e}</div>
              {!dScore?(
                <>
                  <p style={{color:T.textSoft,fontSize:13,fontWeight:700,marginBottom:14}}>
                    How well do you know this?
                  </p>
                  <Stars value={dScore} onChange={handleLearnScore}/>
                </>
              ):(
                <Btn style={{width:"100%",marginTop:18,fontSize:15,padding:13}} onClick={submitLearnCard}>
                  {dIdx+1<dQueue.length?"Next Card →":"Finish Session ✓"}
                </Btn>
              )}
            </div>
          )}
        </div>
      </Card>
    </div>
    );
  }

  // ─── LEARN COMPLETE ──────────────────────────────────────────────────────
  if(screen==="learnComplete") {
    const avg=dSessionScores.length>0?dSessionScores.reduce((a,b)=>a+b,0)/dSessionScores.length:0;
    const mastered=dSessionScores.filter(s=>s>=4).length;
    const struggled=dSessionScores.filter(s=>s<=2).length;
    return(
    <div style={root}><style>{CSS}</style>
    <Card style={{marginTop:24,textAlign:"center"}} className="pop">
      <div style={{fontSize:52,marginBottom:12}}>
        {avg>=4?"🏆":avg>=3?"⭐":"📚"}
      </div>
      <h2 style={{fontSize:24,fontWeight:900,color:T.text,margin:"0 0 4px"}}>Session Complete!</h2>
      <p style={{color:T.textSoft,fontSize:13,fontWeight:600,marginBottom:24}}>
        You reviewed {dSessionScores.length} cards
      </p>
      <div style={{display:"flex",gap:10,marginBottom:24}}>
        {[
          [mastered,"Mastered",T.green,T.greenSoft],
          [dSessionScores.length-mastered-struggled,"Okay",T.accent,T.accentSoft],
          [struggled,"Struggled",T.red,T.redSoft],
        ].map(([n,l,c,bg])=>(
          <div key={l} style={{flex:1,background:bg,borderRadius:12,padding:"14px 8px",
            border:`1.5px solid ${c}33`}}>
            <div style={{fontSize:26,fontWeight:900,color:c}}>{n}</div>
            <div style={{fontSize:11,fontWeight:700,color:c}}>{l}</div>
          </div>
        ))}
      </div>
      {/* streak display */}
      <div style={{background:T.amberSoft,border:`1.5px solid #F59E0B44`,borderRadius:14,
        padding:"14px 20px",marginBottom:24,display:"flex",alignItems:"center",gap:12,
        justifyContent:"center"}}>
        <span style={{fontSize:32}}>🔥</span>
        <div>
          <div style={{fontSize:22,fontWeight:900,color:T.amber}}>{data.streak} day streak</div>
          <div style={{fontSize:12,color:T.amber,fontWeight:700}}>Keep it going tomorrow!</div>
        </div>
      </div>
      <Btn style={{width:"100%",fontSize:15,padding:13}} onClick={()=>setScreen("dashboard")}>
        Back to Dashboard
      </Btn>
    </Card>
    </div>
    );
  }

  return <div style={root}><style>{CSS}</style><div style={{color:T.textSoft}}>Loading…</div></div>;
}

