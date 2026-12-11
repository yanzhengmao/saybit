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
      { name: "定制口味", openerEn: "Sure, you can customize it. What kind of milk would you like?", openerCn: "可以定制，你想要什么奶？",
        scaffold: "Could I have it with …（能换成……吗）",
        exampleEn: "Could I have it with oat milk and one pump of vanilla?", exampleCn: "能换成燕麦奶，加一泵香草糖浆吗？",
        words: ["oat milk 燕麦奶", "syrup 糖浆", "pump 泵", "less sweet 少糖"],
        goals: ["选择奶的种类", "调整甜度和配料", "确认定制价格"] },
      { name: "问WiFi办公", openerEn: "Staying for a while? The Wi-Fi is free for customers.", openerCn: "要坐一会儿吗？店里 Wi-Fi 对顾客免费。",
        scaffold: "Excuse me, what's the Wi-Fi …（请问 Wi-Fi……）",
        exampleEn: "Excuse me, what's the Wi-Fi password? I'd like to work here for an hour.", exampleCn: "请问 Wi-Fi 密码是多少？我想在这儿办公一小时。",
        words: ["Wi-Fi 无线网络", "password 密码", "outlet 插座", "work 办公"],
        goals: ["询问 Wi-Fi 密码", "确认有没有插座", "点单后道谢"] },
      { name: "点甜品", openerEn: "Would you like something sweet with your coffee?", openerCn: "要不要来点甜品配咖啡？",
        scaffold: "What do you recommend for …（你推荐什么……）",
        exampleEn: "What do you recommend? Something not too sweet, please.", exampleCn: "你推荐什么？要不太甜的。",
        words: ["cake 蛋糕", "croissant 可颂", "not too sweet 不太甜", "warm 加热"],
        goals: ["询问甜品推荐", "要求加热", "加入订单"] },
      { name: "问新品推荐", openerEn: "We just launched a pistachio latte. Want to try it?", openerCn: "我们新出了开心果拿铁，想试试吗？",
        scaffold: "What's your most popular …（你们最受欢迎的……是什么）",
        exampleEn: "What's your most popular drink? I'd like to try something new.", exampleCn: "你们最受欢迎的饮品是什么？我想尝点新的。",
        words: ["new 新品", "popular 受欢迎", "seasonal 季节限定", "try 尝试"],
        goals: ["询问招牌或新品", "说明自己的口味", "决定点单"] },
      { name: "做错饮品", openerEn: "Is everything okay with your drink?", openerCn: "你的饮品没问题吧？",
        scaffold: "Sorry, I ordered … but this is …（抱歉，我点的是……但这杯是……）",
        exampleEn: "Sorry, I ordered a hot latte, but this is iced. Could you remake it?", exampleCn: "抱歉，我点的是热拿铁，但这杯是冰的，能重做吗？",
        words: ["remake 重做", "wrong 错的", "iced 冰的", "apologize 道歉"],
        goals: ["说明做错的地方", "请求重做", "拿回正确饮品"] },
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
      { name: "问辣度忌口", openerEn: "How spicy would you like it? We can adjust most dishes.", openerCn: "想要多辣？大部分菜都可以调整。",
        scaffold: "Could you make it …（能做得……吗）",
        exampleEn: "Could you make it mild? No cilantro, please. I'm also allergic to peanuts.", exampleCn: "能做微辣吗？不要香菜，另外我对花生过敏。",
        words: ["mild 微辣", "cilantro 香菜", "allergic 过敏", "peanut 花生"],
        goals: ["说明辣度", "提出忌口和过敏", "确认后厨能做"] },
      { name: "加菜加水", openerEn: "Enjoying your meal? Can I get you anything else?", openerCn: "吃得开心吗？还要加点什么吗？",
        scaffold: "Could we add one more …（能再加一份……吗）",
        exampleEn: "Could we add one more bowl of rice and some more water, please?", exampleCn: "能再加一碗米饭，再帮我们添点水吗？",
        words: ["add 添加", "bowl 碗", "refill 续杯", "napkin 餐巾纸"],
        goals: ["加菜或加饭", "请求添水餐具", "确认新增费用"] },
      { name: "等位排位", openerEn: "Hi! How many people? It's about a twenty-minute wait.", openerCn: "你好！几位？大概要等二十分钟。",
        scaffold: "A table for … please.（请给我一张……人的桌）",
        exampleEn: "A table for two, please. Could you text me when it's ready?", exampleCn: "两位，麻烦。好了能给我发短信吗？",
        words: ["wait 等位", "table 桌子", "text 发短信", "queue 排队"],
        goals: ["报人数等位", "留下联系方式", "确认等位时间"] },
      { name: "AA分单", openerEn: "Would you like one bill or separate checks?", openerCn: "你们要一张单还是分开付？",
        scaffold: "Could we split the bill …（我们能把账单……分吗）",
        exampleEn: "Could we split the bill three ways? I'll pay for my own drink.", exampleCn: "能把账单分成三份吗？我的饮料自己付。",
        words: ["split 分单", "separate 分开", "three ways 三份", "my share 我的那份"],
        goals: ["提出分单", "说明怎么分", "各自完成支付"] },
      { name: "表扬和提意见", openerEn: "How was everything tonight?", openerCn: "今晚吃得怎么样？",
        scaffold: "The … was great, but …（……很好，不过……）",
        exampleEn: "The steak was great, but the soup was a little cold.", exampleCn: "牛排很棒，不过汤有点凉了。",
        words: ["compliment 称赞", "cold 凉的", "improve 改进", "feedback 反馈"],
        goals: ["给出具体表扬", "委婉提出问题", "礼貌收尾"] },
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
      { name: "找打折区", openerEn: "Our clearance shelf is at the back. Lots of good deals today.", openerCn: "特价区在后面，今天有不少划算的东西。",
        scaffold: "Where is the … section?（……区在哪里）",
        exampleEn: "Where is the discount section? I'm looking for some snacks on sale.", exampleCn: "打折区在哪里？我想找些特价零食。",
        words: ["clearance 清仓", "discount 折扣", "snack 零食", "back 后面"],
        goals: ["找到打折区", "挑选特价商品", "核对折扣价"] },
      { name: "问保质期", openerEn: "Can I help you check anything? The dates are on the back.", openerCn: "需要帮你看看吗？日期印在背面。",
        scaffold: "What's the expiration date on …（……什么时候过期）",
        exampleEn: "What's the expiration date on this yogurt? Do you have a fresher batch?", exampleCn: "这个酸奶什么时候过期？有更新鲜的一批吗？",
        words: ["expiration 过期", "fresh 新鲜", "batch 批次", "shelf life 保质期"],
        goals: ["查看生产日期", "询问更新鲜批次", "决定是否购买"] },
      { name: "自助结账求助", openerEn: "Having trouble with the self-checkout? I'll help you.", openerCn: "自助结账有问题吗？我来帮你。",
        scaffold: "Excuse me, the machine won't …（机器不……）",
        exampleEn: "Excuse me, the machine won't scan this barcode. Could you help?", exampleCn: "麻烦一下，机器扫不出这个条码，能帮我吗？",
        words: ["scan 扫码", "barcode 条码", "self-checkout 自助结账", "error 报错"],
        goals: ["说明机器问题", "配合重新扫码", "完成支付"] },
      { name: "要购物袋", openerEn: "Would you like a bag? They're fifty cents each.", openerCn: "需要袋子吗？五毛一个。",
        scaffold: "Could I have … bags, please?（请给我……个袋子）",
        exampleEn: "Could I have two bags, please? I brought my own for the fruit.", exampleCn: "请给我两个袋子，水果我自己带了袋子装。",
        words: ["bag 袋子", "charge 收费", "bring 带来", "reusable 可重复用"],
        goals: ["说明要几个袋子", "确认袋子费用", "装好东西"] },
      { name: "问会员积分", openerEn: "Are you a member? You can earn points today.", openerCn: "你是会员吗？今天可以积分。",
        scaffold: "How do I earn …（怎么累积……）",
        exampleEn: "How do I earn points? Can I sign up with just my phone number?", exampleCn: "怎么积分？只用手机号就能注册吗？",
        words: ["points 积分", "sign up 注册", "member 会员", "redeem 兑换"],
        goals: ["询问积分规则", "注册会员", "确认本次积分"] },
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
      { name: "问航班延误", openerEn: "Your flight is showing a slight delay. Let me check the latest.", openerCn: "你的航班显示有点延误，我查一下最新信息。",
        scaffold: "Is my flight on time?（我的航班准点吗）",
        exampleEn: "Is my flight on time? I have a connection to catch in Dubai.", exampleCn: "我的航班准点吗？我还要在迪拜转机。",
        words: ["delay 延误", "connection 转机", "on time 准点", "announcement 广播"],
        goals: ["确认是否延误", "说明转机压力", "询问补救方案"] },
      { name: "订特殊餐食", openerEn: "Would you like to request a special meal for your flight?", openerCn: "需要为航班预订特殊餐食吗？",
        scaffold: "Could I order a … meal?（我能订……餐吗）",
        exampleEn: "Could I order a vegetarian meal for the long flight?", exampleCn: "长途航班能给我订一份素食餐吗？",
        words: ["vegetarian 素食", "halal 清真", "meal 餐食", "request 申请"],
        goals: ["说明餐食需求", "确认预订成功", "了解登机后核对"] },
      { name: "问安检规定", openerEn: "Any liquids or laptops in your carry-on?", openerCn: "随身行李里有液体或电脑吗？",
        scaffold: "Can I bring … through security?（……能过安检吗）",
        exampleEn: "Can I bring this water bottle through security? It's empty.", exampleCn: "这个水瓶能过安检吗？是空的。",
        words: ["liquid 液体", "security 安检", "empty 空的", "power bank 充电宝"],
        goals: ["询问限制物品", "配合取出检查", "确认托运替代"] },
      { name: "咨询升舱", openerEn: "We have a few premium seats left on this flight.", openerCn: "这趟航班还剩几个更高级的座位。",
        scaffold: "How much is it to upgrade to …（升到……要多少钱）",
        exampleEn: "How much is it to upgrade to business class? Can I pay with miles?", exampleCn: "升商务舱多少钱？能用里程支付吗？",
        words: ["upgrade 升舱", "business class 商务舱", "miles 里程", "available 有空位"],
        goals: ["询问升舱费用", "确认里程支付", "决定是否升舱"] },
      { name: "中转行李直挂", openerEn: "Are you checking your bags all the way through?", openerCn: "你的行李要全程直挂吗？",
        scaffold: "Will my luggage go straight to …（我的行李会直挂到……吗）",
        exampleEn: "Will my luggage go straight to Sydney, or do I pick it up in Singapore?", exampleCn: "我的行李直挂悉尼，还是要在新加坡取一次？",
        words: ["through 直挂", "transfer 中转", "pick up 提取", "recheck 重新托运"],
        goals: ["确认行李是否直挂", "问清中转取件", "保留行李牌"] },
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
      { name: "问早餐时间", openerEn: "Breakfast is included with your room. It's on the second floor.", openerCn: "您的房间含早餐，在二楼。",
        scaffold: "What time is breakfast …（早餐……几点）",
        exampleEn: "What time is breakfast served? I have to leave early tomorrow.", exampleCn: "早餐几点开始？我明天要早走。",
        words: ["breakfast 早餐", "included 包含", "serve 供应", "early 早"],
        goals: ["问清早餐时间地点", "说明早退需求", "询问打包早餐"] },
      { name: "要额外用品", openerEn: "Housekeeping speaking. How can I help?", openerCn: "这里是客房服务，有什么可以帮您？",
        scaffold: "Could I have some extra …（能再给我一些……吗）",
        exampleEn: "Could I have some extra towels and one more pillow, please?", exampleCn: "能再给我几条毛巾和一个枕头吗？",
        words: ["towel 毛巾", "pillow 枕头", "slippers 拖鞋", "extra 额外"],
        goals: ["说明需要的用品", "确认送达时间", "收到后道谢"] },
      { name: "问周边交通", openerEn: "The concierge desk can help with directions and tickets.", openerCn: "礼宾台可以帮您问路和订票。",
        scaffold: "How do I get to … from the hotel?（从酒店怎么去……）",
        exampleEn: "How do I get to the city center from the hotel? Is there a shuttle?", exampleCn: "从酒店怎么去市中心？有班车吗？",
        words: ["shuttle 班车", "city center 市中心", "taxi 出租车", "map 地图"],
        goals: ["询问交通方式", "了解班车时间", "请对方标注地图"] },
      { name: "报修房间设施", openerEn: "Front desk. Is everything okay with your room?", openerCn: "这里是前台，您的房间有什么问题吗？",
        scaffold: "The … in my room isn't working.（我房间的……坏了）",
        exampleEn: "The air conditioner in my room isn't working. Could someone come take a look?", exampleCn: "我房间的空调坏了，能派人来看看吗？",
        words: ["air conditioner 空调", "broken 坏的", "fix 修理", "immediately 马上"],
        goals: ["说明故障设施", "约维修时间", "必要时要求换房"] },
      { name: "寄存行李", openerEn: "You can leave your luggage with us after checkout.", openerCn: "退房后您可以把行李寄存在我们这里。",
        scaffold: "Could you store my luggage until …（能帮我寄存行李到……吗）",
        exampleEn: "Could you store my luggage until 6 p.m.? I have a late flight.", exampleCn: "能帮我寄存行李到下午六点吗？我的航班很晚。",
        words: ["store 寄存", "luggage 行李", "tag 行李牌", "collect 取回"],
        goals: ["提出寄存请求", "确认取件时间", "保管好寄存牌"] },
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
      { name: "问团课安排", openerEn: "We have yoga and spinning classes every evening. Interested?", openerCn: "我们每晚都有瑜伽和动感单车课，感兴趣吗？",
        scaffold: "What time is the … class?（……课几点）",
        exampleEn: "What time is the yoga class tonight? Do I need to book a spot?", exampleCn: "今晚瑜伽课几点？需要提前预约吗？",
        words: ["yoga 瑜伽", "spinning 动感单车", "book 预约", "spot 名额"],
        goals: ["询问课程时间", "预约名额", "确认上课地点"] },
      { name: "租储物柜", openerEn: "Lockers are free for members. You'll need a lock.", openerCn: "储物柜会员免费，需要一把锁。",
        scaffold: "Could I rent a locker for …（我能租个柜子……吗）",
        exampleEn: "Could I rent a locker for the afternoon? Where can I buy a lock?", exampleCn: "我能租个柜子用一下午吗？哪里能买锁？",
        words: ["locker 储物柜", "lock 锁", "rent 租用", "key 钥匙"],
        goals: ["询问柜子使用", "解决锁具", "确认退还方式"] },
      { name: "问淋浴设施", openerEn: "The showers are next to the changing rooms.", openerCn: "淋浴间就在更衣室旁边。",
        scaffold: "Do you have … in the changing rooms?（更衣室里有……吗）",
        exampleEn: "Do you have hair dryers in the changing rooms? Should I bring my own towel?", exampleCn: "更衣室有吹风机吗？要自己带毛巾吗？",
        words: ["shower 淋浴", "hair dryer 吹风机", "changing room 更衣室", "towel 毛巾"],
        goals: ["了解淋浴位置", "确认用品提供", "自带缺少物品"] },
      { name: "约体验课", openerEn: "First visit? You can book a free trial session.", openerCn: "第一次来？可以约一节免费体验课。",
        scaffold: "Could I book a trial session on …（我能约在……上体验课吗）",
        exampleEn: "Could I book a trial session this Saturday morning?", exampleCn: "我能约这周六上午的体验课吗？",
        words: ["trial 体验", "session 课程", "free 免费", "beginner 新手"],
        goals: ["预约体验时间", "说明新手情况", "确认准备物品"] },
      { name: "咨询私教价格", openerEn: "Our trainers offer one-on-one sessions. Want the details?", openerCn: "我们的教练提供一对一课程，想了解详情吗？",
        scaffold: "How much is a personal training …（私教……多少钱）",
        exampleEn: "How much is a personal training session? Is there a package discount?", exampleCn: "一节私教课多少钱？买课包有优惠吗？",
        words: ["personal trainer 私教", "package 课包", "discount 优惠", "per session 每节"],
        goals: ["询问单节价格", "比较课包优惠", "决定是否体验"] },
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
      { name: "问团队情况", openerEn: "Do you have any questions about the team you'd be joining?", openerCn: "关于你要加入的团队，有什么想问的吗？",
        scaffold: "Could you tell me more about …（能多介绍一下……吗）",
        exampleEn: "Could you tell me more about the team? How many people would I work with?", exampleCn: "能多介绍一下团队吗？我会和多少人一起工作？",
        words: ["team 团队", "report to 汇报给", "mentor 导师", "structure 架构"],
        goals: ["了解团队规模", "确认汇报对象", "判断匹配度"] },
      { name: "谈加班出差", openerEn: "The role may involve some travel. Is that okay for you?", openerCn: "这个岗位可能需要一些出差，你可以接受吗？",
        scaffold: "How often would I need to …（我需要多久……一次）",
        exampleEn: "How often would I need to travel? And how does the team handle overtime?", exampleCn: "我需要多久出一次差？团队一般怎么处理加班？",
        words: ["travel 出差", "overtime 加班", "flexible 弹性", "balance 平衡"],
        goals: ["问清出差频率", "了解加班文化", "表达接受度"] },
      { name: "聊职业规划", openerEn: "Where do you see yourself in three years?", openerCn: "你觉得自己三年后会是什么样子？",
        scaffold: "In three years, I hope to …（三年后，我希望……）",
        exampleEn: "In three years, I hope to lead my own small project team.", exampleCn: "三年后，我希望能带自己的小项目团队。",
        words: ["goal 目标", "grow 成长", "lead 带领", "long-term 长期"],
        goals: ["说明成长目标", "结合岗位路径", "表达稳定性"] },
      { name: "问办公地点", openerEn: "We're a hybrid team. Does our location work for you?", openerCn: "我们是混合办公，我们的位置你方便吗？",
        scaffold: "Is this role … or remote?（这个岗位是……还是远程）",
        exampleEn: "Is this role fully on-site or hybrid? How many days in the office?", exampleCn: "这个岗位是全天坐班还是混合办公？一周来几天办公室？",
        words: ["hybrid 混合", "remote 远程", "on-site 坐班", "commute 通勤"],
        goals: ["确认办公模式", "评估通勤", "表达可接受安排"] },
      { name: "结束反问环节", openerEn: "That's all from my side. Any last questions for me?", openerCn: "我这边问完了，你最后还有什么想问我的吗？",
        scaffold: "What do you like most about …（你最喜欢……的哪一点）",
        exampleEn: "What do you like most about working here? And when can I hear back?", exampleCn: "你最喜欢在这里工作的哪一点？我什么时候能收到结果？",
        words: ["hear back 收到回复", "next step 下一步", "culture 文化", "timeline 时间"],
        goals: ["提出高质量反问", "询问结果时间", "礼貌道谢结束"] },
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
      { name: "挂号咨询", openerEn: "Registration desk. Which department would you like?", openerCn: "这里是挂号处，你想挂哪个科？",
        scaffold: "I'd like to register for …（我想挂……号）",
        exampleEn: "I'd like to register for dermatology. Do you have slots this afternoon?", exampleCn: "我想挂皮肤科，今天下午有号吗？",
        words: ["register 挂号", "department 科室", "slot 号源", "insurance 医保"],
        goals: ["选择科室", "确认号源时间", "完成挂号缴费"] },
      { name: "描述过敏史", openerEn: "Before I prescribe anything, do you have any allergies?", openerCn: "开药之前，你有什么过敏史吗？",
        scaffold: "I'm allergic to …（我对……过敏）",
        exampleEn: "I'm allergic to penicillin. And I'm taking medicine for my blood pressure.", exampleCn: "我对青霉素过敏，另外我在吃降压药。",
        words: ["allergic 过敏", "penicillin 青霉素", "medication 药物", "history 病史"],
        goals: ["说明过敏药物", "补充在用药品", "确认安全方案"] },
      { name: "问检查报告", openerEn: "Your test results are back. Would you like me to explain them?", openerCn: "你的检查报告出来了，需要我解释一下吗？",
        scaffold: "What does this … mean?（这个……是什么意思）",
        exampleEn: "What does this number mean? Is it higher than normal?", exampleCn: "这个数值是什么意思？比正常值高吗？",
        words: ["result 结果", "normal 正常", "test 检查", "report 报告"],
        goals: ["询问指标含义", "确认是否严重", "听懂处理建议"] },
      { name: "请求开病假条", openerEn: "You should rest for a couple of days.", openerCn: "你应该休息几天。",
        scaffold: "Could I get a sick note for …（能给我开……的病假条吗）",
        exampleEn: "Could I get a sick note for two days? My company needs it.", exampleCn: "能给我开两天病假条吗？公司需要。",
        words: ["sick note 病假条", "rest 休息", "company 公司", "stamp 盖章"],
        goals: ["提出病假条需求", "确认休息天数", "领取并核对信息"] },
      { name: "咨询疫苗", openerEn: "We have flu shots available this week.", openerCn: "这周有流感疫苗可以接种。",
        scaffold: "Do I need an appointment for …（……需要预约吗）",
        exampleEn: "Do I need an appointment for a flu shot? Any side effects?", exampleCn: "打流感疫苗需要预约吗？有副作用吗？",
        words: ["vaccine 疫苗", "flu shot 流感疫苗", "appointment 预约", "arm 手臂"],
        goals: ["询问疫苗预约", "了解注意事项", "完成接种登记"] },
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
      { name: "问水电网费", openerEn: "The rent covers water, but not electricity or internet.", openerCn: "租金含水费，不含电费和网费。",
        scaffold: "How much is … per month on average?（……平均每月多少钱）",
        exampleEn: "How much is the electricity per month on average? And who pays for the internet?", exampleCn: "电费平均每月多少？网费谁出？",
        words: ["utility 水电费", "average 平均", "bill 账单", "split 分摊"],
        goals: ["问清各项费用", "确认缴费方式", "估算总成本"] },
      { name: "谈宠物条款", openerEn: "Just so you know, this building has a no-pet policy.", openerCn: "提前说一下，这栋楼不允许养宠物。",
        scaffold: "Would it be okay if I …（如果我……可以吗）",
        exampleEn: "Would it be okay if I keep a small cat? She's very quiet.", exampleCn: "我养一只小猫可以吗？它很安静。",
        words: ["pet 宠物", "policy 规定", "allowed 允许", "quiet 安静"],
        goals: ["说明宠物情况", "协商许可", "写进合同条款"] },
      { name: "问维修责任", openerEn: "If anything breaks, just message me directly.", openerCn: "有什么东西坏了，直接给我发消息。",
        scaffold: "Who pays for repairs if …（如果……坏了，维修费谁出）",
        exampleEn: "Who pays for repairs if the washing machine breaks?", exampleCn: "洗衣机要是坏了，维修费谁出？",
        words: ["repair 维修", "responsible 负责", "break 损坏", "charge 收费"],
        goals: ["明确维修责任", "确认响应时间", "留存联系方式"] },
      { name: "谈合租室友", openerEn: "You'd be sharing with one other person. She's a teacher.", openerCn: "你会和另一个人合租，她是老师。",
        scaffold: "Could I meet … before deciding?（决定之前我能见见……吗）",
        exampleEn: "Could I meet the roommate before deciding? How do you share the chores?", exampleCn: "决定之前我能见见室友吗？家务怎么分工？",
        words: ["roommate 室友", "chore 家务", "share 分担", "schedule 作息"],
        goals: ["了解室友情况", "确认家务分工", "约定公共空间规则"] },
      { name: "问退租条款", openerEn: "The lease is for one year. Early termination needs a month's notice.", openerCn: "租约一年，提前退租需要提前一个月通知。",
        scaffold: "What happens if I have to move out …（如果我……搬走会怎样）",
        exampleEn: "What happens if I have to move out early? Do I lose the deposit?", exampleCn: "如果我提前搬走会怎样？押金会扣掉吗？",
        words: ["termination 退租", "notice 通知", "deposit 押金", "penalty 违约金"],
        goals: ["了解提前退租规则", "确认押金退还", "评估违约成本"] },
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
      { name: "聊旅行", openerEn: "Have you traveled anywhere interesting this year?", openerCn: "今年有去哪儿玩吗？",
        scaffold: "I went to … last year.（我去年去了……）",
        exampleEn: "I went to Yunnan last year. The food there was amazing.", exampleCn: "我去年去了云南，那里好吃的太多了。",
        words: ["travel 旅行", "amazing 超棒", "scenery 风景", "recommend 推荐"],
        goals: ["分享旅行经历", "询问对方目的地", "互相推荐"] },
      { name: "聊美食", openerEn: "The snacks here are great. Have you tried the little cakes?", openerCn: "这里的点心不错，你尝那个小蛋糕了吗？",
        scaffold: "Have you ever tried …（你吃过……吗）",
        exampleEn: "Have you ever tried hot pot? I know a great place nearby.", exampleCn: "你吃过火锅吗？我知道附近一家很棒的店。",
        words: ["hot pot 火锅", "nearby 附近", "taste 味道", "restaurant 餐厅"],
        goals: ["聊喜欢的食物", "推荐餐厅", "约一起探店"] },
      { name: "聊电影剧", openerEn: "Have you seen anything good lately? I need recommendations.", openerCn: "最近有看什么好片子吗？求推荐。",
        scaffold: "I'm really into …（我特别喜欢……）",
        exampleEn: "I'm really into crime dramas. Have you seen the new one on Netflix?", exampleCn: "我特别喜欢犯罪剧，你看过 Netflix 上新那部吗？",
        words: ["drama 剧集", "crime 犯罪", "Netflix 网飞", "episode 集"],
        goals: ["说出喜欢的类型", "互相推荐作品", "讨论剧情不剧透"] },
      { name: "夸对方穿搭", openerEn: "I love your shoes! Where did you get them?", openerCn: "我喜欢你的鞋！在哪儿买的？",
        scaffold: "Your … looks great.（你的……真好看）",
        exampleEn: "Your jacket looks great. The color really suits you.", exampleCn: "你的外套真好看，这个颜色很衬你。",
        words: ["suit 衬", "color 颜色", "brand 牌子", "style 风格"],
        goals: ["真诚夸赞", "自然接话", "转到共同话题"] },
      { name: "礼貌离开对话", openerEn: "It was so nice meeting you!", openerCn: "很高兴认识你！",
        scaffold: "I'm going to … but it was great talking.（我要去……不过聊得很开心）",
        exampleEn: "I'm going to grab a drink, but it was great talking to you!", exampleCn: "我去拿杯饮料，不过跟你聊天很开心！",
        words: ["grab 拿", "talk 聊天", "later 回头", "enjoy 享受"],
        goals: ["表达愉快", "自然说明离开", "友好收尾"] },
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
      { name: "问预计到达", openerEn: "Traffic is a bit heavy. We'll be there in about twenty minutes.", openerCn: "有点堵车，大概二十分钟到。",
        scaffold: "How long will it take to …（到……要多久）",
        exampleEn: "How long will it take to get there? I have a meeting at three.", exampleCn: "到那儿要多久？我三点有个会。",
        words: ["traffic 堵车", "arrive 到达", "meeting 会议", "hurry 赶时间"],
        goals: ["询问到达时间", "说明赶时间", "协商更快路线"] },
      { name: "请开空调", openerEn: "Is the temperature okay for you back there?", openerCn: "后排温度还合适吗？",
        scaffold: "Could you turn … the air conditioning?（能把空调……吗）",
        exampleEn: "Could you turn down the air conditioning a little? It's a bit cold.", exampleCn: "能把空调调小一点吗？有点冷。",
        words: ["air conditioning 空调", "cold 冷", "window 车窗", "adjust 调节"],
        goals: ["表达冷热感受", "请求调整", "道谢确认"] },
      { name: "请安静不聊天", openerEn: "So, what do you do for a living?", openerCn: "你是做什么工作的？",
        scaffold: "Sorry, I'd like to … if that's okay.（抱歉，我想……可以吗）",
        exampleEn: "Sorry, I'd like to get some work done, if that's okay.", exampleCn: "抱歉，我想处理点工作，可以吗？",
        words: ["quiet 安静", "work 工作", "rest 休息", "mind 介意"],
        goals: ["礼貌表达想安静", "不冒犯对方", "安心休息"] },
      { name: "遗落物品联系", openerEn: "Lost and found. How can I help you?", openerCn: "这里是失物招领，有什么可以帮你？",
        scaffold: "I think I left my … in your car.（我好像把……落在你车上了）",
        exampleEn: "I think I left my phone in your car. It's a black iPhone.", exampleCn: "我好像把手机落在你车上了，黑色 iPhone。",
        words: ["leave 落下", "lost 丢失", "found 找到", "return 归还"],
        goals: ["描述遗失物品", "确认行程信息", "约定归还方式"] },
      { name: "给好评", openerEn: "Thanks for riding with me. Have a good day!", openerCn: "感谢乘坐，祝你今天愉快！",
        scaffold: "Thanks! I'll give you …（谢谢！我会给你……）",
        exampleEn: "Thanks for the smooth ride! I'll give you five stars.", exampleCn: "谢谢，开得很稳！我会给你五星好评。",
        words: ["stars 星级", "smooth 平稳", "rating 评分", "safe 安全"],
        goals: ["表达满意", "给出口头感谢", "友好道别"] },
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
      { name: "烫发染发咨询", openerEn: "Thinking about a perm or some color? Your hair is in good condition.", openerCn: "想烫发还是染发？你的发质不错。",
        scaffold: "How long does … take?（……要多久）",
        exampleEn: "How long does a perm take? And will it damage my hair?", exampleCn: "烫发要多久？会伤头发吗？",
        words: ["perm 烫发", "damage 损伤", "color 颜色", "condition 发质"],
        goals: ["询问项目时长", "了解损伤和价格", "决定是否做"] },
      { name: "问价格套餐", openerEn: "A cut is 88, and cut with wash and style is 128.", openerCn: "单剪 88，洗剪吹套餐 128。",
        scaffold: "What's included in the … package?（……套餐包含什么）",
        exampleEn: "What's included in the 128 package? Any extra charges?", exampleCn: "128 的套餐包含什么？有额外收费吗？",
        words: ["package 套餐", "include 包含", "extra 额外", "charge 收费"],
        goals: ["问清套餐内容", "确认无隐形消费", "选择服务"] },
      { name: "洗头护理", openerEn: "Would you like a scalp massage with your wash?", openerCn: "洗头的时候要加个头皮按摩吗？",
        scaffold: "Could I have … with my wash?（洗头时能加个……吗）",
        exampleEn: "Could I have a scalp massage with my wash? The water's a bit hot, though.", exampleCn: "洗头时加个头皮按摩吧，不过水有点烫。",
        words: ["scalp 头皮", "massage 按摩", "water 水温", "hot 烫"],
        goals: ["选择附加服务", "反馈水温力度", "放松享受"] },
      { name: "修刘海", openerEn: "Just a bang trim today? That'll be quick.", openerCn: "今天只修刘海？很快就好。",
        scaffold: "Could you just trim my …（能只修一下我的……吗）",
        exampleEn: "Could you just trim my bangs? Keep them above my eyebrows.", exampleCn: "能只修一下刘海吗？保持在眉毛上面。",
        words: ["bangs 刘海", "eyebrow 眉毛", "trim 修剪", "quick 快"],
        goals: ["说明只修局部", "给出具体长度", "确认不剪其他"] },
      { name: "不满意调整", openerEn: "How do you like it? Anything you'd like changed?", openerCn: "觉得怎么样？有想调整的地方吗？",
        scaffold: "Could you make it a little … here?（能把这里剪得……一点吗）",
        exampleEn: "Could you make it a little shorter here? This side looks longer.", exampleCn: "能把这里再剪短一点吗？这边看着长一些。",
        words: ["shorter 更短", "uneven 不齐", "adjust 调整", "side 侧边"],
        goals: ["指出不满意处", "请求免费调整", "确认最终效果"] },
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
      { name: "买外伤用品", openerEn: "A small cut? I'll get you what you need.", openerCn: "小伤口？我帮你拿需要的东西。",
        scaffold: "I cut my … Do you have …（我割到……了，有……吗）",
        exampleEn: "I cut my finger. Do you have bandages and some antiseptic?", exampleCn: "我割到手指了，有创可贴和消毒水吗？",
        words: ["bandage 创可贴", "antiseptic 消毒水", "cut 伤口", "cotton 棉签"],
        goals: ["说明受伤情况", "买齐处理用品", "问清处理方法"] },
      { name: "买维生素", openerEn: "Looking for vitamins? We have several brands.", openerCn: "找维生素吗？我们有好几个牌子。",
        scaffold: "Which … is good for …（哪种……对……好）",
        exampleEn: "Which vitamin is good for staying up late? I work night shifts.", exampleCn: "哪种维生素适合熬夜的人？我上夜班。",
        words: ["vitamin 维生素", "supplement 保健品", "brand 牌子", "daily 每天"],
        goals: ["说明需求", "比较品牌剂量", "按推荐购买"] },
      { name: "问儿童用药", openerEn: "Is the medicine for you or for a child?", openerCn: "药是给你自己用还是给孩子用？",
        scaffold: "What can my …-year-old take for …（我……岁的孩子……能吃什么）",
        exampleEn: "What can my five-year-old take for a cough? Is there a syrup?", exampleCn: "我五岁的孩子咳嗽能吃什么？有糖浆吗？",
        words: ["child 儿童", "syrup 糖浆", "dose 剂量", "weight 体重"],
        goals: ["说明孩子年龄体重", "选择儿童剂型", "核对剂量"] },
      { name: "问能否医保", openerEn: "We accept insurance cards for most items.", openerCn: "大部分商品可以刷医保卡。",
        scaffold: "Can I pay for this with …（这个能用……付吗）",
        exampleEn: "Can I pay for this with my insurance card? Or is it self-paid?", exampleCn: "这个能刷医保卡吗？还是要自费？",
        words: ["insurance 医保", "self-paid 自费", "cover 覆盖", "card 卡"],
        goals: ["确认医保范围", "选择支付方式", "保留票据"] },
      { name: "缺货换替代", openerEn: "That brand is out of stock, but I can suggest an alternative.", openerCn: "那个牌子缺货，但我可以推荐替代。",
        scaffold: "Do you have something similar to …（有和……类似的吗）",
        exampleEn: "Do you have something similar? Same ingredients, if possible.", exampleCn: "有类似的吗？最好成分一样。",
        words: ["out of stock 缺货", "alternative 替代", "ingredient 成分", "similar 类似"],
        goals: ["确认缺货", "核对替代成分", "接受或拒绝替代"] },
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
      { name: "挂失银行卡", openerEn: "Card services. What happened to your card?", openerCn: "这里是银行卡服务，你的卡怎么了？",
        scaffold: "I lost my … Can you freeze it?（我丢了……能冻结吗）",
        exampleEn: "I lost my debit card yesterday. Can you freeze it right away?", exampleCn: "我昨天丢了借记卡，能马上冻结吗？",
        words: ["lost 丢失", "freeze 冻结", "replace 补办", "urgent 紧急"],
        goals: ["说明丢卡时间", "立即冻结", "申请补办新卡"] },
      { name: "问转账限额", openerEn: "There's a daily transfer limit on this account.", openerCn: "这个账户每天有转账限额。",
        scaffold: "What's the daily limit for …（……的每日限额是多少）",
        exampleEn: "What's the daily limit for transfers? Can I raise it today?", exampleCn: "转账每日限额是多少？今天能提高吗？",
        words: ["limit 限额", "transfer 转账", "raise 提高", "verify 验证"],
        goals: ["查询当前限额", "申请提额", "完成身份验证"] },
      { name: "开通手机银行", openerEn: "Would you like to set up mobile banking today?", openerCn: "今天想开通手机银行吗？",
        scaffold: "Could you help me set up …（能帮我开通……吗）",
        exampleEn: "Could you help me set up mobile banking? I have my phone and ID.", exampleCn: "能帮我开通手机银行吗？我带了手机和身份证。",
        words: ["mobile banking 手机银行", "set up 开通", "download 下载", "log in 登录"],
        goals: ["申请开通", "下载并登录", "确认可使用"] },
      { name: "问理财风险", openerEn: "This product is low risk, but returns aren't guaranteed.", openerCn: "这个产品风险较低，但收益不保证。",
        scaffold: "Is this product …?（这个产品……吗）",
        exampleEn: "Is this product safe? Can I get my money back anytime?", exampleCn: "这个产品安全吗？随时能取回本金吗？",
        words: ["risk 风险", "return 收益", "guarantee 保证", "principal 本金"],
        goals: ["询问风险等级", "确认流动性", "决定买不买"] },
      { name: "更新个人信息", openerEn: "Your ID on file has expired. We'll need to update it.", openerCn: "你留存的身份证已过期，需要更新。",
        scaffold: "I need to update my …（我需要更新我的……）",
        exampleEn: "I need to update my phone number and address. Here's my new ID.", exampleCn: "我需要更新手机号和地址，这是我的新身份证。",
        words: ["update 更新", "expired 过期", "address 地址", "record 记录"],
        goals: ["提交新证件", "更新联系方式", "确认生效"] },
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
      { name: "问违禁品", openerEn: "Some items can't be shipped, like batteries and liquids.", openerCn: "有些东西不能寄，比如电池和液体。",
        scaffold: "Can I ship … by air?（……能空运吗）",
        exampleEn: "Can I ship this power bank by air? Or does it have to go by land?", exampleCn: "这个充电宝能空运吗？还是只能走陆运？",
        words: ["battery 电池", "liquid 液体", "by air 空运", "restricted 限制"],
        goals: ["确认物品能否寄", "选择运输方式", "如实申报"] },
      { name: "预约上门取件", openerEn: "We can pick up from your address. What time suits you?", openerCn: "我们可以上门取件，你什么时间方便？",
        scaffold: "Could you pick up a package at …（能在……来取个件吗）",
        exampleEn: "Could you pick up a package at my office tomorrow afternoon?", exampleCn: "明天下午能来我办公室取个件吗？",
        words: ["pickup 取件", "appointment 预约", "address 地址", "available 方便"],
        goals: ["约定取件时间地点", "准备好包裹", "确认取件信息"] },
      { name: "改收件地址", openerEn: "The package is already on the way, but I can try to change it.", openerCn: "包裹已经在路上了，但我可以试着帮你改。",
        scaffold: "Could you change the delivery address to …（能把收件地址改成……吗）",
        exampleEn: "Could you change the delivery address to my office instead?", exampleCn: "能把收件地址改成我公司吗？",
        words: ["change 修改", "delivery 投递", "instead 改为", "forward 转寄"],
        goals: ["提供新地址", "确认能否修改", "跟踪新物流"] },
      { name: "大件寄送", openerEn: "That's a big box. We'll need to weigh and measure it.", openerCn: "这个箱子很大，我们要称重并量尺寸。",
        scaffold: "How much would it cost to ship …（寄……要多少钱）",
        exampleEn: "How much would it cost to ship this suitcase? It's about 20 kilos.", exampleCn: "寄这个行李箱要多少钱？大概 20 公斤。",
        words: ["heavy 重", "kilo 公斤", "measure 测量", "volume 体积"],
        goals: ["确认计费方式", "比较快慢价格", "完成托运"] },
      { name: "投诉破损理赔", openerEn: "I'm sorry the package arrived damaged. I'll help with the claim.", openerCn: "很抱歉包裹送到时破损了，我来帮你处理理赔。",
        scaffold: "My package arrived … I'd like to …（我的包裹送到时……我想……）",
        exampleEn: "My package arrived broken. I'd like to file a claim for the damage.", exampleCn: "我的包裹送到时破了，我想申请破损理赔。",
        words: ["damaged 破损", "claim 理赔", "photo 照片", "compensation 赔偿"],
        goals: ["说明破损情况", "提供照片证据", "跟进赔付进度"] },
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
      { name: "问洗手间", openerEn: "The restroom is around the back, next to the shop.", openerCn: "洗手间在后面，商店旁边。",
        scaffold: "Excuse me, where is the …（请问……在哪里）",
        exampleEn: "Excuse me, where is the restroom? Do I need a key for it?", exampleCn: "请问洗手间在哪里？需要钥匙吗？",
        words: ["restroom 洗手间", "around 绕过", "key 钥匙", "back 后面"],
        goals: ["询问洗手间位置", "找到入口", "回来继续加油"] },
      { name: "问便利店", openerEn: "Our shop has coffee, snacks and car accessories.", openerCn: "我们店里有咖啡、零食和汽车用品。",
        scaffold: "Do you sell … here?（这里卖……吗）",
        exampleEn: "Do you sell phone chargers here? Mine just stopped working.", exampleCn: "这里卖手机充电器吗？我的刚坏了。",
        words: ["shop 商店", "charger 充电器", "snack 零食", "accessory 用品"],
        goals: ["询问商品", "顺便购买", "一起结账"] },
      { name: "加错油处理", openerEn: "You put 92 in a diesel car? Don't start the engine.", openerCn: "你给柴油车加了 92 号？先别发动。",
        scaffold: "I think I used the wrong …（我可能加错了……）",
        exampleEn: "I think I used the wrong fuel. What should I do now?", exampleCn: "我可能加错油了，现在该怎么办？",
        words: ["wrong 错的", "diesel 柴油", "engine 发动机", "drain 抽油"],
        goals: ["说明加错情况", "按指示不动车", "协商处理方案"] },
      { name: "问优惠活动", openerEn: "There's a discount every Tuesday and Friday.", openerCn: "每周二和周五有优惠。",
        scaffold: "Is there any discount on …（……有优惠吗）",
        exampleEn: "Is there any discount today? Can I use this coupon?", exampleCn: "今天有优惠吗？这张券能用吗？",
        words: ["coupon 优惠券", "discount 折扣", "promotion 活动", "save 省"],
        goals: ["询问当日优惠", "使用优惠券", "确认实付金额"] },
      { name: "检查机油", openerEn: "Want me to check the oil while you wait?", openerCn: "你等的时候要我帮你检查机油吗？",
        scaffold: "Could you check the … for me?（能帮我检查……吗）",
        exampleEn: "Could you check the engine oil for me? The warning light came on.", exampleCn: "能帮我检查下机油吗？警示灯亮了。",
        words: ["engine oil 机油", "warning light 警示灯", "top up 添加", "level 液位"],
        goals: ["请求检查", "说明警示灯情况", "决定是否添加"] },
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
      { name: "聊宠物", openerEn: "Do you have any pets? I have a very lazy cat.", openerCn: "你养宠物吗？我有只特别懒的猫。",
        scaffold: "I have a … named …（我有一只叫……的……）",
        exampleEn: "I have a cat named Mochi. She's lazy but super cute.", exampleCn: "我有只叫麻薯的猫，懒但特别可爱。",
        words: ["pet 宠物", "lazy 懒", "cute 可爱", "dog 狗"],
        goals: ["分享宠物", "询问对方宠物", "交换趣事"] },
      { name: "聊音乐", openerEn: "This song is nice. What kind of music are you into?", openerCn: "这首歌不错，你喜欢什么类型的音乐？",
        scaffold: "I listen to a lot of …（我经常听……）",
        exampleEn: "I listen to a lot of indie rock. Have you been to any concerts?", exampleCn: "我经常听独立摇滚，你去过演唱会吗？",
        words: ["indie 独立", "concert 演唱会", "band 乐队", "playlist 歌单"],
        goals: ["分享音乐口味", "聊演出经历", "交换歌单"] },
      { name: "聊家乡", openerEn: "Where are you from originally? Your accent sounds familiar.", openerCn: "你老家是哪儿的？你的口音听着挺熟。",
        scaffold: "I'm from … It's famous for …（我来自……，以……出名）",
        exampleEn: "I'm from Chengdu. It's famous for spicy food and pandas.", exampleCn: "我来自成都，以辣的美食和熊猫出名。",
        words: ["hometown 家乡", "famous 出名", "panda 熊猫", "accent 口音"],
        goals: ["介绍家乡", "询问对方家乡", "找共同点"] },
      { name: "聊美食餐厅", openerEn: "The pasta here is amazing. Do you cook?", openerCn: "这里的意面超好吃，你做饭吗？",
        scaffold: "I love … but I can't …（我喜欢……不过不会……）",
        exampleEn: "I love spicy food, but I can't cook at all. How about you?", exampleCn: "我喜欢吃辣，不过完全不会做饭，你呢？",
        words: ["spicy 辣", "cook 做饭", "recipe 菜谱", "takeout 外卖"],
        goals: ["分享饮食喜好", "聊做饭或外卖", "互推餐厅"] },
      { name: "化解冷场", openerEn: "So... nice weather today, right?", openerCn: "那个……今天天气不错哈？",
        scaffold: "By the way, have you …（对了，你有没有……）",
        exampleEn: "By the way, have you watched that new movie? Everyone's talking about it.", exampleCn: "对了，你看那部新电影了吗？大家都在讨论。",
        words: ["awkward 尴尬", "topic 话题", "by the way 顺便", "laugh 笑"],
        goals: ["主动开启新话题", "用提问救场", "保持轻松"] },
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
      { name: "问套餐优惠", openerEn: "We have a lunch combo that saves you about ten yuan.", openerCn: "我们有午餐套餐，能省十块左右。",
        scaffold: "Is there a combo for …（有……的套餐吗）",
        exampleEn: "Is there a combo for two people? What's included?", exampleCn: "有双人套餐吗？包含什么？",
        words: ["combo 套餐", "save 省", "include 包含", "deal 优惠"],
        goals: ["询问套餐", "比较单点价格", "选择划算方案"] },
      { name: "预约自取时间", openerEn: "Pickup is ready in about twenty minutes.", openerCn: "自取大概二十分钟后好。",
        scaffold: "Could I pick it up at …（我能在……来取吗）",
        exampleEn: "Could I pick it up at six thirty? I'm on my way after work.", exampleCn: "我六点半来取可以吗？我下班过来。",
        words: ["pickup 自取", "on my way 在路上", "ready 准备好", "later 稍后"],
        goals: ["约定取餐时间", "确认门店地址", "报姓名取餐"] },
      { name: "备注少油少盐", openerEn: "Any special requests for the kitchen?", openerCn: "有什么需要交代厨房的吗？",
        scaffold: "Could you make it with less …（能少放……吗）",
        exampleEn: "Could you make it with less oil and no MSG, please?", exampleCn: "麻烦少油，不要味精。",
        words: ["less 少", "oil 油", "MSG 味精", "note 备注"],
        goals: ["说明饮食要求", "确认可以备注", "复述订单"] },
      { name: "催单", openerEn: "Let me check with the kitchen for you.", openerCn: "我帮你问问厨房。",
        scaffold: "Hi, I ordered … ago.（我……前下的单）",
        exampleEn: "Hi, I ordered forty minutes ago. Is my food on the way?", exampleCn: "你好，我四十分钟前下的单，我的餐在路上了吗？",
        words: ["ago 之前", "on the way 在路上", "kitchen 厨房", "wait 等待"],
        goals: ["说明下单时间", "询问进度", "确认新的送达时间"] },
      { name: "问餐具发票", openerEn: "Do you need utensils with that?", openerCn: "需要餐具吗？",
        scaffold: "Could you include …（能给我放……吗）",
        exampleEn: "Could you include two sets of utensils? And an invoice, please.", exampleCn: "能给我放两套餐具吗？另外请开发票。",
        words: ["utensils 餐具", "set 套", "invoice 发票", "napkin 餐巾纸"],
        goals: ["说明餐具数量", "索取发票", "核对订单细节"] },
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
      { name: "问ATM", openerEn: "There's an ATM inside the convenience store over there.", openerCn: "那边便利店里面就有一台 ATM。",
        scaffold: "Is there an ATM …（……有 ATM 吗）",
        exampleEn: "Is there an ATM near here? I need to withdraw some cash.", exampleCn: "这附近有 ATM 吗？我需要取点现金。",
        words: ["ATM 取款机", "withdraw 取钱", "cash 现金", "inside 里面"],
        goals: ["询问 ATM 位置", "确认营业时间", "道谢离开"] },
      { name: "问洗手间", openerEn: "The closest restroom is in the mall, on the first floor.", openerCn: "最近的洗手间在商场一楼。",
        scaffold: "Excuse me, is there a … nearby?（请问附近有……吗）",
        exampleEn: "Excuse me, is there a public restroom nearby?", exampleCn: "请问附近有公共洗手间吗？",
        words: ["restroom 洗手间", "public 公共", "floor 楼层", "mall 商场"],
        goals: ["说明需求", "听懂位置", "表示感谢"] },
      { name: "问打车点", openerEn: "The taxi stand is just outside the main entrance.", openerCn: "出租车候客点就在正门外。",
        scaffold: "Where can I catch a …（我在哪儿能打到……）",
        exampleEn: "Where can I catch a taxi? Is there a designated pickup area?", exampleCn: "我在哪儿能打到车？有专门的上车点吗？",
        words: ["taxi stand 打车点", "entrance 入口", "designated 指定", "pickup 上车"],
        goals: ["询问打车点", "确认排队位置", "前往上车"] },
      { name: "问停车场", openerEn: "The underground parking lot is on B1. Take the elevator down.", openerCn: "地下停车场在 B1，坐电梯下去。",
        scaffold: "Where is the nearest …（最近的……在哪里）",
        exampleEn: "Where is the nearest parking lot? How much is it per hour?", exampleCn: "最近的停车场在哪里？一小时多少钱？",
        words: ["parking lot 停车场", "underground 地下", "per hour 每小时", "elevator 电梯"],
        goals: ["找到停车场", "询问收费标准", "记住停车位置"] },
      { name: "问景区入口", openerEn: "The main entrance is that way. You can buy tickets online.", openerCn: "正门在那边，门票可以在网上买。",
        scaffold: "Which way is the … entrance?（……入口怎么走）",
        exampleEn: "Which way is the main entrance? Do I need to book tickets in advance?", exampleCn: "正门怎么走？需要提前订票吗？",
        words: ["entrance 入口", "ticket 门票", "in advance 提前", "queue 排队"],
        goals: ["找到入口", "询问购票方式", "确认开放时间"] },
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
      { name: "退网购商品", openerEn: "Online returns can be dropped off here with the QR code.", openerCn: "网购退货可以凭二维码在这里办理。",
        scaffold: "I bought this online. Can I …（这是网上买的，我能……）",
        exampleEn: "I bought this online. Can I return it in store instead of shipping it?", exampleCn: "这是网上买的，我能直接在店里退而不用寄回去吗？",
        words: ["online 网上", "QR code 二维码", "in store 到店", "ship 寄回"],
        goals: ["说明网购订单", "选择退货渠道", "确认退款路径"] },
      { name: "退质量问题商品", openerEn: "Oh no, it's broken? I'll get that sorted for you.", openerCn: "哎呀，坏了？我来帮你处理。",
        scaffold: "It stopped working after …（用了……就坏了）",
        exampleEn: "It stopped working after one week. Look, it won't even turn on.", exampleCn: "用了一周就坏了，你看，都开不了机了。",
        words: ["quality 质量", "broken 坏的", "turn on 开机", "warranty 保修"],
        goals: ["演示质量问题", "要求退货而非维修", "确认处理时限"] },
      { name: "超期协商退货", openerEn: "Our return window is thirty days. Yours was forty days ago.", openerCn: "我们的退货期是三十天，你这单已经四十天了。",
        scaffold: "I know it's past the window, but …（我知道过了退货期，不过……）",
        exampleEn: "I know it's past the window, but I never opened it. Could you make an exception?", exampleCn: "我知道过了退货期，不过我从来没拆封，能通融一次吗？",
        words: ["window 期限", "exception 例外", "unopened 未拆封", "store credit 店铺积分"],
        goals: ["说明未使用", "请求通融", "接受替代方案"] },
      { name: "换颜色款式", openerEn: "We have this in blue and green as well.", openerCn: "这款还有蓝色和绿色。",
        scaffold: "Could I swap this for the … one?（能换成……的那个吗）",
        exampleEn: "Could I swap this for the blue one? Same size, just a different color.", exampleCn: "能换成蓝色的吗？尺码一样，只换颜色。",
        words: ["swap 换", "color 颜色", "same 同样", "style 款式"],
        goals: ["说明想换的款式", "确认库存", "完成换货"] },
      { name: "问赠品是否需退", openerEn: "The gift was part of a promotion. Let me check the policy.", openerCn: "赠品是促销活动的一部分，我查一下规则。",
        scaffold: "Do I have to return the … too?（……也要一起退吗）",
        exampleEn: "Do I have to return the free gift too? I already used it.", exampleCn: "赠品也要一起退吗？我已经用过了。",
        words: ["gift 赠品", "promotion 促销", "policy 规则", "deduct 扣除"],
        goals: ["询问赠品规则", "说明使用情况", "确认退款金额"] },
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
      { name: "聊雾霾空气", openerEn: "The air quality is terrible today. I'm staying indoors.", openerCn: "今天空气质量太差了，我打算待室内。",
        scaffold: "The … is really bad today.（今天……真差）",
        exampleEn: "The smog is really bad today. Are you wearing a mask?", exampleCn: "今天雾霾真严重，你戴口罩了吗？",
        words: ["smog 雾霾", "mask 口罩", "air quality 空气质量", "indoors 室内"],
        goals: ["描述天气状况", "互相关心", "分享防护措施"] },
      { name: "聊下雪", openerEn: "Look, it's snowing! First snow this year.", openerCn: "看，下雪了！今年第一场雪。",
        scaffold: "It's …! Let's …（……了！我们……吧）",
        exampleEn: "It's snowing! Let's take some photos before it stops.", exampleCn: "下雪了！趁还没停，我们拍点照片吧。",
        words: ["snow 下雪", "photo 照片", "slippery 滑", "boots 靴子"],
        goals: ["表达兴奋", "提议一起活动", "提醒防滑保暖"] },
      { name: "聊暴雨预警", openerEn: "There's a storm warning for tonight. Get home early.", openerCn: "今晚有暴雨预警，早点回家。",
        scaffold: "Did you hear about the …（你听说……了吗）",
        exampleEn: "Did you hear about the storm tonight? Should we cancel our plans?", exampleCn: "你听说今晚有暴雨了吗？我们的安排要取消吗？",
        words: ["storm 暴雨", "warning 预警", "cancel 取消", "umbrella 伞"],
        goals: ["分享预警信息", "协商改期", "互道安全"] },
      { name: "聊穿衣", openerEn: "You're wearing shorts? It's freezing this morning!", openerCn: "你穿短裤？今天早上可冷了！",
        scaffold: "Aren't you … in that?（你穿那样不……吗）",
        exampleEn: "Aren't you cold in that? I should have worn a thicker jacket.", exampleCn: "你穿那样不冷吗？我真该穿件厚点的外套。",
        words: ["freezing 很冷", "jacket 外套", "layer 叠穿", "thick 厚"],
        goals: ["聊穿衣感受", "自嘲穿错衣服", "互给建议"] },
      { name: "聊花粉过敏", openerEn: "Achoo! Sorry, my allergies are acting up again.", openerCn: "阿嚏！抱歉，我的过敏又犯了。",
        scaffold: "My … is acting up because of …（因为……我的……又犯了）",
        exampleEn: "My nose is acting up because of the pollen. Spring is rough for me.", exampleCn: "因为花粉我鼻子又犯了，春天对我来说真难熬。",
        words: ["pollen 花粉", "allergy 过敏", "spring 春天", "tissue 纸巾"],
        goals: ["说明过敏情况", "询问对方经验", "轻松调侃收尾"] },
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
      { name: "问午餐安排", openerEn: "We usually grab lunch together at noon. Join us?", openerCn: "我们中午一般一起吃饭，一起吗？",
        scaffold: "Where do people usually …（大家一般去哪儿……）",
        exampleEn: "Where do people usually go for lunch? Is there a cafeteria?", exampleCn: "大家一般去哪儿吃午饭？有食堂吗？",
        words: ["lunch 午饭", "cafeteria 食堂", "noon 中午", "together 一起"],
        goals: ["了解午餐选择", "接受邀请", "融入团队"] },
      { name: "问考勤打卡", openerEn: "Don't forget to clock in on the app every morning.", openerCn: "别忘了每天早上在 App 上打卡。",
        scaffold: "How do I … on the app?（我在 App 上怎么……）",
        exampleEn: "How do I clock in on the app? What time should I arrive?", exampleCn: "我在 App 上怎么打卡？几点前要到？",
        words: ["clock in 打卡", "attendance 考勤", "app 应用", "late 迟到"],
        goals: ["学会打卡", "确认上班时间", "了解请假流程"] },
      { name: "领电脑设备", openerEn: "IT has your laptop ready. You'll need to sign for it.", openerCn: "IT 已经备好你的电脑了，需要签收。",
        scaffold: "Where can I pick up my …（我在哪儿领……）",
        exampleEn: "Where can I pick up my laptop? Do I need to bring anything?", exampleCn: "我在哪儿领电脑？需要带什么吗？",
        words: ["laptop 笔记本", "IT 信息技术", "sign 签收", "equipment 设备"],
        goals: ["领取设备", "完成签收", "确认账号开通"] },
      { name: "加工作群", openerEn: "I'll add you to the team group chat. What's your WeChat?", openerCn: "我把你拉进团队群，你的微信是多少？",
        scaffold: "Could you add me to …（能把我加进……吗）",
        exampleEn: "Could you add me to the team group chat? This is my WeChat ID.", exampleCn: "能把我加进团队群吗？这是我的微信号。",
        words: ["group chat 群聊", "add 添加", "WeChat 微信", "announcement 通知"],
        goals: ["加入工作群", "修改群昵称", "留意群通知"] },
      { name: "问导师是谁", openerEn: "Your mentor will help you settle in this month.", openerCn: "这个月你的导师会帮你适应。",
        scaffold: "Who should I ask about …（关于……我该问谁）",
        exampleEn: "Who should I ask about my tasks? Is there a mentor for me?", exampleCn: "我的任务该问谁？有带我的导师吗？",
        words: ["mentor 导师", "task 任务", "ask 请教", "settle in 适应"],
        goals: ["确认导师", "约定第一次沟通", "明确本周目标"] },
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
      { name: "请求看数据", openerEn: "The numbers look good this month. Any questions?", openerCn: "这个月数据不错，大家有问题吗？",
        scaffold: "Could you show me the data on …（能给我看看……的数据吗）",
        exampleEn: "Could you show me the data on user growth? I want to compare it with last month.", exampleCn: "能给我看看用户增长的数据吗？我想和上月对比。",
        words: ["data 数据", "growth 增长", "compare 对比", "chart 图表"],
        goals: ["请求具体数据", "提出对比维度", "基于数据发言"] },
      { name: "打断跑题", openerEn: "So, back to my weekend story...", openerCn: "话说回我周末的事……",
        scaffold: "Sorry to interrupt, but could we …（抱歉打断，我们能不能……）",
        exampleEn: "Sorry to interrupt, but could we get back to the schedule? Time is tight.", exampleCn: "抱歉打断，我们能不能回到排期上？时间有点紧。",
        words: ["interrupt 打断", "back to 回到", "off topic 跑题", "tight 紧张"],
        goals: ["礼貌打断", "把话题拉回", "不让人难堪"] },
      { name: "共享屏幕", openerEn: "Can everyone see my screen?", openerCn: "大家能看到我的屏幕吗？",
        scaffold: "Let me share my …（我来共享……）",
        exampleEn: "Let me share my screen. Tell me if you can't see the slides.", exampleCn: "我来共享屏幕，看不到幻灯片的话告诉我。",
        words: ["screen 屏幕", "slides 幻灯片", "share 共享", "visible 可见"],
        goals: ["开始共享", "确认大家可见", "边讲边翻页"] },
      { name: "询问反对意见", openerEn: "I'd like to hear any concerns before we decide.", openerCn: "决定之前我想听听大家的顾虑。",
        scaffold: "Does anyone disagree with …（有人不同意……吗）",
        exampleEn: "Does anyone disagree with this approach? Speak freely.", exampleCn: "有人不同意这个方案吗？尽管说。",
        words: ["disagree 不同意", "concern 顾虑", "freely 坦率", "objection 异议"],
        goals: ["主动征求反对", "认真倾听", "回应或调整"] },
      { name: "投票表决", openerEn: "Let's take a quick vote. Raise your hand if you agree.", openerCn: "我们快速投个票，同意的请举手。",
        scaffold: "Shall we vote on …（我们就……投个票好吗）",
        exampleEn: "Shall we vote on the two options? Option A or Option B?", exampleCn: "我们就这两个方案投个票好吗？A 还是 B？",
        words: ["vote 投票", "option 选项", "raise 举起", "majority 多数"],
        goals: ["发起表决", "说明选项", "宣布结果"] },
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
      { name: "展示数据亮点", openerEn: "Any good news this week?", openerCn: "这周有什么好消息吗？",
        scaffold: "The good news is …（好消息是……）",
        exampleEn: "The good news is our sign-ups went up by twenty percent.", exampleCn: "好消息是我们的注册量上涨了 20%。",
        words: ["sign-up 注册", "increase 增长", "percent 百分比", "highlight 亮点"],
        goals: ["给出核心亮点", "用数据支撑", "说明背后动作"] },
      { name: "承认失误", openerEn: "I heard there was a problem yesterday. What happened?", openerCn: "听说昨天出了个问题，怎么回事？",
        scaffold: "That was my mistake. I …（那是我的失误，我……）",
        exampleEn: "That was my mistake. I forgot to update the config file.", exampleCn: "那是我的失误，我忘了更新配置文件。",
        words: ["mistake 失误", "forgot 忘记", "responsible 负责", "fix 修复"],
        goals: ["主动承认", "说明影响", "给出补救措施"] },
      { name: "申请资源", openerEn: "What do you need to get it done on time?", openerCn: "要按时完成，你需要什么支持？",
        scaffold: "Could we get one more … for …（我们能不能为……增加一个……）",
        exampleEn: "Could we get one more tester for next week? It would help a lot.", exampleCn: "下周能不能给我们加一名测试？帮助会很大。",
        words: ["resource 资源", "tester 测试", "support 支持", "request 申请"],
        goals: ["说明缺口", "量化需求", "给出回报"] },
      { name: "同步跨组依赖", openerEn: "Are we depending on any other teams?", openerCn: "我们有依赖其他团队的地方吗？",
        scaffold: "We're waiting for the … team to …（我们在等……团队……）",
        exampleEn: "We're waiting for the backend team to finish the API.", exampleCn: "我们在等后端团队完成接口。",
        words: ["dependency 依赖", "backend 后端", "waiting 等待", "block 阻塞"],
        goals: ["说明依赖项", "明确等待内容", "提出协调请求"] },
      { name: "接受反馈", openerEn: "The report was okay, but the summary could be clearer.", openerCn: "报告还行，但总结可以更清楚。",
        scaffold: "Got it. I'll …（明白，我会……）",
        exampleEn: "Got it. I'll make the summary shorter and send it again today.", exampleCn: "明白，我会把总结精简一些，今天重新发。",
        words: ["feedback 反馈", "clearer 更清楚", "improve 改进", "revise 修改"],
        goals: ["不辩解先接受", "复述修改点", "约定再交付时间"] },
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
      { name: "谈年终奖", openerEn: "The bonus is usually one month's salary, depending on performance.", openerCn: "年终奖通常是一个月工资，看绩效。",
        scaffold: "How is the … calculated?（……是怎么算的）",
        exampleEn: "How is the annual bonus calculated? What performance level gets the most?", exampleCn: "年终奖怎么算？什么绩效等级拿得最多？",
        words: ["bonus 奖金", "performance 绩效", "calculate 计算", "level 等级"],
        goals: ["问清计算方式", "了解绩效标准", "设定目标"] },
      { name: "谈股票期权", openerEn: "We can also discuss stock options as part of the package.", openerCn: "股票期权也可以作为薪酬包的一部分来谈。",
        scaffold: "Could you explain how the … work?（能解释一下……是怎么回事吗）",
        exampleEn: "Could you explain how the stock options work? When do they vest?", exampleCn: "能解释一下股票期权吗？什么时候成熟？",
        words: ["stock option 期权", "vest 成熟", "package 薪酬包", "share 股份"],
        goals: ["了解期权数量", "问清成熟周期", "评估总价值"] },
      { name: "谈职级晋升", openerEn: "A promotion would need to go through the review committee.", openerCn: "晋升需要经过评审委员会。",
        scaffold: "What do I need to achieve to get …（要达到……我需要做到什么）",
        exampleEn: "What do I need to achieve to get promoted to senior? Can we set clear goals?", exampleCn: "要升到高级需要做到什么？我们能定明确目标吗？",
        words: ["promotion 晋升", "senior 高级", "committee 委员会", "criteria 标准"],
        goals: ["问清晋升标准", "对齐考核目标", "约定评审时间"] },
      { name: "拒绝画饼", openerEn: "This role will give you great exposure. Money isn't everything.", openerCn: "这个岗位能给你很好的历练，钱不是一切。",
        scaffold: "I appreciate that, but I need …（我很感谢，但我需要……）",
        exampleEn: "I appreciate that, but I need a concrete number and a written timeline.", exampleCn: "我很感谢，但我需要具体的数字和书面的时间表。",
        words: ["concrete 具体的", "written 书面", "timeline 时间表", "promise 承诺"],
        goals: ["礼貌坚持诉求", "要求具体承诺", "保留选择权"] },
      { name: "确认书面offer", openerEn: "We're happy to move forward with you!", openerCn: "我们很高兴能和你推进！",
        scaffold: "Could you send me the … in writing?（能把……以书面形式发给我吗）",
        exampleEn: "Could you send me the offer in writing, including the salary and start date?", exampleCn: "能把录用通知书面发给我吗？包括薪资和入职日期。",
        words: ["offer 录用", "in writing 书面", "start date 入职日期", "sign 签署"],
        goals: ["要求书面确认", "核对关键条款", "约定答复时间"] },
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
      { name: "安排会议室", openerEn: "The meeting room is booked for two hours. Make yourselves at home.", openerCn: "会议室订了两个小时，大家随意。",
        scaffold: "Is the … ready for us?（……准备好了吗）",
        exampleEn: "Is the meeting room ready for us? Could we get some water and the projector?", exampleCn: "会议室准备好了吗？能给我们些水和投影仪吗？",
        words: ["meeting room 会议室", "projector 投影仪", "book 预订", "water 水"],
        goals: ["确认会议室", "请求设备茶歇", "安排入座"] },
      { name: "交换名片", openerEn: "Let me give you my card. Feel free to contact me anytime.", openerCn: "这是我的名片，随时联系我。",
        scaffold: "May I have your …?（能给我你的……吗）",
        exampleEn: "May I have your business card? I'll email you the materials tonight.", exampleCn: "能给我你的名片吗？今晚我把资料发给你。",
        words: ["business card 名片", "contact 联系", "title 头衔", "email 邮箱"],
        goals: ["交换名片", "确认联系方式", "说明后续动作"] },
      { name: "带参观公司", openerEn: "Would you like a quick tour before the meeting?", openerCn: "会前要不要先简单参观一下？",
        scaffold: "This is our … where we …（这是我们的……，我们在这里……）",
        exampleEn: "This is our showroom, where we demo the new products.", exampleCn: "这是我们的展厅，新产品都在这里演示。",
        words: ["tour 参观", "showroom 展厅", "demo 演示", "office 办公区"],
        goals: ["介绍参观区域", "回答提问", "控制参观时间"] },
      { name: "处理客户迟到", openerEn: "No worries, traffic can be bad at this hour.", openerCn: "没关系，这个时间确实容易堵车。",
        scaffold: "Sorry I'm late. The … was …（抱歉我迟到了，……很……）",
        exampleEn: "Sorry I'm late. The traffic was terrible. Shall we start now?", exampleCn: "抱歉我迟到了，路上太堵了。我们现在开始吗？",
        words: ["late 迟到", "traffic 堵车", "apologize 道歉", "reschedule 改期"],
        goals: ["礼貌致歉", "简短说明", "快速进入议程"] },
      { name: "节日送礼寒暄", openerEn: "Happy New Year! Thanks for all your support this year.", openerCn: "新年快乐！感谢你这一年的支持。",
        scaffold: "This is a little something for …（这是给……的一点心意）",
        exampleEn: "This is a little something for you and your team. Happy holidays!", exampleCn: "这是给你和你团队的一点心意，节日快乐！",
        words: ["gift 礼物", "holiday 节日", "appreciate 感谢", "regards 问候"],
        goals: ["表达节日祝福", "得体送礼", "寒暄后道别"] },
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
      { name: "处理回声噪音", openerEn: "There's a lot of background noise on your side.", openerCn: "你那边背景噪音有点大。",
        scaffold: "Could you mute yourself when …（……的时候能静音吗）",
        exampleEn: "Could you mute yourself when you're not speaking? There's an echo.", exampleCn: "你不说话的时候能静音吗？有回声。",
        words: ["echo 回声", "background 背景", "noise 噪音", "mute 静音"],
        goals: ["指出噪音问题", "请求静音", "确认听清"] },
      { name: "邀请沉默同事发言", openerEn: "We haven't heard from Anna yet. Anna, any thoughts?", openerCn: "Anna 还没说话呢，Anna，有什么想法吗？",
        scaffold: "…, would you like to share?（……，你要不要说两句）",
        exampleEn: "Li Ming, would you like to share? We'd love to hear your view.", exampleCn: "李明，你要不要说两句？我们很想听你的看法。",
        words: ["quiet 安静", "share 分享", "view 看法", "invite 邀请"],
        goals: ["点名邀请", "给对方台阶", "感谢发言"] },
      { name: "记录共享文档", openerEn: "I'll take notes in the shared doc. Feel free to add comments.", openerCn: "我在共享文档里做记录，大家可以随时加评论。",
        scaffold: "Could you put that in the …?（能把那个写进……吗）",
        exampleEn: "Could you put that in the shared doc? So we don't lose it.", exampleCn: "能把那个写进共享文档吗？免得丢了。",
        words: ["notes 记录", "shared doc 共享文档", "comment 评论", "lose 丢失"],
        goals: ["指定记录方式", "补充要点", "会后核对"] },
      { name: "时区协调", openerEn: "That's 9 a.m. for me but 10 p.m. for you, right?", openerCn: "那是我这边早上九点，但你那边是晚上十点，对吧？",
        scaffold: "What time works for you in …（你在……几点方便）",
        exampleEn: "What time works for you? I'm in the Beijing time zone.", exampleCn: "你几点方便？我在北京时区。",
        words: ["time zone 时区", "Beijing 北京", "difference 时差", "schedule 安排"],
        goals: ["报出时区", "找共同时间", "确认双方时间"] },
      { name: "临时改期", openerEn: "Something came up. Can we move the call?", openerCn: "临时有点事，我们能把会议改期吗？",
        scaffold: "Could we move the call to …（能把会议改到……吗）",
        exampleEn: "Could we move the call to Thursday? Same time works for me.", exampleCn: "能把会议改到周四吗？同一时间我可以。",
        words: ["move 改期", "same time 同一时间", "conflict 冲突", "calendar 日历"],
        goals: ["说明改期", "提供新时间", "更新日历邀请"] },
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
      { name: "借调人手", openerEn: "You seem swamped. Anything we can take off your plate?", openerCn: "你看着很忙，有什么我们能分担的吗？",
        scaffold: "Could we borrow … for a few days?（能借调……几天吗）",
        exampleEn: "Could we borrow one designer for a few days? We'll return the favor.", exampleCn: "能借调一名设计师几天吗？下次我们也会帮忙。",
        words: ["borrow 借调", "swamped 很忙", "favor 帮忙", "return 回报"],
        goals: ["提出借调", "说明时长", "承诺互惠"] },
      { name: "对齐数据口径", openerEn: "Your numbers look different from ours. Let's align the definitions.", openerCn: "你们的数据和我们的不一样，我们对齐一下口径。",
        scaffold: "How do you define …（你们怎么定义……）",
        exampleEn: "How do you define active users? We only count weekly logins.", exampleCn: "你们怎么定义活跃用户？我们只算每周登录。",
        words: ["define 定义", "metric 指标", "count 统计", "align 对齐"],
        goals: ["发现口径差异", "确认各自定义", "统一统计方式"] },
      { name: "升级给领导", openerEn: "We can't seem to agree. Should we escalate this?", openerCn: "我们好像达不成一致，要不要升级处理？",
        scaffold: "Shall we ask … to decide?（要不要请……来拍板）",
        exampleEn: "Shall we ask both managers to decide? I'll summarize the options.", exampleCn: "要不要请双方主管来拍板？我来总结两个方案。",
        words: ["escalate 升级", "manager 主管", "decide 拍板", "summarize 总结"],
        goals: ["承认分歧", "提议升级", "准备好材料"] },
      { name: "感谢对方支持", openerEn: "The launch went smoothly. Thanks for all your help!", openerCn: "上线很顺利，谢谢你们的支持！",
        scaffold: "We couldn't have done it without …（没有……我们做不到）",
        exampleEn: "We couldn't have done it without your team. Really appreciate it.", exampleCn: "没有你们团队我们做不到，真的非常感谢。",
        words: ["appreciate 感谢", "smoothly 顺利", "support 支持", "teamwork 协作"],
        goals: ["具体表达感谢", "点名对方贡献", "维护长期关系"] },
      { name: "复盘协作问题", openerEn: "Let's do a quick retro. What could we do better next time?", openerCn: "我们快速复盘一下，下次哪里能做得更好？",
        scaffold: "Next time, we should …（下次我们应该……）",
        exampleEn: "Next time, we should sync earlier to avoid the last-minute rush.", exampleCn: "下次我们应该更早同步，避免最后一刻赶工。",
        words: ["retro 复盘", "avoid 避免", "last-minute 最后一刻", "improve 改进"],
        goals: ["复盘问题", "提出改进", "约定新机制"] },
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
      { name: "催签合同", openerEn: "The contract is with our legal team. We'll speed it up.", openerCn: "合同在法务那里，我们会加快。",
        scaffold: "Just checking in on the …（想跟进一下……）",
        exampleEn: "Just checking in on the contract. Is there anything blocking the signature?", exampleCn: "想跟进一下合同，签署有什么阻碍吗？",
        words: ["contract 合同", "signature 签署", "legal 法务", "block 阻碍"],
        goals: ["礼貌催签", "了解卡点", "约定签署时间"] },
      { name: "确认发票信息", openerEn: "Could you confirm your invoice details?", openerCn: "能确认一下你的开票信息吗？",
        scaffold: "Is the … on the invoice correct?（发票上的……对吗）",
        exampleEn: "Is the company name on the invoice correct? Should I add your tax number?", exampleCn: "发票上的公司名对吗？需要加上税号吗？",
        words: ["invoice 发票", "tax number 税号", "detail 信息", "correct 正确"],
        goals: ["核对抬头", "补充税号", "确认接收邮箱"] },
      { name: "解释附件版本", openerEn: "There are two files in my email. Please use version two.", openerCn: "我邮件里有两个文件，请用第二版。",
        scaffold: "Please use the file named …（请用名为……的文件）",
        exampleEn: "Please use the file named final-v2. The first one has an error.", exampleCn: "请用 final-v2 那个文件，第一版有个错误。",
        words: ["version 版本", "error 错误", "attachment 附件", "latest 最新"],
        goals: ["指明正确版本", "说明旧版问题", "确认对方收到"] },
      { name: "约线上演示", openerEn: "Would an online demo help you decide?", openerCn: "线上演示能帮你做决定吗？",
        scaffold: "Could we schedule a … for …（我们能为……安排……吗）",
        exampleEn: "Could we schedule a demo for next Tuesday? Thirty minutes is enough.", exampleCn: "能约下周二做个演示吗？三十分钟就够。",
        words: ["demo 演示", "schedule 安排", "thirty minutes 三十分钟", "link 链接"],
        goals: ["提议演示", "约定时间", "发送会议链接"] },
      { name: "道歉发错邮件", openerEn: "Sorry, my last email was meant for someone else.", openerCn: "抱歉，我上一封邮件发错人了。",
        scaffold: "Please disregard my previous …（请忽略我之前……）",
        exampleEn: "Please disregard my previous email. I attached the wrong file.", exampleCn: "请忽略我上一封邮件，我附错文件了。",
        words: ["disregard 忽略", "previous 之前的", "mistake 错误", "apologize 道歉"],
        goals: ["及时更正", "重新发送正确内容", "简短致歉"] },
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
      { name: "回应加薪挽留", openerEn: "We really value you. Would a raise change your mind?", openerCn: "我们真的很重视你，加薪能改变你的决定吗？",
        scaffold: "Thank you, but my decision is …（谢谢，但我的决定……）",
        exampleEn: "Thank you, but my decision is final. It's about my career path.", exampleCn: "谢谢，但我已经决定了，这关乎我的职业规划。",
        words: ["final 最终决定", "flattered 荣幸", "decline 婉拒", "path 道路"],
        goals: ["感谢挽留", "礼貌坚持", "不模糊表态"] },
      { name: "谈竞业限制", openerEn: "Your contract includes a non-compete clause. Let's go through it.", openerCn: "你的合同里有竞业限制条款，我们过一下。",
        scaffold: "Does the … apply to my new job?（……适用于我的新工作吗）",
        exampleEn: "Does the non-compete apply to my new job? They're not a competitor.", exampleCn: "竞业限制适用于我的新工作吗？对方不是竞争对手。",
        words: ["non-compete 竞业限制", "clause 条款", "competitor 竞争对手", "apply 适用"],
        goals: ["理解条款范围", "说明新工作性质", "确认无冲突"] },
      { name: "要离职证明", openerEn: "HR will prepare your documents on your last day.", openerCn: "HR 会在你最后工作日准备好文件。",
        scaffold: "Could I get … before I leave?（走之前我能拿到……吗）",
        exampleEn: "Could I get my employment certificate and social insurance transfer before I leave?", exampleCn: "走之前我能拿到离职证明和社保转移手续吗？",
        words: ["certificate 证明", "HR 人事", "social insurance 社保", "transfer 转移"],
        goals: ["列出所需文件", "确认领取时间", "核对个人信息"] },
      { name: "交接账号权限", openerEn: "Please hand over all the system accounts before Friday.", openerCn: "请在周五前交接所有系统账号。",
        scaffold: "I've transferred … to …（我已经把……移交给……）",
        exampleEn: "I've transferred the admin accounts to Anna. My personal password won't be shared.", exampleCn: "我已把管理员账号移交给 Anna，个人密码不会共享。",
        words: ["account 账号", "admin 管理员", "permission 权限", "password 密码"],
        goals: ["移交工作账号", "保护个人密码", "确认权限关闭"] },
      { name: "告别同事", openerEn: "We're going to miss you. Keep in touch!", openerCn: "我们会想你的，保持联系！",
        scaffold: "It's been great working with …（和……共事很开心）",
        exampleEn: "It's been great working with you all. I'll miss our lunch talks.", exampleCn: "和大家共事很开心，我会想念午餐时的聊天的。",
        words: ["miss 想念", "keep in touch 保持联系", "farewell 告别", "memory 回忆"],
        goals: ["真诚表达感谢", "交换联系方式", "轻松道别"] },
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
    clearShadow();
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

function speak(text, rate = 0.95) {
  if (!("speechSynthesis" in window) || !text) return;
  speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-US";
  utterance.rate = rate;
  speechSynthesis.speak(utterance);
}

/* ── 首页 ─────────────────────────── */
function dailyPick() {
  const angles = SEEDS.flatMap((seed) => (seed.subs || []).map((sub) => ({ theme: seed.theme, sub: sub.name, emoji: seed.emoji })));
  const hash = [...shanghaiDayKey()].reduce((total, ch) => (total * 31 + ch.charCodeAt(0)) >>> 0, 7);
  return angles[hash % angles.length];
}

function renderHome() {
  const lastTheme = localStorage.getItem(KEYS.lastTheme);
  const current = SEEDS.find((seed) => seed.theme === lastTheme) || SEEDS[0];
  const pick = dailyPick();
  $("#currentEmoji").textContent = pick.emoji;
  $("#currentTitle").textContent = `${pick.theme} · ${pick.sub}`;
  document.querySelector(".scene-goal").textContent = "今日推荐 · 约 3 个沟通目标 · 5 分钟 · 说什么都行";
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
  $("#startBtn").onclick = () => startScene(pick.theme, pick.sub);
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
  $("#endLink").style.display = "";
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
  state.shadow = null;
  state.selectedExpression = null;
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
  const actions = document.createElement("div");
  actions.className = "shadow-actions";
  const slow = document.createElement("button");
  slow.type = "button";
  slow.className = "secondary-btn";
  slow.textContent = "🐢 慢速听";
  slow.addEventListener("click", () => speak(pack.exampleEn, 0.6));
  const shadow = document.createElement("button");
  shadow.type = "button";
  shadow.className = "secondary-btn";
  shadow.textContent = "🎤 照着这句说";
  shadow.addEventListener("click", () => startShadow(pack.exampleEn));
  actions.append(slow, shadow);
  card.append(actions);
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

  if (state.shadow) {
    if (data.mode === "empty") {
      showToast(data.praiseCn || "没听清，再试一次？");
      return;
    }
    handleShadowResult(data);
    return;
  }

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
  const expressions = data.betterExpressions || [];
  const selectedIndex = Math.max(0, expressions.findIndex((item) => item.tone === "natural"));
  state.selectedExpression = expressions[selectedIndex]?.text || null;
  $("#toneList").innerHTML = "";
  expressions.forEach((item, index) => {
    const card = document.createElement("div");
    card.className = `tone-card ${item.tone} selectable${index === selectedIndex ? " selected" : ""}`;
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
    play.addEventListener("click", (event) => { event.stopPropagation(); speak(item.text); });
    const slow = document.createElement("button");
    slow.className = "icon-btn";
    slow.type = "button";
    slow.setAttribute("aria-label", "慢速播放");
    slow.textContent = "🐢";
    slow.addEventListener("click", (event) => { event.stopPropagation(); speak(item.text, 0.6); });
    const fav = document.createElement("button");
    fav.className = "icon-btn";
    fav.type = "button";
    fav.setAttribute("aria-label", "收藏");
    fav.textContent = "☆";
    if (isFavorite(item)) {
      fav.classList.add("faved");
      fav.textContent = "★";
    }
    fav.addEventListener("click", (event) => {
      event.stopPropagation();
      const faved = fav.classList.toggle("faved");
      fav.textContent = faved ? "★" : "☆";
      if (faved) saveFavorite(item);
      else removeFavorite(item);
    });
    card.append(tag, text, play, slow, fav);
    card.addEventListener("click", () => {
      state.selectedExpression = item.text;
      $("#toneList").querySelectorAll(".tone-card").forEach((other) => other.classList.remove("selected"));
      card.classList.add("selected");
    });
    $("#toneList").append(card);
    if (index === 0 && !state.bestExpression) state.bestExpression = item.text;
  });
  $("#toneNote").style.display = data.mode === "chinese" ? "none" : "";
  $("#shadowBtn").style.display = expressions.length ? "" : "none";
  $("#continueBtn").textContent = data.mode === "chinese" || !expressions.length ? "再试一次 →" : "不跟读，直接继续 →";
  $("#feedbackCard").classList.add("open");
  state.pendingTurn = data;
}

/* ── 跟读闭环 ─────────────────────── */
function startShadow(text, review = false) {
  if (!text) return;
  closeFeedback();
  state.shadow = { text, review };
  $("#scaffold")?.remove();
  renderShadowBanner();
  $("#recordHint").textContent = "按住🎤，用上面这句再说一遍";
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
}

function renderShadowBanner() {
  $("#shadowCard")?.remove();
  const shadow = state.shadow;
  if (!shadow) return;
  const card = document.createElement("div");
  card.className = "shadow-card";
  card.id = "shadowCard";
  const title = document.createElement("span");
  title.className = "shadow-title";
  title.textContent = shadow.review ? "🎤 收藏复习：先听，再照着说一遍" : "🎤 跟读一遍，这句就是你的了";
  const text = document.createElement("span");
  text.className = "shadow-text";
  text.lang = "en";
  text.textContent = shadow.text;
  const actions = document.createElement("div");
  actions.className = "shadow-actions";
  const play = document.createElement("button");
  play.type = "button";
  play.className = "secondary-btn";
  play.textContent = "🔊 听一遍";
  play.addEventListener("click", () => speak(shadow.text));
  const slow = document.createElement("button");
  slow.type = "button";
  slow.className = "secondary-btn";
  slow.textContent = "🐢 慢速跟读";
  slow.addEventListener("click", () => speak(shadow.text, 0.6));
  actions.append(play, slow);
  card.append(title, text, actions);
  $("#chatStream").append(card);
}

function clearShadow() {
  state.shadow = null;
  $("#shadowCard")?.remove();
}

function shadowMatchScore(target, transcript) {
  const wordsOf = (value) => String(value || "").toLowerCase().match(/[a-z]+(?:'[a-z]+)?/g) || [];
  const targetWords = wordsOf(target);
  if (!targetWords.length) return 0;
  const said = new Set(wordsOf(transcript));
  const hits = targetWords.filter((word) => said.has(word)).length;
  return hits / targetWords.length;
}

function handleShadowResult(data) {
  const shadow = state.shadow;
  if (!shadow) return;
  if (data.mode === "english") state.englishTurns += 1;
  const matched = data.mode === "english" && shadowMatchScore(shadow.text, data.transcript) >= 0.6;
  const card = $("#shadowCard");
  if (!card) return;
  card.querySelector(".shadow-result")?.remove();
  card.querySelector(".shadow-next")?.remove();
  const result = document.createElement("p");
  result.className = "shadow-result";
  result.textContent = data.transcript ? `我听到：${data.transcript}` : "这次没听清。";
  const verdict = document.createElement("strong");
  verdict.textContent = matched ? "✅ 很接近了，这句你已经能说！" : "还差一点点，点🐢慢速再听一遍，再试一次";
  result.prepend(verdict, document.createElement("br"));
  const next = document.createElement("button");
  next.type = "button";
  next.className = "primary-btn shadow-next";
  if (matched) {
    next.textContent = shadow.review ? "完成，回收藏夹 →" : state.pendingTurn ? "太棒了，继续对话 →" : "很好，继续自由聊 →";
  } else {
    next.textContent = shadow.review ? "先不练了，回收藏夹" : state.pendingTurn ? "跳过跟读，继续对话 →" : "先不跟读了 →";
  }
  next.addEventListener("click", finishShadow);
  card.append(result, next);
  $("#recordHint").textContent = matched ? "说得不错！" : "再按住🎤试一次，或点下方按钮跳过";
  $("#chatStream").scrollTop = $("#chatStream").scrollHeight;
}

function finishShadow() {
  const review = state.shadow?.review;
  clearShadow();
  if (review) { go("favorites"); return; }
  if (state.pendingTurn) { continueConversation(); return; }
  setScaffold(state.scene?.scaffold);
  $("#recordHint").textContent = "按住说话，松开发送";
}

function closeFeedback() {
  $("#feedbackCard").classList.remove("open");
}

function continueConversation() {
  const data = state.pendingTurn;
  closeFeedback();
  clearShadow();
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
      <button class="icon-btn" type="button" data-review="${f.id}" aria-label="再说一次">🎤</button>
      <button class="icon-btn" type="button" data-replay="${f.id}" aria-label="回到当时对话">↩</button>
    </div>`).join("") : '<p class="muted">还没有收藏，对话时点 ☆ 留住好表达。</p>';
  $("#favoriteList").querySelectorAll("[data-review]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fav = readJson(KEYS.favorites, []).find((f) => f.id === btn.dataset.review);
      if (fav) startReview(fav);
    });
  });
  $("#favoriteList").querySelectorAll("[data-replay]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const fav = readJson(KEYS.favorites, []).find((f) => f.id === btn.dataset.replay);
      if (fav) renderReplay(fav.theme, fav.context);
    });
  });
}

function startReview(fav) {
  go("chat");
  sessionGeneration += 1;
  resetSession();
  state.scene = { theme: fav.theme || "自由复习", partnerRole: "复习搭档", goals: ["流利说出收藏句"], openerEn: fav.text, scaffold: "" };
  $("#chatSceneName").textContent = `${fav.theme || "自由复习"} · 收藏复习`;
  $("#chatStream").innerHTML = "";
  $("#goalDots").innerHTML = "";
  $("#subSceneRow").innerHTML = "";
  $("#endLink").style.display = "none";
  addBubble("partner", fav.text, "收藏的表达", true);
  startShadow(fav.text, true);
}

function renderReplay(title, history) {
  go("chat");
  sessionGeneration += 1;
  discardRecording();
  clearShadow();
  $("#chatSceneName").textContent = `${title} · 回放`;
  $("#chatStream").innerHTML = "";
  $("#goalDots").innerHTML = "";
  $("#subSceneRow").innerHTML = "";
  $("#endLink").style.display = "none";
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
$("#shadowBtn").addEventListener("click", () => startShadow(state.selectedExpression));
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
