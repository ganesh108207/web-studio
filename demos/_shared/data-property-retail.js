window.DEMOS = window.DEMOS || {};

DEMOS.realestate = {
  name: "Aurelia Estates", tagline: "Homes and plots", fonts: ["Playfair Display", "Inter"],
  c: ["#ffffff", "#f5f3ee", "#122a3f", "#5c6b79", "#15436a", "#b8934a"], r: [8, 6], head: "solid",
  action: ["Site visit", "Site Visit"], address: "Financial District, Gachibowli, Hyderabad", hours: "Daily 10 am – 7 pm",
  foot: "Verified homes and plots with clear paperwork and honest timelines.",
  hero: { type: "cover", img: 0, kicker: "Hyderabad West", title: "Find the home you keep thinking about", sub: "Villas, apartments and plots with documents checked before we list them.", cta: ["View properties", "Properties"], cta2: ["Book a site visit", "Site Visit"], facts: [["18", "Projects"], ["950+", "Families"], ["12", "Years"]] },
  b: {
    list: { t: "cards", k: "Listings", h: "Available now", p: "Filter by type.", filter: true, cta: ["Visit", "Site Visit"], items: [["Lakeview Villa", "4 BHK · 3,200 sq.ft · Kokapet", "₹3.4 Cr", 0, "Villa"], ["Orchid Heights", "3 BHK · 1,850 sq.ft · Narsingi", "₹1.6 Cr", 2, "Apartment"], ["Cedar House", "3 BHK independent · Tellapur", "₹2.1 Cr", 3, "Villa"], ["Palm Residency", "2 BHK · 1,240 sq.ft · Manikonda", "₹86 L", 4, "Apartment"], ["Sunfield Plots", "200 sq.yd gated layout · Shankarpally", "₹48 L", 6, "Plot"], ["Skyline One", "3 BHK · 2,100 sq.ft · Gachibowli", "₹2.4 Cr", 7, "Apartment"]] },
    why: { t: "features", k: "Why Aurelia", h: "Buying should feel clear", items: [["Verified titles", "Legal check before listing."], ["No hidden charges", "Full cost sheet on day one."], ["Loan support", "Help with documents and banks."], ["After handover", "A real person for snags and queries."]] },
    inside: { t: "intro", img: 1, k: "Inside", h: "Light-filled homes, planned for families", text: ["Cross ventilation, usable balconies and storage where you actually need it."], points: ["Vaastu-aware layouts", "EV charging points", "Rainwater harvesting"], cta: ["Book a site visit", "Site Visit"] },
    gallery: { t: "gallery", k: "Gallery", h: "Walk through", imgs: [[5, "Master bedroom"], [1, "Living room"], [6, "Double height"], [0, "Pool deck"], [2, "Tower view"], [3, "Facade"]] },
    stats: { t: "stats", items: [["18", "Projects delivered"], ["950", "Happy families"], ["22", "Lakh sq.ft built"]] },
    emi: { t: "emi", k: "Plan", h: "EMI calculator", amount: [1000000, 30000000, 7500000, 100000], years: 30 },
    quotes: { t: "quotes", k: "Owners", h: "From our residents", items: [["They showed us the documents before we even asked.", "Sandeep & Ritu", "Orchid Heights"], ["Handover happened in the month they promised.", "Mahesh Babu", "Cedar House"], ["Clear cost sheet, no surprise at registration.", "Fatima Z", "Sunfield Plots"]] },
    visit: { t: "form", k: "Site visit", h: "See it in person", p: "Free pickup within 15 km.", fields: ["Property:select:Lakeview Villa/Orchid Heights/Cedar House/Palm Residency/Sunfield Plots/Skyline One", "Visit date:date", "Budget:select:Under 75 L/75 L to 1.5 Cr/1.5 to 3 Cr/Above 3 Cr"], submit: "Book site visit", done: "Thank you. In the live site a property advisor calls you." },
    contact: { t: "contact", k: "Office", h: "Talk to an advisor" }
  },
  pages: [["Home", ["list", "why", "inside", "stats", "quotes"]], ["Properties", ["list", "emi"]], ["Gallery", ["gallery", "inside"]], ["Site Visit", ["visit", "contact"]]]
};

DEMOS.construction = {
  name: "Stonebridge", tagline: "Builders and contractors", fonts: ["Oswald", "Work Sans"],
  c: ["#f8f7f3", "#eeece4", "#1d2127", "#60656c", "#e0a012", "#2b5c8a"], r: [3, 3], head: "bar", look: "caps",
  action: ["Free estimate", "Estimate"], address: "Old Mahabalipuram Road, Chennai", hours: "Mon – Sat 9 am – 6 pm",
  foot: "Homes and commercial buildings delivered with written schedules and weekly site photos.",
  hero: { type: "bold", img: 1, kicker: "Residential · Commercial · Renovation", title: "Built to stay standing", sub: "Fixed stages, written specifications and a site engineer you can call.", cta: ["Get an estimate", "Estimate"], cta2: ["Our projects", "Projects"] },
  b: {
    stats: { t: "stats", items: [["140", "Projects completed"], ["18", "Years on site"], ["32", "Engineers"], ["10", "Year structure warranty"]] },
    services: { t: "cards", k: "Services", h: "What we build", cta: ["Estimate", "Estimate"], items: [["Independent Homes", "Design to handover, including approvals.", "Turnkey", 7], ["Commercial Buildings", "Offices, showrooms and warehouses.", "Design-build", 6], ["Renovation", "Extensions, waterproofing and retrofits.", "Any size", 2]] },
    process: { t: "features", k: "Process", h: "Four stages, no guesswork", items: [["Plan", "Site study, drawings and a bill of quantities."], ["Approve", "Permits and a signed stage schedule."], ["Build", "Weekly photos and material test reports."], ["Handover", "Snag list closed before final payment."]] },
    projects: { t: "cards", v: "over", k: "Projects", h: "Recent work", filter: true, items: [["Verandah Apartments", "24 units, 18 months.", "Adyar", 3, "Residential"], ["Harbour Offices", "Five floors with basement parking.", "Guindy", 4, "Commercial"], ["Teak House", "Independent home on a tight plot.", "Velachery", 7, "Residential"], ["Logistics Hub", "Pre-engineered warehouse.", "Sriperumbudur", 5, "Commercial"], ["Core & Shell Tower", "Structure package.", "OMR", 0, "Commercial"], ["Twin Block Homes", "Two villas, shared court.", "Porur", 6, "Residential"]] },
    company: { t: "intro", img: 1, k: "Company", h: "Engineers who stay on site", text: ["We take fewer projects than we could, so each one has a full-time engineer."], points: ["Branded cement and steel only", "Third-party concrete testing", "Safety gear for every worker"] },
    estimate: { t: "estimate", k: "Cost estimator", h: "A ballpark in seconds", note: "Sample rates for demonstration. A real quote follows a site visit.", qtyLabel: "Built-up area (sq.ft)", qty: [600, 10000, 1800, 100], optLabel: "Finish level", options: [["Standard", 1900], ["Premium", 2400], ["Luxury", 3200]], resultLabel: "Approximate construction cost" },
    quotes: { t: "quotes", k: "Clients", h: "After the keys", items: [["Weekly photos meant we never had to chase anyone.", "Ramesh Iyer", "Home owner"], ["Finished within the schedule we signed.", "Nandini Shah", "Showroom"], ["The seepage problem has not returned in three monsoons.", "George Mathew", "Renovation"]] },
    form: { t: "form", k: "Free estimate", h: "Tell us about your site", fields: ["Project type:select:New home/Commercial/Renovation", "Plot size in sq.ft:number", "Location", "Details:area"], submit: "Request estimate", done: "Thank you. In the live site an engineer contacts you." },
    contact: { t: "contact", k: "Office", h: "Visit us" }
  },
  pages: [["Home", ["stats", "services", "process", "projects", "quotes"]], ["Projects", ["projects", "stats"]], ["About", ["company", "process"]], ["Estimate", ["estimate", "form", "contact"]]]
};

DEMOS.interior = {
  name: "Studio Arvi", tagline: "Interior architecture", fonts: ["Fraunces", "Work Sans"],
  c: ["#f6f2ec", "#ece5da", "#2a231e", "#776b61", "#7a5a43", "#5d7265"], r: [2, 2], head: "bar", look: "airy",
  action: ["Consultation", "Consultation"], address: "Lavelle Road, Bengaluru", hours: "Mon – Sat 10 am – 7 pm",
  foot: "Homes and workplaces designed around the way you actually live.",
  hero: { type: "editorial", img: 0, kicker: "Residential and workplace design", title: "Rooms that feel like you", sub: "We design, detail and deliver, with one team from the first sketch to the last cushion.", cta: ["Book a consultation", "Consultation"], cta2: ["View work", "Portfolio"] },
  b: {
    work: { t: "cards", v: "bare", k: "Selected work", h: "Recent homes", filter: true, items: [["The Loft Residence", "Open living and dining for a family of four.", "Whitefield", 0, "Living"], ["Maple Kitchen", "Bay window, stone counters.", "HSR Layout", 2, "Kitchen"], ["Heritage Lounge", "Dark walls and collected art.", "Basavanagudi", 3, "Living"], ["Warm Wood Suite", "A calm bedroom in oak.", "Hebbal", 4, "Bedroom"], ["Studio Loft", "Concrete, timber and daylight.", "Indiranagar", 5, "Bedroom"], ["Gathering Table", "A dining room that seats ten.", "Jayanagar", 1, "Kitchen"]] },
    studio: { t: "intro", img: 6, k: "The studio", h: "Small team, close attention", text: ["We take on a few projects at a time and draw every junction before it is built."], points: ["3D views before execution", "Itemised quotation", "45 to 90 day delivery"] },
    services: { t: "features", k: "Services", h: "How we help", items: [["Full homes", "Planning, joinery, lighting and styling."], ["Modular kitchens", "Built around how you cook."], ["Workplaces", "Offices people like coming to."], ["Styling", "Art, textiles and the final layer."]] },
    cost: { t: "estimate", k: "Budget", h: "What might it cost?", note: "Sample rates for demonstration only.", qtyLabel: "Carpet area (sq.ft)", qty: [300, 5000, 1200, 50], optLabel: "Design level", options: [["Essential", 1200], ["Premium", 1900], ["Signature", 2800]], resultLabel: "Indicative interior budget" },
    gallery: { t: "gallery", k: "Details", h: "Up close", imgs: [[7, "White lounge"], [2, "Kitchen light"], [3, "Collected wall"], [4, "Oak bedroom"], [1, "Dining"], [6, "Study nook"]] },
    quotes: { t: "quotes", k: "Clients", h: "Living in it", items: [["Our home finally feels calm, and nothing is just for show.", "Aparna & Vivek", "3 BHK"], ["The kitchen works exactly the way I cook.", "Shalini G", "Kitchen"], ["They stuck to the quotation. That was rare.", "Nikhil Jain", "Office"]] },
    form: { t: "form", k: "Consultation", h: "Start with a conversation", p: "The first meeting is free.", fields: ["Property type:select:Apartment/Villa/Office/Retail", "Budget:select:Under 8 L/8 to 15 L/15 to 30 L/Above 30 L", "Preferred date:date", "About your space:area"], submit: "Request consultation", done: "Thank you. In the live site the studio writes back." },
    contact: { t: "contact", k: "Studio", h: "Come see samples" }
  },
  pages: [["Home", ["studio", "work", "services", "quotes"]], ["Portfolio", ["work", "gallery"]], ["Services", ["services", "cost"]], ["Consultation", ["form", "contact"]]]
};

DEMOS.ecommerce = {
  name: "Kora Store", tagline: "Everyday gear", fonts: ["Space Grotesk", "Inter"],
  c: ["#ffffff", "#f4f4f6", "#14151a", "#666a75", "#3f37c9", "#f59e0b"], r: [14, 10], head: "bar",
  action: ["Shop now", "Shop"], address: "Lower Parel, Mumbai", hours: "Orders ship Mon – Sat",
  foot: "Well-made bags, audio and accessories with easy returns.", cartName: "Cart", checkout: "Checkout",
  hero: { type: "product", img: 0, kicker: "New season", title: "Carry less. Carry better.", sub: "Tough daily packs and accessories, delivered across India.", cta: ["Shop the range", "Shop"], cta2: ["Why Kora", "About"] },
  b: {
    perks: { t: "ticker", items: [["Free", "shipping above ₹999"], ["7 day", "easy returns"], ["UPI", "cards and COD"], ["1 year", "warranty"]] },
    products: { t: "cards", cart: "Add to cart", filter: true, k: "Shop", h: "Trending now", items: [["Daypack 22L", "Water resistant, padded laptop sleeve.", 2499, 0, "Bags"], ["Heritage Rucksack", "Waxed canvas with leather straps.", 3899, 4, "Bags"], ["Studio Headphones", "Over-ear, 30 hour battery.", 4999, 2, "Audio"], ["Street Headphones", "Foldable and light.", 2799, 7, "Audio"], ["Classic Watch", "Slim dial, woven strap.", 3299, 1, "Accessories"], ["Clear Frame Shades", "UV400 lenses.", 1299, 5, "Accessories"], ["Aviator Blue", "Polarised mirror lenses.", 1899, 6, "Accessories"], ["Retro Camera", "35mm, manual focus.", 8499, 3, "Accessories"]] },
    why: { t: "features", k: "Why Kora", h: "Shopping without the headache", items: [["Secure payments", "UPI, cards, net banking and cash on delivery."], ["Tracked delivery", "Live updates on WhatsApp."], ["Easy returns", "Pickup from your door."], ["Real support", "A person replies, not a loop."]] },
    about: { t: "intro", img: 4, k: "About", h: "Fewer things, made properly", text: ["We test every bag on a month of commuting before it goes on sale."], points: ["Stitched stress points", "Spare parts available", "Plastic-light packing"] },
    quotes: { t: "quotes", k: "Reviews", h: "From buyers", items: [["Survived a full monsoon on the bike. Laptop stayed dry.", "Harsh V", "Daypack 22L"], ["Battery easily lasts my work week.", "Neelam R", "Studio Headphones"], ["Return pickup came the next day, no questions.", "Ajay P", "Watch"]] },
    faq: { t: "faq", k: "Help", h: "Good to know", items: [["When will my order arrive?", "Metro cities in 2 to 4 days, others in 4 to 7."], ["Is cash on delivery available?", "Yes, on most pin codes."], ["How do I track an order?", "Use the link sent to your phone."]] },
    contact: { t: "contact", k: "Support", h: "We are here" },
    banner: { t: "banner", img: 4, h: "End of season sale", p: "A sample banner showing how offers are announced.", cta: ["Shop offers", "Shop"] }
  },
  pages: [["Home", ["perks", "products", "banner", "why", "quotes"]], ["Shop", ["products", "faq"]], ["About", ["about", "why"]], ["Support", ["faq", "contact"]]]
};

DEMOS.fashion = {
  name: "AMARA", tagline: "Contemporary clothing", fonts: ["Cormorant Garamond", "Jost"],
  c: ["#f8f5f0", "#efe9e0", "#1d1b1a", "#726b65", "#1d1b1a", "#a8432f"], r: [0, 0], head: "center", look: "thin",
  action: ["Explore", "Collections"], address: "Khader Nawaz Khan Road, Chennai", hours: "Daily 11 am – 8:30 pm",
  foot: "Small-run collections and made-to-measure pieces in natural fabrics.", cartName: "Bag", checkout: "Checkout",
  hero: { type: "arch", img: 0, kicker: "Festive edit", title: "Quiet pieces, worn often", sub: "Hand-finished silhouettes in cotton, linen and silk blends.", cta: ["Shop the edit", "Collections"], cta2: ["Made to measure", "Tailoring"] },
  b: {
    edit: { t: "cards", v: "bare", cart: "Add to bag", filter: true, k: "New in", h: "The collection", items: [["Ivory Column Dress", "Handloom cotton.", 4200, 2, "Dresses"], ["Olive Military Jacket", "Structured linen blend.", 5600, 3, "Jackets"], ["Sea Breeze Gown", "Flowing and light.", 6800, 6, "Dresses"], ["Meadow Print Dress", "Soft floral viscose.", 2900, 7, "Dresses"], ["Terrace Coord", "Relaxed two-piece.", 3800, 5, "Coords"], ["Courtyard Slip", "Minimal evening piece.", 4500, 0, "Coords"]] },
    label: { t: "intro", img: 1, k: "The label", h: "Made in small runs", text: ["We cut fewer pieces so nothing ends up unworn, and every seam is checked by hand."], points: ["Natural fabrics", "Local tailors, fair pay", "Free alterations within 15 days"] },
    look: { t: "gallery", k: "Lookbook", h: "Season in pictures", imgs: [[0, "Columns"], [2, "Cream layers"], [5, "Old town"], [6, "By the sea"], [3, "Olive"], [8, "At the atelier"], [4, "The store"]] },
    tailor: { t: "form", k: "Tailoring", h: "Made to your measure", p: "Book a fitting at the store or on video call.", points: ["Occasion wear", "2 to 3 week delivery", "One free refit"], fields: ["Outfit:select:Dress/Jacket/Coord set/Bridal", "Fitting date:date", "Occasion", "Notes:area"], submit: "Book fitting", done: "Thank you. In the live site our stylist confirms." },
    quotes: { t: "quotes", k: "Worn by", h: "Styled by you", items: [["The fit is perfect and it survived many washes.", "Sanjana R", "Meadow Dress"], ["Got compliments the whole evening.", "Leela M", "Sea Breeze Gown"], ["Tailoring was patient and precise.", "Nazia H", "Made to measure"]] },
    contact: { t: "contact", k: "Boutique", h: "Try it on" },
    banner: { t: "banner", img: 4, h: "Private styling hour", p: "Book the store for you and your friends.", cta: ["Book a fitting", "Tailoring"] }
  },
  pages: [["Home", ["edit", "label", "look", "quotes", "banner"]], ["Collections", ["edit"]], ["Lookbook", ["look", "label"]], ["Tailoring", ["tailor", "contact"]]]
};

DEMOS.jewellery = {
  name: "Swarnika", tagline: "Fine jewellers", fonts: ["Cormorant Garamond", "Jost"],
  c: ["#fdfaf4", "#f5eee0", "#3a1a20", "#83696d", "#6e1f2c", "#b8903f"], r: [2, 2], head: "center",
  action: ["Book a visit", "Visit"], address: "MG Road, Vijayawada", hours: "Mon – Sat 10:30 am – 8:30 pm",
  foot: "Hallmarked gold and certified diamonds, with transparent making charges.",
  hero: { type: "cover", img: 0, kicker: "Since 1987 · Vijayawada", title: "Made to be handed down", sub: "Bridal sets and everyday gold, crafted by families who have done this for generations.", cta: ["View collections", "Collections"], cta2: ["Book a visit", "Visit"] },
  b: {
    rate: { t: "ticker", items: [["Gold 22K", "sample rate per gram"], ["Gold 24K", "sample rate per gram"], ["Silver", "sample rate per gram"], ["BIS", "hallmarked jewellery"]] },
    coll: { t: "cards", v: "bare", k: "Collections", h: "Pieces for every chapter", cta: ["Enquire", "Visit"], items: [["Solitaires", "Certified stones in classic settings.", "Price on request", 2], ["Wedding Bands", "Matched pairs in gold and platinum.", "From ₹28,000", 3], ["Everyday Gold", "Light rings and stackables.", "From ₹9,500", 5], ["Pendants", "Fine chains with colour stones.", "From ₹14,000", 6]] },
    craft: { t: "intro", img: 1, k: "Craft", h: "Every link checked by hand", text: ["Our goldsmiths work in-house, so resizing and repair never leave the showroom."], points: ["BIS hallmark on every gold piece", "Diamond certificates", "Lifetime cleaning and buyback"] },
    trust: { t: "features", k: "Our promise", h: "Trust, in writing", items: [["Clear bill", "Weight, purity, making charge and tax shown separately."], ["Exchange", "Old gold valued in front of you."], ["Buyback", "Written policy on every invoice."], ["Video shopping", "See pieces live from home."]] },
    gallery: { t: "gallery", k: "Showcase", h: "From the trays", imgs: [[4, "Band collection"], [8, "Solitaire pair"], [7, "Worn every day"], [5, "Gold bands"], [2, "Solitaire"], [3, "Platinum pair"]] },
    quotes: { t: "quotes", k: "Families", h: "Across generations", items: [["My mother bought her wedding set here. So did I.", "Sravani K", "Bridal"], ["The bill explained every rupee.", "Venkat R", "Gold purchase"], ["Resized my ring the same afternoon.", "Padma L", "Service"]] },
    visit: { t: "form", k: "Showroom visit", h: "Book a private viewing", p: "We keep your preferred pieces ready.", fields: ["Collection:select:Bridal/Solitaires/Wedding bands/Everyday gold", "Date:date", "Visit type:select:In store/Video call"], submit: "Book viewing", done: "Thank you. In the live site the showroom confirms." },
    contact: { t: "contact", k: "Showroom", h: "Visit Swarnika" }
  },
  pages: [["Home", ["rate", "coll", "craft", "trust", "gallery", "quotes"]], ["Collections", ["coll", "gallery"]], ["About", ["craft", "trust"]], ["Visit", ["visit", "contact"]]]
};

DEMOS.automobile = {
  name: "Velocity Motors", tagline: "Sales and service", fonts: ["Space Grotesk", "Inter"],
  c: ["#f5f6f8", "#e9ebef", "#101216", "#5d636e", "#d5121e", "#3b4252"], r: [6, 4], head: "solid",
  action: ["Test drive", "Test Drive"], address: "NH Bypass, Edappally, Kochi", hours: "Mon – Sun 9 am – 7 pm",
  foot: "Certified pre-owned cars and a workshop that shows you the old parts.",
  hero: { type: "cover", img: 0, kicker: "Certified pre-owned · Kochi", title: "Drive something you love", sub: "Inspected cars, transparent history and finance in one visit.", cta: ["See the cars", "Cars"], cta2: ["Book service", "Service"] },
  b: {
    cars: { t: "cards", filter: true, k: "Inventory", h: "Ready to drive", cta: ["Test drive", "Test Drive"], items: [["Grand Cabriolet", "2022 · 18,000 km · Petrol automatic", "₹42 L", 0, "Sports"], ["Aero Coupe", "2021 · 22,000 km · Petrol", "₹58 L", 2, "Sports"], ["City SUV", "2023 · 9,000 km · Diesel", "₹14.5 L", 3, "SUV"], ["Trail 4x4", "2020 · 41,000 km · Diesel", "₹19 L", 4, "SUV"]] },
    checks: { t: "features", k: "Every car", h: "Checked before it is listed", items: [["150-point check", "Engine, brakes, body and electronics."], ["Clean papers", "RC and loan history verified."], ["Warranty", "Six months on engine and gearbox."], ["Exchange", "Fair valuation for your old car."]] },
    service: { t: "table", k: "Workshop", h: "Service menu", cols: ["Service", "Includes", "Time", "From"], rows: [["General service", "Oil, filters, 30-point check", "Same day", "₹3,200"], ["AC service", "Gas, filter, leak test", "3 hours", "₹1,800"], ["Wheel care", "Alignment and balancing", "1 hour", "₹900"], ["Dent & paint", "Panel repair and colour match", "2 to 4 days", "₹2,500"]], note: "Sample prices for demonstration." },
    workshop: { t: "intro", img: 1, k: "Service", h: "A workshop you can watch", text: ["Sit in the lounge and see your car on the lift. Nothing is replaced without your approval."], points: ["Genuine parts", "Pickup and drop", "Digital service history"] },
    emi: { t: "emi", k: "Finance", h: "Work out your EMI", amount: [200000, 6000000, 900000, 50000], years: 7 },
    gallery: { t: "gallery", k: "Showroom", h: "Details that matter", imgs: [[5, "Cabin"], [2, "Alloys"], [6, "Under the hood"], [7, "Behind the wheel"], [0, "Open top"], [4, "Off road"]] },
    quotes: { t: "quotes", k: "Owners", h: "On the road", items: [["The car was exactly as described. No surprises.", "Anoop J", "City SUV"], ["They sent photos of the worn parts before replacing.", "Lina Thomas", "Service"], ["Loan and transfer done without running around.", "Faisal K", "Finance"]] },
    drive: { t: "form", k: "Test drive", h: "Take it around the block", p: "Bring your driving licence.", fields: ["Car:select:Grand Cabriolet/Aero Coupe/City SUV/Trail 4x4", "Date:date", "Time:select:Morning/Afternoon/Evening"], submit: "Book test drive", done: "Thank you. In the live site a sales advisor confirms." },
    book: { t: "form", k: "Service booking", h: "Book your service", fields: ["Vehicle model", "Service:select:General service/AC service/Wheel care/Dent and paint", "Date:date", "Pickup needed:select:No/Yes"], submit: "Book service", done: "Thank you. In the live site the workshop confirms your slot." },
    contact: { t: "contact", k: "Showroom", h: "Drop in" }
  },
  pages: [["Home", ["cars", "checks", "workshop", "quotes"]], ["Cars", ["cars", "emi"]], ["Service", ["service", "book", "workshop"]], ["Test Drive", ["drive", "gallery", "contact"]]]
};
