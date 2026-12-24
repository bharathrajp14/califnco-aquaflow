#!/usr/bin/env python3
"""Generate the product catalog data + matching SVG product visuals.

One source of truth: PRODUCTS below -> src/data/products.js,
public/images/<id>.svg (visual shape + label match the product name),
and ../automation/products.json for the daily-post automation.
Run: python3 scripts/generate_images.py
"""
import json, html, os

ROOT = os.path.join(os.path.dirname(__file__), "..")

# (name, category, price_inr, rating, badge, blurb)
PRODUCTS = [
    # Purifiers (14)
    ("AquaFlow Pure RO+UV 10L Wall Purifier", "Purifiers", 12999, 4.6, "Bestseller", "7-stage RO+UV+UF with 10L tank and TDS controller."),
    ("AquaFlow Pure RO+UV 8L Compact Purifier", "Purifiers", 10499, 4.5, "", "Compact 8L RO+UV purifier for small kitchens."),
    ("AquaFlow Alkaline RO 12L Purifier", "Purifiers", 15999, 4.7, "Premium", "Alkaline + copper infusion, 12L storage, smart LED alerts."),
    ("AquaFlow Copper RO+UV 10L Purifier", "Purifiers", 14499, 4.6, "", "Copper-charged RO+UV purification with mineral guard."),
    ("AquaFlow UV+UF 7L Non-Electric Purifier", "Purifiers", 5499, 4.3, "Value", "Gravity UV+UF purifier, works without electricity."),
    ("AquaFlow RO 15L Commercial Purifier", "Purifiers", 21999, 4.7, "Commercial", "15L high-flow RO for offices and small shops."),
    ("AquaFlow RO 25L Commercial Purifier", "Purifiers", 28999, 4.8, "Commercial", "25 LPH commercial RO with stainless frame."),
    ("AquaFlow RO 50 LPH Plant Purifier", "Purifiers", 44999, 4.8, "Commercial", "50 LPH plant for clinics, hostels and canteens."),
    ("AquaFlow Under-Sink RO 8L Purifier", "Purifiers", 11999, 4.5, "", "Hidden under-sink RO with designer faucet."),
    ("AquaFlow Hot & Cold RO 10L Purifier", "Purifiers", 18999, 4.6, "New", "Hot, cold and ambient water from one RO unit."),
    ("AquaFlow Smart WiFi RO 10L Purifier", "Purifiers", 19999, 4.6, "Smart", "App alerts for filter life and tank level."),
    ("AquaFlow Borewell RO 10L Purifier", "Purifiers", 13499, 4.5, "", "High-TDS borewell water specialist, 10L tank."),
    ("AquaFlow Countertop RO 6L Purifier", "Purifiers", 8999, 4.4, "", "No-install countertop RO for rented homes."),
    ("AquaFlow Travel UV Bottle Purifier 750ml", "Purifiers", 1499, 4.2, "Portable", "UV-C self-cleaning bottle for travel and gym."),
    # Dispensers (8)
    ("AquaFlow Hot & Cold Water Dispenser", "Dispensers", 8499, 4.5, "Bestseller", "20L jar dispenser with hot, cold and normal taps."),
    ("AquaFlow Normal & Cold Water Dispenser", "Dispensers", 6499, 4.4, "", "Energy-saving cold and normal dispenser."),
    ("AquaFlow Tabletop Water Dispenser", "Dispensers", 3999, 4.3, "", "Compact tabletop dispenser for desks and cabins."),
    ("AquaFlow Bottom-Load Dispenser", "Dispensers", 11499, 4.6, "Premium", "No lifting — bottom-load jar with child lock."),
    ("AquaFlow Stainless Steel Dispenser 20L", "Dispensers", 9999, 4.6, "", "SS body dispenser built for heavy office use."),
    ("AquaFlow RO Dispenser with Storage 20L", "Dispensers", 16999, 4.7, "", "Inbuilt RO + 20L chilled storage dispenser."),
    ("AquaFlow Electric Jar Pump Dispenser", "Dispensers", 899, 4.2, "Value", "USB rechargeable pump for 20L jars."),
    ("AquaFlow Manual Jar Pump Dispenser", "Dispensers", 449, 4.1, "", "Hand-press pump, no battery needed."),
    # Pumps (8)
    ("AquaFlow RO Booster Pump 100 GPD", "Pumps", 1899, 4.5, "Bestseller", "100 GPD diaphragm booster pump for home RO."),
    ("AquaFlow RO Booster Pump 75 GPD", "Pumps", 1599, 4.4, "", "75 GPD quiet booster pump with fittings."),
    ("AquaFlow RO Booster Pump 150 GPD", "Pumps", 2499, 4.6, "", "150 GPD pump for commercial RO units."),
    ("AquaFlow Pressure Pump 0.5 HP", "Pumps", 5499, 4.5, "", "Automatic pressure booster for low tap pressure."),
    ("AquaFlow Pressure Pump 1 HP", "Pumps", 7999, 4.6, "", "1 HP pressure pump for multi-floor homes."),
    ("AquaFlow Submersible Pump 0.5 HP", "Pumps", 6999, 4.4, "", "Borewell submersible pump, copper winding."),
    ("AquaFlow Self-Priming Pump 0.5 HP", "Pumps", 4999, 4.4, "", "Self-priming monoblock for sump to tank."),
    ("AquaFlow Mini DC Pump 12V", "Pumps", 999, 4.2, "", "12V DC pump for dispensers and DIY setups."),
    # Filters (12)
    ("AquaFlow RO Membrane 80 GPD", "Filters", 1299, 4.6, "Bestseller", "80 GPD thin-film RO membrane, high rejection."),
    ("AquaFlow RO Membrane 100 GPD", "Filters", 1499, 4.6, "", "100 GPD membrane for faster purification."),
    ("AquaFlow Sediment Filter 10 Inch", "Filters", 349, 4.5, "", "5-micron spun sediment cartridge, 10 inch."),
    ("AquaFlow Carbon Block Filter 10 Inch", "Filters", 449, 4.5, "", "Activated carbon block for chlorine and odour."),
    ("AquaFlow Pre-Carbon Filter Cartridge", "Filters", 399, 4.4, "", "Granular pre-carbon cartridge for RO systems."),
    ("AquaFlow Post-Carbon Inline Filter", "Filters", 499, 4.5, "", "Inline post-carbon for taste polishing."),
    ("AquaFlow UV Lamp 11W with Quartz Sleeve", "Filters", 899, 4.4, "", "11W UV lamp + quartz glass sleeve combo."),
    ("AquaFlow UF Membrane Filter", "Filters", 699, 4.4, "", "Ultra-filtration membrane, bacteria removal."),
    ("AquaFlow Alkaline Filter Cartridge", "Filters", 799, 4.5, "", "Alkaline mineral cartridge, pH boost."),
    ("AquaFlow Copper Filter Cartridge", "Filters", 849, 4.5, "", "Copper infusion cartridge for RO outlet."),
    ("AquaFlow Annual Filter Kit (4 Stage)", "Filters", 1999, 4.7, "Kit", "Sediment + carbon + membrane + post-carbon kit."),
    ("AquaFlow Shower Filter for Hard Water", "Filters", 1199, 4.3, "", "15-stage shower filter for hair and skin."),
    # Spares (12)
    ("AquaFlow RO Faucet Tap Chrome", "Spares", 599, 4.4, "", "Chrome gooseneck faucet for RO purifiers."),
    ("AquaFlow Solenoid Valve 24V", "Spares", 549, 4.4, "", "24V inlet solenoid valve for RO systems."),
    ("AquaFlow SMPS Adapter 24V 1.5A", "Spares", 649, 4.5, "", "24V SMPS power adapter for RO purifiers."),
    ("AquaFlow Float Valve for RO Tank", "Spares", 299, 4.3, "", "Auto cut-off float valve, food-grade plastic."),
    ("AquaFlow Storage Tank 10L Food Grade", "Spares", 1299, 4.5, "", "10L pressurised food-grade storage tank."),
    ("AquaFlow 1/4 Inch Pipe 10 Metres", "Spares", 349, 4.4, "", "Food-grade 1/4 inch RO pipe, 10 metre roll."),
    ("AquaFlow Elbow Connector Pack of 10", "Spares", 249, 4.3, "", "Quick-fit elbow connectors, pack of 10."),
    ("AquaFlow Membrane Housing with Wrench", "Spares", 499, 4.4, "", "RO membrane housing + spanner wrench."),
    ("AquaFlow Pre-Filter Housing 10 Inch", "Spares", 699, 4.5, "", "Transparent pre-filter housing with bracket."),
    ("AquaFlow TDS Meter Digital", "Spares", 449, 4.4, "", "Digital TDS meter for water quality checks."),
    ("AquaFlow Pressure Gauge 0-150 PSI", "Spares", 399, 4.3, "", "Panel pressure gauge for RO plants."),
    ("AquaFlow Service Tool Kit 12-in-1", "Spares", 999, 4.6, "Kit", "Complete RO service and installation tool kit."),
]

PALETTES = {
    "Purifiers": ("#0e7490", "#22d3ee", "#ecfeff"),
    "Dispensers": ("#1d4ed8", "#60a5fa", "#eff6ff"),
    "Pumps": ("#b45309", "#f59e0b", "#fffbeb"),
    "Filters": ("#047857", "#34d399", "#ecfdf5"),
    "Spares": ("#6d28d9", "#a78bfa", "#f5f3ff"),
}

def slug(i, cat):
    return f"{cat[:-1].lower()}-{i:02d}"

def shape(cat, main, accent):
    if cat == "Purifiers":
        return f'''<rect x="235" y="90" width="170" height="330" rx="42" fill="#ffffff" stroke="{main}" stroke-width="8"/>
        <rect x="262" y="150" width="116" height="180" rx="26" fill="{accent}" opacity="0.55"/>
        <path d="M262 250 Q320 215 378 250 L378 330 L262 330 Z" fill="{main}" opacity="0.75"/>
        <circle cx="320" cy="122" r="13" fill="{main}"/><rect x="300" y="420" width="40" height="34" rx="8" fill="{main}"/>
        <path d="M320 454 q-16 26 0 40 q16 -14 0 -40" fill="{accent}"/>'''
    if cat == "Dispensers":
        return f'''<rect x="250" y="70" width="140" height="110" rx="34" fill="{accent}" opacity="0.6" stroke="{main}" stroke-width="7"/>
        <rect x="228" y="180" width="184" height="260" rx="30" fill="#ffffff" stroke="{main}" stroke-width="8"/>
        <rect x="258" y="235" width="46" height="58" rx="10" fill="#ef4444"/><rect x="336" y="235" width="46" height="58" rx="10" fill="{main}"/>
        <rect x="262" y="330" width="116" height="16" rx="8" fill="{accent}"/><rect x="282" y="440" width="76" height="18" rx="9" fill="{main}"/>'''
    if cat == "Pumps":
        return f'''<circle cx="300" cy="285" r="105" fill="#ffffff" stroke="{main}" stroke-width="9"/>
        <circle cx="300" cy="285" r="58" fill="{accent}" opacity="0.65"/><circle cx="300" cy="285" r="20" fill="{main}"/>
        <g stroke="{main}" stroke-width="13" stroke-linecap="round"><path d="M300 205 V240"/><path d="M300 330 V365"/><path d="M220 285 H255"/><path d="M345 285 H380"/><path d="M244 229 L268 253"/><path d="M332 317 L356 341"/><path d="M356 229 L332 253"/><path d="M268 317 L244 341"/></g>
        <rect x="392" y="140" width="52" height="150" rx="18" fill="{main}"/><rect x="205" y="405" width="190" height="34" rx="14" fill="{main}"/>'''
    if cat == "Filters":
        return f'''<rect x="258" y="95" width="124" height="350" rx="58" fill="#ffffff" stroke="{main}" stroke-width="8"/>
        <rect x="258" y="95" width="124" height="70" rx="35" fill="{main}"/>
        <g stroke="{accent}" stroke-width="10" opacity="0.8"><path d="M282 205 V405"/><path d="M320 205 V420"/><path d="M358 205 V405"/></g>
        <path d="M258 300 Q320 268 382 300 L382 445 L258 445 Z" fill="{accent}" opacity="0.4"/>
        <rect x="302" y="55" width="36" height="48" rx="10" fill="{main}"/>'''
    return f'''<circle cx="320" cy="270" r="118" fill="#ffffff" stroke="{main}" stroke-width="8"/>
    <path d="M320 185 a85 85 0 1 0 85 85" fill="none" stroke="{accent}" stroke-width="30" stroke-linecap="round"/>
    <circle cx="320" cy="270" r="34" fill="{main}"/>
    <g fill="{main}"><circle cx="320" cy="205" r="11"/><circle cx="376" cy="238" r="11"/><circle cx="376" cy="302" r="11"/><circle cx="320" cy="335" r="11"/><circle cx="264" cy="302" r="11"/><circle cx="264" cy="238" r="11"/></g>
    <rect x="238" y="425" width="164" height="30" rx="15" fill="{accent}"/>'''

def wrap(name, width=26):
    words, lines, cur = name.split(), [], ""
    for w in words:
        if len(cur) + len(w) + 1 > width and cur:
            lines.append(cur); cur = w
        else:
            cur = f"{cur} {w}".strip()
    if cur: lines.append(cur)
    return lines[:3]

def main():
    counters, products = {}, []
    for name, cat, price, rating, badge, blurb in PRODUCTS:
        counters[cat] = counters.get(cat, 0) + 1
        pid = slug(counters[cat], cat)
        wholesale = round(price * 0.72 / 10) * 10 - 1
        products.append({
            "id": pid, "name": name, "category": cat, "price": price,
            "wholesalePrice": wholesale, "mrp": round(price * 1.35 / 10) * 10,
            "rating": rating, "badge": badge, "blurb": blurb,
            "image": f"/images/{pid}.svg", "stock": 40 + (len(products) * 7) % 160,
            "warranty": "1 year warranty" if cat in ("Purifiers", "Dispensers", "Pumps") else "Genuine spare part",
        })
        main_c, accent, bg = PALETTES[cat]
        lines = wrap(name)
        text = "".join(
            f'<text x="320" y="{540 + i * 34}" text-anchor="middle" font-family="Arial, sans-serif" '
            f'font-size="27" font-weight="700" fill="#0f172a">{html.escape(line)}</text>'
            for i, line in enumerate(lines))
        svg = f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640">
<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
<stop offset="0" stop-color="{bg}"/><stop offset="1" stop-color="{accent}" stop-opacity="0.35"/></linearGradient></defs>
<rect width="640" height="640" fill="url(#g)"/>
<circle cx="545" cy="95" r="70" fill="{accent}" opacity="0.25"/><circle cx="85" cy="470" r="55" fill="{accent}" opacity="0.2"/>
<rect x="36" y="34" width="190" height="42" rx="21" fill="{main_c}"/>
<text x="131" y="62" text-anchor="middle" font-family="Arial, sans-serif" font-size="21" font-weight="700" fill="#ffffff">{cat.upper()}</text>
{shape(cat, main_c, accent)}
{text}
</svg>'''
        with open(os.path.join(ROOT, "public", "images", f"{pid}.svg"), "w") as f:
            f.write(svg)

    js = "// Generated by scripts/generate_images.py — edit PRODUCTS there, then re-run.\n"
    js += "export const PRODUCTS = " + json.dumps(products, indent=2) + ";\n"
    js += "export const CATEGORIES = ['All', 'Purifiers', 'Dispensers', 'Pumps', 'Filters', 'Spares'];\n"
    with open(os.path.join(ROOT, "src", "data", "products.js"), "w") as f:
        f.write(js)
    auto = os.path.join(ROOT, "..", "automation", "products.json")
    with open(auto, "w") as f:
        json.dump(products, f, indent=2)
    print(f"{len(products)} products + images generated")

if __name__ == "__main__":
    main()
