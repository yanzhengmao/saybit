const SEEDS = [
  {
    theme: "咖啡店点单", emoji: "☕", partnerRole: "店员",
    openerEn: "Hi there! What can I get started for you today?", openerCn: "你好！今天想喝点什么？",
    scaffold: "I'd like a …（我想要一杯……）",
    exampleEn: "I'd like a latte, please.", exampleCn: "请给我一杯拿铁。",
    words: ["latte 拿铁", "oat milk 燕麦奶", "for here 堂食", "to go 带走"],
    goals: ["点一杯饮品", "说明口味和要求", "确认金额并道谢"],
    subs: [
      { name: "点咖啡", openerEn: "Welcome! What would you like to drink today?", openerCn: "欢迎！今天想喝什么？",
        scaffold: "Could I get a …（请给我一杯……）",
        exampleEn: "Could I get a hot Americano with no sugar?", exampleCn: "请给我一杯热美式，不加糖。",
        words: ["Americano 美式", "hot/iced 热的/冰的", "no sugar 不加糖", "size 杯型"],
        goals: ["说出想喝的咖啡", "选择杯型和冷热", "确认订单"] },
      { name: "找座位", openerEn: "Hi! First time here? Let me know if you need anything.", openerCn: "你好！第一次来吗？需要帮忙随时说。",
        scaffold: "Excuse me, is this seat …（请问这个座位……）",
        exampleEn: "Excuse me, is this seat taken?", exampleCn: "请问这个座位有人吗？",
        words: ["taken 有人坐", "by the window 靠窗", "upstairs 楼上", "charge 充电"],
        goals: ["询问座位是否可用", "提出座位偏好", "道谢并确认"] },
      { name: "结账打包", openerEn: "All set? Can I get you anything else today?", openerCn: "都好了吗？还要再来点什么吗？",
        scaffold: "Could I get …（能帮我……）",
        exampleEn: "Could I get this to go, and the check, please?", exampleCn: "这个帮我打包，另外请结账。",
        words: ["to go 打包", "the check 账单", "pay by card 刷卡", "receipt 小票"],
        goals: ["要求打包", "询问支付方式", "要小票并道谢"] },
    ],
  },
  {
    theme: "餐厅点餐", emoji: "🍜", partnerRole: "服务员",
    openerEn: "Good evening! Are you ready to order, or do you need a few more minutes?", openerCn: "晚上好！可以点餐了吗，还是再看几分钟？",
    scaffold: "I'll have the …（我要……）",
    exampleEn: "I'll have the tomato pasta and a side salad.", exampleCn: "我要番茄意面和一份配菜沙拉。",
    words: ["menu 菜单", "order 点餐", "side dish 配菜", "spicy 辣"],
    goals: ["点主菜和配菜", "说明口味", "确认订单"],
    subs: [
      { name: "看菜单点菜", openerEn: "Here's our menu. Today's special is the grilled salmon.", openerCn: "这是菜单，今天的特价菜是烤三文鱼。",
        scaffold: "What do you recommend for …（你推荐什么……）",
        exampleEn: "What do you recommend for two people?", exampleCn: "两个人吃，你推荐什么？",
        words: ["recommend 推荐", "special 特价菜", "portion 份量", "allergy 过敏"],
        goals: ["询问推荐或招牌菜", "点够两人的菜量", "说明忌口"] },
      { name: "催菜换菜", openerEn: "Is everything okay with your meal so far?", openerCn: "目前用餐还顺利吗？",
        scaffold: "Excuse me, could you check on …（麻烦帮我看看……）",
        exampleEn: "Excuse me, could you check on my order? I've been waiting for twenty minutes.", exampleCn: "麻烦帮我看下我的菜，我已经等了二十分钟了。",
        words: ["order 订单", "wait 等待", "wrong dish 上错的菜", "change 更换"],
        goals: ["礼貌催菜", "说明问题并请求更换", "确认处理结果"] },
      { name: "结账打包", openerEn: "How was everything? Would you like the bill?", openerCn: "吃得还满意吗？需要账单吗？",
        scaffold: "Could we have the …（请给我们……）",
        exampleEn: "Could we have the bill, please? And a box for the leftovers.", exampleCn: "请给我们账单，再拿一个盒子装剩菜。",
        words: ["bill 账单", "leftovers 剩菜", "box 打包盒", "split 分开付"],
        goals: ["要账单", "打包剩菜", "完成支付并道谢"] },
    ],
  },
  {
    theme: "超市购物", emoji: "🛒", partnerRole: "店员",
    openerEn: "Hi! Let me know if you need help finding anything.", openerCn: "你好！需要找什么东西随时叫我。",
    scaffold: "Excuse me, where can I find …（请问哪里有……）",
    exampleEn: "Excuse me, where can I find the olive oil?", exampleCn: "请问橄榄油在哪里？",
    words: ["aisle 货架通道", "on sale 促销", "brand 牌子", "checkout 收银台"],
    goals: ["找到商品", "询问价格或优惠", "去结账并道谢"],
    subs: [
      { name: "问商品位置", openerEn: "Looking for something? I can point you in the right direction.", openerCn: "在找什么吗？我可以给你指路。",
        scaffold: "Excuse me, which aisle is …（请问哪个通道有……）",
        exampleEn: "Excuse me, which aisle is the soy sauce in?", exampleCn: "请问酱油在哪个货架通道？",
        words: ["aisle 通道", "shelf 货架", "next to 旁边", "top/bottom 上面/下面"],
        goals: ["说出要找的商品", "听懂位置指引", "找不到时请求带路"] },
      { name: "问价格优惠", openerEn: "Hi! We've got some good deals this week. Can I help?", openerCn: "你好！这周有不少优惠，需要帮忙吗？",
        scaffold: "How much is …（……多少钱）",
        exampleEn: "How much is this shampoo? Is it on sale this week?", exampleCn: "这瓶洗发水多少钱？这周有促销吗？",
        words: ["on sale 促销", "discount 折扣", "buy one get one 买一送一", "membership 会员"],
        goals: ["询问价格", "确认优惠活动", "决定是否购买"] },
      { name: "退换货", openerEn: "Hi, what can I do for you at customer service today?", openerCn: "你好，客服台有什么可以帮你？",
        scaffold: "I'd like to return …（我想退……）",
        exampleEn: "I'd like to return this kettle. It stopped working after two days.", exampleCn: "我想退这个水壶，用了两天就坏了。",
        words: ["return 退货", "exchange 换货", "receipt 小票", "refund 退款"],
        goals: ["说明商品和原因", "出示购买凭证", "确认退款或换货方式"] },
    ],
  },
  {
    theme: "机场值机", emoji: "✈️", partnerRole: "地勤人员",
    openerEn: "Good morning! May I see your passport and booking, please?", openerCn: "早上好！请出示护照和预订信息。",
    scaffold: "I'd like to check in for …（我要值机……）",
    exampleEn: "I'd like to check in for the flight to Singapore.", exampleCn: "我要办理飞往新加坡航班的值机。",
    words: ["passport 护照", "booking 预订", "boarding pass 登机牌", "gate 登机口"],
    goals: ["出示证件完成值机", "确认座位和行李", "问清登机口和时间"],
    subs: [
      { name: "办登机牌", openerEn: "Hello! Which flight are you on today?", openerCn: "你好！今天乘坐哪个航班？",
        scaffold: "I'm on flight …（我的航班是……）",
        exampleEn: "I'm on flight CA1831 to Shanghai. Could I have my boarding pass?", exampleCn: "我乘 CA1831 去上海，请给我登机牌。",
        words: ["flight 航班", "boarding pass 登机牌", "ID 证件", "confirm 确认"],
        goals: ["报出航班信息", "递上证件领登机牌", "核对登机时间"] },
      { name: "托运行李", openerEn: "How many bags are you checking in today?", openerCn: "今天托运几件行李？",
        scaffold: "I have … bags to check in.（我有……件行李要托运）",
        exampleEn: "I have one suitcase to check in. Is it within the weight limit?", exampleCn: "我托运一个箱子，重量没超吧？",
        words: ["suitcase 行李箱", "weight limit 重量限制", "overweight 超重", "carry-on 随身行李"],
        goals: ["说明托运数量", "确认重量是否超限", "询问超重费用"] },
      { name: "选座位", openerEn: "Would you prefer a window or an aisle seat?", openerCn: "你想要靠窗还是靠过道的座位？",
        scaffold: "Could I have a … seat?（能给我一个……座位吗）",
        exampleEn: "Could I have a window seat near the front?", exampleCn: "能给我一个靠前靠窗的座位吗？",
        words: ["window 靠窗", "aisle 靠过道", "exit row 安全出口排", "legroom 腿部空间"],
        goals: ["表达座位偏好", "询问可选座位", "确认座位号"] },
    ],
  },
  {
    theme: "酒店入住", emoji: "🏨", partnerRole: "前台",
    openerEn: "Good afternoon! Checking in with us today?", openerCn: "下午好！今天办理入住吗？",
    scaffold: "I have a reservation under …（我用……的名字订了房）",
    exampleEn: "I have a reservation under the name Li Ming.", exampleCn: "我用李明的名字订了房。",
    words: ["reservation 预订", "check in 入住", "ID 证件", "room key 房卡"],
    goals: ["报姓名办入住", "确认房型和晚数", "拿到房卡"],
    subs: [
      { name: "办理入住", openerEn: "Welcome! Do you have a reservation with us?", openerCn: "欢迎！您有预订吗？",
        scaffold: "I booked a … room for … nights.（我订了……房，住……晚）",
        exampleEn: "I booked a double room for two nights on Trip.com.", exampleCn: "我在携程订了两晚大床房。",
        words: ["double room 大床房", "twin room 双床房", "deposit 押金", "breakfast 早餐"],
        goals: ["说出预订和房型", "询问押金和早餐", "完成登记"] },
      { name: "提房间要求", openerEn: "Any preferences before I assign your room?", openerCn: "分房之前有什么偏好吗？",
        scaffold: "Could I have a room with …（能给我一间……的房吗）",
        exampleEn: "Could I have a quiet room on a higher floor, away from the elevator?", exampleCn: "能给我一间高楼层、安静、远离电梯的房间吗？",
        words: ["quiet 安静", "higher floor 高楼层", "elevator 电梯", "non-smoking 无烟"],
        goals: ["提出安静或楼层要求", "确认是否无烟房", "道谢并确认房号"] },
      { name: "延后退房", openerEn: "Good morning! Are you checking out today?", openerCn: "早上好！今天退房吗？",
        scaffold: "Could I get a late checkout until …（我能延迟退房到……）",
        exampleEn: "Could I get a late checkout until 2 p.m.? My flight is in the evening.", exampleCn: "我能延迟到下午两点退房吗？我的航班在晚上。",
        words: ["late checkout 延迟退房", "luggage 行李", "store 寄存", "flight 航班"],
        goals: ["提出延迟退房", "协商退房时间", "询问行李寄存"] },
    ],
  },
  {
    theme: "健身房", emoji: "💪", partnerRole: "教练",
    openerEn: "Hey! Welcome back. Ready for today's workout?", openerCn: "嘿！欢迎回来，准备开始今天的训练了吗？",
    scaffold: "Could you show me how to …（能教我怎么……）",
    exampleEn: "Could you show me how to use this machine?", exampleCn: "能教我怎么用这台器械吗？",
    words: ["machine 器械", "workout 训练", "warm up 热身", "weight 重量"],
    goals: ["说明训练需求", "请求动作指导", "确认注意事项"],
    subs: [
      { name: "问器械用法", openerEn: "New to this machine? I can walk you through it.", openerCn: "第一次用这台器械？我可以带你过一遍。",
        scaffold: "How do I adjust the …（怎么调节……）",
        exampleEn: "How do I adjust the seat and the weight on this one?", exampleCn: "这台器械的座椅和重量怎么调？",
        words: ["adjust 调节", "seat 座椅", "pin 插销", "posture 姿势"],
        goals: ["询问调节方法", "确认正确姿势", "试做并请对方纠正"] },
      { name: "请教练指导", openerEn: "How's your form feeling today? Want me to take a look?", openerCn: "今天动作感觉怎么样？要我帮你看看吗？",
        scaffold: "Could you check my …（能帮我看看……）",
        exampleEn: "Could you check my squat form? My knees hurt a little.", exampleCn: "能帮我看看深蹲姿势吗？我膝盖有点疼。",
        words: ["form 动作姿势", "squat 深蹲", "knee 膝盖", "breathing 呼吸"],
        goals: ["说明想练的动作", "描述身体不适", "听懂纠正要点"] },
      { name: "办会员卡", openerEn: "Thinking about joining? I can tell you about our plans.", openerCn: "想办卡吗？我可以介绍一下套餐。",
        scaffold: "How much is the … membership?（……会员卡多少钱）",
        exampleEn: "How much is the monthly membership? Is there a joining fee?", exampleCn: "月卡多少钱？有入会费吗？",
        words: ["monthly 按月", "annual 按年", "joining fee 入会费", "trial 体验"],
        goals: ["询问卡种和价格", "确认额外费用", "预约体验或办卡"] },
    ],
  },
  {
    theme: "求职面试", emoji: "💼", partnerRole: "面试官",
    openerEn: "Hi, welcome! Thanks for coming in. Shall we get started?", openerCn: "你好，欢迎！感谢你来面试，我们开始吧？",
    scaffold: "I'm … and I've been working as …（我是……，一直做……）",
    exampleEn: "Sure. I'm Li Ming, and I've been working as a product manager for five years.", exampleCn: "好的，我是李明，做了五年产品经理。",
    words: ["position 职位", "experience 经验", "strength 优势", "team 团队"],
    goals: ["做简短自我介绍", "说明相关经验", "表达求职意愿"],
    subs: [
      { name: "自我介绍", openerEn: "Nice to meet you. Could you tell me a little about yourself?", openerCn: "很高兴见到你，能简单介绍一下自己吗？",
        scaffold: "I'm … with … years of experience in …（我是……，有……年……经验）",
        exampleEn: "I'm a software engineer with three years of experience in mobile apps.", exampleCn: "我是一名软件工程师，有三年移动应用经验。",
        words: ["major 专业", "graduate 毕业", "responsible for 负责", "currently 目前"],
        goals: ["说清姓名和职业", "概括年限和领域", "补一句求职动机"] },
      { name: "聊项目经历", openerEn: "Tell me about a project you're proud of.", openerCn: "说一个让你自豪的项目吧。",
        scaffold: "In my last project, I was responsible for …（在上个项目里，我负责……）",
        exampleEn: "In my last project, I led a team of four and we launched the app on time.", exampleCn: "上个项目我带四人团队，按时上线了应用。",
        words: ["lead 带领", "launch 上线", "deadline 截止", "result 结果"],
        goals: ["说明项目背景", "讲清自己的职责", "说出结果或收获"] },
      { name: "谈薪资福利", openerEn: "Before we wrap up, do you have any questions about the offer?", openerCn: "结束之前，关于录用条件你有什么想问的吗？",
        scaffold: "Could I ask about the …（我能问一下……吗）",
        exampleEn: "Could I ask about the salary range and annual leave for this role?", exampleCn: "我能问一下这个岗位的薪资范围和年假吗？",
        words: ["salary range 薪资范围", "annual leave 年假", "bonus 奖金", "insurance 保险"],
        goals: ["询问薪资范围", "了解年假和福利", "礼貌收尾"] },
    ],
  },
  {
    theme: "看医生", emoji: "🩺", partnerRole: "医生",
    openerEn: "Hi there, what brings you in today?", openerCn: "你好，今天哪里不舒服？",
    scaffold: "I've been having …（我一直……）",
    exampleEn: "I've been having a headache since yesterday.", exampleCn: "从昨天开始我一直头疼。",
    words: ["headache 头疼", "fever 发烧", "cough 咳嗽", "since 自从"],
    goals: ["说清主要症状", "说明持续时间", "听懂下一步安排"],
    subs: [
      { name: "描述症状", openerEn: "So, tell me what's been bothering you.", openerCn: "跟我说说哪里不舒服。",
        scaffold: "My … hurts and I feel …（我……疼，而且感觉……）",
        exampleEn: "My throat hurts and I feel a bit dizzy. It started two days ago.", exampleCn: "我嗓子疼，还有点晕，两天前开始的。",
        words: ["throat 嗓子", "dizzy 头晕", "pain 疼痛", "severe 严重"],
        goals: ["描述部位和感觉", "说清开始时间", "补充是否吃过药"] },
      { name: "问检查用药", openerEn: "I'll prescribe some medicine for you. Any questions before you go?", openerCn: "我给你开点药，走之前有什么想问的吗？",
        scaffold: "How often should I take …（我应该多久吃一次……）",
        exampleEn: "How often should I take this medicine? Before or after meals?", exampleCn: "这个药多久吃一次？饭前还是饭后？",
        words: ["medicine 药", "pill 药片", "meals 饭", "side effects 副作用"],
        goals: ["问清服药频率", "确认饭前饭后", "询问是否需要检查"] },
      { name: "预约复诊", openerEn: "You'll need a follow-up visit. Does next week work for you?", openerCn: "你需要复诊一次，下周方便吗？",
        scaffold: "Could I book a follow-up on …（我能约在……复诊吗）",
        exampleEn: "Could I book a follow-up next Tuesday morning?", exampleCn: "我能约在下周二上午复诊吗？",
        words: ["follow-up 复诊", "appointment 预约", "available 有空", "reschedule 改期"],
        goals: ["提出复诊时间", "协商可用时段", "确认预约信息"] },
    ],
  },
  {
    theme: "租房看房", emoji: "🏠", partnerRole: "房东",
    openerEn: "Hi! You must be here for the apartment. Come on in.", openerCn: "你好！你是来看房的吧，快请进。",
    scaffold: "Could I ask about the …（我能问一下……吗）",
    exampleEn: "Could I ask about the rent and what's included?", exampleCn: "我能问一下租金和包含的费用吗？",
    words: ["rent 租金", "deposit 押金", "utilities 水电费", "furnished 带家具"],
    goals: ["了解房屋情况", "问清租金和费用", "表达意向或再考虑"],
    subs: [
      { name: "问房子情况", openerEn: "This is the living room. Feel free to look around and ask anything.", openerCn: "这是客厅，随便看，有问题随时问。",
        scaffold: "Is the apartment …（这套房子……吗）",
        exampleEn: "Is the apartment furnished? And how's the noise at night?", exampleCn: "房子带家具吗？晚上吵不吵？",
        words: ["furnished 带家具", "noise 噪音", "heating 暖气", "roommate 室友"],
        goals: ["询问家具和设施", "了解噪音和采光", "确认是否合租"] },
      { name: "谈租金条款", openerEn: "The rent is 3,500 a month. We can talk about the terms.", openerCn: "租金是每月 3500，条款我们可以谈。",
        scaffold: "Is the … included in the rent?（……包含在租金里吗）",
        exampleEn: "Is the internet included in the rent? And how long is the lease?", exampleCn: "网费包含在租金里吗？租期是多久？",
        words: ["include 包含", "lease 租约", "deposit 押金", "in advance 预付"],
        goals: ["确认费用包含项", "询问租期和押金", "尝试协商价格"] },
      { name: "约签约", openerEn: "So, what do you think? Would you like to take it?", openerCn: "觉得怎么样？想租下来吗？",
        scaffold: "I'd like to take it. When can we …（我想租，什么时候能……）",
        exampleEn: "I'd like to take it. When can we sign the contract?", exampleCn: "我想租下来，我们什么时候能签合同？",
        words: ["contract 合同", "sign 签", "move in 搬入", "ID 证件"],
        goals: ["表达租房意向", "约定签约时间", "确认要带的材料"] },
    ],
  },
  {
    theme: "聚会认识新朋友", emoji: "🎈", partnerRole: "新朋友",
    openerEn: "Hey! I don't think we've met. I'm Alex, a friend of the host.", openerCn: "嘿！我们好像没见过，我是 Alex，主人的朋友。",
    scaffold: "Hi, I'm … Nice to meet you.（你好，我是……，很高兴认识你）",
    exampleEn: "Hi, I'm Li Ming. Nice to meet you! How do you know the host?", exampleCn: "你好，我是李明，很高兴认识你！你怎么认识主人的？",
    words: ["host 主人", "meet 认识", "work 工作", "hobby 爱好"],
    goals: ["完成自我介绍", "找到共同话题", "礼貌延续聊天"],
    subs: [
      { name: "开场自我介绍", openerEn: "Hi there! I love your jacket. I'm Emma, by the way.", openerCn: "你好！我喜欢你的外套，对了，我是 Emma。",
        scaffold: "I'm … I work as …（我是……，我做……工作）",
        exampleEn: "I'm Li Ming. I work as a designer. What about you?", exampleCn: "我是李明，做设计的，你呢？",
        words: ["designer 设计师", "introduce 介绍", "name 名字", "meet 见面"],
        goals: ["报姓名并打招呼", "简单介绍工作", "反问对方"] },
      { name: "聊兴趣爱好", openerEn: "So, what do you usually do for fun around here?", openerCn: "你平时在这儿都做些什么消遣？",
        scaffold: "I'm into …（我喜欢……）",
        exampleEn: "I'm into hiking and photography. How about you?", exampleCn: "我喜欢徒步和摄影，你呢？",
        words: ["hiking 徒步", "photography 摄影", "movies 电影", "weekend 周末"],
        goals: ["说出自己的爱好", "追问对方爱好", "约下次一起活动"] },
      { name: "留联系方式", openerEn: "It was really nice talking to you! We should hang out again.", openerCn: "跟你聊天很开心！我们下次再聚。",
        scaffold: "Can I get your …（能给我你的……吗）",
        exampleEn: "Can I get your WeChat? I'd love to stay in touch.", exampleCn: "能加你微信吗？很想保持联系。",
        words: ["WeChat 微信", "stay in touch 保持联系", "number 号码", "add 添加"],
        goals: ["表达聊得愉快", "索要联系方式", "礼貌道别"] },
    ],
  },
];

const FALLBACK_PACK = {
  openerEn: "Hi! How can I help you today?", openerCn: "你好！有什么可以帮你？",
  scaffold: "I'd like …（我想要……）",
  exampleEn: "I'd like a coffee, please.", exampleCn: "请给我一杯咖啡。",
  words: [],
  goals: ["打招呼并说明来意", "提出一个具体需求", "确认信息并道谢"],
};

function packFor(seed, subScene) {
  if (subScene) {
    const sub = (seed.subs || []).find((item) => item.name === subScene);
    if (sub) return sub;
  }
  return seed.openerEn ? seed : FALLBACK_PACK;
}

const KEYS = {
  sceneCache: "saybit-conv-scene-cache",
  sessions: "saybit-conv-sessions",
  favorites: "saybit-conv-favorites",
  lastTheme: "saybit-conv-last-theme",
};

const $ = (selector) => document.querySelector(selector);
const state = {
  scene: null,
  history: [],
  goalIndex: 0,
  englishTurns: 0,
  hintsUsed: 0,
  bestExpression: null,
  startedAt: null,
  finished: false,
};

let mediaRecorder = null;
let audioChunks = [];
let recordTimer = null;
let recordSeconds = 0;
let recording = false;
let recordStarting = false;
let pressHeld = false;
let sessionGeneration = 0;
let currentSessionSaved = false;

function readJson(key, fallback) {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
}
function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (ch) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[ch]));
}

async function parseApiJson(response) {
  const contentType = response.headers.get("Content-Type") || "";
  if (!contentType.includes("application/json")) throw new Error("API_UNAVAILABLE");
  try {
    return await response.json();
  } catch {
    throw new Error("API_UNAVAILABLE");
  }
}

function friendlyApiError(error) {
  if (error.message === "API_UNAVAILABLE" || error.message === "Failed to fetch") {
    return "本地静态预览没有 AI 接口，真实对话请运行 npm run dev:ai";
  }
  return error.message;
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    showToast("本地存储已满，这次记录没能保存");
  }
}

function shanghaiDayKey() {
  return new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Shanghai" });
}

function go(name) {
  document.querySelectorAll(".screen").forEach((s) => s.classList.remove("active"));
  $(`#screen-${name}`).classList.add("active");
  closeFeedback();
  if (name !== "chat") {
    sessionGeneration += 1;
    pressHeld = false;
    discardRecording();
    if ("speechSynthesis" in window) speechSynthesis.cancel();
  }
  if (name === "history") renderHistory();
  if (name === "favorites") renderFavorites();
}

let toastTimer;
function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3000);
}

function speak(text) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = 0.95;
  speechSynthesis.speak(utterance);
}

/* ── 首页 ─────────────────────────── */
function renderHome() {
  const lastTheme = localStorage.getItem(KEYS.lastTheme);
  const current = SEEDS.find((seed) => seed.theme === lastTheme) || SEEDS[0];
  $("#currentEmoji").textContent = current.emoji;
  $("#currentTitle").textContent = current.theme;
  $("#sceneGrid").innerHTML = SEEDS.map((seed) => `
    <button class="scene-tile${seed.theme === current.theme ? " active" : ""}" type="button" data-theme="${seed.theme}">
      <span class="tile-emoji">${seed.emoji}</span>
      <strong>${seed.theme}</strong>
      <span>和${seed.partnerRole}练口语</span>
    </button>`).join("");
  $("#sceneGrid").querySelectorAll(".scene-tile").forEach((tile) => {
    tile.addEventListener("click", () => startScene(tile.dataset.theme));
  });
  $("#startBtn").onclick = () => startScene(current.theme);
}

/* ── 场景生成 ─────────────────────── */
async function startScene(theme, subScene = "") {
  const generation = ++sessionGeneration;
  const seed = SEEDS.find((item) => item.theme === theme) || { theme, partnerRole: "场景搭档", emoji: "💬" };
  try {
    localStorage.setItem(KEYS.lastTheme, theme);
  } catch {
  }
  const cache = readJson(KEYS.sceneCache, {});
  const dayKey = shanghaiDayKey();
  const cacheKey = `v2:${theme}:${subScene}:${dayKey}`;

  go("chat");
  state.scene = null;
  $("#chatStream").innerHTML = "";
  $("#chatSceneName").textContent = subScene ? `${theme} · ${subScene}` : theme;
  $("#recordHint").textContent = "正在准备场景…";
  $("#recordBtn").classList.remove("recording", "thinking");
  renderSubScenes(seed, subScene);
  resetSession();

  const pack = packFor(seed, subScene);
  const localScene = {
    theme, partnerRole: seed.partnerRole,
    goals: pack.goals,
    openerEn: pack.openerEn,
    openerCn: pack.openerCn,
    scaffold: pack.scaffold,
  };

  let scene = cache[cacheKey];
  if (!scene) {
    try {
      const response = await fetch("/api/conversation-start", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ theme, partnerRole: seed.partnerRole, subScene }),
      });
      const data = await parseApiJson(response);
      if (!response.ok) throw new Error(data?.error?.message || "场景生成失败");
      scene = data.degraded ? localScene : data;
      if (!data.degraded) {
        Object.keys(cache).forEach((key) => { if (!key.startsWith("v2:") || !key.endsWith(`:${dayKey}`)) delete cache[key]; });
        cache[cacheKey] = scene;
        writeJson(KEYS.sceneCache, cache);
      }
    } catch (error) {
      if (generation === sessionGeneration) showToast("场景生成失败，已用本地引导内容（无 AI 接口也能练）");
      scene = localScene;
    }
  }

  if (generation !== sessionGeneration) return;
  state.scene = { ...scene, goalIndex: 0 };
  addBubble("partner", scene.openerEn, scene.partnerRole || seed.partnerRole, true, scene.openerCn);
  addGuideCard(pack);
  setScaffold(scene.scaffold);
  updateGoalDots();
  $("#recordHint").textContent = "按住说话，松开发送";
}

function renderSubScenes(seed, activeSub) {
  const row = $("#subSceneRow");
  row.innerHTML = "";
  ["自由聊", ...(seed.subs || []).map((sub) => sub.name)].forEach((label) => {
    const value = label === "自由聊" ? "" : label;
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `subscene-chip${value === activeSub ? " active" : ""}`;
    chip.textContent = label;
    chip.addEventListener("click", () => {
      if (value !== activeSub) startScene(seed.theme, value);
    });
    row.append(chip);
  });
}

function resetSession() {
  state.history = [];
  state.goalIndex = 0;
  state.englishTurns = 0;
  state.hintsUsed = 0;
  state.bestExpression = null;
  state.startedAt = Date.now();
  state.finished = false;
  state.pendingTurn = null;
  currentSessionSaved = false;
}

/* ── 对话渲染 ─────────────────────── */
function addBubble(role, text, speakerName, autoplay = false, translation = "") {
  state.history.push({ role, text });
  const bubble = document.createElement("div");
  bubble.className = `bubble ${role}`;
  const label = document.createElement("span");
  label.className = "bubble-role";
  label.textContent = speakerName || (role === "user" ? "你" : "搭档");
  const content = document.createElement("span");
  content.lang = "en";
  content.textContent = text;
  bubble.append(label, content);
  if (translation) {
    const cn = document.createElement("span");
    cn.className = "bubble-cn";
    cn.textContent = translation;
    bubble.append(cn);
  }
  if (role === "partner") {
    const tools = document.createElement("div");
    tools.className = "bubble-tools";
    const play = document.createElement("button");
    play.type = "button";
    play.textContent = "🔊 播放";
    play.addEventListener("click", () => speak(text));
    tools.append(play);
    bubble.append(tools);
  }
  $("#chatStream").append(bubble);
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
  if (autoplay) speak(text);
}

function addGuideCard(pack) {
  if (!pack?.exampleEn) return;
  const card = document.createElement("div");
  card.className = "guide-card";
  const title = document.createElement("strong");
  title.textContent = "不知道怎么说？点下面的句子听一遍，再照着说";
  const example = document.createElement("button");
  example.type = "button";
  example.className = "guide-example";
  example.lang = "en";
  example.textContent = `🔊 ${pack.exampleEn}`;
  example.addEventListener("click", () => speak(pack.exampleEn));
  const cn = document.createElement("span");
  cn.className = "guide-cn";
  cn.textContent = pack.exampleCn;
  card.append(title, example, cn);
  if (pack.words?.length) {
    const words = document.createElement("div");
    words.className = "guide-words";
    words.textContent = pack.words.join(" · ");
    card.append(words);
  }
  $("#chatStream").append(card);
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
}

function setScaffold(text) {
  $("#scaffold").remove();
  if (!text) return;
  const scaffold = document.createElement("div");
  scaffold.className = "scaffold";
  scaffold.id = "scaffold";
  scaffold.textContent = `💡 试试这样说：${text}`;
  $("#chatStream").append(scaffold);
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
}

function updateGoalDots() {
  const goals = state.scene?.goals || [];
  $("#goalDots").innerHTML = `目标 ${Math.min(state.goalIndex + 1, goals.length)}/${goals.length} `
    + goals.map((_, index) => `<i class="${index < state.goalIndex ? "done" : index === state.goalIndex ? "current" : ""}"></i>`).join("");
}

/* ── 录音 ─────────────────────────── */
async function beginRecording(event) {
  event.preventDefault();
  if (event.button !== 0) return;
  if (recording || recordStarting || $("#recordBtn").classList.contains("thinking") || !state.scene) return;
  recordStarting = true;
  pressHeld = true;
  let stream;
  try {
    stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  } catch {
    recordStarting = false;
    showToast("需要麦克风权限才能开口练习，请在浏览器设置里允许");
    return;
  }
  if (!pressHeld || !state.scene) {
    stream.getTracks().forEach((track) => track.stop());
    recordStarting = false;
    return;
  }
  try {
    const mimeType = ["audio/mp4", "audio/webm"].find((type) => MediaRecorder.isTypeSupported(type));
    mediaRecorder = new MediaRecorder(stream, mimeType ? { mimeType } : undefined);
  } catch {
    stream.getTracks().forEach((track) => track.stop());
    recordStarting = false;
    showToast("当前浏览器不支持录音，请换用最新版浏览器");
    return;
  }
  audioChunks = [];
  mediaRecorder.ondataavailable = (e) => { if (e.data.size) audioChunks.push(e.data); };
  mediaRecorder.onstop = sendRecording;
  mediaRecorder.start();
  recording = true;
  recordStarting = false;
  recordSeconds = 0;
  $("#recordBtn").classList.add("recording");
  recordTimer = setInterval(() => {
    recordSeconds += 1;
    $("#recordHint").textContent = `录音中 0:${String(recordSeconds).padStart(2, "0")} / 0:30 · 松开发送`;
    if (recordSeconds >= 30) stopRecording();
  }, 1000);
  $("#recordHint").textContent = "录音中 0:00 / 0:30 · 松开发送";
}

function stopRecording() {
  pressHeld = false;
  if (!recording) return;
  recording = false;
  clearInterval(recordTimer);
  $("#recordBtn").classList.remove("recording");
  if (mediaRecorder && mediaRecorder.state !== "inactive") mediaRecorder.stop();
  mediaRecorder?.stream.getTracks().forEach((track) => track.stop());
}

function discardRecording() {
  recording = false;
  clearInterval(recordTimer);
  $("#recordBtn").classList.remove("recording", "thinking");
  if (mediaRecorder) {
    mediaRecorder.onstop = null;
    if (mediaRecorder.state !== "inactive") mediaRecorder.stop();
    mediaRecorder.stream.getTracks().forEach((track) => track.stop());
    mediaRecorder = null;
  }
  audioChunks = [];
}

async function sendRecording() {
  const generation = sessionGeneration;
  const blob = new Blob(audioChunks, { type: mediaRecorder?.mimeType || "audio/webm" });
  if (blob.size < 500) {
    $("#recordHint").textContent = "时间太短啦，按住多说一点";
    return;
  }
  $("#recordBtn").classList.add("thinking");
  $("#recordHint").textContent = "正在听 → 正在想怎么夸你…";
  $("#scaffold")?.remove();

  const form = new FormData();
  form.append("audio", blob, `speech.${blob.type.includes("mp4") ? "m4a" : "webm"}`);
  form.append("scene", JSON.stringify({
    theme: state.scene.theme,
    partnerRole: state.scene.partnerRole,
    goals: state.scene.goals,
    goalIndex: state.goalIndex,
    scaffold: state.scene.scaffold,
  }));
  form.append("history", JSON.stringify(state.history.slice(-12)));

  let data;
  try {
    const response = await fetch("/api/conversation-turn", { method: "POST", body: form });
    data = await parseApiJson(response);
    if (!response.ok) throw new Error(data?.error?.message || "反馈失败");
  } catch (error) {
    if (generation !== sessionGeneration) return;
    $("#recordBtn").classList.remove("thinking");
    $("#recordHint").textContent = "按住说话，松开发送";
    showToast(friendlyApiError(error));
    return;
  }

  if (generation !== sessionGeneration) return;
  $("#recordBtn").classList.remove("thinking");
  $("#recordHint").textContent = "按住说话，松开发送";

  if (data.mode === "empty") {
    showToast(data.praiseCn || "没听清，再试一次？");
    return;
  }
  addBubble("user", data.transcript, "你");
  if (data.mode === "english") state.englishTurns += 1;
  openFeedback(data);
}

/* ── 反馈卡 ───────────────────────── */
function openFeedback(data) {
  $("#transcriptText").textContent = data.transcript;
  $("#praiseText").textContent = data.praiseCn;
  const tones = { clear: "清楚", natural: "自然", witty: "调侃" };
  $("#toneList").innerHTML = "";
  (data.betterExpressions || []).forEach((item, index) => {
    const card = document.createElement("div");
    card.className = `tone-card ${item.tone}`;
    const tag = document.createElement("span");
    tag.className = "tone-tag";
    tag.textContent = tones[item.tone] || "自然";
    const text = document.createElement("span");
    text.className = "tone-text";
    text.lang = "en";
    text.textContent = item.text;
    const play = document.createElement("button");
    play.className = "icon-btn";
    play.type = "button";
    play.setAttribute("aria-label", "播放");
    play.textContent = "🔊";
    play.addEventListener("click", () => speak(item.text));
    const fav = document.createElement("button");
    fav.className = "icon-btn";
    fav.type = "button";
    fav.setAttribute("aria-label", "收藏");
    fav.textContent = "☆";
    if (isFavorite(item)) {
      fav.classList.add("faved");
      fav.textContent = "★";
    }
    fav.addEventListener("click", () => {
      const faved = fav.classList.toggle("faved");
      fav.textContent = faved ? "★" : "☆";
      if (faved) saveFavorite(item);
      else removeFavorite(item);
    });
    card.append(tag, text, play, fav);
    $("#toneList").append(card);
    if (index === 0 && !state.bestExpression) state.bestExpression = item.text;
  });
  $("#toneNote").style.display = data.mode === "chinese" ? "none" : "";
  $("#continueBtn").textContent = data.mode === "chinese" || !data.betterExpressions?.length ? "再试一次 →" : "继续 →";
  $("#feedbackCard").classList.add("open");
  state.pendingTurn = data;
}

function closeFeedback() {
  $("#feedbackCard").classList.remove("open");
}

function continueConversation() {
  const data = state.pendingTurn;
  closeFeedback();
  if (!data) return;
  if (data.mode === "chinese" || data.degraded) {
    setScaffold(data.scaffold || state.scene.scaffold);
    return;
  }
  if (data.sessionDone) {
    finishSession(true);
    return;
  }
  if (data.goalDone && state.goalIndex < state.scene.goals.length - 1) {
    state.goalIndex += 1;
    updateGoalDots();
  } else if (data.goalDone) {
    finishSession(true);
    return;
  }
  if (data.nextPartnerEn) addBubble("partner", data.nextPartnerEn, state.scene.partnerRole, true);
  setScaffold(data.scaffold);
}

/* ── 结束与历史 ───────────────────── */
function finishSession(completed) {
  if (!state.scene) { go("home"); return; }
  if (state.finished) { go("end"); return; }
  state.finished = true;
  const session = {
    id: `s${Date.now()}`,
    theme: state.scene?.theme || "自由练习",
    date: new Date().toISOString(),
    completed,
    goalsTotal: state.scene?.goals?.length || 0,
    goalsDone: state.goalIndex + (completed ? 1 : 0),
    englishTurns: state.englishTurns,
    history: state.history,
  };
  if (!currentSessionSaved && state.history.length) {
    const sessions = readJson(KEYS.sessions, []);
    sessions.unshift(session);
    writeJson(KEYS.sessions, sessions.slice(0, 50));
    currentSessionSaved = true;
  }
  $("#endTitle").innerHTML = state.englishTurns
    ? `今天你说出了<br>${state.englishTurns} 句自己的英语`
    : "开口就是胜利，下次继续说";
  $("#highlightText").textContent = state.bestExpression ? `"${state.bestExpression}"` : "还没有收藏表达，下一轮试试";
  $("#highlightFrom").textContent = `来自 ${session.theme}`;
  $("#lightFeedback").textContent = buildLightFeedback();
  go("end");
}

function buildLightFeedback() {
  const words = state.history
    .filter((t) => t.role === "user")
    .reduce((total, t) => total + (String(t.text).match(/[A-Za-z]+(?:'[A-Za-z]+)?/g) || []).length, 0);
  if (!state.englishTurns) return "今天主要是热身，明天试着说出第一句完整的英文。";
  return `你一共说了约 ${words} 个英文单词，完成了 ${state.englishTurns} 轮表达。说得越来越顺了，明天继续。`;
}

function renderHistory() {
  const sessions = readJson(KEYS.sessions, []);
  $("#historyList").innerHTML = sessions.length ? sessions.map((s) => `
    <button class="scene-tile" type="button" data-session="${s.id}">
      <strong>${escapeHtml(s.theme)}${s.completed ? "" : "（未完成）"}</strong>
      <span>${new Date(s.date).toLocaleString("zh-CN")} · 目标 ${s.goalsDone}/${s.goalsTotal} · ${s.englishTurns} 轮开口</span>
    </button>`).join("") : '<p class="muted">还没有对话记录，去首页开始第一场吧。</p>';
  $("#historyList").querySelectorAll("[data-session]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const session = readJson(KEYS.sessions, []).find((s) => s.id === btn.dataset.session);
      if (session) renderReplay(session.theme, session.history);
    });
  });
}

/* ── 收藏 ─────────────────────────── */
function isFavorite(item) {
  const theme = state.scene?.theme || "";
  return readJson(KEYS.favorites, []).some((f) => f.text === item.text && f.theme === theme);
}

function saveFavorite(item) {
  const favorites = readJson(KEYS.favorites, []);
  if (isFavorite(item)) {
    showToast("这条已经收藏过了");
    return;
  }
  favorites.unshift({
    id: `f${Date.now()}`,
    text: item.text,
    tone: item.tone,
    theme: state.scene?.theme || "",
    date: new Date().toISOString(),
    context: state.history.slice(-8),
  });
  writeJson(KEYS.favorites, favorites.slice(0, 200));
  showToast("已收藏，可回到当时对话");
}

function removeFavorite(item) {
  const theme = state.scene?.theme || "";
  const favorites = readJson(KEYS.favorites, []);
  writeJson(KEYS.favorites, favorites.filter((f) => !(f.text === item.text && f.theme === theme)));
  showToast("已取消收藏");
}

function renderFavorites() {
  const favorites = readJson(KEYS.favorites, []);
  $("#favoriteList").innerHTML = favorites.length ? favorites.map((f) => `
    <div class="tone-card natural">
      <span class="tone-text" lang="en">${escapeHtml(f.text)}</span>
      <button class="icon-btn" type="button" data-replay="${f.id}" aria-label="回到当时对话">↩</button>
    </div>`).join("") : '<p class="muted">还没有收藏，对话时点 ☆ 留住好表达。</p>';
  $("#favoriteList").querySelectorAll("[data-replay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fav = readJson(KEYS.favorites, []).find((f) => f.id === btn.dataset.replay);
      if (fav) renderReplay(fav.theme, fav.context);
    });
  });
}

function renderReplay(title, history) {
  go("chat");
  sessionGeneration += 1;
  discardRecording();
  $("#chatSceneName").textContent = `${title} · 回放`;
  $("#chatStream").innerHTML = "";
  $("#goalDots").innerHTML = "";
  $("#subSceneRow").innerHTML = "";
  state.scene = null;
  (history || []).forEach((turn) => {
    const bubble = document.createElement("div");
    bubble.className = `bubble ${turn.role}`;
    bubble.textContent = turn.text;
    $("#chatStream").append(bubble);
  });
  $("#recordHint").textContent = "这是历史回放，返回首页开始新对话";
}

/* ── 事件绑定 ─────────────────────── */
document.querySelectorAll("[data-go]").forEach((btn) => btn.addEventListener("click", () => go(btn.dataset.go)));
$("#recordBtn").addEventListener("pointerdown", beginRecording);
window.addEventListener("pointerup", stopRecording);
window.addEventListener("pointercancel", stopRecording);
$("#continueBtn").addEventListener("click", continueConversation);
$("#endLink").addEventListener("click", () => finishSession(false));
$("#againBtn").addEventListener("click", () => go("home"));
$("#voiceEntryBtn").addEventListener("click", () => showToast("个人音色将在下一步接入，当前用系统发音"));
$("#favTodayBtn").addEventListener("click", () => {
  if (state.bestExpression) {
    saveFavorite({ text: state.bestExpression, tone: "natural" });
  } else {
    showToast("还没有可收藏的表达");
  }
});
renderHome();
