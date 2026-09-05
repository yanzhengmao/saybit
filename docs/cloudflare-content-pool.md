# Saybit Final Decisions

Last updated: 2026-09-03

## Product Direction

Saybit is not a wallpaper app.

Saybit is a lightweight English expression app:

```text
One meaning per day.
One memorable expression by default.
Tap to hear it.
Change the tone when needed.
Export as a simple wallpaper.
```

## Core Experience

Free:

- Daily default expression uses the most eye-catching tone.
- User can change tone once per day.
- User can export a basic wallpaper.

Pro demo:

- Unlimited tone changes.
- User can fix a preferred tone.
- More Pro features can be added later: history, premium wallpaper styles, custom tone preference.

## Tone System

Only three user-facing tones are kept:

```text
自然
有梗
电影感
```

Internal tone keys:

```text
plain
witty
movie
```

`spotlight` is not a separate visible tone. It means the app chooses the most eye-catching tone for today's meaning.

## Content Model

The current model is:

```text
expression_intents_v2
  -> one meaning / intent

expression_variants_v2
  -> different tones for the same meaning
```

The important rule:

```text
Changing tone must not change the meaning.
```

Example:

```text
Meaning: That does not work for me.

自然: That does not work for me.
有梗: Nice try.
电影感: That is where I draw the line.
```

## Technical Decisions

- Frontend does not store the sentence library.
- Frontend does not store the photo library.
- Cloudflare D1 is the source of truth.
- R2 is not used in the MVP.
- `/api/today` returns today's intent, selected phrase, wallpaper, and all tone variants.
- Tone switching happens locally after the first `/api/today` request.
- `/api/image` proxies wallpaper images to reduce iPhone loading problems.
- Service Worker caches only the app shell.
- `/api/*` and image requests use network/no-store.

## Current Cloudflare Setup

Production URL:

```text
https://one-sentence-english.pages.dev
```

D1:

```text
database_name = "saybit-db"
database_id = "eb9e6b4b-ce96-416e-8e8a-dea1e1257a16"
binding = "DB"
```

## Content Ownership

The expression content should be original Saybit content.

Do not copy:

- Other apps' sentence libraries
- Paid courses
- Movie subtitles or scripts
- Copyrighted character lines
- Celebrity or character voices

Allowed direction:

- Write original expressions for real-life intentions.
- Use common English phrases where appropriate.
- Keep each expression short, memorable, and speakable.
- Review content manually before commercial release.

## Image Policy

MVP uses external image URLs stored in D1.

Before commercial release:

- Confirm each image license.
- Store source URL and credit.
- Prefer stable, clearly licensed sources.
- Avoid movie stills, copyrighted scenes, and branded IP images.

## Deployment

```bash
npm.cmd run check
npm.cmd run build
npx.cmd wrangler pages deploy dist --project-name one-sentence-english
```
