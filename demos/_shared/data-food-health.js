/* c: [background, surface, text, muted, primary, accent]   r: [corner, button corner] */
window.DEMOS = window.DEMOS || {};

DEMOS.restaurant = {
  name: "Saffron Table", tagline: "Modern Indian dining", fonts: ["Playfair Display", "Lato"],
  c: ["#fbf7f0", "#f3ebdd", "#2a1f17", "#75675a", "#9c4a1a", "#c98a2b"], r: [6, 4], head: "center",
  action: ["Reserve", "Reserve"], address: "Road No. 12, Banjara Hills, Hyderabad", hours: "Daily 12 pm – 11 pm",
  foot: "Slow-cooked classics and coastal plates, served in a warm room made for long conversations.",
  hero: { type: "cover", img: 0, kicker: "Banjara Hills · Est. 2016", title: "Old recipes, served with new care", sub: "Charcoal tandoor, slow dum biryani and a kitchen that starts grinding masala at sunrise.", cta: ["Reserve a table", "Reserve"], cta2: ["See the menu", "Menu"] },
  b: {
    story: { t: "intro", img: 1, k: "Our kitchen", h: "Cooked the slow way, every single day", text: ["We buy whole spices, roast them in-house and never hold a gravy overnight.", "The result is food that tastes of its ingredients, not of shortcuts."], points: ["Stone-ground masalas", "Charcoal tandoor", "Seasonal tasting menu"], cta: ["About us", "About"] },
    signature: { t: "cards", v: "over", k: "Signatures", h: "Plates people return for", items: [["Dum Biryani", "Aged basmati, saffron milk, sealed and slow cooked.", 420, 2, "Chef's pick"], ["Charred Greens", "Season's leaves, roasted peanut, lime.", 260, 5, "Vegetarian"], ["Spice Route Platter", "Five small plates to share.", 690, 3, "For two"]] },
    menu: { t: "menu", k: "Menu", h: "From our kitchen", p: "Prices are per portion. Ask us about allergens.", groups: {
      "Starters": [["Paneer Tikka", "Hung curd, kasuri methi", 320], ["Chicken 65", "Curry leaf, green chilli", 340], ["Apollo Fish", "Crisp fried, tangy glaze", 420], ["Crispy Corn", "Black pepper, spring onion", 240], ["Seekh Kebab", "Minced lamb, mint chutney", 460], ["Tandoori Mushroom", "Smoked butter", 300]],
      "Mains": [["Butter Chicken", "Tomato, cashew, smoked butter", 440], ["Paneer Makhani", "Silky tomato gravy", 360], ["Andhra Chicken Curry", "Guntur chilli, coriander seed", 420], ["Dal Saffron", "Black lentils, cooked overnight on embers", 310], ["Mutton Rogan Josh", "Kashmiri chilli", 560], ["Vegetable Korma", "Coconut and poppy seed", 320]],
      "Biryani & Breads": [["Chicken Dum Biryani", "With raita and salan", 420], ["Mutton Dum Biryani", "With raita and salan", 540], ["Vegetable Biryani", "Garden vegetables, mint", 340], ["Butter Naan", "From the tandoor", 80], ["Garlic Naan", "Roasted garlic", 95], ["Jeera Rice", "Ghee tempered", 220]],
      "Desserts & Drinks": [["Double ka Meetha", "Hyderabadi bread pudding", 190], ["Gulab Jamun", "Warm, with rabri", 170], ["Filter Coffee", "South Indian decoction", 110], ["Sweet Lassi", "Thick and chilled", 130]] } },
    stats: { t: "stats", items: [["9", "Years of service"], ["48", "Dishes on the menu"], ["120", "Seats"], ["4.8", "Average rating"]] },
    gallery: { t: "gallery", k: "The room", h: "A look inside", imgs: [[6, "Dining room"], [7, "Evening lights"], [4, "Dum on the stove"], [8, "Made by hand"], [1, "Plating"], [3, "Our spices"]] },
    quotes: { t: "quotes", k: "Guests", h: "Said at the table", items: [["The biryani is the real thing. Fragrant, light and generous.", "Sneha Rao", "Family dinner"], ["Booked for my parents' anniversary. The staff remembered every detail.", "Arjun Mehta", "Celebration"], ["Quiet enough to talk, and the dal is worth the trip alone.", "Farah Khan", "Weekend lunch"]] },
    reserve: { t: "form", k: "Reservations", h: "Save your table", p: "We confirm every booking by phone.", points: ["Parties of up to 20", "Private room for celebrations", "Valet parking"], fields: ["Date:date", "Time:select:12:30 pm/1:30 pm/7:00 pm/8:00 pm/9:00 pm/10:00 pm", "Guests:select:2/3/4/5/6/8/10+", "Special request:area"], submit: "Request table", done: "Thank you. In the live site this request reaches the restaurant." },
    contact: { t: "contact", k: "Find us", h: "Come hungry" },
    banner: { t: "banner", img: 6, h: "Planning something special?", p: "Birthdays, anniversaries and office dinners in our private room.", cta: ["Reserve now", "Reserve"] }
  },
  pages: [["Home", ["story", "signature", "stats", "gallery", "quotes", "banner"]], ["Menu", ["menu", "banner"]], ["About", ["story", "stats", "gallery"]], ["Reserve", ["reserve", "contact"]]]
};

DEMOS.bakery = {
  name: "Butter & Bloom", tagline: "Bakery and cake studio", fonts: ["Fraunces", "Nunito"],
  c: ["#fffaf7", "#fdeee8", "#3b1f26", "#8a6a70", "#b9345e", "#e99a4a"], r: [22, 99], head: "pill",
  action: ["Order a cake", "Custom Cake"], address: "100 Feet Road, Indiranagar, Bengaluru", hours: "Daily 8 am – 9 pm",
  foot: "Small batches baked every morning, and cakes designed around your celebration.", cartName: "Your box", checkout: "Place order",
  hero: { type: "product", img: 2, kicker: "Baked this morning", title: "Cakes worth celebrating", sub: "Real butter, real fruit and no premix. Order for pickup or delivery across the city.", cta: ["Shop the counter", "Shop"], cta2: ["Design a cake", "Custom Cake"], facts: [["24 h", "Cake notice"], ["100%", "Eggless options"]] },
  b: {
    best: { t: "cards", cart: "Add", k: "Best sellers", h: "From today's counter", items: [["Celebration Sprinkle Cake", "Vanilla bean sponge, 1 kg.", 1150, 2, "Cakes"], ["Raspberry Cupcakes", "Box of six with whipped frosting.", 540, 3, "Cakes"], ["Blueberry Mini Cakes", "Lemon glaze, box of four.", 620, 4, "Cakes"], ["Country Loaf", "24-hour fermented crust.", 190, 0, "Breads"], ["Baguette Basket", "Three crisp baguettes.", 260, 5, "Breads"], ["Seeded Muffins", "Banana and jaggery, box of six.", 360, 6, "Snacks"], ["Glazed Donuts", "Assorted half dozen.", 480, 7, "Snacks"], ["Carrot Walnut Slice", "Cream cheese layer.", 210, 8, "Snacks"]], filter: true },
    how: { t: "features", k: "How it works", h: "Three easy steps", items: [["Pick", "Choose from the counter or send us your cake idea."], ["Confirm", "We call to confirm design, weight and time."], ["Enjoy", "Pick up in store or get careful doorstep delivery."]] },
    craft: { t: "intro", img: 1, flip: true, k: "Our craft", h: "Flour on our hands since 5 am", text: ["Our bakers start before sunrise so the bread on the shelf is never from yesterday."], points: ["No artificial premix", "Eggless versions of every cake", "Allergen details on request"] },
    custom: { t: "form", k: "Custom cakes", h: "Tell us what you are celebrating", p: "Share the flavour and date. We reply with a design and price.", points: ["Photo cakes and tier cakes", "Minimum 24 hours notice", "Delivery within city limits"], fields: ["Flavour:select:Chocolate truffle/Vanilla bean/Red velvet/Butterscotch/Fresh fruit", "Weight:select:0.5 kg/1 kg/2 kg/3 kg+", "Delivery date:date", "Message on cake", "Design idea:area"], submit: "Send request", done: "Thank you. In the live site this order reaches the bakery." },
    gallery: { t: "gallery", k: "Gallery", h: "Recently out of the oven", imgs: [[2, "Birthday cake"], [3, "Cupcakes"], [4, "Blueberry cakes"], [0, "Bread counter"], [6, "Muffins"], [7, "Donuts"]] },
    quotes: { t: "quotes", k: "Reviews", h: "Sweet words", items: [["The eggless chocolate cake was so soft nobody could tell.", "Divya Nair", "Birthday order"], ["Sourdough on Saturdays is now a family ritual.", "Rahul Shetty", "Regular"], ["They matched the design from a rough sketch.", "Meera Iyer", "Baby shower"]] },
    contact: { t: "contact", k: "Store", h: "Drop by for a warm one" },
    banner: { t: "banner", img: 0, h: "Office treats and return gifts", p: "Bulk boxes with your logo on the card.", cta: ["Enquire", "Custom Cake"] }
  },
  pages: [["Home", ["best", "how", "craft", "gallery", "quotes", "banner"]], ["Shop", ["best"]], ["Custom Cake", ["custom", "how"]], ["Visit", ["contact", "craft"]]]
};

DEMOS.hotel = {
  name: "The Tidewater", tagline: "Resort and spa", fonts: ["Cormorant Garamond", "Jost"],
  c: ["#fbfaf7", "#f0ede5", "#16302f", "#647574", "#1f5c5a", "#b7935a"], r: [2, 2], head: "solid", look: "airy",
  action: ["Book a stay", "Rooms"], address: "Candolim Beach Road, North Goa", hours: "Reception open 24 hours",
  foot: "Thirty-two rooms between the palms and the sea, run by people who like looking after guests.",
  hero: { type: "center", img: 0, kicker: "North Goa", title: "Where the day slows down", sub: "Sea air, a long blue pool and breakfast that waits until you wake.", cta: ["View rooms", "Rooms"], cta2: ["Explore the resort", "Experiences"] },
  b: {
    stay: { t: "stay", rooms: [["Garden Room", 6500], ["Sea View Deluxe", 9200], ["Family Suite", 14500]], to: "Enquire" },
    welcome: { t: "intro", img: 6, k: "Welcome", h: "A small resort with an open horizon", text: ["No crowds and no queues. Just shaded courtyards, a pool facing the water and a kitchen that cooks the morning's catch."], points: ["Private beach path", "Infinity pool", "Ayurvedic spa"], cta: ["Experiences", "Experiences"] },
    rooms: { t: "cards", k: "Stay", h: "Rooms & suites", p: "Rates are per night, breakfast included.", cta: ["Enquire", "Enquire"], items: [["Garden Room", "Ground floor, private sit-out among the palms.", 6500, 3], ["Sea View Deluxe", "Balcony facing the water, king bed.", 9200, 1], ["Family Suite", "Two bedrooms and a living area for four.", 14500, 4], ["Twin Courtyard", "Two beds, opens to the courtyard.", 7200, 2]] },
    amen: { t: "features", k: "Included", h: "The easy things, taken care of", items: [["Breakfast", "Local and continental, served till 11."], ["Airport pickup", "Arranged on request from both airports."], ["Concierge", "Boat trips, scooters and dinner bookings."], ["Kids' corner", "Games and a shallow pool."]] },
    exp: { t: "cards", v: "over", k: "Experiences", h: "Between swims", items: [["Poolside afternoons", "Loungers, shade and fresh coconut.", "All day", 5], ["Sea-facing deck", "The best seat for sunset.", "5 pm onwards", 6], ["Private dining", "A table for two under the lamps.", "On request", 8]] },
    gallery: { t: "gallery", k: "Gallery", h: "Around the property", imgs: [[0, "Main pool"], [7, "Resort lawns"], [5, "Sun deck"], [1, "Deluxe room"], [8, "Evenings in"], [6, "Sea pool"]] },
    quotes: { t: "quotes", k: "Guests", h: "Notes left behind", items: [["We extended our stay by two nights. That says enough.", "Kavya & Rohit", "Anniversary"], ["Calm, clean and the staff knew our names by lunch.", "Imran Sheikh", "Family trip"], ["The sea-view room is worth every rupee.", "Ananya Das", "Solo break"]] },
    enquire: { t: "form", k: "Reservations", h: "Request your dates", p: "We reply with availability within a few hours.", fields: ["Check-in:date", "Check-out:date", "Guests:select:1/2/3/4/5+", "Room:select:Garden Room/Sea View Deluxe/Family Suite/Twin Courtyard", "Anything we should know:area"], submit: "Check availability", done: "Thank you. In the live site this reaches the reservations desk." },
    contact: { t: "contact", k: "Location", h: "Twenty steps from the sand" },
    banner: { t: "banner", img: 7, h: "Stay three nights, the fourth dinner is on us", p: "A sample offer to show how seasonal deals appear.", cta: ["Book a stay", "Rooms"] }
  },
  pages: [["Home", ["stay", "welcome", "rooms", "amen", "gallery", "quotes", "banner"]], ["Rooms", ["rooms", "amen"]], ["Experiences", ["exp", "gallery"]], ["Enquire", ["enquire", "contact"]]]
};

DEMOS.clinic = {
  name: "Niramaya Clinic", tagline: "Multispeciality care", fonts: ["Plus Jakarta Sans", "Inter"],
  c: ["#ffffff", "#f1f7fd", "#0f2742", "#56687d", "#1565c0", "#12a594"], r: [16, 10], head: "bar",
  action: ["Book appointment", "Appointment"], address: "KPHB Colony, Kukatpally, Hyderabad", hours: "Mon – Sat 8 am – 9 pm, emergency 24x7",
  foot: "Family doctors and specialists under one roof, with clear timings and clear bills.",
  hero: { type: "split", img: 0, kicker: "Kukatpally · Open 24x7 for emergencies", title: "Care that listens first", sub: "Book a specialist in two minutes. Know your time slot and the consultation fee before you arrive.", cta: ["Book appointment", "Appointment"], cta2: ["Our doctors", "Doctors"], facts: [["12+", "Specialities"], ["25", "Doctors"], ["24x7", "Emergency"]] },
  b: {
    dept: { t: "cards", k: "Departments", h: "What we treat", cta: ["Book", "Appointment"], items: [["General Medicine", "Fever, diabetes, blood pressure and routine checks.", "Daily", 4], ["Cardiology", "ECG, echo and heart health follow-ups.", "Mon, Wed, Fri", 6], ["Diagnostics", "Laboratory, X-ray and ultrasound on site.", "7 am onwards", 3], ["Elderly Care", "Mobility support and home visit planning.", "By appointment", 7], ["Physiotherapy", "Recovery after injury or surgery.", "Mon – Sat", 5], ["Internal Medicine", "Long-term conditions, reviewed carefully.", "Daily", 2]] },
    why: { t: "features", k: "Why Niramaya", h: "Built around the patient", items: [["Short waits", "Timed slots, with a message if we run late."], ["Clear billing", "Fees shared before any test."], ["One record", "Reports and prescriptions kept together."], ["Kind staff", "Help with forms, insurance and follow-ups."]] },
    doctors: { t: "team", k: "Doctors", h: "Meet your specialists", items: [["Dr. Ananya Rao", "General Physician", "Morning and evening OPD"], ["Dr. Vikram Reddy", "Cardiologist", "Mon, Wed, Fri"], ["Dr. Sara Thomas", "Paediatrician", "Mon to Sat"], ["Dr. Imran Ali", "Orthopaedic Surgeon", "Evenings"]] },
    hours: { t: "table", k: "OPD timings", h: "When to visit", cols: ["Department", "Days", "Morning", "Evening"], rows: [["General Medicine", "Mon – Sat", "9 – 1", "5 – 9"], ["Cardiology", "Mon, Wed, Fri", "10 – 12", "6 – 8"], ["Paediatrics", "Mon – Sat", "10 – 1", "6 – 9"], ["Orthopaedics", "Tue, Thu, Sat", "—", "5 – 8"]] },
    care: { t: "intro", img: 1, k: "Facilities", h: "Bright, clean and easy to move around", text: ["Wheelchair access, a pharmacy at the exit and a lab on the same floor, so nobody has to run across town."], points: ["In-house pharmacy", "NABL-style lab process", "Wheelchair friendly"] },
    stats: { t: "stats", items: [["15", "Years in the neighbourhood"], ["40", "Beds"], ["25", "Doctors"], ["24", "Hour emergency"]] },
    quotes: { t: "quotes", k: "Patients", h: "In their words", items: [["The doctor explained my reports patiently. No rushing.", "Lakshmi Prasad", "Diabetes follow-up"], ["My father's appointment started on time, which is rare.", "Suresh Kumar", "Cardiology"], ["Gentle with my daughter. She was not scared at all.", "Priya Menon", "Paediatrics"]] },
    faq: { t: "faq", k: "FAQs", h: "Before you visit", items: [["Do I need an appointment?", "Walk-ins are welcome, but booked patients are seen first."], ["What should I carry?", "Previous prescriptions, reports and a photo ID."], ["Is insurance accepted?", "The live site would list your accepted insurers here."], ["How do I get my reports?", "At the lab counter or through a secure link."]] },
    book: { t: "form", k: "Appointment", h: "Book your visit", p: "We confirm your slot by phone or WhatsApp.", points: ["For emergencies, call immediately", "Arrive 10 minutes early"], fields: ["Department:select:General Medicine/Cardiology/Paediatrics/Orthopaedics/Physiotherapy", "Preferred date:date", "Time:select:Morning/Evening", "Reason for visit:area"], submit: "Request appointment", done: "Thank you. In the live site the front desk confirms your slot." },
    contact: { t: "contact", k: "Contact", h: "We are close by" }
  },
  pages: [["Home", ["dept", "why", "doctors", "stats", "quotes", "faq"]], ["Departments", ["dept", "hours"]], ["Doctors", ["doctors", "hours", "care"]], ["Appointment", ["book", "faq", "contact"]]]
};

DEMOS.dental = {
  name: "Ivory Dental", tagline: "Gentle family dentistry", fonts: ["Poppins", "Nunito"],
  c: ["#fbfefe", "#ecf8f8", "#103438", "#587478", "#0d7f8c", "#f2a65a"], r: [26, 99], head: "pill",
  action: ["Book a visit", "Book"], address: "2nd Avenue, Anna Nagar, Chennai", hours: "Mon – Sat 9:30 am – 8:30 pm",
  foot: "Calm, modern dentistry for children, parents and grandparents.",
  hero: { type: "split", img: 0, kicker: "Anna Nagar", title: "A dentist you will not dread", sub: "We explain first, numb gently and only treat what you need.", cta: ["Book a visit", "Book"], cta2: ["Treatments", "Treatments"], facts: [["10 yrs", "Of practice"], ["6000+", "Smiles cared for"]], tag: "Sterilised for every patient" },
  b: {
    treat: { t: "cards", k: "Treatments", h: "Care for every tooth", cta: ["Book", "Book"], items: [["Check-up & Cleaning", "Scaling, polishing and a clear health report.", "From ₹800", 3], ["Root Canal", "Single-sitting options with rotary tools.", "From ₹3,500", 1], ["Children's Dentistry", "Slow, friendly visits that build confidence.", "From ₹600", 2], ["Implants", "Planned with imaging, restored to match.", "From ₹22,000", 4], ["Braces & Aligners", "Metal, ceramic and clear aligner plans.", "From ₹28,000", 5], ["Fillings", "Tooth-coloured and quick.", "From ₹900", 6]] },
    visit: { t: "features", k: "Your visit", h: "No surprises", items: [["Listen", "Tell us what hurts and what worries you."], ["Look", "Digital X-ray, shown to you on screen."], ["Plan", "Options and costs in writing."], ["Treat", "Only after you say yes."]] },
    doc: { t: "intro", img: 1, flip: true, k: "Meet your dentist", h: "Dr. Meera Krishnan, MDS", text: ["Meera believes a good appointment is one where you understand exactly what is happening."], points: ["Painless injection technique", "Autoclaved instruments", "EMI for larger treatments"] },
    quotes: { t: "quotes", k: "Reviews", h: "Relieved patients", items: [["I have avoided dentists for years. This was genuinely comfortable.", "Karthik S", "Root canal"], ["My son now asks when we are going again.", "Revathi M", "Children's visit"], ["Honest advice. She said I did not need the crown yet.", "Joseph A", "Check-up"]] },
    faq: { t: "faq", k: "FAQs", h: "Common worries", items: [["Does a root canal hurt?", "With local anaesthesia most patients feel pressure, not pain."], ["How often should I visit?", "Every six months for most adults and children."], ["Do you offer EMI?", "Yes, for implants and braces."]] },
    book: { t: "form", k: "Appointment", h: "Pick a time that suits you", fields: ["Treatment:select:Check-up/Cleaning/Root canal/Braces/Implant/Child visit", "Date:date", "Time:select:Morning/Afternoon/Evening", "Tell us the problem:area"], submit: "Book my visit", done: "Thank you. In the live site the clinic confirms your time." },
    contact: { t: "contact", k: "Clinic", h: "Easy to reach" },
    banner: { t: "banner", img: 4, h: "Tooth pain today?", p: "Call us. We keep slots free for urgent cases.", cta: ["Book now", "Book"] }
  },
  pages: [["Home", ["treat", "visit", "doc", "quotes", "faq", "banner"]], ["Treatments", ["treat", "faq"]], ["Our Dentist", ["doc", "visit"]], ["Book", ["book", "contact"]]]
};

DEMOS.gym = {
  name: "FORGE", tagline: "Strength club", fonts: ["Oswald", "Inter"],
  c: ["#0d0e10", "#16181c", "#f4f5f0", "#a3a7ad", "#c8f031", "#ff5a36"], r: [4, 4], head: "bar", look: "caps",
  action: ["Free trial", "Free Trial"], address: "Sector 29, Gurugram", hours: "Mon – Sat 5 am – 11 pm, Sun 7 am – 1 pm",
  foot: "Coached strength, conditioning and yoga. Train with people who show up.",
  hero: { type: "bold", img: 0, kicker: "Gurugram · Open from 5 am", title: "Earn your strength", sub: "Coached sessions, serious equipment and a plan that fits your week.", cta: ["Start free trial", "Free Trial"], cta2: ["See plans", "Membership"] },
  b: {
    ticker: { t: "ticker", items: [["6:00", "Strength"], ["7:30", "HIIT"], ["9:00", "Yoga"], ["18:00", "Conditioning"], ["20:00", "Powerlifting"]] },
    programs: { t: "cards", v: "over", k: "Programs", h: "Pick your fight", cta: ["Try it", "Free Trial"], items: [["Strength", "Barbell basics to heavy singles.", "All levels", 3], ["Conditioning", "Sweat hard, finish in 45 minutes.", "Intermediate", 2], ["Yoga & Mobility", "Move better and recover faster.", "All levels", 5]] },
    floor: { t: "intro", img: 1, k: "The floor", h: "No queues for the rack", text: ["Six squat racks, turf for sled work and coaches who fix your form before you hurt yourself."], points: ["Certified coaches on every shift", "Personal programming", "Showers and lockers"] },
    plans: { t: "plans", k: "Membership", h: "Simple plans, no joining fee", yearly: true, per: "/ month", cta: ["Start free trial", "Free Trial"], items: [["Open Gym", 1500, ["Full floor access", "Locker and shower", "1 assessment"]], ["Coached", 2800, ["Everything in Open Gym", "Group classes", "Monthly programme"], true], ["Personal", 6500, ["Everything in Coached", "12 personal sessions", "Nutrition check-ins"]]] },
    timetable: { t: "table", k: "Timetable", h: "This week", cols: ["Class", "Days", "Time", "Coach"], rows: [["Strength Basics", "Mon, Wed, Fri", "6:00 am", "Rohan"], ["HIIT", "Tue, Thu, Sat", "7:30 am", "Nisha"], ["Yoga", "Daily", "9:00 am", "Kiran"], ["Ladies Strength", "Mon, Wed, Fri", "11:00 am", "Nisha"], ["Powerlifting", "Tue, Thu", "8:00 pm", "Rohan"]] },
    coaches: { t: "team", k: "Coaches", h: "People in your corner", items: [["Rohan Malik", "Head Coach", "Strength and powerlifting"], ["Nisha Verma", "Conditioning", "Fat loss and beginners"], ["Kiran Bhat", "Yoga & Mobility", "Recovery and posture"]] },
    bmi: { t: "bmi", k: "Quick check", h: "Where are you starting?", p: "Move the sliders, then talk to a coach about your goal." },
    gallery: { t: "gallery", k: "Club", h: "Inside Forge", imgs: [[1, "Main floor"], [4, "Dumbbell run"], [6, "Training pairs"], [7, "Barbell work"], [5, "Yoga studio"], [3, "Leg day"]] },
    quotes: { t: "quotes", k: "Members", h: "Real consistency", items: [["Lost 9 kilos in six months and learned to deadlift.", "Aman Gill", "Member, 1 year"], ["First gym where nobody made me feel like a beginner.", "Shruti Jain", "Coached plan"], ["5 am sessions actually changed my whole day.", "Deepak Yadav", "Strength"]] },
    trial: { t: "form", k: "Free trial", h: "Your first session is on us", points: ["Bring shoes and water", "Coach assessment included"], fields: ["Goal:select:Build strength/Lose fat/General fitness/Yoga", "Preferred date:date", "Time:select:Early morning/Morning/Evening/Night"], submit: "Claim free trial", done: "You are in. In the live site a coach calls to confirm." },
    contact: { t: "contact", k: "Find us", h: "Come train" }
  },
  pages: [["Home", ["ticker", "programs", "floor", "plans", "coaches", "quotes"]], ["Programs", ["programs", "timetable", "coaches"]], ["Membership", ["plans", "bmi"]], ["Free Trial", ["trial", "gallery", "contact"]]]
};

DEMOS.salon = {
  name: "Maison Lumi", tagline: "Salon and spa", fonts: ["Cormorant Garamond", "Jost"],
  c: ["#fdf8f6", "#f6e9e5", "#35242a", "#86707a", "#9c5563", "#c99b7a"], r: [4, 99], head: "center", look: "thin",
  action: ["Book a slot", "Book"], address: "Koregaon Park Lane 6, Pune", hours: "Tue – Sun 10 am – 8 pm",
  foot: "Unhurried hair, skin and spa rituals by people who have trained for years.",
  hero: { type: "arch", img: 0, kicker: "Koregaon Park", title: "An hour that is only yours", sub: "Hair, skin and spa in a quiet studio with soft light and no rush.", cta: ["Book a slot", "Book"], cta2: ["Services", "Services"] },
  b: {
    services: { t: "cards", v: "bare", k: "Services", h: "Rituals we love", cta: ["Book", "Book"], items: [["Hair Studio", "Cuts, colour and repair therapy.", "From ₹700", 3], ["Skin & Facials", "Treatments matched to your skin.", "From ₹1,200", 6], ["Spa Therapy", "Deep tissue and aroma massage.", "From ₹1,800", 2], ["Makeup", "Occasion and bridal looks.", "From ₹2,500", 5]] },
    about: { t: "intro", img: 7, k: "The studio", h: "Quiet, clean and considered", text: ["Fresh towels, sanitised tools and products we would use on ourselves."], points: ["Patch test before colour", "Single-use spa linen", "Vegan product options"] },
    picker: { t: "picker", k: "Plan your visit", h: "Choose your services", p: "See the time and total before you book.", cta: ["Continue to booking", "Book"], items: [["Haircut & Blow-dry", 60, 900], ["Global Colour", 120, 3200], ["Hydrating Facial", 60, 1800], ["Head & Shoulder Massage", 30, 700], ["Aroma Full Body Massage", 75, 2600], ["Manicure & Pedicure", 75, 1400]] },
    packages: { t: "plans", k: "Packages", h: "Come more, pay less", cta: ["Book", "Book"], items: [["Refresh", 2400, ["Haircut", "Express facial", "Head massage"]], ["Restore", 4800, ["Hair spa", "Signature facial", "60 min massage"], true], ["Bridal", 18000, ["Trial session", "Pre-bridal facial", "Makeup and hair"]]] },
    stylists: { t: "team", k: "Our people", h: "In good hands", items: [["Ira Kapoor", "Creative Director", "Precision cuts and colour"], ["Neha Joshi", "Skin Expert", "Facials and peels"], ["Tanvi Rao", "Spa Therapist", "Deep tissue work"]] },
    gallery: { t: "gallery", k: "Lookbook", h: "Moments from the studio", imgs: [[1, "Backstage"], [4, "Brush set"], [5, "Colour palette"], [2, "Massage"], [8, "Soft tones"], [6, "Head massage"]] },
    quotes: { t: "quotes", k: "Reviews", h: "Kind words", items: [["The colour is exactly what I asked for, and my hair still feels soft.", "Aditi S", "Hair studio"], ["I fell asleep during the massage. Ten out of ten.", "Pooja K", "Spa"], ["My bridal look lasted through the whole ceremony.", "Riya D", "Bridal"]] },
    book: { t: "form", k: "Booking", h: "Reserve your chair", fields: ["Service:select:Hair/Facial/Spa/Makeup/Nails", "Date:date", "Time:select:10 am/12 noon/2 pm/4 pm/6 pm", "Notes:area"], submit: "Book a slot", done: "Thank you. In the live site you get a WhatsApp confirmation." },
    contact: { t: "contact", k: "Visit", h: "Find the studio" }
  },
  pages: [["Home", ["services", "about", "packages", "gallery", "quotes"]], ["Services", ["services", "picker"]], ["Our Team", ["stylists", "about", "gallery"]], ["Book", ["book", "contact"]]]
};
