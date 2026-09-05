CREATE TABLE IF NOT EXISTS expression_intents_v2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  intent_key TEXT NOT NULL UNIQUE,
  scenario TEXT NOT NULL,
  meaning TEXT NOT NULL,
  spotlight_tone TEXT NOT NULL DEFAULT 'witty',
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS expression_variants_v2 (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  intent_key TEXT NOT NULL,
  tone TEXT NOT NULL,
  phrase TEXT NOT NULL,
  translation TEXT NOT NULL,
  hook TEXT NOT NULL,
  active INTEGER NOT NULL DEFAULT 1,
  created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
);

INSERT OR IGNORE INTO expression_intents_v2 (intent_key, scenario, meaning, spotlight_tone) VALUES
  ('need_time_to_think', 'Buy time', 'I need a moment to think.', 'witty'),
  ('not_surprised', 'Saw it coming', 'I am not surprised.', 'witty'),
  ('set_boundary', 'Set a boundary', 'That does not work for me.', 'witty'),
  ('accept_compromise', 'Accept a compromise', 'I can accept this.', 'witty'),
  ('encourage_self', 'Keep going', 'I am not giving up yet.', 'movie'),
  ('ask_for_clarity', 'Ask clearly', 'Please explain that again.', 'witty');

INSERT INTO expression_variants_v2 (intent_key, tone, phrase, translation, hook) VALUES
  ('need_time_to_think', 'plain', 'Let me think it through.', '让我认真想一下。', 'Clear, useful, and easy to use at work.'),
  ('need_time_to_think', 'witty', 'My brain needs a second.', '我的脑子需要缓一下。', 'Same meaning, but more memorable.'),
  ('need_time_to_think', 'movie', 'Give me a moment to make sense of this.', '给我一点时间理清这件事。', 'Calm under pressure.'),

  ('not_surprised', 'plain', 'I saw that coming.', '我早就料到了。', 'Natural and direct.'),
  ('not_surprised', 'witty', 'Called it.', '我就说吧。', 'Short, smug, and very spoken.'),
  ('not_surprised', 'movie', 'Somehow, I knew this was coming.', '不知怎么的，我早知道会这样。', 'A little dramatic, but still the same idea.'),

  ('set_boundary', 'plain', 'That does not work for me.', '这个对我不太合适。', 'Firm without sounding rude.'),
  ('set_boundary', 'witty', 'Nice try.', '少来这套。', 'A sharper version of the same boundary.'),
  ('set_boundary', 'movie', 'That is where I draw the line.', '这就是我的底线。', 'Heavier, stronger, more cinematic.'),

  ('accept_compromise', 'plain', 'I can live with that.', '这个我可以接受。', 'A practical yes, without overpromising.'),
  ('accept_compromise', 'witty', 'I will allow it.', '行吧，我准了。', 'Playful acceptance.'),
  ('accept_compromise', 'movie', 'Then we have a deal.', '那我们就说定了。', 'Feels like closing a scene.'),

  ('encourage_self', 'plain', 'I will take it one step at a time.', '我会一步一步来。', 'Steady and kind to yourself.'),
  ('encourage_self', 'witty', 'Future me can handle that.', '交给未来的我处理吧。', 'A lighter way to keep moving.'),
  ('encourage_self', 'movie', 'I am not done yet.', '我还没结束呢。', 'Short, stubborn, and powerful.'),

  ('ask_for_clarity', 'plain', 'What do you mean by that?', '你具体是什么意思？', 'Simple and direct.'),
  ('ask_for_clarity', 'witty', 'Run that by me again.', '你再跟我说一遍。', 'Casual, spoken, and useful.'),
  ('ask_for_clarity', 'movie', 'Say that again, slowly.', '慢慢再说一遍。', 'A more dramatic version of asking again.');
