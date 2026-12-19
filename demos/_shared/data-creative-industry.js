window.DEMOS = window.DEMOS || {};

DEMOS.travel = {
  name: "Wayfar Holidays", tagline: "Trips planned around you", fonts: ["Poppins", "Nunito"],
  c: ["#ffffff", "#eef8fb", "#0b2c37", "#55727c", "#0880a0", "#f97316"], r: [18, 99], head: "pill",
  action: ["Plan my trip", "Plan"], address: "Residency Road, Bengaluru", hours: "Mon – Sat 10 am – 7 pm",
  foot: "Family holidays, honeymoons and pilgrimages with one planner from start to finish.",
  hero: { type: "center", img: 0, kicker: "Beaches · Hills · Temples · Abroad", title: "Go somewhere that stays with you", sub: "Tell us your dates and pace. We handle the tickets, stays and drivers.", cta: ["Plan my trip", "Plan"], cta2: ["View packages", "Packages"] },
  b: {
    packs: { t: "cards", filter: true, k: "Packages", h: "Popular this season", p: "Per person, twin sharing. Sample prices.", cta: ["Enquire", "Plan"], items: [["Andaman Blue", "5 nights with island ferries.", 32500, 0, "Beach"], ["Kerala Backwaters", "4 nights including a houseboat.", 21900, 1, "Beach"], ["Goa Sunsets", "3 nights by the cove.", 12800, 2, "Beach"], ["Himalayan Lakes", "6 nights with a private driver.", 36500, 3, "Hills"], ["Meadow Trails", "5 nights of easy walks.", 27400, 4, "Hills"], ["Japan Temples", "7 nights with rail passes.", 165000, 5, "Abroad"]] },
    dest: { t: "gallery", k: "Destinations", h: "Where next?", imgs: [[0, "Island bays"], [3, "Mountain lakes"], [5, "Temple gardens"], [7, "Waterfalls"], [6, "Coastline"], [1, "Palm shores"]] },
    why: { t: "features", k: "Why Wayfar", h: "Holidays without homework", items: [["One planner", "The same person from quote to return."], ["Day-wise plan", "Timings, tickets and contacts on your phone."], ["No forced shopping", "Your time stays yours."], ["On-trip help", "Call us any hour while travelling."]] },
    days: { t: "table", k: "Sample itinerary", h: "Kerala in five days", cols: ["Day", "Where", "What"], rows: [["Day 1", "Kochi", "Arrival, fort walk and harbour sunset"], ["Day 2", "Munnar", "Tea estates and viewpoints"], ["Day 3", "Thekkady", "Spice garden and lake cruise"], ["Day 4", "Alleppey", "Houseboat overnight"], ["Day 5", "Kochi", "Breakfast and departure"]] },
    quotes: { t: "quotes", k: "Travellers", h: "Back home and happy", items: [["The driver, hotels and timings all worked. We just enjoyed.", "The Raghavan family", "Kerala"], ["They changed our plan the same day when it rained.", "Nitin & Asha", "Himalayan Lakes"], ["My parents felt looked after the whole way.", "Sunita Bose", "Japan"]] },
    faq: { t: "faq", k: "FAQs", h: "Before you book", items: [["Can the package be changed?", "Yes. Hotels, days and activities are all adjustable."], ["How much advance is needed?", "Usually 30% to confirm. Balance before travel."], ["Do you help with visas?", "We share the checklist and help file the application."]] },
    plan: { t: "form", k: "Trip planner", h: "Tell us the dream", p: "A sample itinerary arrives within a day.", fields: ["Destination:select:Andaman/Kerala/Goa/Himalayas/Japan/Not sure yet", "Travel date:date", "Travellers:select:1/2/3-4/5-8/9+", "What do you enjoy?:area"], submit: "Get my plan", done: "Thank you. In the live site your planner gets in touch." },
    contact: { t: "contact", k: "Office", h: "Talk over chai" },
    banner: { t: "banner", img: 2, h: "Honeymoon planning made gentle", p: "Private transfers, sea-view rooms and one candlelight dinner.", cta: ["Start planning", "Plan"] }
  },
  pages: [["Home", ["packs", "why", "dest", "quotes", "banner"]], ["Packages", ["packs", "days"]], ["Destinations", ["dest", "faq"]], ["Plan", ["plan", "contact"]]]
};

DEMOS.wedding = {
  name: "Saanjh Weddings", tagline: "Planning and decor", fonts: ["Playfair Display", "Lato"],
  c: ["#fffaf5", "#fbeee8", "#3a1d28", "#86646f", "#a63d5f", "#c9973f"], r: [6, 99], head: "center",
  action: ["Check date", "Enquire"], address: "Civil Lines, Udaipur", hours: "Mon – Sun 10 am – 7 pm",
  foot: "Weddings designed with feeling and run with a minute-by-minute plan.",
  hero: { type: "arch", img: 0, kicker: "Udaipur and beyond", title: "Your day, held with care", sub: "Planning, decor, food and coordination, so your family can be guests too.", cta: ["Check your date", "Enquire"], cta2: ["See weddings", "Gallery"] },
  b: {
    services: { t: "cards", v: "bare", k: "What we do", h: "Every detail, one team", items: [["Decor & Flowers", "Mandap, stage and table styling.", "", 1], ["Planning", "Vendors, timelines and guest care.", "", 4], ["Bridal Styling", "Bouquets, jewellery and coordination.", "", 6], ["Dining", "Menus and service for every function.", "", 2]] },
    moments: { t: "gallery", k: "Moments", h: "Recent celebrations", imgs: [[5, "By the lake"], [3, "Bridal bouquet"], [4, "The rings"], [1, "Floral table"], [7, "Hand in hand"], [0, "Garden portraits"]] },
    journey: { t: "features", k: "Journey", h: "From yes to vidaai", items: [["Listen", "Your story, families and budget."], ["Design", "Mood boards and a costed plan."], ["Prepare", "Vendors booked, rehearsals set."], ["Celebrate", "Our team runs the clock."]] },
    plans: { t: "plans", k: "Packages", h: "Choose your level of help", cta: ["Enquire", "Enquire"], items: [["Day Coordination", 75000, ["Run-of-show plan", "On-day team", "Vendor follow-up"]], ["Planning + Decor", 350000, ["Design and decor", "Vendor management", "Guest hospitality desk"], true], ["Destination", 800000, ["Venue scouting", "Travel and rooms", "All functions"]]] },
    quotes: { t: "quotes", k: "Couples", h: "Love notes", items: [["Our parents actually sat down and enjoyed the ceremony.", "Ishita & Karan", "Udaipur"], ["The flowers were exactly like the sketch.", "Megha & Sameer", "Jaipur"], ["It rained. We barely noticed, they moved everything in time.", "Tara & Dev", "Goa"]] },
    form: { t: "form", k: "Enquire", h: "Is your date free?", fields: ["Wedding date:date", "City", "Guests:select:Under 100/100 to 300/300 to 600/600+", "Your vision:area"], submit: "Check availability", done: "Congratulations. In the live site we reply about your date." },
    contact: { t: "contact", k: "Studio", h: "Meet over coffee" },
    banner: { t: "banner", img: 5, h: "Peak season dates fill early", p: "Tell us yours and we will hold a slot for a week.", cta: ["Check date", "Enquire"] }
  },
  pages: [["Home", ["services", "moments", "journey", "quotes", "banner"]], ["Gallery", ["moments"]], ["Packages", ["plans", "journey"]], ["Enquire", ["form", "contact"]]]
};

DEMOS.photography = {
  name: "Still & Light", tagline: "Photography studio", fonts: ["Fraunces", "Work Sans"],
  c: ["#111010", "#1a1918", "#efeae1", "#a39c91", "#d9a05b", "#c0532f"], r: [0, 0], head: "bar", look: "airy",
  action: ["Book a shoot", "Book"], address: "Fort Kochi, Kerala", hours: "By appointment",
  foot: "Weddings, portraits and quiet places, photographed honestly.",
  hero: { type: "editorial", img: 0, kicker: "Weddings · Portraits · Travel", title: "Frames that feel like memory", sub: "Natural light, little posing and prints that will still look right in twenty years.", cta: ["Book a shoot", "Book"], cta2: ["Portfolio", "Portfolio"] },
  b: {
    folio: { t: "gallery", k: "Portfolio", h: "Selected frames", imgs: [[3, "Portrait in monochrome"], [7, "Evening by the lake"], [2, "Family morning"], [8, "High country"], [4, "Close portrait"], [5, "The three friends"], [6, "Light painting"], [0, "Red on the flats"]] },
    shoots: { t: "cards", v: "over", k: "Sessions", h: "What we shoot", cta: ["Book", "Book"], items: [["Weddings", "Two photographers, full day.", "Story coverage", 7], ["Family & Portraits", "An easy hour outdoors or at home.", "Natural light", 2], ["Pets", "Patience and treats included.", "Studio or home", 5]] },
    about: { t: "intro", img: 1, k: "The photographer", h: "I wait for the real moment", text: ["The best picture usually happens just after people stop posing. My job is to be ready and unobtrusive."], points: ["Private online gallery", "High-resolution files", "Albums and fine-art prints"] },
    plans: { t: "plans", k: "Pricing", h: "Simple packages", cta: ["Book", "Book"], items: [["Portrait", 6000, ["1 hour", "25 edited photos"]], ["Half Day", 18000, ["4 hours", "120 edited photos", "Online gallery"], true], ["Wedding", 75000, ["Full day, two cameras", "500 edited photos", "Printed album"]]] },
    quotes: { t: "quotes", k: "Kind words", h: "After delivery", items: [["We cried looking at them, in the good way.", "Anjali & Robin", "Wedding"], ["My father is not a photo person. He framed one.", "Deepa V", "Family session"], ["Calm, punctual and brilliant with our dog.", "Sameer N", "Pet shoot"]] },
    form: { t: "form", k: "Booking", h: "Tell me about the day", fields: ["Shoot type:select:Wedding/Portrait/Family/Pet/Product", "Date:date", "Location", "Details:area"], submit: "Request booking", done: "Thank you. In the live site I reply with availability." },
    contact: { t: "contact", k: "Studio", h: "Say hello" }
  },
  pages: [["Home", ["folio", "about", "shoots", "quotes"]], ["Portfolio", ["folio"]], ["Pricing", ["plans", "shoots"]], ["Book", ["form", "contact"]]]
};

DEMOS.manufacturing = {
  name: "Kaveri Precision", tagline: "Components and assemblies", fonts: ["Space Grotesk", "Inter"],
  c: ["#ffffff", "#f1f4f7", "#10202e", "#55656f", "#12507b", "#f29f05"], r: [4, 4], head: "solid",
  action: ["Request quote", "Quote"], address: "SIDCO Industrial Estate, Coimbatore", hours: "Mon – Sat 9 am – 6 pm",
  foot: "Machined parts and assemblies with inspection reports on every batch.", cartName: "Quote list", checkout: "Send enquiry",
  hero: { type: "split", img: 0, kicker: "CNC · Fabrication · Assembly", title: "Parts that arrive right and on time", sub: "From prototype to repeat production, with documented quality at each stage.", cta: ["Request a quote", "Quote"], cta2: ["Products", "Products"], facts: [["±0.01", "mm tolerance"], ["22", "CNC machines"], ["96%", "On-time delivery"]] },
  b: {
    products: { t: "cards", cart: "Add to quote", k: "Products", h: "Product range", p: "Add items to your quote list.", items: [["Spur & Helical Gears", "EN8, EN24 and stainless.", "MOQ 50", 0], ["Valve Components", "Bodies, spindles and seats.", "MOQ 100", 4], ["Gauge Fittings", "Brass and steel adaptors.", "MOQ 200", 2], ["Control Panels", "Wired and tested to drawing.", "MOQ 5", 3], ["Jigs & Fixtures", "Designed for your line.", "Custom", 1], ["Hand Assemblies", "Kitting and sub-assembly.", "Custom", 6]] },
    caps: { t: "table", k: "Capabilities", h: "Shop floor", cols: ["Process", "Range", "Material"], rows: [["CNC turning", "Up to 400 mm dia", "Steel, brass, aluminium"], ["VMC milling", "1000 x 500 mm bed", "Steel, cast iron"], ["Gear cutting", "Module 1 to 8", "Alloy steel"], ["Sheet fabrication", "Up to 6 mm", "MS, SS"]] },
    quality: { t: "features", k: "Quality", h: "Checked, recorded, traceable", items: [["Incoming", "Material certificates verified."], ["In process", "First-piece and hourly checks."], ["Final", "Dimensional report with dispatch."], ["Traceability", "Batch number on every carton."]] },
    plant: { t: "intro", img: 5, k: "Company", h: "Built in Coimbatore since 1998", text: ["A family-run plant that grew by keeping the same customers for decades."], points: ["Export packing", "Drawing confidentiality", "Vendor audit welcome"] },
    stats: { t: "stats", items: [["27", "Years"], ["180", "Customers"], ["12", "Countries shipped"], ["4", "Million parts a year"]] },
    gallery: { t: "gallery", k: "Plant", h: "Inside the works", imgs: [[0, "Gear batch"], [1, "Tool room"], [3, "Panel testing"], [2, "Calibration"], [4, "Valve line"], [7, "Works building"]] },
    quote: { t: "form", k: "RFQ", h: "Request a quotation", p: "Mention drawing number, quantity and target date.", fields: ["Company", "Product:select:Gears/Valve components/Fittings/Panels/Fixtures/Assemblies", "Quantity:number", "Required by:date", "Specification:area"], submit: "Send RFQ", done: "Thank you. In the live site our sales engineer replies with a quote." },
    contact: { t: "contact", k: "Works", h: "Visit the plant" }
  },
  pages: [["Home", ["products", "quality", "stats", "plant"]], ["Products", ["products", "caps"]], ["Company", ["plant", "quality", "gallery"]], ["Quote", ["quote", "contact"]]]
};

DEMOS.agri = {
  name: "Vanapatha Farms", tagline: "Grown without shortcuts", fonts: ["Fraunces", "Nunito"],
  c: ["#fbf9f1", "#f1eedd", "#22301a", "#66705a", "#3d6b2c", "#c9822a"], r: [16, 99], head: "bar",
  action: ["Order produce", "Shop"], address: "Anantapur Road, Kurnool District", hours: "Farm visits on Sundays, 8 am – 1 pm",
  foot: "Millets, cold-pressed oils and fresh vegetables from our own and partner farms.", cartName: "Basket", checkout: "Place order",
  hero: { type: "cover", img: 0, kicker: "Farm to home", title: "Food with a known address", sub: "Harvested to order and packed the same day.", cta: ["Shop produce", "Shop"], cta2: ["Visit the farm", "Our Farm"] },
  b: {
    shop: { t: "cards", cart: "Add", filter: true, k: "Shop", h: "In season", items: [["Weekly Vegetable Box", "6 to 8 kinds, about 5 kg.", 420, 2, "Vegetables"], ["Field Carrots", "1 kg, washed.", 80, 3, "Vegetables"], ["Crisp Lettuce", "Two heads.", 70, 4, "Vegetables"], ["Red Radish", "500 g bunch.", 45, 7, "Vegetables"], ["Foxtail Millet", "1 kg, unpolished.", 140, 5, "Grains"], ["Groundnut Oil", "Cold pressed, 1 litre.", 360, 1, "Oils"]] },
    farm: { t: "intro", img: 1, k: "Our farm", h: "Forty acres and a lot of patience", text: ["We rotate crops, compost on site and collect every drop of rain we can."], points: ["No synthetic pesticide", "Drip irrigation", "Fair price to partner farmers"] },
    steps: { t: "features", k: "How it works", h: "From soil to doorstep", items: [["Order", "By Thursday night."], ["Harvest", "Friday at dawn."], ["Pack", "In reusable crates."], ["Deliver", "Saturday to your door."]] },
    fields: { t: "gallery", k: "From the fields", h: "This month", imgs: [[0, "Green rows"], [1, "Farm plots"], [2, "Market crates"], [5, "Field walk"], [6, "Harvest day"], [7, "Fresh pulled"]] },
    quotes: { t: "quotes", k: "Customers", h: "At their tables", items: [["The carrots actually taste sweet.", "Madhavi G", "Weekly box"], ["Oil smells like my grandmother's kitchen.", "Prakash N", "Groundnut oil"], ["We took the kids to the farm. They still talk about it.", "Sowmya T", "Farm visit"]] },
    bulk: { t: "form", k: "Bulk & dealers", h: "Larger orders", p: "For stores, hotels and apartment groups.", fields: ["Product:select:Vegetables/Millets/Oils/Mixed", "Quantity", "Delivery date:date", "Notes:area"], submit: "Send enquiry", done: "Thank you. In the live site our team contacts you." },
    contact: { t: "contact", k: "Visit", h: "Come walk the farm" },
    banner: { t: "banner", img: 6, h: "Subscribe to the weekly box", p: "Pause or cancel any week.", cta: ["Start a basket", "Shop"] }
  },
  pages: [["Home", ["shop", "farm", "steps", "quotes", "banner"]], ["Shop", ["shop", "steps"]], ["Our Farm", ["farm", "fields"]], ["Contact", ["bulk", "contact"]]]
};

DEMOS.ngo = {
  name: "Udaan Trust", tagline: "Education and green villages", fonts: ["Poppins", "Nunito"],
  c: ["#fffaf4", "#fdeedd", "#2b1d12", "#75634f", "#cf5f16", "#1f7a8c"], r: [20, 99], head: "bar",
  action: ["Donate", "Donate"], address: "Gandhi Nagar, Nizamabad", hours: "Mon – Sat 10 am – 5 pm",
  foot: "Local volunteers helping children stay in school and villages grow greener.",
  hero: { type: "cover", img: 0, kicker: "Working in 14 villages", title: "Every child deserves a morning at school", sub: "Your support buys books, pays for tutors and keeps children learning.", cta: ["Donate now", "Donate"], cta2: ["Volunteer", "Volunteer"] },
  b: {
    impact: { t: "stats", h: "What we have done together", items: [["3200", "Children supported"], ["14", "Villages"], ["18000", "Saplings planted"], ["260", "Volunteers"]] },
    causes: { t: "cards", k: "Our causes", h: "Where your help goes", cta: ["Support", "Donate"], items: [["Keep Learning", "Evening tuition, books and uniforms.", "Education", 2], ["Green Villages", "Native trees, cared for three years.", "Environment", 5], ["Family Health Days", "Check-ups and nutrition awareness.", "Health", 4]] },
    who: { t: "intro", img: 1, k: "Who we are", h: "Started by teachers, run by neighbours", text: ["We began with one evening class on a veranda. Today local coordinators run centres in each village."], points: ["Public yearly report", "Audited accounts", "Volunteers from the community"] },
    ground: { t: "gallery", k: "From the ground", h: "Recent days", imgs: [[0, "Walking to class"], [4, "Friends"], [3, "Planting site"], [2, "After school"], [5, "Forest patch"], [7, "Family day"]] },
    give: { t: "donate", k: "Donate", h: "Choose an amount", p: "This is a demonstration form. No money is taken.", items: [[500, "Notebooks and stationery for one child for a term."], [1500, "One month of evening tuition for two children."], [5000, "A school year of books and uniforms for one child."], [15000, "Plant and protect 50 saplings for three years."]] },
    voices: { t: "quotes", k: "Voices", h: "Why people stay", items: [["I teach on Sundays. It is the best part of my week.", "Ramya S", "Volunteer"], ["My son can read the newspaper to me now.", "A village parent", "Nizamabad"], ["The reports show exactly where the money went.", "Prashant D", "Donor"]] },
    vol: { t: "form", k: "Volunteer", h: "Give a few hours", fields: ["City", "Skill:select:Teaching/Planting/Health/Photography/Fundraising", "Available from:date", "About you:area"], submit: "Join us", done: "Welcome. In the live site our coordinator contacts you." },
    contact: { t: "contact", k: "Office", h: "Visit a centre" },
    banner: { t: "banner", img: 3, h: "Plant a tree in someone's name", p: "We send a photo and location after planting.", cta: ["Donate", "Donate"] }
  },
  pages: [["Home", ["impact", "causes", "who", "voices", "banner"]], ["Causes", ["causes", "ground"]], ["Donate", ["give", "impact"]], ["Volunteer", ["vol", "contact"]]]
};
