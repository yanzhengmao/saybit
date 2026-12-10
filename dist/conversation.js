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
    theme: "求职面试", emoji: "💼", partnerRole: "面试官", category: "职场功能",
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
  {
    theme: "打车网约车", emoji: "🚕", partnerRole: "司机",
    openerEn: "Hi! Are you Li Ming? Hop in.", openerCn: "你好！是李明吗？上车吧。",
    scaffold: "Could you take me to …（请带我去……）",
    exampleEn: "Could you take me to the train station, please?", exampleCn: "请带我去火车站。",
    words: ["pickup 上车点", "destination 目的地", "drop off 下车", "meter 计价器"],
    goals: ["确认上车信息", "说明目的地", "到站下车付款"],
    subs: [
      { name: "确认上车点", openerEn: "Hello, I'm almost there. Where exactly are you waiting?", openerCn: "你好，我快到了，你具体在哪儿等？",
        scaffold: "I'm at …（我在……）",
        exampleEn: "I'm at the south gate of the mall, next to the bus stop.", exampleCn: "我在商场南门，公交站旁边。",
        words: ["gate 大门", "entrance 入口", "bus stop 公交站", "landmark 标志物"],
        goals: ["说清上车位置", "确认车牌车型", "约定等待时间"] },
      { name: "途中改目的地", openerEn: "We're on our way. Anything you need?", openerCn: "我们在路上了，有什么需要吗？",
        scaffold: "Could we change the destination to …（能把目的地改成……）",
        exampleEn: "Could we change the destination to the airport? And stop by my office first?", exampleCn: "能把目的地改成机场吗？先绕一下我公司。",
        words: ["change 修改", "stop by 顺路停", "detour 绕路", "extra 额外的"],
        goals: ["提出改目的地", "请求中途停靠", "确认额外费用"] },
      { name: "下车付款开票", openerEn: "Here we are. That's 68 yuan, please.", openerCn: "到了，一共 68 元。",
        scaffold: "Could I pay by …（我能用……付吗）",
        exampleEn: "Could I pay by card? And could I get a receipt?", exampleCn: "我能刷卡吗？另外能给我一张发票吗？",
        words: ["receipt 发票", "cash 现金", "app 手机支付", "luggage 行李"],
        goals: ["完成支付", "索要发票", "拿好行李道谢"] },
    ],
  },
  {
    theme: "理发店", emoji: "💇", partnerRole: "理发师",
    openerEn: "Hi! What are we doing with your hair today?", openerCn: "你好！今天头发想怎么弄？",
    scaffold: "I'd like …（我想……）",
    exampleEn: "I'd like a trim, just tidy up the sides.", exampleCn: "我想修一下，把两边修整齐。",
    words: ["trim 修剪", "bangs 刘海", "layer 层次", "dye 染发"],
    goals: ["说明想要的发型", "确认长度细节", "完成服务付款"],
    subs: [
      { name: "说想剪的发型", openerEn: "Any particular style in mind? You can show me a photo.", openerCn: "有想要的发型吗？可以给我看照片。",
        scaffold: "I want it … like this photo.（我想剪成……像这张照片）",
        exampleEn: "I want it short on the sides and longer on top, like this photo.", exampleCn: "我想两边剪短、上面留长，像这张照片。",
        words: ["short 短", "on top 头顶", "photo 照片", "style 造型"],
        goals: ["描述目标发型", "确认是否适合自己", "约定大概长度"] },
      { name: "沟通长度细节", openerEn: "How short would you like it this time?", openerCn: "这次想剪多短？",
        scaffold: "Just a little off the …（……稍微修一点）",
        exampleEn: "Just a little off the top, and keep the bangs long.", exampleCn: "上面稍微修一点，刘海留长。",
        words: ["keep 保留", "off 剪掉", "thin out 打薄", "volume 蓬松"],
        goals: ["说清各部位长度", "提出保留的部分", "剪完确认效果"] },
      { name: "结账约下次", openerEn: "All done! How does it look?", openerCn: "好了！看看效果怎么样？",
        scaffold: "I'd like to book my next cut in …（我想约……后剪下次）",
        exampleEn: "Looks great! I'd like to book my next cut in four weeks.", exampleCn: "很好看！我想约四周后再来剪。",
        words: ["book 预约", "next 下次", "price 价格", "member 会员"],
        goals: ["确认价格并支付", "预约下次时间", "道谢离开"] },
    ],
  },
  {
    theme: "药店", emoji: "💊", partnerRole: "药师",
    openerEn: "Hi, what can I help you with today?", openerCn: "你好，今天需要什么？",
    scaffold: "I need something for …（我需要治……的药）",
    exampleEn: "I need something for a sore throat.", exampleCn: "我需要治嗓子疼的药。",
    words: ["sore throat 嗓子疼", "allergy 过敏", "medicine 药", "prescription 处方"],
    goals: ["说明症状或药名", "确认用法用量", "买药付款"],
    subs: [
      { name: "说明症状买药", openerEn: "Are you looking for something specific, or do you need advice?", openerCn: "你有指定要买的药吗，还是需要我建议？",
        scaffold: "I've got … What do you recommend?（我……，你推荐什么？）",
        exampleEn: "I've got a runny nose and a slight fever. What do you recommend?", exampleCn: "我流鼻涕，还有点低烧，你推荐什么药？",
        words: ["runny nose 流鼻涕", "slight 轻微的", "recommend 推荐", "tablet 药片"],
        goals: ["描述症状", "听取推荐并选药", "说明过敏史"] },
      { name: "问用法用量", openerEn: "This one works well. Any questions about taking it?", openerCn: "这个效果不错，服用方面有问题吗？",
        scaffold: "How many … should I take a day?（我一天该吃多少……）",
        exampleEn: "How many tablets should I take a day? And for how many days?", exampleCn: "我一天该吃几片？要吃几天？",
        words: ["tablet 药片", "dosage 剂量", "daily 每天", "course 疗程"],
        goals: ["问清剂量和天数", "确认饭前饭后", "询问多久见效"] },
      { name: "问注意事项", openerEn: "Just so you know, this may make you a little sleepy.", openerCn: "提醒一下，这个药可能会让你有点犯困。",
        scaffold: "Can I take this with …（这个能和……一起用吗）",
        exampleEn: "Can I take this with my blood pressure medicine?", exampleCn: "这个能和我的降压药一起吃吗？",
        words: ["side effects 副作用", "sleepy 犯困", "alcohol 酒精", "drive 开车"],
        goals: ["询问副作用", "确认药物冲突", "记下注意事项"] },
    ],
  },
  {
    theme: "银行办事", emoji: "🏦", partnerRole: "柜员",
    openerEn: "Good morning! What would you like to do today?", openerCn: "早上好！今天想办理什么业务？",
    scaffold: "I'd like to …（我想……）",
    exampleEn: "I'd like to open a savings account, please.", exampleCn: "我想开一个储蓄账户。",
    words: ["account 账户", "ID 证件", "form 表格", "password 密码"],
    goals: ["说明办理业务", "提供证件信息", "确认办理结果"],
    subs: [
      { name: "办卡开户", openerEn: "Which type of account are you interested in?", openerCn: "你想开哪种类型的账户？",
        scaffold: "What documents do I need to …（我需要什么证件来……）",
        exampleEn: "What documents do I need to open an account? I have my ID card.", exampleCn: "开户需要什么证件？我带了身份证。",
        words: ["document 材料", "debit card 借记卡", "fill in 填写", "signature 签名"],
        goals: ["询问所需材料", "填写并提交申请", "设置密码领卡"] },
      { name: "换汇取现", openerEn: "How much would you like to exchange or withdraw today?", openerCn: "今天想换多少或取多少？",
        scaffold: "I'd like to exchange … into …（我想把……换成……）",
        exampleEn: "I'd like to exchange 5,000 yuan into US dollars. What's the rate today?", exampleCn: "我想把 5000 元换成美元，今天汇率多少？",
        words: ["exchange 兑换", "rate 汇率", "withdraw 取现", "fee 手续费"],
        goals: ["说明币种和金额", "确认汇率和手续费", "点清现金"] },
      { name: "问账户问题", openerEn: "How can I help with your account today?", openerCn: "今天账户方面有什么可以帮你？",
        scaffold: "My card …（我的卡……）",
        exampleEn: "My card was swallowed by the ATM. What should I do?", exampleCn: "我的卡被 ATM 吞了，该怎么办？",
        words: ["ATM 取款机", "swallow 吞卡", "freeze 冻结", "unlock 解锁"],
        goals: ["说明账户问题", "配合身份核验", "确认解决办法"] },
    ],
  },
  {
    theme: "快递收发", emoji: "📦", partnerRole: "快递员",
    openerEn: "Hi! Sending or picking up a package today?", openerCn: "你好！今天寄件还是取件？",
    scaffold: "I'd like to send this to …（我想把这个寄到……）",
    exampleEn: "I'd like to send this to Beijing. How much is it?", exampleCn: "我想把这个寄到北京，多少钱？",
    words: ["package 包裹", "address 地址", "tracking 单号", "sign 签收"],
    goals: ["说明寄取需求", "确认费用和时效", "完成寄件或取件"],
    subs: [
      { name: "寄快递", openerEn: "What are you sending? Please pack it well.", openerCn: "你寄的是什么？请包装好。",
        scaffold: "How long will it take to …（寄到……要多久）",
        exampleEn: "How long will it take to Shanghai? Can it arrive by Friday?", exampleCn: "寄到上海要多久？周五能到吗？",
        words: ["fragile 易碎", "insure 保价", "deliver 投递", "by Friday 周五前"],
        goals: ["填写收寄地址", "询问时效和费用", "选择保价或加急"] },
      { name: "查快递", openerEn: "Do you have the tracking number? I can check it for you.", openerCn: "有快递单号吗？我可以帮你查。",
        scaffold: "My package hasn't arrived yet.（我的包裹还没到）",
        exampleEn: "My package hasn't arrived yet. It was supposed to come on Monday.", exampleCn: "我的包裹还没到，本来应该周一到的。",
        words: ["tracking number 单号", "supposed 应该", "delayed 延误", "lost 丢失"],
        goals: ["提供单号查询", "说明超时情况", "确认处理方案"] },
      { name: "取件签收", openerEn: "Pickup code and your name, please.", openerCn: "请报取件码和姓名。",
        scaffold: "I'm here to pick up a package for …（我来取……的包裹）",
        exampleEn: "I'm here to pick up a package for Li Ming. The code is 8821.", exampleCn: "我来取李明的包裹，取件码是 8821。",
        words: ["pickup code 取件码", "sign 签字", "open 拆箱", "damaged 破损"],
        goals: ["报取件信息", "检查包裹是否完好", "签收并道谢"] },
    ],
  },
  {
    theme: "加油站", emoji: "⛽", partnerRole: "加油员",
    openerEn: "Hi! Which fuel and how much would you like?", openerCn: "你好！加哪种油，加多少？",
    scaffold: "Please fill it up with …（请加满……）",
    exampleEn: "Please fill it up with 92, thank you.", exampleCn: "请加满 92 号，谢谢。",
    words: ["fill up 加满", "fuel 燃油", "tank 油箱", "litre 升"],
    goals: ["说明油品和数量", "确认价格", "付款离开"],
    subs: [
      { name: "加油", openerEn: "Self-service or full-service today?", openerCn: "今天自助加油还是由我们帮你加？",
        scaffold: "Could you add … litres?（能加……升吗）",
        exampleEn: "Could you add 30 litres of 95? I don't need a full tank.", exampleCn: "能加 30 升 95 号吗？不用加满。",
        words: ["litre 升", "full tank 满箱", "nozzle 油枪", "cap 油箱盖"],
        goals: ["选择油号", "说清加多少", "确认金额"] },
      { name: "买用品和检查", openerEn: "Anything else? We also have windshield fluid and air for your tires.", openerCn: "还要别的吗？我们也有玻璃水和轮胎充气。",
        scaffold: "Could you help me check …（能帮我检查一下……）",
        exampleEn: "Could you help me check the tire pressure? One tire looks low.", exampleCn: "能帮我看下胎压吗？有个轮胎看着有点瘪。",
        words: ["windshield fluid 玻璃水", "tire pressure 胎压", "oil 机油", "check 检查"],
        goals: ["购买附加用品", "请求简单检查", "确认处理结果"] },
      { name: "付款开票", openerEn: "That's 320 yuan in total. Paying by app?", openerCn: "一共 320 元，用手机付吗？",
        scaffold: "Could I get an invoice for …（能给我开……的发票吗）",
        exampleEn: "Could I get an invoice for my company? Here's the title.", exampleCn: "能给我开公司抬头的发票吗？这是抬头。",
        words: ["invoice 发票", "company title 公司抬头", "app 手机应用", "total 总计"],
        goals: ["完成支付", "提供发票抬头", "确认发票接收方式"] },
    ],
  },
  {
    theme: "约会聊天", emoji: "💞", partnerRole: "约会对象",
    openerEn: "Hi! It's so nice to finally meet you in person.", openerCn: "你好！终于见到真人了，真开心。",
    scaffold: "I've heard you like …（听说你喜欢……）",
    exampleEn: "I've heard you like jazz. Have you been to any good shows lately?", exampleCn: "听说你喜欢爵士，最近有去看什么不错的演出吗？",
    words: ["in person 当面", "lately 最近", "show 演出", "free time 空闲时间"],
    goals: ["自然开场寒暄", "找到共同兴趣", "愉快结束约会"],
    subs: [
      { name: "破冰寒暄", openerEn: "Hey! You look great. Was it easy to find this place?", openerCn: "嘿！你今天很好看，这地方好找吗？",
        scaffold: "Have you been here before?（你以前来过这里吗）",
        exampleEn: "Have you been here before? The coffee here is supposed to be amazing.", exampleCn: "你以前来过吗？听说这里的咖啡特别棒。",
        words: ["supposed 据说", "neighborhood 街区", "first date 第一次约会", "relax 放松"],
        goals: ["礼貌夸赞开场", "聊当下环境", "让对方也开口"] },
      { name: "聊工作日常", openerEn: "So what do you do when you're not working?", openerCn: "你不工作的时候都做什么？",
        scaffold: "I usually … after work.（我下班后通常……）",
        exampleEn: "I usually cook or watch old movies after work. What about you?", exampleCn: "我下班后通常做饭或看老电影，你呢？",
        words: ["cook 做饭", "routine 日常", "boring 无聊", "fun 有趣"],
        goals: ["介绍自己的日常", "询问对方的生活", "接话延续话题"] },
      { name: "约下次见面", openerEn: "I had a really good time tonight.", openerCn: "今晚我过得很开心。",
        scaffold: "Would you like to … sometime?（想找时间一起……吗）",
        exampleEn: "Would you like to grab dinner sometime next week?", exampleCn: "下周想找时间一起吃个饭吗？",
        words: ["sometime 改天", "dinner 晚饭", "weekend 周末", "look forward 期待"],
        goals: ["表达愉快感受", "提出下次邀约", "约定时间或联系方式"] },
    ],
  },
  {
    theme: "电话订餐", emoji: "☎️", partnerRole: "接单员",
    openerEn: "Hello, Golden Wok! Pickup or delivery?", openerCn: "你好，金锅餐厅！自取还是外送？",
    scaffold: "I'd like to order … for delivery.（我想点……外送）",
    exampleEn: "I'd like to order two fried rice and one hot and sour soup for delivery.", exampleCn: "我想点两份炒饭和一份酸辣汤外送。",
    words: ["delivery 外送", "pickup 自取", "order 订单", "address 地址"],
    goals: ["点清菜品", "留下地址电话", "确认送达时间"],
    subs: [
      { name: "电话点菜", openerEn: "Sure! What can I get for you?", openerCn: "好的！你想吃点什么？",
        scaffold: "Do you have … today?（今天有……吗）",
        exampleEn: "Do you have the beef noodles today? Make it not spicy, please.", exampleCn: "今天有牛肉面吗？麻烦不要辣。",
        words: ["spicy 辣", "portion 份", "sold out 售罄", "instead 代替"],
        goals: ["询问菜品", "说明口味要求", "确认总价"] },
      { name: "确认地址时间", openerEn: "Got it. Could I have your address and phone number?", openerCn: "好的，能给我你的地址和电话吗？",
        scaffold: "My address is …（我的地址是……）",
        exampleEn: "My address is Building 5, Room 1203, Green Garden. How long will it take?", exampleCn: "我的地址是绿园小区 5 号楼 1203，大概要多久？",
        words: ["building 楼", "room 房间号", "arrive 送达", "minutes 分钟"],
        goals: ["报清地址", "确认联系电话", "问清送达时间"] },
      { name: "改单取消", openerEn: "Hello again! How can I help you?", openerCn: "你好！还有什么可以帮你？",
        scaffold: "I'd like to change my order.（我想改一下订单）",
        exampleEn: "I'd like to change my order. Could you add one more Coke?", exampleCn: "我想改下订单，能再加一罐可乐吗？",
        words: ["change 修改", "cancel 取消", "add 加", "refund 退款"],
        goals: ["说明要改的订单", "确认修改内容", "必要时取消并问退款"] },
    ],
  },
  {
    theme: "问路", emoji: "🗺️", partnerRole: "路人",
    openerEn: "Sure, no problem. Where are you trying to go?", openerCn: "没问题，你想去哪儿？",
    scaffold: "Excuse me, how do I get to …（请问怎么去……）",
    exampleEn: "Excuse me, how do I get to the nearest subway station?", exampleCn: "请问最近的地铁站怎么走？",
    words: ["nearest 最近的", "subway 地铁", "straight 直走", "corner 拐角"],
    goals: ["礼貌开口问路", "听懂路线指引", "道谢确认"],
    subs: [
      { name: "问附近地点", openerEn: "You're not from around here, are you? Happy to help.", openerCn: "你不是本地人吧？很乐意帮忙。",
        scaffold: "Is there a … near here?（这附近有……吗）",
        exampleEn: "Is there a pharmacy near here? Within walking distance?", exampleCn: "这附近有药店吗？走路能到的。",
        words: ["pharmacy 药店", "walking distance 步行距离", "block 街区", "nearby 附近"],
        goals: ["询问附近设施", "确认远近", "请求指个方向"] },
      { name: "听懂怎么走", openerEn: "Go straight for two blocks, then turn left at the lights.", openerCn: "直走两个街区，到红绿灯左转。",
        scaffold: "Sorry, could you say that again more slowly?（能再慢一点说一遍吗）",
        exampleEn: "Sorry, could you say that again more slowly? Left at the lights?", exampleCn: "不好意思，能说慢一点吗？在红绿灯左转？",
        words: ["turn left 左转", "traffic lights 红绿灯", "across 穿过", "repeat 重复"],
        goals: ["请求说慢或重复", "复述路线确认", "表示感谢"] },
      { name: "问怎么坐车", openerEn: "The bus stop? It's just around the corner.", openerCn: "公交站？就在拐角那儿。",
        scaffold: "Which bus goes to …（哪路公交到……）",
        exampleEn: "Which bus goes to the museum? Do I need exact change?", exampleCn: "哪路公交到博物馆？需要准备零钱吗？",
        words: ["bus 公交", "museum 博物馆", "change 零钱", "stop 站点"],
        goals: ["确认公交线路", "询问票价和支付", "问清下车站"] },
    ],
  },
  {
    theme: "购物退货", emoji: "🛍️", partnerRole: "店员",
    openerEn: "Hi! How can I help you with your purchase today?", openerCn: "你好！今天买的东西有什么问题吗？",
    scaffold: "I'd like to return this …（我想退这件……）",
    exampleEn: "I'd like to return this shirt. It doesn't fit me well.", exampleCn: "我想退这件衬衫，我穿着不太合身。",
    words: ["fit 合身", "return 退货", "receipt 小票", "tag 吊牌"],
    goals: ["说明退货原因", "出示凭证", "确认退款方式"],
    subs: [
      { name: "退衣服", openerEn: "Was there anything wrong with it?", openerCn: "衣服有什么问题吗？",
        scaffold: "It's too … for me.（我穿着太……）",
        exampleEn: "It's too tight for me. I haven't worn it, and the tag is still on.", exampleCn: "我穿着太紧了，没穿过，吊牌还在。",
        words: ["tight 紧", "loose 松", "tag 吊牌", "worn 穿过"],
        goals: ["说明尺码问题", "证明商品完好", "完成退货"] },
      { name: "换尺码", openerEn: "We have this in other sizes. Would you like to exchange it?", openerCn: "这款有其他尺码，你想换一件吗？",
        scaffold: "Could I exchange this for a … size?（能换成……码吗）",
        exampleEn: "Could I exchange this for a medium? This one is a small.", exampleCn: "能换成中码吗？这件是小码。",
        words: ["medium 中码", "size 尺码", "in stock 有货", "try on 试穿"],
        goals: ["提出换码", "确认库存并试穿", "完成换货"] },
      { name: "问退款进度", openerEn: "Your return was processed last week. Let me check for you.", openerCn: "你的退货上周已受理，我帮你查一下。",
        scaffold: "I still haven't received my refund.（我还没收到退款）",
        exampleEn: "I still haven't received my refund. It's been ten days.", exampleCn: "我还没收到退款，已经十天了。",
        words: ["refund 退款", "process 处理", "bank 银行", "business days 工作日"],
        goals: ["说明退款未到账", "提供订单信息", "确认到账时间"] },
    ],
  },
  {
    theme: "天气闲聊", emoji: "🌤️", partnerRole: "邻居",
    openerEn: "Lovely day, isn't it? Finally some sunshine!", openerCn: "天气真好，是吧？终于出太阳了！",
    scaffold: "It's so … today.（今天真……）",
    exampleEn: "It's so hot today. I heard it'll rain tomorrow though.", exampleCn: "今天真热，不过听说明天要下雨。",
    words: ["sunshine 阳光", "rain 下雨", "forecast 预报", "though 不过"],
    goals: ["用天气开场", "回应并补充信息", "自然结束闲聊"],
    subs: [
      { name: "聊今天天气", openerEn: "Ugh, this wind! Winter came early this year.", openerCn: "这风真大！今年冬天来得早。",
        scaffold: "Can you believe this …?（你敢信这……吗）",
        exampleEn: "Can you believe this cold? It was warm just last week.", exampleCn: "你敢信这么冷吗？上周还挺暖和的。",
        words: ["cold 冷", "windy 风大", "warm 暖和", "suddenly 突然"],
        goals: ["接话吐槽天气", "对比前几天", "表达喜好"] },
      { name: "聊周末计划", openerEn: "The weekend's supposed to be nice. Any plans?", openerCn: "周末天气应该不错，有什么安排吗？",
        scaffold: "I'm thinking of … this weekend.（我打算这周末……）",
        exampleEn: "I'm thinking of going hiking this weekend if it stays sunny.", exampleCn: "如果一直晴，我打算这周末去徒步。",
        words: ["hiking 徒步", "stay in 宅家", "picnic 野餐", "plan 计划"],
        goals: ["说出周末计划", "询问对方安排", "提议一起活动"] },
      { name: "吐槽换季", openerEn: "I can't keep up with this weather. Hot at noon, cold at night.", openerCn: "这天气真跟不上，中午热晚上冷。",
        scaffold: "I always forget to bring …（我总是忘带……）",
        exampleEn: "I always forget to bring an umbrella. I got soaked yesterday.", exampleCn: "我总忘带伞，昨天都淋透了。",
        words: ["umbrella 伞", "soaked 淋透", "jacket 外套", "season 季节"],
        goals: ["分享换季困扰", "互相给建议", "幽默收尾"] },
    ],
  },
  {
    theme: "入职第一天", emoji: "🖥️", partnerRole: "同事", category: "职场功能",
    openerEn: "Hi! You must be the new teammate. Welcome aboard!", openerCn: "你好！你就是新同事吧，欢迎加入！",
    scaffold: "Hi, I'm … It's my first day.（你好，我是……，今天第一天）",
    exampleEn: "Hi, I'm Li Ming. It's my first day. Nice to meet you!", exampleCn: "你好，我是李明，今天第一天上班，很高兴认识你！",
    words: ["first day 第一天", "teammate 同事", "onboard 入职", "desk 工位"],
    goals: ["自我介绍", "认识周围同事", "安顿下来"],
    subs: [
      { name: "认识同事", openerEn: "Welcome! I'll be showing you around this morning.", openerCn: "欢迎！今天上午我带你熟悉一下。",
        scaffold: "What does your team work on?（你们团队主要做什么）",
        exampleEn: "Thanks! What does your team work on? I'm on the product team.", exampleCn: "谢谢！你们团队主要做什么？我在产品组。",
        words: ["team 团队", "show around 带参观", "role 角色", "department 部门"],
        goals: ["介绍自己和岗位", "了解同事分工", "记住关键联系人"] },
      { name: "问办公设施", openerEn: "Your desk is over here. Let me know if you need anything.", openerCn: "你的工位在这边，有需要随时说。",
        scaffold: "Where can I find …（哪里能找到……）",
        exampleEn: "Where can I find the printer? And what's the Wi-Fi password?", exampleCn: "打印机在哪儿？Wi-Fi 密码是多少？",
        words: ["printer 打印机", "Wi-Fi 无线网络", "meeting room 会议室", "pantry 茶水间"],
        goals: ["询问设备位置", "连接网络", "了解会议室使用"] },
      { name: "问工作流程", openerEn: "We usually have a stand-up at ten. Any questions so far?", openerCn: "我们通常十点开站会，目前有什么问题吗？",
        scaffold: "Could you tell me how … works here?（能告诉我这里……是怎么做的吗）",
        exampleEn: "Could you tell me how code reviews work here?", exampleCn: "能告诉我这里的代码评审流程吗？",
        words: ["stand-up 站会", "process 流程", "review 评审", "deadline 截止"],
        goals: ["了解日常节奏", "询问关键流程", "确认今天的安排"] },
    ],
  },
  {
    theme: "会议发言", emoji: "🗣️", partnerRole: "主管", category: "职场功能",
    openerEn: "Let's get started. Does anyone want to share first?", openerCn: "我们开始吧，谁想先分享？",
    scaffold: "I'd like to add …（我想补充……）",
    exampleEn: "I'd like to add one thing about the schedule.", exampleCn: "关于排期我想补充一点。",
    words: ["add 补充", "point 观点", "agenda 议程", "share 分享"],
    goals: ["主动发言", "表达完整观点", "倾听并回应"],
    subs: [
      { name: "表达观点", openerEn: "What does everyone think about the new plan?", openerCn: "大家怎么看这个新方案？",
        scaffold: "I think … because …（我认为……因为……）",
        exampleEn: "I think we should launch earlier because our users are waiting.", exampleCn: "我认为应该提前上线，因为用户在等。",
        words: ["launch 上线", "reason 理由", "suggest 建议", "priority 优先级"],
        goals: ["明确表态", "给出理由", "提出具体建议"] },
      { name: "同意或反对", openerEn: "So we're all aligned then?", openerCn: "那大家都同意喽？",
        scaffold: "I see your point, but …（我理解你的意思，不过……）",
        exampleEn: "I see your point, but I'm worried about the testing time.", exampleCn: "我理解你的意思，不过我担心测试时间不够。",
        words: ["agree 同意", "disagree 不同意", "worried 担心", "compromise 折中"],
        goals: ["礼貌表达不同意见", "说明顾虑", "寻找折中"] },
      { name: "总结行动项", openerEn: "Before we finish, let's recap who's doing what.", openerCn: "结束之前，我们过一下谁负责什么。",
        scaffold: "I'll take care of …（我来负责……）",
        exampleEn: "I'll take care of the report and send it out by Friday.", exampleCn: "我来负责报告，周五前发出来。",
        words: ["action item 行动项", "owner 负责人", "deadline 截止", "follow up 跟进"],
        goals: ["认领任务", "确认截止时间", "复述会议结论"] },
    ],
  },
  {
    theme: "工作汇报", emoji: "📊", partnerRole: "主管", category: "职场功能",
    openerEn: "So, how's the project going? Give me a quick update.", openerCn: "项目怎么样了？简单汇报一下。",
    scaffold: "So far, we've finished …（目前我们完成了……）",
    exampleEn: "So far, we've finished the design and started development.", exampleCn: "目前我们完成了设计，已经开始开发。",
    words: ["update 进展", "progress 进度", "on track 按计划", "milestone 里程碑"],
    goals: ["汇报整体进度", "说明关键数据", "回答问题"],
    subs: [
      { name: "汇报进度", openerEn: "Are we still on track for the deadline?", openerCn: "按截止时间看还在计划内吗？",
        scaffold: "We're about … percent done.（我们大概完成……%）",
        exampleEn: "We're about seventy percent done. The main page is already live.", exampleCn: "我们大概完成了 70%，主页面已经上线。",
        words: ["percent 百分比", "live 上线", "remaining 剩余", "schedule 排期"],
        goals: ["给出量化进度", "说明已完成部分", "对齐剩余工作"] },
      { name: "说明风险", openerEn: "Any blockers I should know about?", openerCn: "有什么我需要知道的阻碍吗？",
        scaffold: "There's a risk that …（有……的风险）",
        exampleEn: "There's a risk that we'll be late, because the API isn't ready.", exampleCn: "有延期的风险，因为接口还没准备好。",
        words: ["risk 风险", "blocker 阻碍", "delay 延期", "support 支持"],
        goals: ["暴露风险", "解释原因", "提出需要的支持"] },
      { name: "提下一步计划", openerEn: "Okay. What's the plan for next week?", openerCn: "好，下周计划是什么？",
        scaffold: "Next, we're going to …（接下来我们打算……）",
        exampleEn: "Next, we're going to finish testing and prepare the release.", exampleCn: "接下来我们打算完成测试并准备发布。",
        words: ["next step 下一步", "release 发布", "prepare 准备", "goal 目标"],
        goals: ["列出下一步", "给出时间点", "确认优先级"] },
    ],
  },
  {
    theme: "谈薪资", emoji: "💰", partnerRole: "HR", category: "职场功能",
    openerEn: "Thanks for coming. What would you like to discuss today?", openerCn: "感谢你来，今天想聊什么？",
    scaffold: "I'd like to talk about my …（我想谈谈我的……）",
    exampleEn: "I'd like to talk about my salary and my role this year.", exampleCn: "我想谈谈我今年的薪资和岗位。",
    words: ["salary 薪资", "raise 加薪", "role 岗位", "review 评审"],
    goals: ["说明谈话目的", "陈述依据", "协商结果"],
    subs: [
      { name: "提出加薪", openerEn: "Sure, go ahead. I'm listening.", openerCn: "你说，我听着。",
        scaffold: "Could we discuss a raise?（能谈谈加薪吗）",
        exampleEn: "Could we discuss a raise? My responsibilities have grown a lot this year.", exampleCn: "能谈谈加薪吗？今年我的职责增加了很多。",
        words: ["raise 加薪", "responsibility 职责", "market 市场行情", "adjust 调整"],
        goals: ["提出加薪请求", "给出幅度或范围", "保持礼貌专业"] },
      { name: "说明贡献", openerEn: "Why do you feel this is the right time?", openerCn: "为什么你觉得现在是合适的时机？",
        scaffold: "Over the past year, I've …（过去一年，我……）",
        exampleEn: "Over the past year, I've led three projects and trained two new teammates.", exampleCn: "过去一年我带过三个项目，还带了两名新同事。",
        words: ["achievement 成绩", "lead 带领", "train 培养", "value 价值"],
        goals: ["列举具体贡献", "用结果说话", "连接薪资诉求"] },
      { name: "协商方案", openerEn: "A full raise may be hard right now, but let's see what we can do.", openerCn: "现在全额加薪可能有难度，但我们看看能怎么办。",
        scaffold: "Would it be possible to …（能不能……）",
        exampleEn: "Would it be possible to review this again in three months?", exampleCn: "能不能三个月后再评审一次这件事？",
        words: ["review 评审", "option 方案", "bonus 奖金", "timeline 时间表"],
        goals: ["回应对方方案", "提出替代条件", "约定后续时间"] },
    ],
  },
  {
    theme: "客户接待", emoji: "🤝", partnerRole: "客户", category: "职场功能",
    openerEn: "Welcome! Did you have any trouble finding our office?", openerCn: "欢迎！来我们办公室还顺利吗？",
    scaffold: "It's great to have you here.（很高兴你们能来）",
    exampleEn: "It's great to have you here. Would you like some coffee first?", exampleCn: "很高兴你们能来，先喝点咖啡吗？",
    words: ["welcome 欢迎", "office 办公室", "coffee 咖啡", "visit 来访"],
    goals: ["热情迎接", "安排落座茶歇", "引入正题"],
    subs: [
      { name: "迎接寒暄", openerEn: "Good to see you again! How was your trip?", openerCn: "又见面了！路上怎么样？",
        scaffold: "How was your …（你的……怎么样）",
        exampleEn: "How was your flight? Please have a seat and make yourself comfortable.", exampleCn: "航班还顺利吗？请坐，别拘束。",
        words: ["flight 航班", "comfortable 舒服", "seat 座位", "journey 旅途"],
        goals: ["寒暄旅途", "照顾对方需要", "缓解陌生感"] },
      { name: "介绍公司产品", openerEn: "Shall we start with a quick introduction of our new product?", openerCn: "我们先简单介绍一下新产品，好吗？",
        scaffold: "Our product helps you …（我们的产品能帮你……）",
        exampleEn: "Our product helps you save time on daily reports.", exampleCn: "我们的产品能帮你节省每天做报表的时间。",
        words: ["feature 功能", "demo 演示", "advantage 优势", "customize 定制"],
        goals: ["介绍核心卖点", "回答客户问题", "约定演示或试用"] },
      { name: "送别约后续", openerEn: "Thanks so much for visiting us today.", openerCn: "非常感谢你们今天来访。",
        scaffold: "I'll send you … by …（我会在……前把……发给你）",
        exampleEn: "I'll send you the proposal by Friday. Let's talk again next week.", exampleCn: "我周五前把方案发给你，我们下周再聊。",
        words: ["proposal 方案", "follow up 跟进", "next step 下一步", "goodbye 再见"],
        goals: ["总结会谈", "约定后续动作", "礼貌送别"] },
    ],
  },
  {
    theme: "电话会议", emoji: "📞", partnerRole: "同事", category: "职场功能",
    openerEn: "Hi everyone! Can you all hear me okay?", openerCn: "大家好！都能听清我说话吗？",
    scaffold: "Sorry, you're breaking up.（抱歉，你那边断断续续）",
    exampleEn: "Hi everyone! Can you hear me okay? I'll keep it short today.", exampleCn: "大家好！能听清吗？我今天长话短说。",
    words: ["hear 听见", "mute 静音", "connection 连接", "screen 屏幕"],
    goals: ["确认设备正常", "简短开场", "推进议程"],
    subs: [
      { name: "确认听得见", openerEn: "I think you're on mute. Could you check?", openerCn: "你好像静音了，能检查一下吗？",
        scaffold: "Could you repeat that? The line was bad.（能重复一下吗？刚才信号不好）",
        exampleEn: "Could you repeat that? The line was bad for a second.", exampleCn: "能重复一下吗？刚才信号断了一下。",
        words: ["line 线路", "mute 静音", "repeat 重复", "louder 大声点"],
        goals: ["处理听不清", "请求重复", "确认自己可被听见"] },
      { name: "轮流发言", openerEn: "Li Ming, would you like to go next?", openerCn: "李明，你要不要接着说？",
        scaffold: "May I jump in here?（我能插一句吗）",
        exampleEn: "May I jump in here? I have a quick update on the budget.", exampleCn: "我能插一句吗？关于预算我有个简短更新。",
        words: ["jump in 插话", "go ahead 请说", "turn 顺序", "quick 简短"],
        goals: ["礼貌接入发言", "控制发言长度", "把话题交给下一位"] },
      { name: "收尾确认分工", openerEn: "We're almost out of time. Let's wrap up.", openerCn: "时间快到了，我们收尾吧。",
        scaffold: "Just to confirm, …（确认一下，……）",
        exampleEn: "Just to confirm, I'll email the notes and you'll call the client.", exampleCn: "确认一下，我发会议纪要，你来联系客户。",
        words: ["notes 纪要", "confirm 确认", "task 任务", "next call 下次会议"],
        goals: ["复述分工", "确认下次会议", "道谢结束"] },
    ],
  },
  {
    theme: "跨部门协作", emoji: "🧩", partnerRole: "同事", category: "职场功能",
    openerEn: "Hi! Got a minute? I want to align on the launch plan.", openerCn: "你好！有时间吗？我想对齐一下上线计划。",
    scaffold: "We need your help with …（我们需要你们帮忙……）",
    exampleEn: "We need your help with the final testing before Friday.", exampleCn: "周五前的最终测试需要你们帮忙。",
    words: ["align 对齐", "launch 上线", "support 支持", "timeline 时间线"],
    goals: ["说明协作需求", "对齐分工", "约定同步方式"],
    subs: [
      { name: "提需求", openerEn: "Sure, tell me what you need from our side.", openerCn: "你说，需要我这边的什么支持？",
        scaffold: "Could your team … by …（你们团队能在……前……吗）",
        exampleEn: "Could your team review the design by Wednesday?", exampleCn: "你们团队能在周三前评审完设计吗？",
        words: ["request 需求", "review 评审", "by 在……前", "resource 资源"],
        goals: ["说清要什么", "给出截止时间", "确认对方是否可行"] },
      { name: "排期对齐", openerEn: "We're pretty packed this week. How urgent is it?", openerCn: "我们这周排得很满，这事有多急？",
        scaffold: "It would be great if … but … is fine too.（最好……，不过……也可以）",
        exampleEn: "It would be great if it's Friday, but next Monday is fine too.", exampleCn: "最好周五，不过下周一也可以。",
        words: ["urgent 紧急", "packed 排满", "flexible 灵活", "deadline 截止"],
        goals: ["说明优先级", "协商可行时间", "确认最终排期"] },
      { name: "处理分歧", openerEn: "I'm not sure this approach works for our data.", openerCn: "我不确定这个方案对我们的数据适用。",
        scaffold: "What if we … instead?（我们改成……怎么样）",
        exampleEn: "What if we try a smaller test first instead?", exampleCn: "我们先做一个小范围测试怎么样？",
        words: ["instead 代替", "concern 顾虑", "test 测试", "agree 达成一致"],
        goals: ["表达顾虑", "提出替代方案", "达成一致"] },
    ],
  },
  {
    theme: "商务邮件", emoji: "📧", partnerRole: "客户", category: "职场功能",
    openerEn: "Hi, did you get my email yesterday?", openerCn: "你好，昨天的邮件收到了吗？",
    scaffold: "I'm following up on …（我在跟进……）",
    exampleEn: "I'm following up on the quotation I sent on Monday.", exampleCn: "我在跟进周一发给你的报价单。",
    words: ["email 邮件", "follow up 跟进", "attachment 附件", "reply 回复"],
    goals: ["确认邮件送达", "口头补充要点", "约定回复时间"],
    subs: [
      { name: "口头跟进邮件", openerEn: "Yes, I saw it, but I haven't had time to reply.", openerCn: "看到了，只是还没来得及回。",
        scaffold: "No rush. I just want to make sure …（不着急，我只是想确认……）",
        exampleEn: "No rush. I just want to make sure the prices are clear.", exampleCn: "不着急，我只是想确认价格都清楚了。",
        words: ["rush 着急", "clear 清楚", "quotation 报价", "question 疑问"],
        goals: ["礼貌跟进", "解答疑问", "避免催促过度"] },
      { name: "确认邮件要点", openerEn: "Could we go over the main points quickly?", openerCn: "我们能快速过一下要点吗？",
        scaffold: "Just to double check, …（再核对一下，……）",
        exampleEn: "Just to double check, the offer includes one year of support, right?", exampleCn: "再核对一下，这个报价包含一年的支持服务，对吧？",
        words: ["include 包含", "double check 核对", "term 条款", "confirm 确认"],
        goals: ["复述关键条款", "确认理解一致", "记录待改内容"] },
      { name: "约回复时间", openerEn: "When do you think you can send the updated version?", openerCn: "你大概什么时候能发更新版？",
        scaffold: "Could you send it by …（能在……前发吗）",
        exampleEn: "Could you send it by Thursday afternoon? I'll review it the same day.", exampleCn: "能在周四下午前发吗？我当天就看。",
        words: ["updated 更新的", "version 版本", "review 审阅", "by 在……前"],
        goals: ["约定发送时间", "承诺自己的动作", "礼貌结束"] },
    ],
  },
  {
    theme: "辞职沟通", emoji: "👋", partnerRole: "主管", category: "职场功能",
    openerEn: "You wanted to talk? What's on your mind?", openerCn: "你想聊聊？什么事？",
    scaffold: "I've decided to …（我决定……）",
    exampleEn: "I've decided to resign. My last day could be the 30th.", exampleCn: "我决定辞职，最后工作日可以定在 30 号。",
    words: ["resign 辞职", "notice 通知", "last day 最后工作日", "decision 决定"],
    goals: ["明确表达决定", "说明离职时间", "保持友好"],
    subs: [
      { name: "提出辞职", openerEn: "Oh, I see. This is a bit unexpected.", openerCn: "这样啊，这有点突然。",
        scaffold: "This wasn't an easy decision, but …（这个决定不容易，不过……）",
        exampleEn: "This wasn't an easy decision, but I've accepted another offer.", exampleCn: "这个决定不容易，不过我已经接受了另一个录用。",
        words: ["offer 录用", "unexpected 突然", "appreciate 感谢", "opportunity 机会"],
        goals: ["说明决定已定", "表达感谢", "商定最后工作日"] },
      { name: "说明原因", openerEn: "May I ask why? Is it something we could improve?", openerCn: "能说说原因吗？有什么我们可以改进的吗？",
        scaffold: "It's mainly about …（主要是关于……）",
        exampleEn: "It's mainly about my career direction, not the team.", exampleCn: "主要是我的职业方向，不是团队的问题。",
        words: ["direction 方向", "growth 成长", "reason 原因", "honest 坦诚"],
        goals: ["坦诚但留有余地", "不抱怨", "回应挽留"] },
      { name: "交接安排", openerEn: "Thanks for being open. Let's plan the handover then.", openerCn: "谢谢你坦诚，那我们安排交接吧。",
        scaffold: "I'll hand over … to …（我会把……交接给……）",
        exampleEn: "I'll hand over my projects to Anna and write the documents this week.", exampleCn: "我会把项目交接给 Anna，这周写好文档。",
        words: ["handover 交接", "document 文档", "train 培训", "wrap up 收尾"],
        goals: ["列出交接事项", "确定接手人", "承诺站好最后一班"] },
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
  $("#sceneGrid").innerHTML = ["通用生活", "职场功能"].map((group) => `
    <div class="scene-group-title">${group}</div>` + SEEDS.filter((seed) => (seed.category || "通用生活") === group).map((seed) => `
    <button class="scene-tile${seed.theme === current.theme ? " active" : ""}" type="button" data-theme="${seed.theme}">
      <span class="tile-emoji">${seed.emoji}</span>
      <strong>${seed.theme}</strong>
      <span>和${seed.partnerRole}练口语</span>
    </button>`).join("")).join("");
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
