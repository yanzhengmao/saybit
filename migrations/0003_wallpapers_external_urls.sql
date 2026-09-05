ALTER TABLE wallpapers ADD COLUMN image_url TEXT;
ALTER TABLE wallpapers ADD COLUMN credit TEXT;
ALTER TABLE wallpapers ADD COLUMN source_url TEXT;

UPDATE wallpapers
SET
  image_url = fallback_url,
  credit = 'Unsplash Source',
  source_url = 'https://unsplash.com/'
WHERE image_url IS NULL;
