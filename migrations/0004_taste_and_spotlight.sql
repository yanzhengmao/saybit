ALTER TABLE phrases ADD COLUMN tone TEXT NOT NULL DEFAULT 'useful';
ALTER TABLE phrases ADD COLUMN hook TEXT;
ALTER TABLE phrases ADD COLUMN is_spotlight INTEGER NOT NULL DEFAULT 0;

UPDATE phrases
SET
  tone = 'useful',
  hook = '一句今天就能用上的表达。',
  is_spotlight = CASE WHEN id IN (3, 10, 14, 21, 24, 26) THEN 1 ELSE 0 END;

INSERT INTO phrases (scenario, phrase, translation, level, tone, hook, is_spotlight) VALUES
  ('温柔反击', 'Nice try.', '少来这套。', 'daily', 'fun', '短到像眨眼，但很有态度。', 1),
  ('冷幽默', 'That escalated quickly.', '这事一下子就离谱起来了。', 'daily', 'fun', '适合事情突然变荒唐的时候。', 1),
  ('主角感', 'Watch me.', '你看着吧。', 'daily', 'cinematic', '一句很短，但有点燃。', 1),
  ('电影感', 'You have my word.', '我向你保证。', 'daily', 'cinematic', '比 I promise 更有分量。', 1),
  ('职场生存', 'Let me sleep on it.', '让我考虑一晚。', 'daily', 'useful', '给自己争取时间，还很自然。', 1),
  ('嘴欠一点', 'Read the room.', '看看场合吧。', 'daily', 'fun', '提醒别人别太没眼力见。', 1),
  ('松弛感', 'I needed that.', '我正需要这个。', 'daily', 'soft', '喝到好咖啡、听到好消息都能用。', 1),
  ('暧昧聊天', 'You are trouble.', '你可真会惹事。', 'daily', 'flirty', '带一点调侃，不是认真责备。', 1),
  ('职场生存', 'I can live with that.', '这个我可以接受。', 'daily', 'useful', '妥协但不卑微。', 0),
  ('温柔反击', 'I said what I said.', '我话就放这儿了。', 'daily', 'fun', '有点欠，但很适合表达立场。', 1),
  ('主角感', 'I am not done yet.', '我还没结束呢。', 'daily', 'cinematic', '适合给自己续一口气。', 1),
  ('松弛感', 'No rush.', '不着急。', 'daily', 'soft', '很短，但能让气氛松下来。', 0);
