window.DEMOS = window.DEMOS || {};

DEMOS.school = {
  name: "Greenfield School", tagline: "Nursery to Class 12", fonts: ["Poppins", "Nunito"],
  c: ["#ffffff", "#f3f7ff", "#12243f", "#566580", "#1e4fa3", "#f2a007"], r: [20, 12], head: "bar",
  action: ["Apply now", "Admissions"], address: "Ring Road, Hanamkonda, Warangal", hours: "Office Mon – Sat 9 am – 4 pm",
  foot: "A safe campus where children are known by name and curiosity is taken seriously.",
  hero: { type: "split", img: 0, kicker: "Admissions open for the new year", title: "Happy children learn better", sub: "Strong academics, daily play and teachers who notice when a child needs help.", cta: ["Apply for admission", "Admissions"], cta2: ["Academics", "Academics"], facts: [["25:1", "Class ratio"], ["20+", "Activity clubs"]], tag: "Campus visits every Saturday" },
  b: {
    notice: { t: "ticker", items: [["Now", "Admissions open"], ["Jan 10", "Science exhibition"], ["Jan 24", "Annual day"], ["Feb 2", "Parent-teacher meet"]] },
    levels: { t: "cards", k: "Academics", h: "Three stages, one thread", cta: ["Enquire", "Admissions"], items: [["Early Years", "Play, language and confidence.", "Nursery – UKG", 4], ["Primary & Middle", "Reading, numbers and projects.", "Class 1 – 8", 2], ["High School", "Board preparation with mentoring.", "Class 9 – 12", 5]] },
    principal: { t: "intro", img: 1, k: "Principal's message", h: "We want children who ask why", text: ["Marks matter, and so does a child who can speak up, work with others and try again after failing."], points: ["Two libraries", "Science and computer labs", "Sports every day"] },
    campus: { t: "gallery", k: "Campus life", h: "Beyond the classroom", imgs: [[1, "Main library"], [6, "Reading hall"], [4, "Early learning"], [2, "Writing hour"], [3, "Book corner"], [7, "Study time"]] },
    stats: { t: "stats", items: [["1400", "Students"], ["86", "Teachers"], ["22", "Years"], ["8", "Acre campus"]] },
    calendar: { t: "table", k: "Notice board", h: "Coming up", cols: ["Date", "Event", "For"], rows: [["10 January", "Science exhibition", "Classes 5 – 10"], ["24 January", "Annual day", "All families"], ["2 February", "Parent-teacher meet", "All classes"], ["1 March", "Final exams begin", "Classes 1 – 9"]] },
    quotes: { t: "quotes", k: "Parents", h: "From our families", items: [["My daughter looks forward to Mondays.", "Swapna R", "Class 3 parent"], ["Teachers call us before small problems grow.", "Naveen K", "Class 8 parent"], ["Good balance of study and sports.", "Ayesha M", "Class 10 parent"]] },
    steps: { t: "features", k: "Admissions", h: "How to apply", items: [["Enquire", "Fill the form below."], ["Visit", "Tour the campus with your child."], ["Meet", "A relaxed interaction, no pressure."], ["Enrol", "Submit documents and confirm the seat."]] },
    apply: { t: "form", k: "Enquiry", h: "Admission enquiry", fields: ["Child's name", "Class applying for:select:Nursery/LKG/UKG/1/2/3/4/5/6/7/8/9/11", "Preferred visit date:date", "Questions:area"], submit: "Send enquiry", done: "Thank you. In the live site the admissions office calls you." },
    contact: { t: "contact", k: "Contact", h: "Visit the campus" },
    banner: { t: "banner", img: 6, h: "See a school day for yourself", p: "Join a Saturday campus tour.", cta: ["Book a visit", "Admissions"] }
  },
  pages: [["Home", ["notice", "levels", "principal", "stats", "quotes", "banner"]], ["Academics", ["levels", "principal"]], ["Campus", ["campus", "calendar"]], ["Admissions", ["steps", "apply", "contact"]]]
};

DEMOS.coaching = {
  name: "Ascend Academy", tagline: "Competitive exam coaching", fonts: ["Plus Jakarta Sans", "Inter"],
  c: ["#fcfbff", "#f2effc", "#1c1440", "#615a7e", "#5530b5", "#ffb020"], r: [14, 10], head: "bar",
  action: ["Free demo", "Free Demo"], address: "Ashok Nagar, Hyderabad", hours: "Mon – Sat 7 am – 8 pm",
  foot: "Small batches, weekly tests and mentors who track every student.",
  hero: { type: "split", img: 0, kicker: "Foundation · Banking · Civil services", title: "A plan for every week until exam day", sub: "Structured classes, mock tests and one-to-one mentoring.", cta: ["Join a free demo", "Free Demo"], cta2: ["See courses", "Courses"], facts: [["40", "Students per batch"], ["52", "Weekly tests a year"]] },
  b: {
    courses: { t: "cards", filter: true, k: "Courses", h: "Choose your goal", cta: ["Demo class", "Free Demo"], items: [["Civil Services Foundation", "Prelims and mains with answer writing.", "12 months", 4, "Government"], ["Bank & SSC", "Aptitude, reasoning and speed practice.", "6 months", 3, "Government"], ["School Foundation", "Maths and science for classes 8 to 10.", "Yearly", 6, "School"], ["Spoken English", "Confidence in speaking and interviews.", "3 months", 7, "Skills"]] },
    method: { t: "features", k: "Method", h: "How progress happens", items: [["Teach", "Concept classes with printed notes."], ["Practise", "Daily question sets."], ["Test", "Weekly mock with all-batch rank."], ["Mentor", "Monthly review of weak areas."]] },
    batches: { t: "table", k: "Batches", h: "Starting soon", cols: ["Batch", "Starts", "Timing", "Mode"], rows: [["Civils Morning", "5 January", "7 – 10 am", "Classroom"], ["Bank Evening", "12 January", "6 – 8 pm", "Classroom + online"], ["Weekend SSC", "17 January", "Sat & Sun", "Online"], ["Spoken English", "19 January", "5 – 6 pm", "Classroom"]] },
    faculty: { t: "team", k: "Faculty", h: "Teachers who answer doubts", items: [["Ravi Shankar", "Quantitative Aptitude", "14 years teaching"], ["Anitha Devi", "Polity & History", "Answer-writing mentor"], ["Joseph Paul", "English", "Interview coaching"]] },
    results: { t: "stats", h: "Results at a glance", items: [["320", "Selections"], ["6500", "Students coached"], ["11", "Years"]] },
    fees: { t: "plans", k: "Fees", h: "Transparent fees", cta: ["Try a demo", "Free Demo"], items: [["Online", 1500, ["Live and recorded classes", "Mock tests"]], ["Classroom", 3500, ["Daily classes", "Printed material", "Library access"], true], ["Mentored", 5500, ["Classroom plan", "Weekly one-to-one", "Interview practice"]]], per: "/ month" },
    quotes: { t: "quotes", k: "Students", h: "From the batches", items: [["The weekly rank kept me honest with myself.", "Sai Teja", "Bank aspirant"], ["Answer-writing feedback changed my score.", "Harika P", "Civils batch"], ["I could finally speak in my interview without freezing.", "Imran S", "Spoken English"]] },
    faq: { t: "faq", k: "FAQs", h: "Before you enrol", items: [["Is the demo really free?", "Yes, attend any two classes before paying."], ["Are recordings available?", "Online and classroom students can rewatch for the course period."], ["Do you have hostel help?", "We share a list of nearby hostels."]] },
    demo: { t: "form", k: "Free demo", h: "Sit in on a class", fields: ["Course:select:Civil Services/Bank and SSC/School Foundation/Spoken English", "Date:date", "Mode:select:Classroom/Online"], submit: "Book free demo", done: "Your seat is reserved. In the live site we send the class link." },
    contact: { t: "contact", k: "Centre", h: "Where we teach" }
  },
  pages: [["Home", ["courses", "method", "results", "batches", "quotes", "faq"]], ["Courses", ["courses", "batches", "fees"]], ["Faculty", ["faculty", "method"]], ["Free Demo", ["demo", "faq", "contact"]]]
};

DEMOS.lawyer = {
  name: "Mehta & Rao", tagline: "Advocates and legal advisors", fonts: ["Fraunces", "Work Sans"],
  c: ["#faf8f4", "#f0ece3", "#141d2f", "#5d6472", "#1b2a47", "#a8854a"], r: [2, 2], head: "bar",
  action: ["Consultation", "Consultation"], address: "Near District Court, Visakhapatnam", hours: "Mon – Sat 10 am – 7 pm",
  foot: "Considered advice for families and businesses, explained in plain language.",
  hero: { type: "editorial", img: 0, kicker: "Visakhapatnam · Civil, family and business law", title: "Clear counsel when it counts", sub: "We tell you where you stand, what it may take and what we would do.", cta: ["Request a consultation", "Consultation"], cta2: ["Practice areas", "Practice"] },
  b: {
    areas: { t: "features", k: "Practice areas", h: "Where we help", items: [["Property & civil", "Title checks, disputes, injunctions and partition."], ["Family", "Marriage, maintenance, custody and succession."], ["Business", "Contracts, partnership and recovery matters."], ["Consumer", "Complaints against services and builders."]] },
    firm: { t: "intro", img: 1, k: "The firm", h: "Two decades of courtroom and desk work", text: ["We prefer a settlement that protects you to a fight that only lengthens. When litigation is needed, we prepare thoroughly."], points: ["Written case summary after the first meeting", "Fee terms agreed up front", "Updates after every hearing"] },
    team: { t: "team", k: "People", h: "Your advocates", items: [["Adv. Kavita Mehta", "Senior Partner", "Civil and property"], ["Adv. Suresh Rao", "Partner", "Business and recovery"], ["Adv. Nida Fatima", "Associate", "Family matters"]] },
    how: { t: "features", k: "Process", h: "Working with us", items: [["Consult", "Share facts and documents in confidence."], ["Assess", "We explain options, risk and likely time."], ["Act", "Notices, drafting or filing as agreed."], ["Report", "You hear from us after each step."]] },
    faq: { t: "faq", k: "Questions", h: "Commonly asked", items: [["What should I bring to the first meeting?", "All documents and notices related to the matter, and a short timeline."], ["Is my information confidential?", "Yes. What you share is used only for your matter."], ["Can you say how long a case will take?", "We can give a range after review, but court timelines vary."]] },
    form: { t: "form", k: "Consultation", h: "Tell us briefly", p: "Please do not send sensitive documents through this form.", fields: ["Matter type:select:Property/Civil/Family/Business/Consumer/Other", "Preferred date:date", "Short summary:area"], submit: "Request consultation", done: "Thank you. In the live site the office calls to fix a time." },
    contact: { t: "contact", k: "Chambers", h: "Visit our office" },
    banner: { t: "banner", img: 6, h: "Received a legal notice?", p: "Deadlines matter. Speak to us before you reply.", cta: ["Book a consultation", "Consultation"] }
  },
  pages: [["Home", ["areas", "firm", "how", "faq", "banner"]], ["Practice", ["areas", "how", "faq"]], ["Our Firm", ["firm", "team"]], ["Consultation", ["form", "contact"]]]
};

DEMOS.finance = {
  name: "LedgerWise", tagline: "Chartered accountants", fonts: ["Plus Jakarta Sans", "Inter"],
  c: ["#fbfdfc", "#edf5f1", "#0d2a20", "#556e64", "#0b6b4f", "#c99a2e"], r: [12, 8], head: "bar",
  action: ["Talk to us", "Contact"], address: "C-Scheme, Jaipur", hours: "Mon – Sat 10 am – 6:30 pm",
  foot: "Tax, audit and compliance for small businesses and families.",
  hero: { type: "split", img: 0, kicker: "GST · Income tax · Audit · Registrations", title: "Your books, calm and current", sub: "One team that files on time and tells you what the numbers mean.", cta: ["Book a call", "Contact"], cta2: ["Services", "Services"], facts: [["300+", "Businesses"], ["14", "Years"]] },
  b: {
    services: { t: "cards", k: "Services", h: "What we handle", cta: ["Enquire", "Contact"], items: [["GST Filing", "Monthly returns and reconciliation.", "Monthly", 1], ["Income Tax", "Returns, planning and notices.", "Yearly", 4], ["Company Registration", "Private limited, LLP and MSME.", "One time", 5], ["Audit", "Statutory, tax and internal audit.", "Yearly", 3], ["Bookkeeping", "Clean ledgers and monthly reports.", "Monthly", 2], ["Loans & Projections", "Project reports banks can read.", "On request", 6]] },
    how: { t: "features", k: "How it works", h: "Less chasing, more clarity", items: [["Upload", "Send bills from your phone."], ["We reconcile", "Errors flagged before filing."], ["You approve", "A one-page summary in plain words."], ["We file", "With acknowledgement saved for you."]] },
    due: { t: "table", k: "Calendar", h: "Dates to remember", cols: ["Filing", "Usual due date", "Who"], rows: [["GSTR-1", "11th of the next month", "Monthly GST filers"], ["GSTR-3B", "20th of the next month", "Monthly GST filers"], ["TDS payment", "7th of the next month", "Deductors"], ["Income tax return", "31 July", "Individuals without audit"]], note: "Dates can be changed by notification. Always confirm the current one." },
    emi: { t: "emi", k: "Calculator", h: "Business loan EMI", amount: [100000, 10000000, 1500000, 50000], years: 15 },
    plans: { t: "plans", k: "Plans", h: "Monthly retainers", per: "/ month", cta: ["Choose", "Contact"], items: [["Starter", 1500, ["GST returns", "Basic bookkeeping"]], ["Business", 4500, ["Starter plan", "TDS", "Monthly review call"], true], ["Growth", 12000, ["Business plan", "Payroll", "MIS reports"]]] },
    why: { t: "stats", items: [["300", "Businesses served"], ["5200", "Returns filed"], ["14", "Years of practice"]] },
    faq: { t: "faq", k: "FAQs", h: "Quick answers", items: [["Can you work fully online?", "Yes. Documents and approvals happen digitally."], ["I missed a filing. Can you help?", "Yes. We check the late fee and file as soon as possible."], ["How do you protect my data?", "Access is limited to the team working on your file."]] },
    form: { t: "form", k: "Callback", h: "Ask a question", fields: ["Service:select:GST/Income tax/Registration/Audit/Bookkeeping", "Call date:date", "Your question:area"], submit: "Request a callback", done: "Thank you. In the live site an advisor calls you back." },
    contact: { t: "contact", k: "Office", h: "Meet us" }
  },
  pages: [["Home", ["services", "why", "how", "plans", "faq"]], ["Services", ["services", "plans"]], ["Tools", ["due", "emi"]], ["Contact", ["form", "contact"]]]
};

DEMOS.it = {
  name: "Nimbus Labs", tagline: "Software studio", fonts: ["Space Grotesk", "Inter"],
  c: ["#ffffff", "#f3f5fb", "#0c1030", "#575d7e", "#4f46e5", "#06b6d4"], r: [16, 10], head: "pill",
  action: ["Start a project", "Contact"], address: "Hitech City, Hyderabad", hours: "Mon – Fri 9:30 am – 6:30 pm",
  foot: "We design and build web and mobile products that hold up after launch.",
  hero: { type: "center", img: 3, kicker: "Product engineering", title: "Ship software your users trust", sub: "Strategy, design and engineering in one small senior team.", cta: ["Start a project", "Contact"], cta2: ["Our services", "Services"], facts: [["60+", "Products shipped"], ["9", "Countries"], ["99.9%", "Uptime target"]] },
  b: {
    services: { t: "cards", k: "Services", h: "From idea to scale", cta: ["Discuss", "Contact"], items: [["Product Design", "Research, flows and a clickable prototype.", "2 – 4 weeks", 1], ["Web & Mobile Apps", "Fast, accessible and tested.", "Sprints", 0], ["Cloud & DevOps", "Pipelines, monitoring and cost control.", "Ongoing", 4], ["Data & Automation", "Dashboards and workflows that save hours.", "Project", 2]] },
    how: { t: "features", k: "How we work", h: "Visible progress every week", items: [["Scope", "A short paid discovery with a fixed outcome."], ["Design", "Prototype before code."], ["Build", "Demo every Friday."], ["Run", "Monitoring, fixes and iteration."]] },
    team: { t: "intro", img: 1, k: "Team", h: "Senior people, no hand-offs", text: ["The engineers on your first call are the ones who write your code."], points: ["Code and infrastructure owned by you", "Security review before launch", "Documentation included"] },
    stats: { t: "stats", items: [["60", "Products"], ["28", "Engineers"], ["7", "Years"], ["4", "Week average to first release"]] },
    plans: { t: "plans", yearly: true, per: "/ month", k: "Support plans", h: "After launch", cta: ["Talk to us", "Contact"], items: [["Care", 25000, ["Monitoring", "Security patches", "8 hours of changes"]], ["Grow", 75000, ["Care plan", "40 hours of features", "Monthly roadmap"], true], ["Scale", "Custom", ["Dedicated squad", "On-call cover", "Architecture reviews"]]] },
    quotes: { t: "quotes", k: "Clients", h: "Teams we have helped", items: [["They cut our page load time in half and explained how.", "Rhea Sen", "Founder, sample retail app"], ["Friday demos meant no surprises at the end.", "Mohit Arora", "Operations head"], ["Handover documents were better than our own.", "Daniel Roy", "CTO"]] },
    faq: { t: "faq", k: "FAQ", h: "Practical matters", items: [["Who owns the code?", "You do, fully, from the first commit."], ["Fixed price or time based?", "Discovery is fixed. Build is planned in sprints with a budget cap."], ["Will you sign an NDA?", "Yes, before the first detailed discussion."]] },
    form: { t: "form", k: "Contact", h: "Tell us what you are building", fields: ["Company", "Need:select:New product/Existing app/Cloud/Automation", "Budget:select:Under 5 L/5 to 15 L/15 to 40 L/Above 40 L", "Project summary:area"], submit: "Send brief", done: "Thank you. In the live site we reply within one working day." },
    contact: { t: "contact", k: "Office", h: "Say hello" },
    banner: { t: "banner", img: 4, h: "Have a spec or just a sketch?", p: "Both are fine places to start.", cta: ["Start a project", "Contact"] }
  },
  pages: [["Home", ["services", "how", "stats", "quotes", "banner"]], ["Services", ["services", "plans", "faq"]], ["About", ["team", "stats", "how"]], ["Contact", ["form", "contact"]]]
};

DEMOS.marketing = {
  name: "Loudleaf", tagline: "Growth agency", fonts: ["Space Grotesk", "Work Sans"],
  c: ["#fffaf2", "#fdefdc", "#1b1520", "#6b6170", "#e0355f", "#5b5bf7"], r: [18, 99], head: "pill",
  action: ["Free audit", "Free Audit"], address: "Hauz Khas, New Delhi", hours: "Mon – Fri 10 am – 7 pm",
  foot: "Brand, content and performance marketing with reporting you can read.",
  hero: { type: "editorial", img: 0, kicker: "Social · Ads · SEO · Brand", title: "Marketing that shows its math", sub: "We tie every rupee to leads and sales, and report it weekly.", cta: ["Get a free audit", "Free Audit"], cta2: ["Our work", "Work"] },
  b: {
    strip: { t: "ticker", items: [["SEO", "that compounds"], ["Ads", "with tight tracking"], ["Content", "people share"], ["Brand", "that sticks"]] },
    services: { t: "cards", k: "Services", h: "What we run", cta: ["Ask", "Free Audit"], items: [["Social Media", "Calendar, reels and community.", "Retainer", 1], ["Performance Ads", "Search and social with clear targets.", "Retainer", 6], ["SEO", "Technical fixes and useful content.", "6 month plan", 4], ["Brand Identity", "Name, logo and voice.", "Project", 3]] },
    cases: { t: "cards", v: "over", k: "Sample case studies", h: "What good looks like", items: [["Cloud kitchen launch", "Local ads and creator tie-ups.", "3x orders", 2], ["Clinic lead engine", "Search ads with call tracking.", "42% lower cost", 5], ["D2C skincare", "Email and retargeting flows.", "2.4x repeat", 3]] },
    process: { t: "features", k: "Process", h: "Audit, plan, run, report", items: [["Audit", "Where money leaks today."], ["Strategy", "One page, three priorities."], ["Execute", "Weekly shipping."], ["Report", "Leads and revenue, not vanity."]] },
    roi: { t: "estimate", k: "Planner", h: "What could your budget bring?", note: "Illustrative arithmetic, not a promise of results.", qtyLabel: "Monthly ad budget (₹)", qty: [10000, 500000, 60000, 5000], optLabel: "Assumed return on ad spend", options: [["Conservative 2x", 2], ["Expected 3x", 3], ["Strong 4x", 4]], resultLabel: "Revenue at that return" },
    plans: { t: "plans", per: "/ month", k: "Retainers", h: "Pick a pace", cta: ["Start", "Free Audit"], items: [["Launch", 20000, ["2 channels", "12 posts", "Monthly report"]], ["Grow", 45000, ["3 channels", "Ads management", "Weekly report"], true], ["Scale", 90000, ["Full funnel", "Creative testing", "Dedicated lead"]]] },
    about: { t: "intro", img: 2, k: "About", h: "A small team that reads the data", text: ["No account-manager relay. You speak to the people running your campaigns."], points: ["You own the ad accounts", "No long lock-in", "Plain-language reports"] },
    form: { t: "form", k: "Free audit", h: "Send us your link", p: "We reply with three things to fix first.", fields: ["Website or page", "Monthly budget:select:Under 25k/25k to 75k/75k to 2L/Above 2L", "Main goal:area"], submit: "Request audit", done: "Thank you. In the live site your audit request is logged." },
    contact: { t: "contact", k: "Studio", h: "Coffee is on us" }
  },
  pages: [["Home", ["strip", "services", "cases", "process", "about"]], ["Services", ["services", "plans"]], ["Work", ["cases", "roi"]], ["Free Audit", ["form", "contact"]]]
};
