CREATE TABLE IF NOT EXISTS expression_intents (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  intent_key TEXT NOT NULL UNIQUE,
  scenario TEXT NOT NULL,
  meaning TEXT NOT NULL,
  spotlight_tone TEXT NOT NULL DEFAULT 'fun',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expression_variants (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  intent_key TEXT NOT NULL,
  tone TEXT NOT NULL,
  phrase TEXT NOT NULL,
  translation TEXT NOT NULL,
  hook TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO expression_intents (intent_key, scenario, meaning, spotlight_tone) VALUES
  ('need_time_to_think', '争取时间', '我需要想一下。', 'fun'),
  ('not_surprised', '表达早有预感', '我一点也不意外。', 'fun'),
  ('set_boundary', '表达边界', '这个对我不合适。', 'fun'),
  ('accept_compromise', '接受方案', '这个我可以接受。', 'useful'),
  ('encourage_self', '自我鼓励', '我会继续下去。', 'cinematic'),
  ('ask_for_clarity', '请求澄清', '你能说清楚一点吗？', 'useful');

INSERT INTO expression_variants (intent_key, tone, phrase, translation, hook) VALUES
  ('need_time_to_think', 'useful', 'Let me think it through.', '让我认真想一下。', '稳、自然，工作里很好用。'),
  ('need_time_to_think', 'fun', 'My brain needs a second.', '我的脑子需要缓一下。', '有点好笑，但意思很清楚。'),
  ('need_time_to_think', 'cinematic', 'Give me a moment to make sense of this.', '给我一点时间理清这件事。', '更像电影里冷静接住局面的人。'),
  ('need_time_to_think', 'soft', 'Let me sit with it for a bit.', '让我先消化一下。', '温柔地争取思考空间。'),
  ('need_time_to_think', 'flirty', 'Give me a second. You caught me off guard.', '等我一下，你让我有点猝不及防。', '适合轻松暧昧的语气。'),

  ('not_surprised', 'useful', 'I saw that coming.', '我早就料到了。', '比 I knew it 更自然。'),
  ('not_surprised', 'fun', 'Called it.', '我就说吧。', '短、准、有点得意。'),
  ('not_surprised', 'cinematic', 'Somehow, I knew this was coming.', '不知怎么的，我早知道会这样。', '有一种剧情展开的感觉。'),
  ('not_surprised', 'soft', 'I had a feeling this might happen.', '我有预感这可能会发生。', '不刺人，但表达到位。'),
  ('not_surprised', 'flirty', 'I knew you would say that.', '我就知道你会这么说。', '轻轻接住对方的话。'),

  ('set_boundary', 'useful', 'That does not work for me.', '这个对我不太合适。', '清楚拒绝，但不难听。'),
  ('set_boundary', 'fun', 'Nice try.', '少来这套。', '短到像眨眼，但很有态度。'),
  ('set_boundary', 'cinematic', 'That is where I draw the line.', '这就是我的底线。', '很有分量，别乱用。'),
  ('set_boundary', 'soft', 'I am not comfortable with that.', '我对这个不太舒服。', '温和但明确。'),
  ('set_boundary', 'flirty', 'Careful. You are pushing it.', '小心点，你有点过了。', '带一点调侃的边界感。'),

  ('accept_compromise', 'useful', 'I can live with that.', '这个我可以接受。', '妥协但不卑微。'),
  ('accept_compromise', 'fun', 'I will allow it.', '行吧，我准了。', '轻松、有点玩笑感。'),
  ('accept_compromise', 'cinematic', 'Then we have a deal.', '那我们就说定了。', '有种谈判落槌的感觉。'),
  ('accept_compromise', 'soft', 'That sounds fair to me.', '我觉得这样挺公平。', '很舒服的同意方式。'),
  ('accept_compromise', 'flirty', 'I can work with that.', '这个我可以配合。', '自然，有一点顺着对方。'),

  ('encourage_self', 'useful', 'I will take it one step at a time.', '我会一步一步来。', '适合压力很大时稳住自己。'),
  ('encourage_self', 'fun', 'Future me can deal with that.', '交给未来的我吧。', '有点摆，但很真实。'),
  ('encourage_self', 'cinematic', 'I am not done yet.', '我还没结束呢。', '一句很短，但能给自己续一口气。'),
  ('encourage_self', 'soft', 'I am doing better than I think.', '我其实比自己想的做得更好。', '温柔地把自己拉回来。'),
  ('encourage_self', 'flirty', 'Watch me.', '你看着吧。', '像对别人说，也像对自己说。'),

  ('ask_for_clarity', 'useful', 'What do you mean by that?', '你具体是什么意思？', '最直接的澄清方式。'),
  ('ask_for_clarity', 'fun', 'Run that by me again.', '你再跟我说一遍。', '比 repeat 更口语。'),
  ('ask_for_clarity', 'cinematic', 'Say that again, slowly.', '慢慢再说一遍。', '有压迫感，也有画面感。'),
  ('ask_for_clarity', 'soft', 'Can you help me understand that a little better?', '你能帮我更好地理解一下吗？', '礼貌、柔和，适合不想冒犯人时。'),
  ('ask_for_clarity', 'flirty', 'You lost me for a second.', '你刚刚让我有点没跟上。', '轻松承认没听懂。');
