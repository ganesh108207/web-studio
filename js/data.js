/*
  Stream data.
  Demo website ready ayyaka aa stream lo  demo: "demos/restaurant/index.html"  ani add cheyyandi.
  sections format: "Section name|type|item,item,item"
  types: cards, list, gallery, steps, about, team, pricing, reviews, faq, form, cta, stats, contact
*/
(function () {
  /* palette: [name, primary, accent, background, text] */
  const P = (name, primary, accent, bg, text) => ({ name, primary, accent, bg, text });

  const stream = (id, name, category, o) => Object.assign({ id, name, category, demo: null }, o);

  window.CATEGORIES = [
    "Food & Hospitality", "Health & Wellness", "Property & Build",
    "Retail & Commerce", "Education", "Professional Services",
    "Events & Creative", "Industry & Social"
  ];

  window.FONTS = {
    modern:    { name: "Modern",    head: "'Plus Jakarta Sans'", body: "'Inter'" },
    elegant:   { name: "Elegant",   head: "'Playfair Display'",  body: "'Lato'" },
    luxury:    { name: "Luxury",    head: "'Cormorant Garamond'",body: "'Jost'" },
    bold:      { name: "Bold",      head: "'Oswald'",            body: "'Inter'" },
    friendly:  { name: "Friendly",  head: "'Poppins'",           body: "'Nunito'" },
    editorial: { name: "Editorial", head: "'Fraunces'",          body: "'Work Sans'" },
    tech:      { name: "Tech",      head: "'Space Grotesk'",     body: "'Inter'" }
  };

  window.STREAMS = [
    stream("restaurant", "Restaurant & Cafe", "Food & Hospitality", {
      blurb: "Menu, table booking, online orders",
      headline: "Flavours worth coming back for", sub: "Fresh ingredients, honest recipes and a table waiting for you.", cta: "Reserve a Table",
      font: "elegant", hero: "full",
      palettes: [P("Saffron Night","#c8872c","#8c2f1b","#14100c","#f6efe4"), P("Olive Garden","#4f6b3a","#c9803f","#faf6ee","#262a20"), P("Tandoor Red","#a62a21","#e2a13b","#fff8f1","#2a1714"), P("Coffee House","#6f4a32","#c9a27a","#f7f1ea","#2b1f18")],
      pages: ["Home","Menu","About","Reservations","Contact","Gallery","Online Order","Events & Catering","Blog"],
      sections: ["Signature Dishes|cards|Chef Special,Tandoor Platter,House Dessert","Our Story|about|","Menu Highlights|list|Starters,Main Course,Biryani & Rice,Beverages","Ambience Gallery|gallery|","Book a Table|form|Date,Time,Guests","Guest Reviews|reviews|","Visit Us|contact|","Offers|cta|","Meet the Chef|team|Head Chef,Pastry Chef,Manager"],
      features: ["WhatsApp ordering","Online table booking","QR code menu","Online payments","Google Maps","Swiggy / Zomato links"]
    }),
    stream("bakery", "Bakery & Sweets", "Food & Hospitality", {
      blurb: "Cake catalogue and custom orders",
      headline: "Baked fresh every morning", sub: "Custom cakes, sweets and snacks made to order.", cta: "Order a Cake",
      font: "friendly", hero: "split",
      palettes: [P("Berry Cream","#c2436b","#f2b36d","#fff6f4","#3a1f28"), P("Cocoa","#5b3624","#d99a5b","#fbf4ec","#2d1b12"), P("Mint Pastry","#2f8f7f","#f08c7a","#f5fbf9","#17302b")],
      pages: ["Home","Products","Custom Cakes","About","Contact","Gallery","Offers"],
      sections: ["Best Sellers|cards|Celebration Cakes,Pastries,Sweet Boxes","Categories|list|Cakes,Cookies,Breads,Sweets","Custom Cake Order|form|Flavour,Weight,Delivery Date","Cake Gallery|gallery|","How to Order|steps|Choose,Customise,Delivered","Reviews|reviews|","Find Our Store|contact|"],
      features: ["WhatsApp ordering","Online payments","Delivery area checker","Google Maps","Festival offer banners"]
    }),
    stream("hotel", "Hotel & Resort", "Food & Hospitality", {
      blurb: "Rooms, amenities and direct booking",
      headline: "A stay that feels like a pause", sub: "Comfortable rooms, warm service and views you will remember.", cta: "Check Availability",
      font: "luxury", hero: "full",
      palettes: [P("Deep Ocean","#b08d57","#1d5c63","#0d1b22","#eef3f2"), P("Sandstone","#8a6a43","#2f5d50","#f8f4ec","#27221b"), P("Royal Plum","#5a2a5e","#c9a14a","#fbf8fb","#241527")],
      pages: ["Home","Rooms","Amenities","Booking","Contact","Gallery","Dining","Offers","Nearby Places"],
      sections: ["Rooms & Suites|cards|Deluxe Room,Executive Suite,Family Villa","Amenities|list|Pool,Spa,Restaurant,Free Parking","Check Availability|form|Check-in,Check-out,Guests","Gallery|gallery|","About the Property|about|","Guest Stories|reviews|","Location|contact|"],
      features: ["Direct room booking","Online payments","WhatsApp enquiry","360° room view","Google Maps","Multi-language"]
    }),
    stream("clinic", "Hospital & Clinic", "Health & Wellness", {
      blurb: "Doctors, departments, appointments",
      headline: "Care you can trust, close to home", sub: "Experienced doctors and clear appointment timings.", cta: "Book Appointment",
      font: "modern", hero: "split",
      palettes: [P("Care Blue","#1565c0","#12a594","#f6faff","#10233a"), P("Healing Green","#1b7f5c","#3b82c4","#f4fbf8","#102a20"), P("Calm Indigo","#3f4fb5","#ef7d6b","#f8f8fe","#1b1e3c")],
      pages: ["Home","Departments","Doctors","Appointment","Contact","About","Facilities","Health Blog","Patient Info"],
      sections: ["Departments|cards|General Medicine,Cardiology,Paediatrics","Our Doctors|team|Physician,Surgeon,Paediatrician","Book Appointment|form|Department,Doctor,Date","Why Choose Us|stats|Years,Doctors,Beds","Facilities|list|24x7 Emergency,Pharmacy,Laboratory,Ambulance","Patient Feedback|reviews|","FAQs|faq|","Reach Us|contact|"],
      features: ["Online appointment","WhatsApp reminders","Emergency call button","Google Maps","Report download portal","Multi-language"]
    }),
    stream("dental", "Dental Care", "Health & Wellness", {
      blurb: "Treatments, smile gallery, booking",
      headline: "Smile with confidence", sub: "Gentle, modern dentistry for the whole family.", cta: "Book a Visit",
      font: "friendly", hero: "split",
      palettes: [P("Fresh Aqua","#0e8fa8","#6cc7b0","#f3fbfc","#0f2a31"), P("Soft Violet","#6557c8","#f2a65a","#f9f8ff","#211d3f"), P("Clean Navy","#183a63","#33b1a0","#ffffff","#152033")],
      pages: ["Home","Treatments","About Doctor","Appointment","Contact","Smile Gallery","Pricing","FAQ"],
      sections: ["Treatments|cards|Implants,Braces & Aligners,Root Canal","Meet Your Dentist|about|","Smile Gallery|gallery|","Your Visit|steps|Consult,Plan,Treatment","Book a Visit|form|Treatment,Date,Time","Reviews|reviews|","FAQs|faq|","Clinic Location|contact|"],
      features: ["Online appointment","WhatsApp enquiry","Before / after slider","Google Maps","EMI information"]
    }),
    stream("gym", "Gym & Fitness", "Health & Wellness", {
      blurb: "Programs, trainers, memberships",
      headline: "Stronger every single week", sub: "Coaching, equipment and a community that keeps you going.", cta: "Start Free Trial",
      font: "bold", hero: "full",
      palettes: [P("Volt","#c6f432","#ff5a36","#0c0d0f","#f3f4ef"), P("Iron Red","#e0322b","#f4b31a","#111111","#f5f5f5"), P("Energy Blue","#1f6bff","#00c2a8","#f5f7fb","#101522")],
      pages: ["Home","Programs","Trainers","Membership","Contact","Gallery","Class Schedule","BMI Calculator"],
      sections: ["Programs|cards|Strength,Cardio & HIIT,Yoga","Membership Plans|pricing|Monthly,Quarterly,Yearly","Trainers|team|Head Coach,Strength Coach,Yoga Coach","Class Schedule|list|Morning Batch,Ladies Batch,Evening Batch,Weekend Batch","Transformations|gallery|","Free Trial|form|Goal,Preferred Time","Member Voices|reviews|","Find the Gym|contact|"],
      features: ["Online membership payment","WhatsApp enquiry","BMI calculator","Class timetable","Google Maps"]
    }),
    stream("salon", "Salon & Spa", "Health & Wellness", {
      blurb: "Services, price list, slot booking",
      headline: "Time that belongs to you", sub: "Hair, skin and spa rituals by trained professionals.", cta: "Book a Slot",
      font: "luxury", hero: "centered",
      palettes: [P("Blush","#b76e79","#3d2b2e","#fdf6f4","#2f2023"), P("Noir Gold","#c9a24b","#8d6b8f","#121012","#f5eee6"), P("Sage Spa","#6d8a74","#c99b7a","#f6f7f2","#23302a")],
      pages: ["Home","Services","Price List","Book Online","Contact","Gallery","Packages","Our Team"],
      sections: ["Services|cards|Hair Studio,Skin & Facial,Spa Therapy","Price List|list|Haircut & Styling,Facial,Bridal Makeup,Massage","Lookbook|gallery|","Packages|pricing|Essential,Signature,Bridal","Book a Slot|form|Service,Date,Time","Our Stylists|team|Creative Director,Skin Expert,Therapist","Reviews|reviews|","Visit|contact|"],
      features: ["Online slot booking","WhatsApp reminders","Online payments","Instagram feed","Google Maps","Gift cards"]
    }),
    stream("realestate", "Real Estate", "Property & Build", {
      blurb: "Property listings and lead capture",
      headline: "Find the address you have been looking for", sub: "Verified plots, villas and apartments with clear details.", cta: "View Properties",
      font: "elegant", hero: "full",
      palettes: [P("Estate Navy","#b8934a","#1f4e79","#0e1726","#eef1f6"), P("Terracotta","#b4553a","#2e5e4e","#fbf7f2","#2a201b"), P("Urban Teal","#0f6b6e","#d69a3c","#f6f9f9","#122627")],
      pages: ["Home","Properties","Projects","About","Contact","Site Visit","EMI Calculator","Blog"],
      sections: ["Featured Properties|cards|3 BHK Apartment,Premium Villa,Open Plot","Property Search|form|Location,Budget,Type","Why Us|stats|Projects,Families,Years","Project Gallery|gallery|","Amenities|list|Clubhouse,Security,Parks,Parking","Book a Site Visit|cta|","Client Reviews|reviews|","Office|contact|"],
      features: ["Property filters","EMI calculator","Brochure download","WhatsApp lead button","Google Maps","Virtual tour video"]
    }),
    stream("construction", "Construction", "Property & Build", {
      blurb: "Projects, services, free estimate",
      headline: "Built right, delivered on time", sub: "Residential and commercial construction with transparent planning.", cta: "Get Free Estimate",
      font: "bold", hero: "split",
      palettes: [P("Safety Yellow","#e8a317","#2b2f36","#f7f6f2","#1c1f24"), P("Steel Blue","#2a5d8f","#f07c22","#f5f7fa","#15202c"), P("Concrete Dark","#f28c28","#8a94a3","#16181c","#eceef1")],
      pages: ["Home","Services","Projects","About","Contact","Cost Estimator","Careers"],
      sections: ["Services|cards|Home Construction,Commercial,Renovation","Completed Projects|gallery|","Our Process|steps|Plan,Design,Build,Handover","Track Record|stats|Projects,Sq.ft Built,Years","About the Company|about|","Free Estimate|form|Plot Size,Location,Budget","Client Reviews|reviews|","Contact|contact|"],
      features: ["Cost estimator","WhatsApp enquiry","Project progress photos","Brochure download","Google Maps"]
    }),
    stream("interior", "Interior Design", "Property & Build", {
      blurb: "Portfolio-first design studio",
      headline: "Spaces shaped around how you live", sub: "Modular kitchens, homes and offices, designed end to end.", cta: "Book Consultation",
      font: "editorial", hero: "editorial",
      palettes: [P("Warm Linen","#8c6a52","#3f5a4e","#f5f0e8","#28221d"), P("Charcoal Brass","#b99657","#7c8b84","#171716","#eeebe4"), P("Clay","#b5654a","#44546a","#faf5f1","#2b211e")],
      pages: ["Home","Portfolio","Services","About","Contact","Process","Blog"],
      sections: ["Selected Work|gallery|","Services|cards|Modular Kitchen,Full Home,Office Interiors","Design Process|steps|Meet,Design,Execute,Handover","The Studio|about|","Packages|pricing|Essential,Premium,Signature","Client Notes|reviews|","Consultation|form|Property Type,Budget","Studio Address|contact|"],
      features: ["Filterable portfolio","Cost estimator","WhatsApp enquiry","Instagram feed","Brochure download"]
    }),
    stream("ecommerce", "Online Store", "Retail & Commerce", {
      blurb: "Products, cart and payments",
      headline: "Everything you need, delivered", sub: "Shop quality products with easy payments and quick delivery.", cta: "Shop Now",
      font: "modern", hero: "split",
      palettes: [P("Market Indigo","#4338ca","#f59e0b","#ffffff","#15162b"), P("Fresh Green","#15803d","#ea580c","#f7fbf7","#132419"), P("Mono","#111111","#e4572e","#fafafa","#141414")],
      pages: ["Home","Shop","Categories","Cart","Contact","Offers","Track Order","My Account","About"],
      sections: ["Trending Products|cards|New Arrival,Best Seller,Deal of the Day","Shop by Category|list|Electronics,Home,Personal Care,Groceries","Today's Offers|cta|","Why Shop With Us|steps|Secure Pay,Fast Delivery,Easy Returns","Customer Reviews|reviews|","FAQs|faq|","Support|contact|"],
      features: ["Cart & checkout","UPI / card payments","Order tracking","Coupons","Admin dashboard","WhatsApp order updates"]
    }),
    stream("fashion", "Fashion Boutique", "Retail & Commerce", {
      blurb: "Lookbook and collection showcase",
      headline: "The new season, worn your way", sub: "Curated collections and made-to-measure pieces.", cta: "Explore Collection",
      font: "luxury", hero: "editorial",
      palettes: [P("Ivory Ink","#1d1b1a","#a8432f","#f7f3ec","#1d1b1a"), P("Rani Pink","#a81d5b","#d8a13a","#fff7f9","#2b0f1c"), P("Midnight","#d8c3a5","#8f5d5d","#101014","#f2eee8")],
      pages: ["Home","Collections","Lookbook","Shop","Contact","Custom Tailoring","Size Guide"],
      sections: ["New Collection|cards|Sarees,Lehengas,Men's Ethnic","Lookbook|gallery|","The Label|about|","Custom Stitching|form|Outfit,Occasion,Date","Styled By You|reviews|","Season Sale|cta|","Visit the Boutique|contact|"],
      features: ["Product catalogue","WhatsApp ordering","Online payments","Instagram feed","Size guide"]
    }),
    stream("jewellery", "Jewellery", "Retail & Commerce", {
      blurb: "Premium catalogue and enquiries",
      headline: "Heirlooms in the making", sub: "Certified gold and diamond jewellery, crafted with care.", cta: "View Collections",
      font: "luxury", hero: "centered",
      palettes: [P("Royal Gold","#c6a15b","#7a1f2b","#140d0f","#f6ecd9"), P("Emerald","#c9a552","#0f5c4a","#0b1f1a","#f1efe2"), P("Pearl","#8d6e3f","#5b2a4a","#fbf9f4","#2a2118")],
      pages: ["Home","Collections","Bridal","About","Contact","Gold Rate","Book Visit"],
      sections: ["Collections|cards|Bridal Sets,Diamond,Daily Wear","Today's Rate|list|Gold 22K,Gold 24K,Silver","Craftsmanship|about|","Showcase|gallery|","Store Visit|form|Collection,Date","Trust & Certification|steps|Hallmarked,Certified,Buyback","Reviews|reviews|","Showroom|contact|"],
      features: ["Product catalogue","Live gold rate","WhatsApp enquiry","Video call shopping","Google Maps"]
    }),
    stream("automobile", "Automobile", "Retail & Commerce", {
      blurb: "Showroom, service booking",
      headline: "Drive what moves you", sub: "Sales, service and genuine parts under one roof.", cta: "Book Test Drive",
      font: "tech", hero: "full",
      palettes: [P("Carbon Red","#e10600","#9aa0a6","#0d0e10","#f2f3f5"), P("Electric","#0a66ff","#00d1b2","#f4f6fa","#0f1726"), P("Graphite","#ff7a1a","#64748b","#171a1f","#eef0f3")],
      pages: ["Home","Vehicles","Service","Test Drive","Contact","Finance","Spare Parts"],
      sections: ["Our Range|cards|Hatchback,SUV,Two Wheeler","Service Booking|form|Vehicle Model,Service Type,Date","Services|list|General Service,Denting & Painting,Insurance,Accessories","Showroom Gallery|gallery|","Finance Offers|cta|","Owner Reviews|reviews|","Locate Us|contact|"],
      features: ["Test drive booking","Service booking","EMI calculator","WhatsApp enquiry","Google Maps"]
    }),
    stream("school", "School", "Education", {
      blurb: "Admissions, academics, notices",
      headline: "Where curiosity grows into confidence", sub: "A safe campus with strong academics and room to play.", cta: "Apply for Admission",
      font: "friendly", hero: "split",
      palettes: [P("Campus Blue","#1e4fa3","#f2a007","#f7f9fe","#14213d"), P("Maroon Crest","#7d1f2e","#d29b31","#fdf9f4","#2a1216"), P("Green Field","#1f7a4d","#f26b38","#f6fbf7","#132a1f")],
      pages: ["Home","About","Academics","Admissions","Contact","Gallery","Notice Board","Events","Parent Login","Careers"],
      sections: ["Academics|cards|Primary,Middle School,High School","Principal's Message|about|","Campus Life|gallery|","Notice Board|list|Admissions Open,Exam Schedule,Annual Day,Holidays","Our Strength|stats|Students,Teachers,Years","Admission Enquiry|form|Class,Parent Name","Parents Say|reviews|","Contact|contact|"],
      features: ["Online admission form","Notice board","Fee payment","Parent login portal","Results page","Google Maps"]
    }),
    stream("coaching", "Coaching Institute", "Education", {
      blurb: "Courses, batches and results",
      headline: "Prepare with a plan, not with hope", sub: "Expert faculty, small batches and regular mock tests.", cta: "Join Free Demo Class",
      font: "modern", hero: "split",
      palettes: [P("Topper Violet","#5b32b4","#ffb020","#f9f7ff","#1d1438"), P("Focus Teal","#0d7c80","#f4683c","#f4fbfb","#0f2b2d"), P("Exam Night","#ffc53d","#4f9dff","#0f1424","#eef1fb")],
      pages: ["Home","Courses","Faculty","Results","Contact","Test Series","Study Material","Student Login"],
      sections: ["Courses|cards|Competitive Exams,Foundation,Spoken English","Upcoming Batches|list|Morning Batch,Evening Batch,Weekend Batch,Online Batch","Faculty|team|Maths,Science,English","Results|stats|Selections,Students,Years","Fee Plans|pricing|Single Course,Combo,Full Year","Free Demo|form|Course,Phone","Student Reviews|reviews|","FAQs|faq|","Centre|contact|"],
      features: ["Online enrolment","Student login","Online tests","Video lessons","Fee payment","WhatsApp enquiry"]
    }),
    stream("lawyer", "Law Firm", "Professional Services", {
      blurb: "Practice areas and consultation",
      headline: "Clear advice when it matters most", sub: "Focused legal counsel for individuals and businesses.", cta: "Request Consultation",
      font: "editorial", hero: "editorial",
      palettes: [P("Counsel Navy","#1b2a47","#a8854a","#f8f6f1","#171d2b"), P("Oxblood","#5e1f24","#9c7a45","#faf7f3","#22171a"), P("Slate Gold","#c2a15f","#7f93b0","#12161e","#eceae4")],
      pages: ["Home","Practice Areas","Attorneys","About","Contact","Insights","FAQ"],
      sections: ["Practice Areas|cards|Civil,Family,Corporate","The Firm|about|","Our Advocates|team|Senior Advocate,Partner,Associate","How We Work|steps|Consult,Review,Represent","Consultation Request|form|Matter Type,Preferred Date","Questions|faq|","Chambers|contact|"],
      features: ["Consultation booking","Secure enquiry form","Article / insights blog","Multi-language","Google Maps"]
    }),
    stream("finance", "CA & Finance", "Professional Services", {
      blurb: "Tax, audit, loans, advisory",
      headline: "Your numbers, in safe hands", sub: "GST, income tax, audit and business registrations.", cta: "Talk to an Expert",
      font: "modern", hero: "split",
      palettes: [P("Trust Green","#0b6b4f","#c99a2e","#f7faf8","#0f241d"), P("Bank Blue","#0b3d91","#17a2b8","#f6f8fc","#0e1b33"), P("Graphite Mint","#3fd6a4","#6c8cff","#10141a","#eaf0f4")],
      pages: ["Home","Services","About","Calculators","Contact","Blog","Client Portal"],
      sections: ["Services|cards|GST Filing,Income Tax,Company Registration","Why Clients Stay|stats|Clients,Filings,Years","Due Dates|list|GSTR-1,GSTR-3B,ITR,TDS Return","How It Works|steps|Share Docs,We File,You Relax","Plans|pricing|Basic,Business,Enterprise","Callback|form|Service,Phone","FAQs|faq|","Office|contact|"],
      features: ["Tax calculators","Document upload","Client portal","WhatsApp updates","Online payments"]
    }),
    stream("it", "IT & Startup", "Professional Services", {
      blurb: "SaaS / software company landing",
      headline: "Software that ships and scales", sub: "Product design and engineering for ambitious teams.", cta: "Get Started",
      font: "tech", hero: "centered",
      palettes: [P("Neon Night","#7c5cff","#22d3ee","#0b0d17","#eceefe"), P("Clean Blue","#2563eb","#14b8a6","#ffffff","#0f172a"), P("Ember","#ff6b35","#7c3aed","#fffaf7","#1f1410")],
      pages: ["Home","Product","Pricing","About","Contact","Docs","Blog","Careers"],
      sections: ["Features|cards|Automation,Analytics,Integrations","How It Works|steps|Connect,Configure,Launch","Impact|stats|Users,Uptime,Countries","Pricing|pricing|Starter,Growth,Scale","Customer Stories|reviews|","FAQs|faq|","Start Today|cta|","Contact Sales|contact|"],
      features: ["Login / signup","Admin dashboard","Payment gateway","Live chat","API integration","Analytics"]
    }),
    stream("marketing", "Digital Agency", "Professional Services", {
      blurb: "Services, case studies, leads",
      headline: "Growth you can actually measure", sub: "Brand, ads, social and SEO under one team.", cta: "Get a Free Audit",
      font: "tech", hero: "editorial",
      palettes: [P("Punch","#ff3d71","#5b5bf7","#0f0b1a","#f5f2ff"), P("Sunny","#1f1f1f","#ff8a00","#fff8e7","#1c1a14"), P("Electric Lime","#3b2fd9","#9bd300","#f7f7ff","#141233")],
      pages: ["Home","Services","Case Studies","About","Contact","Blog","Careers"],
      sections: ["Services|cards|Social Media,Performance Ads,SEO","Case Studies|gallery|","Results|stats|Campaigns,Brands,Years","Process|steps|Audit,Strategy,Execute,Report","Retainers|pricing|Launch,Grow,Dominate","Free Audit|form|Website,Monthly Budget","Client Words|reviews|","Say Hello|contact|"],
      features: ["Lead capture forms","Case study pages","WhatsApp button","Blog / CMS","Analytics","Live chat"]
    }),
    stream("travel", "Travel & Tours", "Events & Creative", {
      blurb: "Packages, itineraries, enquiry",
      headline: "Go somewhere that stays with you", sub: "Family trips, pilgrimages and honeymoon packages planned for you.", cta: "Plan My Trip",
      font: "friendly", hero: "full",
      palettes: [P("Lagoon","#0891b2","#f97316","#f3fbfd","#0c2a33"), P("Sunset","#e4572e","#6a3fa0","#fff7f2","#2e1a17"), P("Forest Trail","#2f6b45","#d9a441","#f7f8f1","#1c2b1f")],
      pages: ["Home","Packages","Destinations","About","Contact","Gallery","Visa Help","Blog"],
      sections: ["Popular Packages|cards|Kerala Backwaters,Himachal Escape,Dubai Getaway","Trip Finder|form|Destination,Travel Month,People","Destinations|gallery|","Day-wise Plan|list|Arrival,Sightseeing,Leisure,Departure","Booking Steps|steps|Enquire,Customise,Travel","Traveller Reviews|reviews|","FAQs|faq|","Contact|contact|"],
      features: ["Package filters","Online booking","WhatsApp enquiry","Itinerary PDF","Online payments"]
    }),
    stream("wedding", "Wedding & Events", "Events & Creative", {
      blurb: "Decor, planning, galleries",
      headline: "Your day, beautifully taken care of", sub: "Planning, decor and coordination from first call to last dance.", cta: "Check Our Dates",
      font: "elegant", hero: "centered",
      palettes: [P("Marigold","#c2410c","#be185d","#fff9ef","#35190b"), P("Rose Ivory","#a4546a","#b99661","#fdf8f6","#33202a"), P("Royal Night","#d4af5f","#9d4e7c","#171029","#f4ecfa")],
      pages: ["Home","Services","Gallery","Packages","Contact","About","Venues"],
      sections: ["What We Do|cards|Wedding Decor,Event Planning,Catering","Moments|gallery|","Packages|pricing|Silver,Gold,Platinum","Planning Journey|steps|Talk,Design,Celebrate","Check Date|form|Event Date,Venue,Guests","Couple Stories|reviews|","Contact|contact|"],
      features: ["Date availability form","Video gallery","WhatsApp enquiry","Instagram feed","E-invite pages"]
    }),
    stream("photography", "Photography", "Events & Creative", {
      blurb: "Portfolio with booking",
      headline: "Honest frames of real moments", sub: "Weddings, portraits and product photography.", cta: "Book a Shoot",
      font: "editorial", hero: "editorial",
      palettes: [P("Darkroom","#e7e2d8","#c0532f","#0e0e0e","#eeeae2"), P("Paper","#191919","#b4452d","#f6f4ef","#191919"), P("Film","#d9a05b","#5f8a8b","#1a1614","#f0e9df")],
      pages: ["Home","Portfolio","Services","About","Contact","Client Gallery","Pricing"],
      sections: ["Portfolio|gallery|","Shoots We Do|cards|Weddings,Portraits,Products","About the Photographer|about|","Packages|pricing|Half Day,Full Day,Wedding","Book a Shoot|form|Shoot Type,Date","Kind Words|reviews|","Contact|contact|"],
      features: ["Full-screen galleries","Private client gallery","Online booking","Instagram feed","WhatsApp enquiry"]
    }),
    stream("manufacturing", "Manufacturing", "Industry & Social", {
      blurb: "B2B catalogue and quotes",
      headline: "Precision supply for serious business", sub: "Quality-tested products with dependable delivery schedules.", cta: "Request a Quote",
      font: "tech", hero: "split",
      palettes: [P("Industrial Blue","#12507b","#f29f05","#f4f6f8","#14222e"), P("Forge","#e4611c","#4a5b6c","#15191e","#e9edf0"), P("Plant Green","#1d6b57","#c7a02e","#f6f8f6","#14251f")],
      pages: ["Home","Products","Capabilities","Quality","Contact","About","Export","Careers"],
      sections: ["Product Range|cards|Components,Assemblies,Custom Parts","Capabilities|list|CNC Machining,Fabrication,Packaging,Logistics","Plant & Scale|stats|Capacity,Clients,Years","Quality Process|steps|Source,Produce,Test,Dispatch","About Us|about|","Factory|gallery|","Quote Request|form|Product,Quantity,Company","Contact|contact|"],
      features: ["Product catalogue","Quote request","Brochure download","Multi-language","Google Maps"]
    }),
    stream("agri", "Agriculture & Organic", "Industry & Social", {
      blurb: "Farm produce and dealers",
      headline: "Grown with patience, delivered fresh", sub: "Organic produce and farm inputs from people who farm.", cta: "Order Produce",
      font: "editorial", hero: "full",
      palettes: [P("Harvest","#d19a1c","#3f6b2a","#1b2414","#f3f0df"), P("Leaf","#3b7d3a","#c4752a","#f8f9f0","#1e2a17"), P("Soil","#7a4a28","#6b8f3c","#faf5ec","#2a1d12")],
      pages: ["Home","Products","Our Farm","About","Contact","Dealers","Blog"],
      sections: ["Produce|cards|Cold Pressed Oils,Grains & Millets,Fresh Vegetables","Our Farm|about|","Farm to Home|steps|Grow,Harvest,Pack,Deliver","From the Fields|gallery|","Bulk Order|form|Product,Quantity","Customer Reviews|reviews|","Contact|contact|"],
      features: ["Online orders","Subscription boxes","WhatsApp ordering","Dealer locator","Multi-language"]
    }),
    stream("ngo", "NGO & Trust", "Industry & Social", {
      blurb: "Causes, donations, volunteers",
      headline: "Small acts, lasting change", sub: "Join us in education, health and community work.", cta: "Donate Now",
      font: "friendly", hero: "full",
      palettes: [P("Hope Orange","#e8702a","#1f7a8c","#fffaf4","#2b1d12"), P("Unity Blue","#1d5fa7","#f2b134","#f6f9fd","#12233a"), P("Earth","#3f7d4e","#c8553d","#f8f7f1","#1f2b20")],
      pages: ["Home","Our Causes","Donate","Volunteer","Contact","About","Reports","Events"],
      sections: ["Our Causes|cards|Education,Healthcare,Environment","Our Impact|stats|Lives Reached,Volunteers,Villages","Who We Are|about|","From the Ground|gallery|","Donate|pricing|Supporter,Sponsor,Patron","Volunteer With Us|form|Skill,City","Voices|reviews|","Contact|contact|"],
      features: ["Online donations","80G receipt download","Volunteer registration","Event calendar","Transparency reports"]
    })
  ];
  /* light colour sets come first, so every industry starts clean; dark ones remain selectable */
  const light = p => parseInt(p.bg.slice(1, 3), 16) > 128;
  window.STREAMS.forEach(s => s.palettes.sort((a, b) => light(b) - light(a)));
  window.STREAMS.forEach(s => { s.demo = `demos/${s.id}/index.html`; });
})();
