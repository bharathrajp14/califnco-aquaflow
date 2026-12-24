#!/usr/bin/env python3
"""AquaFlow daily Instagram product post — local/demo + production hooks.

What it does (no manual work once scheduled):
  1. Picks today's product from products.json (rotates by day of year,
     same idea as reading the next row of a Google Sheet).
  2. Generates a caption + hashtags:
       - GROQ_API_KEY set   -> Groq chat API (free tier)
       - GEMINI_API_KEY set -> Google Gemini API (free tier)
       - neither            -> built-in template generator (demo mode)
  3. Generates the product image:
       - HF_API_TOKEN set   -> Hugging Face Inference API text-to-image
       - otherwise          -> local branded SVG render (demo mode)
  4. Publishes to Instagram IF META_ACCESS_TOKEN + IG_USER_ID are set and
     --publish is passed (Meta Graph API: create media container -> publish).
     Without them it saves the post to output/ so it can be demoed safely.

Usage:
  python3 daily_post.py              # generate today's post into output/
  python3 daily_post.py --publish    # also post to Instagram (needs Meta tokens)
  python3 daily_post.py --product purifier-01

Schedule it daily with cron / Task Scheduler, or import the n8n workflow in
n8n-workflow.json for the visual scheduled version. See README.md.
"""
import argparse, datetime, html, json, os, sys, urllib.request, urllib.parse

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "output")

HASHTAG_POOL = {
    "Purifiers": ["#WaterPurifier", "#ROWater", "#PureWater", "#HealthyHome"],
    "Dispensers": ["#WaterDispenser", "#OfficeEssentials", "#Hydration"],
    "Pumps": ["#WaterPump", "#HomeImprovement", "#WaterPressure"],
    "Filters": ["#WaterFilter", "#CleanWater", "#FilterChange"],
    "Spares": ["#ROSpareParts", "#WaterPurifierService", "#GenuineParts"],
}

def http_json(url, payload=None, headers=None, timeout=60):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(url, data=data, method="POST" if data else "GET",
                                 headers={"Content-Type": "application/json", **(headers or {})})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode())

def pick_product(products, product_id=None):
    if product_id:
        return next(p for p in products if p["id"] == product_id)
    day = datetime.date.today().timetuple().tm_yday
    return products[day % len(products)]

def caption_prompt(p):
    return (f"Write an Instagram caption (max 80 words, friendly, 2 emojis) for this product, "
            f"then 8 hashtags on the last line. Product: {p['name']}. "
            f"Price: Rs {p['price']}. Details: {p['blurb']} Brand: AquaFlow, India.")

def generate_caption(p):
    prompt = caption_prompt(p)
    if os.getenv("GROQ_API_KEY"):
        res = http_json("https://api.groq.com/openai/v1/chat/completions",
                        {"model": os.getenv("GROQ_MODEL", "llama-3.3-70b-versatile"),
                         "messages": [{"role": "user", "content": prompt}]},
                        {"Authorization": f"Bearer {os.environ['GROQ_API_KEY']}"})
        return res["choices"][0]["message"]["content"].strip(), "Groq API"
    if os.getenv("GEMINI_API_KEY"):
        url = ("https://generativelanguage.googleapis.com/v1beta/models/"
               f"{os.getenv('GEMINI_MODEL', 'gemini-2.0-flash')}:generateContent"
               f"?key={os.environ['GEMINI_API_KEY']}")
        res = http_json(url, {"contents": [{"parts": [{"text": prompt}]}]})
        return res["candidates"][0]["content"]["parts"][0]["text"].strip(), "Gemini API"
    tags = " ".join(HASHTAG_POOL.get(p["category"], []) +
                    ["#AquaFlow", "#Coimbatore", "#Chennai", "#WaterSolutions"])
    caption = (f"💧 {p['name']}\n\n{p['blurb']} Now at just ₹{p['price']:,} "
               f"(MRP ₹{p['mrp']:,}). ⭐ Rated {p['rating']}/5 by our customers.\n"
               f"DM us to order or book a free demo! 🚚\n\n{tags}")
    return caption, "built-in template (demo mode — set GROQ_API_KEY or GEMINI_API_KEY for AI captions)"

def image_prompt(p):
    return (f"Professional product photography of {p['name']}, {p['blurb']} "
            f"Clean studio background, soft blue tones, water droplets, "
            f"e-commerce catalogue style, square composition, no text, no people.")

def generate_image(p, out_path):
    """Returns (path, source). HF image -> PNG; demo -> branded SVG."""
    prompt = image_prompt(p)
    if os.getenv("HF_API_TOKEN"):
        model = os.getenv("HF_IMAGE_MODEL", "black-forest-labs/FLUX.1-schnell")
        req = urllib.request.Request(
            f"https://api-inference.huggingface.co/models/{model}",
            data=json.dumps({"inputs": prompt}).encode(),
            headers={"Authorization": f"Bearer {os.environ['HF_API_TOKEN']}",
                     "Content-Type": "application/json"})
        with urllib.request.urlopen(req, timeout=180) as r:
            data = r.read()
        png_path = out_path.replace(".svg", ".png")
        with open(png_path, "wb") as f:
            f.write(data)
        return png_path, f"Hugging Face Inference API ({model})"
    # Demo render: reuse the app's matching product visual, framed for Instagram.
    app_svg = os.path.join(HERE, "..", "app", "public", "images", f"{p['id']}.svg")
    inner = ""
    if os.path.exists(app_svg):
        inner = open(app_svg).read().split(">", 1)[1].rsplit("</svg>", 1)[0]
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1080 1080">
<rect width="1080" height="1080" fill="#082f3a"/>
<g transform="translate(140,40) scale(1.25)">{inner}</g>
<rect x="0" y="920" width="1080" height="160" fill="#0e7490"/>
<text x="540" y="985" text-anchor="middle" font-family="Arial" font-size="44" font-weight="700" fill="#fff">{html.escape(p['name'])}</text>
<text x="540" y="1040" text-anchor="middle" font-family="Arial" font-size="40" fill="#a5f3fc">₹{p['price']:,} · DM to order · AquaFlow</text>
</svg>'''
    with open(out_path, "w") as f:
        f.write(svg)
    return out_path, "local SVG render (demo mode — set HF_API_TOKEN for AI image generation)"

def publish_instagram(image_url, caption):
    """Meta Graph API two-step publish. image_url must be publicly reachable
    (host the generated image on Cloudinary/ImgBB first — see README)."""
    token, ig_id = os.environ["META_ACCESS_TOKEN"], os.environ["IG_USER_ID"]
    base = f"https://graph.facebook.com/v21.0/{ig_id}"
    container = http_json(f"{base}/media",
                          {"image_url": image_url, "caption": caption, "access_token": token})
    result = http_json(f"{base}/media_publish",
                       {"creation_id": container["id"], "access_token": token})
    return result.get("id")

def main():
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--product", help="product id (default: today's rotation)")
    ap.add_argument("--publish", action="store_true", help="publish to Instagram via Meta Graph API")
    ap.add_argument("--image-url", help="public URL of the hosted image (required for --publish)")
    args = ap.parse_args()

    products = json.load(open(os.path.join(HERE, "products.json")))
    product = pick_product(products, args.product)
    caption, caption_source = generate_caption(product)

    os.makedirs(OUT, exist_ok=True)
    stamp = datetime.date.today().isoformat()
    image_path, image_source = generate_image(product, os.path.join(OUT, f"{stamp}-{product['id']}.svg"))

    post = {
        "date": stamp, "product_id": product["id"], "product_name": product["name"],
        "price_inr": product["price"], "caption": caption,
        "caption_source": caption_source, "image_file": os.path.basename(image_path),
        "image_source": image_source, "image_prompt": image_prompt(product),
        "published": False, "instagram_media_id": None,
    }

    if args.publish:
        if not (os.getenv("META_ACCESS_TOKEN") and os.getenv("IG_USER_ID")):
            print("ERROR: set META_ACCESS_TOKEN and IG_USER_ID to publish.", file=sys.stderr)
            sys.exit(2)
        if not args.image_url:
            print("ERROR: --image-url (public Cloudinary/ImgBB URL) is required; "
                  "Instagram cannot fetch local files.", file=sys.stderr)
            sys.exit(2)
        post["instagram_media_id"] = publish_instagram(args.image_url, caption)
        post["published"] = True

    post_path = os.path.join(OUT, f"{stamp}-{product['id']}.json")
    with open(post_path, "w") as f:
        json.dump(post, f, indent=2, ensure_ascii=False)
    with open(os.path.join(OUT, f"{stamp}-{product['id']}-caption.txt"), "w") as f:
        f.write(caption + "\n")

    print(f"Product : {product['name']} (₹{product['price']:,})")
    print(f"Caption : {caption_source}")
    print(f"Image   : {image_path} [{image_source}]")
    print(f"Post    : {post_path}")
    print(f"Published to Instagram: {post['published']}")
    print("\n--- Caption ---\n" + caption)

if __name__ == "__main__":
    main()
