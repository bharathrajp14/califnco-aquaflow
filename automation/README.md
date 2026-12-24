# AI Automation — Daily Instagram Product Post

Automates posting **1 product per day** to Instagram with an AI-generated
image and AI-generated caption + hashtags, with no manual work once scheduled.

## Two ways to run it

### A. Local script (works today, demo mode)
```bash
cd automation
python3 daily_post.py                 # today's product -> output/
python3 daily_post.py --product purifier-01
```
With no API keys it uses a built-in caption template and a local branded SVG
image render, and saves `output/<date>-<product>.json` + caption + image.
This is the safe demo path — nothing is posted anywhere.

### B. n8n workflow (scheduled, visual)
Import `n8n-workflow.json` into n8n (self-hosted Docker is free):
`Schedule (daily 9 AM IST) → Google Sheets products → pick today's product →
Groq caption + Hugging Face image → ImgBB hosting → Instagram container →
publish → log to sheet`.

## Going live — keys you must add (all free tiers)
| Step | Service | Env var | How to get it |
|---|---|---|---|
| Caption AI | Groq (or Gemini) | `GROQ_API_KEY` / `GEMINI_API_KEY` | console.groq.com / aistudio.google.com — free API key |
| Image AI | Hugging Face | `HF_API_TOKEN` | huggingface.co → Settings → Access Tokens |
| Image hosting | ImgBB (or Cloudinary) | `IMGBB_API_KEY` | api.imgbb.com — free key. Instagram needs a public image URL |
| Instagram | Meta Graph API | `META_ACCESS_TOKEN`, `IG_USER_ID` | Instagram must be a Business/Creator account linked to a Facebook Page; create a Meta developer app, add Instagram Graph API, generate a long-lived token |
| Product source | Google Sheets | Sheet ID in workflow | Sheet with columns matching `products.json` (id, name, category, price, blurb) |

Publish from the script once keys + hosted image URL exist:
```bash
export GROQ_API_KEY=... HF_API_TOKEN=... META_ACCESS_TOKEN=... IG_USER_ID=...
python3 daily_post.py --publish --image-url https://i.ibb.co/xxxx/post.png
```

## Scheduling without n8n (free alternatives, stated per assignment rules)
- **Cron (Linux) / Task Scheduler (Windows):** run `daily_post.py --publish` daily at 9 AM.
  Example crontab: `0 9 * * * cd /path/automation && python3 daily_post.py --publish --image-url <hosted-url>`
  (image hosting step must be added for full hands-free posting — n8n does this in-workflow).
- **Make.com** free tier can replace n8n with the same HTTP modules.
- If Hugging Face free inference is unavailable, alternatives: Pollinations.ai
  image API (free, no key) or Cloudflare Workers AI free tier — swap the image
  node URL; the rest of the flow is unchanged.

## Bonus: WhatsApp Status via WAHA (+10)
WAHA (WhatsApp HTTP API, free/open-source) runs locally in Docker and can post
a Status from a **secondary number**:
```bash
docker run -d -p 3000:3000 devlikeapro/waha
# Scan QR with the secondary number, then:
curl -X POST http://localhost:3000/api/sendImage \
  -H 'Content-Type: application/json' \
  -d '{"session":"default","chatId":"status@broadcast",
       "file":{"url":"<public image url>"},"caption":"<today caption>"}'
```
Add this as one more HTTP node after "Publish to Instagram" in n8n, reusing
the same image URL + caption. **Not run here** — it needs Bharath's secondary
WhatsApp number and QR scan. Use a secondary number only; automating a primary
personal number risks a ban.

## Honesty note
Demo output in `output/` was generated locally with the template caption and
SVG render. No Instagram/WhatsApp post has been made. AI caption/image and
real publishing activate only when the keys above are added.
