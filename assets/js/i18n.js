/* ==========================================================================
   i18n : FR (source, lue dans le HTML), AR (RTL), EN
   - [data-i18n="clé"]           → innerHTML traduit
   - [data-i18n-attr="attr:clé"] → attribut traduit (plusieurs séparés par ;)
   - Le français n'est pas dupliqué : il est capturé depuis le DOM au démarrage.
   Intitulés arabes des produits : ceux du site officiel bankassafa.com/ar.
   ========================================================================== */
window.Assafa = window.Assafa || {};
(function (A) {
  "use strict";

  const STATIC = {
    en: {
      "a11y.skip": "Skip to content", "a11y.home": "Bank Assafa, home", "a11y.mainnav": "Main navigation", "a11y.call": "Call customer service, 6066",
      "a11y.lang": "Language", "a11y.menu": "Menu", "a11y.close": "Close", "a11y.crumb": "Breadcrumb",
      "nav.part": "Personal", "nav.pro": "Business", "nav.sol": "Our solutions", "nav.about": "About us", "nav.client": "Client area", "nav.agencies": "Find a branch",
      "cta.become": "Become a client", "cta.call": "Call 6066", "cta.discover": "Discover our solutions", "cta.simulate": "Simulate", "cta.more": "Learn more",
      "cta.open": "Open an account", "cta.advisor": "Talk to an advisor", "cta.rdv": "Book an appointment",
      "hero.pill": "100% Moroccan participative bank",
      "hero.title": "<span>Moroccan heritage.</span><span>A new vision.</span>",
      "hero.lead": "Ethical banking solutions, compliant with the opinions of the Higher Council of Ulema, to bring your projects to life with complete confidence.",
      "hero.f1": "branches from Tangier to Dakhla", "hero.f3.v": "100%", "hero.f2": "customer relations centre", "hero.f3": "participative and Moroccan",
      "hero.video": "Bank Assafa film: Assafa Showroom",
      "hero.card.k": "Assafa Showroom", "hero.card.t": "Find your car and finance it with Mourabaha", "hero.card.cta": "See the offers",
      "sol.title": "Solutions in line with your values, for every stage of your life",
      "sol.lead": "Accounts, financing, savings and Takaful insurance: ethical banking products compliant with the opinions of the Higher Council of Ulema.",
      "p.hissab": "Assafa Hissab", "p.sakane": "Assafa Sakane", "p.sayarat": "Assafa Sayarat", "p.binaa": "Assafa Binaa", "p.akar": "Assafa Akar Mihani", "p.deposit": "Investment deposit",
      "sol.home.alt": "Family house lit up at dusk", "sol.home.t": "Home financing",
      "sol.home.d": "At your request, the bank acquires the home or land of your project, then sells it to you with a profit margin agreed and fixed in advance. You pay in constant monthly instalments over a term fixed in advance.",
      "sol.home.l1": "New or existing home, or land for building", "sol.home.l2": "Transaction costs can be included in the financing", "sol.home.l3": "For individuals, professionals and Moroccans abroad banking in Morocco",
      "sol.accounts.t": "Bank account", "sol.accounts.d": "A current account for your cards, cheques, transfers, direct debits, deposits and withdrawals.",
      "sol.accounts.fact": "account maintenance fees", "sol.accounts.l1": "Value date equal to the transaction date",
      "sol.auto.alt": "Bank Assafa client next to his new car", "sol.auto.t": "Car financing",
      "sol.auto.d": "New or used vehicle: Bank Assafa acquires it at your request and sells it to you with a margin agreed in advance, paid in constant instalments.",
      "sol.auto.showroom": "Assafa Showroom",
      "sol.save.tag": "Moudaraba and Takaful", "sol.save.t": "Savings and investment",
      "sol.save.d": "The investment deposit, based on a Moudaraba contract, invests your funds in the bank's projects. Returns are shared according to a key agreed in advance.",
      "sol.save.l1": "Flexible investment terms", "sol.save.l2": "Full transparency on remuneration terms", "sol.save.l3": "Takaful Retirement Savings, with Wafa Takaful",
      "sol.cards.t": "Bank cards", "sol.cards.d": "Linked to Assafa Hissab for withdrawals and payments, including secure online payments with 3D Secure.",
      "sol.cards.oude.alt": "Al Oude bank card", "sol.cards.oude.t": "Al Oude", "sol.cards.oude": "MAD 2,000 per day, MAD 5,000 per week",
      "sol.cards.anbar.alt": "Al Anbar bank card", "sol.cards.anbar.t": "Al Anbar", "sol.cards.anbar": "Up to MAD 10,000 per day, MAD 25,000 per week",
      "sol.cards.cta": "Discover the cards",
      "sol.pro.alt": "Liberal professions: doctor, lawyer, architect", "sol.pro.t": "Business solutions",
      "sol.pro.d": "Liberal professions, retailers, entrepreneurs and companies: financing solutions in line with your values for your business projects.",
      "sol.pro.l1": "Assafa Akar Mihani: commercial or professional premises", "sol.pro.l2": "Mourabaha Tajhiz Mihani: professional equipment",
      "sol.pro.l3": "Assafa Binaa: construction materials and equipment", "sol.pro.l4": "Dedicated offers for liberal professions", "sol.pro.cta": "Meet an advisor",
      "sim.title": "Simulate your Mourabaha financing", "sim.type": "Financing type", "sim.tab.home": "Property", "sim.tab.auto": "Car",
      "sim.lead": "Instantly estimate your instalments based on the price and the contract term. Free, anonymous and with no commitment.",
      "sim.price.home": "Property price", "u.cur": "MAD", "sim.down": "Down payment", "sim.years": "Contract term", "u.years": "yrs",
      "sim.income": "Net monthly income", "u.dhmonth": "MAD/month", "sim.charges": "Current commitments",
      "sim.income.hint": "Your income and current commitments are used to estimate the share of your income spent on instalments.",
      "sim.monthly": "Your estimated monthly instalment", "sim.l.down": "Down payment", "sim.l.fin": "Amount financed",
      "sim.r.fin": "Amount financed", "sim.r.total": "Total instalments", "sim.debt": "Share of your income spent on instalments",
      "sim.cta": "Request this financing",
      "sim.note": "Indicative, non-contractual simulation. As a participative bank, Bank Assafa does not charge interest: your instalments include a profit margin agreed and fixed in advance, after review of your file.",
      "sim.monthly.short": "Estimated instalment", "sim.cta.short": "Apply",
      "dig.title": "Assafa Mobile, your bank wherever you are",
      "dig.lead": "Open your account remotely, check your accounts and follow your transactions from your phone, securely.",
      "dig.tablist": "Assafa Mobile features",
      "dig.f1.t": "Remote account opening", "dig.f1.d": "Scan your ID card, choose your pack and branch, then sign your contracts.",
      "dig.f2.t": "Account overview", "dig.f2.d": "Your balances and financing on a single screen.",
      "dig.f3.t": "Transaction history", "dig.f3.d": "The history of your transactions, available at any time.",
      "dig.f4.t": "Transfers", "dig.f4.d": "Send money to your beneficiaries from the app.",
      "dig.f5.t": "3D Secure online payments", "dig.f5.d": "Every online purchase is validated with a one-time code received by SMS.",
      "store.ios.s": "Download on the", "store.and.s": "Get it on",
      "dig.t1": "Secure access to your personal area", "dig.t2": "App security guide",
      "ph.su.t": "Become a client", "ph.su.step": "Step 3 of 4", "ph.su.1": "Form completed", "ph.su.2": "Identity verified (ID card)", "ph.su.3": "Pack and branch chosen", "ph.su.4": "Contract signature", "ph.su.cta": "Sign my contracts",
      "ph.hello": "Hello Salma", "ph.acc.t": "My accounts", "ph.acc.total": "Available balance", "ph.acc.dep": "Investment deposit",
      "ph.op.t": "My transactions", "ph.op.1": "Card payment", "ph.op.2": "Transfer received", "ph.op.3": "Assafa Sakane instalment", "ph.op.4": "ATM withdrawal", "ph.op.5": "Water and electricity bill",
      "ph.tr.t": "New transfer", "ph.tr.add": "Add", "ph.tr.amount": "Amount", "ph.tr.reason": "Reference: rent", "ph.tr.cta": "Confirm the transfer",
      "ph.3d.t": "Online payment", "ph.3d.m": "Merchant website", "ph.3d.msg": "Enter the 3D Secure code received by SMS", "ph.3d.cta": "Confirm the payment",
      "ph.tab.1": "Home", "ph.tab.2": "Activity", "ph.tab.3": "Transfers", "ph.tab.4": "Profile",
      "eng.alt1": "Bank Assafa headquarters", "eng.caption": "Bank Assafa headquarters", "eng.title": "Our commitment",
      "eng.quote": "A 100% Moroccan participative bank, true to the values at the heart of our DNA.",
      "eng.lead": "Bank Assafa offers a range of ethical banking products compliant with the guidelines of the Higher Council of Ulema. Its expertise builds on Dar Assafaa, active in alternative finance since 2010 within the Attijariwafa bank group.",
      "eng.n1": "branches across Morocco", "eng.n2": "cities, from Tangier to Dakhla", "eng.n3": "favourable opinion of the Credit Institutions Committee", "eng.n4": "Dar Assafaa founded, a pioneer of alternative financing",
      "eng.values.t": "One bank, five values",
      "eng.v1.t": "Innovation", "eng.v1.d": "Let's build a modern bank together, continuously developing solutions that meet our clients' expectations.",
      "eng.v2.t": "Proactivity", "eng.v2.d": "Let's build lasting relationships with our clients by anticipating their needs today and tomorrow.",
      "eng.v3.t": "Integrity", "eng.v3.d": "Let's act every day with respect, ethics and responsibility, true to the values at the heart of our DNA.",
      "eng.v4.t": "Perseverance", "eng.v4.d": "Let's move forward together with humility and determination, surpassing ourselves every day to meet every challenge.",
      "eng.v5.t": "Performance", "eng.v5.d": "Let's unite our expertise and energy to achieve excellence and build a shared, lasting success.",
      "eng.p1.alt": "Staff training in participative finance", "eng.p1.t": "Participative expertise",
      "eng.p1.d": "Our teams are trained in the principles of participative finance, and our products comply with the opinions of the Sharia Committee for Participative Finance of the Higher Council of Ulema.",
      "eng.p2.alt": "Front of a Bank Assafa branch", "eng.p2.t": "Close to you", "eng.p2.d": "More than 40 branches in 22 cities across the Kingdom, and a customer relations centre on 6066.",
      "eng.p3.alt": "Client using Bank Assafa services on a tablet", "eng.p3.t": "A bank that innovates",
      "eng.p3.d": "Remote account opening with Assafa Mobile, AssafaNet online banking and Assafa Showroom platforms to find your car or your home.",
      "ag.title": "Find a branch", "ag.lead": "More than 40 branches across Morocco. Find the nearest one, call it or request an appointment with an advisor.",
      "ag.search.label": "Search a city, district or address", "ag.search.ph": "City, district, address…", "ag.locate": "Branches near me",
      "news.title": "News", "news.lead": "The latest events and news from Bank Assafa.", "news.all": "All news",
      "news.c.event": "Event", "news.c.product": "New products",
      "news.1.alt": "Construction professionals in front of a building site", "news.1.date": "25–29 November 2026, El Jadida",
      "news.1.t": "Bank Assafa at the International Building Fair, SIB – CONSTRUMAR 2026",
      "news.1.d": "Our experts presented Assafa Sakane, Assafa Binaa, Assafa Akar Mihani and Tajhiz Mihani to help bring your property and business projects to life.",
      "news.2.alt": "Electric vehicle in front of the Bank Assafa stand", "news.2.date": "27–29 October 2026, Casablanca",
      "news.2.t": "Bank Assafa at the Electric Vehicle Show (EVS)", "news.2.d": "At the Casablanca International Fair, our teams presented our financing solutions for electric mobility.",
      "news.3.alt": "Bank Assafa and Wafa Takaful press conference", "news.3.date": "13 February 2024",
      "news.3.t": "Two new Takaful products, with Wafa Takaful", "news.3.d": "Takaful Retirement Savings, the market's first participative retirement savings solution, and Takaful Funeral Expenses Sabr.",
      "nl.title": "Receive the Bank Assafa newsletter", "nl.lead": "Our news, offers and events, straight to your inbox.", "nl.ph": "you@email.com", "nl.cta": "Subscribe",
      "ctaband.title": "Join Bank Assafa, with complete confidence", "ctaband.lead": "Open your account remotely with Assafa Mobile, or meet an advisor in one of our branches.",
      "footer.tagline": "The 100% Moroccan participative bank.", "footer.call": "Customer relations centre", "footer.or": "or",
      "footer.c1": "Bank Assafa", "footer.l.about": "About us", "footer.l.ccfp": "Sharia Committee", "footer.l.org": "Organisation chart", "footer.l.fin": "Financial statements",
      "footer.l.careers": "Careers", "footer.l.news": "News", "footer.c2": "Products and services", "footer.l.cards": "Bank cards", "footer.l.takaful": "Takaful insurance",
      "footer.c3": "Support", "footer.l.contact": "Contact us", "footer.l.faq": "Your questions", "footer.l.claims": "Complaints", "footer.l.fees": "Price list",
      "footer.l.security": "Security guide", "footer.l.zakat": "Zakat calculator", "footer.l.block": "Card blocking", "footer.c4": "Follow us", "footer.l.net": "AssafaNet online banking",
      "footer.legal": "Legal notice", "footer.privacy": "Personal data protection", "footer.cookies": "Cookies and security", "footer.sitemap": "Sitemap",
      "footer.copy": "© 2026 Bank Assafa, Attijariwafa bank group. All rights reserved.",
      "onb.title": "Open your account remotely", "onb.lead": "Open your participative bank account online with the Assafa Mobile app, in four steps.",
      "onb.s1.t": "Download Assafa Mobile", "onb.s1.d": "Tap “Become a client” and fill in the form.",
      "onb.s2.t": "Verify your identity", "onb.s2.d": "Scan your national ID card or digital identity.",
      "onb.s3.t": "Choose your pack", "onb.s3.d": "And the branch that will support you.",
      "onb.s4.t": "Sign your contracts", "onb.s4.d": "Your application is complete.",
      "onb.cb.title": "Prefer some guidance?", "onb.cb.lead": "Leave your details and an advisor will call you back to prepare your account opening, or book an appointment at the branch of your choice.",
      "onb.cb.submit": "Get a call back",
      "f.fullname": "Full name", "f.phone": "Mobile phone", "f.city": "City", "f.first": "First name", "f.last": "Last name", "f.email": "Email",
      "f.status": "Employment status", "f.choose": "Select",
      "f.st.employee": "Employee", "f.st.civil": "Civil servant", "f.st.trader": "Retailer", "f.st.liberal": "Liberal profession", "f.st.ceo": "Company director", "f.st.mre": "Moroccan living abroad", "f.st.other": "Other",
      "f.consent": "I have read and accept the general terms of use set out in the legal notice, in particular the section on personal data protection.",
      "f.cndp": "In accordance with Law 09-08, you have the right to access, rectify and object to the processing of your personal data. This processing is authorised under number A-GC-315/2020.",
      "acc.title": "Access your client area", "acc.lead": "Check your accounts and carry out your transactions online with AssafaNet, or from your phone with Assafa Mobile.",
      "acc.net": "Log in to AssafaNet", "acc.note": "Never share your login details or codes, by phone, email, SMS or QR code.", "acc.guide": "Read the security guide",
      "lead.title": "Your financing request", "lead.submit": "Send my request", "lead.note": "No commitment: an advisor reviews your project and gets back to you.",
      "rdv.title": "Book an appointment", "rdv.agency": "Branch", "rdv.topic": "Purpose of the appointment",
      "rdv.t.account": "Opening an account", "rdv.t.home": "Home financing", "rdv.t.auto": "Car financing", "rdv.t.savings": "Investment deposit", "rdv.t.takaful": "Takaful insurance", "rdv.t.pro": "Business project",
      "rdv.date": "Preferred date", "rdv.hint": "Monday to Friday. Your advisor will contact you to confirm the time.", "rdv.slot": "Preferred time", "rdv.submit": "Request this appointment",
      "p.crumb.home": "Home", "pp.pill": "Assafa Sakane, home financing", "pp.title": "Become a homeowner, in line with your values",
      "pp.lead": "With Assafa Sakane, also called Mourabaha Sakane, the bank acquires the property you have chosen, then sells it to you with a profit margin agreed and fixed in advance. You pay in constant monthly instalments.",
      "pp.cta.apply": "Apply online",
      "pp.f1.t": "Mourabaha", "pp.f1": "contract compliant with the opinions of the Higher Council of Ulema", "pp.f2.t": "Fixed margin", "pp.f2": "agreed and fixed in advance",
      "pp.f3.t": "Constant instalments", "pp.f3": "over a term fixed in advance", "pp.f4.t": "Costs included", "pp.f4": "transaction costs can be included in the financing",
      "pp.offers.t": "A solution for every property project",
      "pp.offers.lead": "For individuals and professionals (civil servants, employees, liberal professions, entrepreneurs, retailers, Moroccans abroad) banking in Morocco.",
      "pp.o1.t": "Buy a home", "pp.o1.d": "New or existing home for residential use, or land intended for building your home.",
      "pp.o2.t": "Build", "pp.o2.d": "The bank acquires the construction materials and equipment for your property, then sells them to you with a margin agreed in advance.",
      "pp.o3.t": "Business premises", "pp.o3.d": "Property or land for professional use; the financing can cover the costs of both transactions.",
      "pp.o4.tag": "Assafa Takaful Dari", "pp.o4.t": "Protect your financing", "pp.o4.d": "Assafa Takaful Dari and Assafa Takaful Ousra, with Wafa Takaful, secure your home Mourabaha.",
      "pp.sim.t": "Estimate your monthly instalments",
      "pp.steps.t": "How your Mourabaha works",
      "pp.s1.t": "Simulation", "pp.s1.d": "Estimate your instalments based on the property price and the contract term.",
      "pp.s2.t": "Financing request", "pp.s2.d": "Send your request online or meet an advisor at a branch.",
      "pp.s3.t": "Acquisition by the bank", "pp.s3.d": "Bank Assafa acquires the property you have chosen, at your request.",
      "pp.s4.t": "Resale and instalments", "pp.s4.d": "The bank sells you the property with a margin fixed in advance; you pay in constant monthly instalments.",
      "pp.docs.t": "Preparing your file", "pp.docs.lead": "Indicative list: your advisor will tell you which documents are required for your situation.",
      "pp.d1": "Electronic national ID card (CIN)", "pp.d2": "Recent proof of income", "pp.d3": "Bank statements for the last few months", "pp.d4": "Property documents: sales agreement, land title",
      "pp.faq.t": "Frequently asked questions",
      "pp.q1": "What is an Assafa Sakane contract?", "pp.a1": "Assafa Sakane, also called Mourabaha Sakane, is a contract under which the bank acquires a property at your request in order to sell it to you with a profit margin agreed and fixed in advance. Payment is made in constant monthly instalments over a term fixed in advance.",
      "pp.q2": "Can the margin change during the contract?", "pp.a2": "No. The profit margin is agreed and fixed in advance: your monthly instalments stay the same for the whole term of the contract.",
      "pp.q3": "Can transaction costs be financed?", "pp.a3": "Yes, all transaction costs can be included in the financing.",
      "pp.q4": "Who is eligible?", "pp.a4": "Individuals and professionals banking in Morocco: civil servants, employees, liberal professions, entrepreneurs, retailers and Moroccans living abroad.",
      "pp.q5": "How can I protect my financing?", "pp.a5": "Assafa Takaful Dari and Assafa Takaful Ousra, launched with Wafa Takaful, secure the home Mourabaha.",
      "pp.req.t": "Apply for Assafa Sakane financing", "pp.req.lead": "Leave your details: an advisor reviews your project and gets back to you.",
      "pp.req.b1": "Personalised review of your project", "pp.req.b2": "No commitment", "pp.req.b3": "Any questions? Call",
      "pp.f.type": "Property type", "pp.t.social": "Social housing", "pp.t.flat": "Apartment", "pp.t.house": "House", "pp.t.villa": "Villa", "pp.t.riad": "Riad or traditional property",
      "pp.t.land": "Bare land", "pp.t.build": "Construction", "pp.t.shop": "Commercial premises", "pp.t.office": "Professional office",
      "pp.f.amount": "Property price", "pp.f.down": "Down payment"
    },

    ar: {
      "a11y.skip": "الانتقال إلى المحتوى", "a11y.home": "بنك الصفاء، الصفحة الرئيسية", "a11y.mainnav": "التنقل الرئيسي", "a11y.call": "الاتصال بمركز العلاقة مع الزبناء، 6066",
      "a11y.lang": "اللغة", "a11y.menu": "القائمة", "a11y.close": "إغلاق", "a11y.crumb": "مسار التصفح",
      "nav.part": "الأفراد", "nav.pro": "المهنيون", "nav.sol": "حلولنا", "nav.about": "من نحن", "nav.client": "الفضاء الخاص", "nav.agencies": "شبكة الوكالات",
      "cta.become": "كن زبونًا", "cta.call": "اتصل بالرقم 6066", "cta.discover": "اكتشف حلولنا", "cta.simulate": "محاكاة", "cta.more": "اعرف المزيد",
      "cta.open": "فتح حساب", "cta.advisor": "تحدث إلى مستشار", "cta.rdv": "حجز موعد",
      "hero.pill": "بنك تشاركي مغربي 100%",
      "hero.title": "<span>إرث مغربي.</span><span>رؤية جديدة.</span>",
      "hero.lead": "حلول بنكية أخلاقية، مطابقة لآراء المجلس العلمي الأعلى، لتحقيق مشاريعكم بكل ثقة.",
      "hero.f1": "وكالة من طنجة إلى الداخلة", "hero.f3.v": "100%", "hero.f2": "مركز العلاقة مع الزبناء", "hero.f3": "تشاركي ومغربي",
      "hero.video": "فيلم بنك الصفاء: Assafa Showroom",
      "hero.card.k": "Assafa Showroom", "hero.card.t": "اختر سيارتك وموّلها بالمرابحة", "hero.card.cta": "اكتشف العروض",
      "sol.title": "حلول تنسجم مع قيمكم، لكل مرحلة من مراحل حياتكم",
      "sol.lead": "حسابات وتمويلات وادخار وتأمين تكافلي: منتجات بنكية أخلاقية، مطابقة لآراء المجلس العلمي الأعلى.",
      "p.hissab": "حساب الصفاء", "p.sakane": "سكن الصفاء", "p.sayarat": "سيارات الصفاء", "p.binaa": "بناء الصفاء", "p.akar": "عقار مهني الصفاء", "p.deposit": "الوديعة الاستثمارية",
      "sol.home.alt": "منزل عائلي مضاء عند الغروب", "sol.home.t": "التمويل العقاري",
      "sol.home.d": "يشتري البنك، بطلب منكم، المسكن أو البقعة الأرضية موضوع مشروعكم، ثم يبيعه لكم مقابل هامش ربح متفق عليه ومحدد مسبقًا. تسددون الثمن على أقساط شهرية ثابتة في مدة محددة مسبقًا.",
      "sol.home.l1": "عقار جديد أو قديم، أو بقعة أرضية لبناء مسكن", "sol.home.l2": "إمكانية دمج مصاريف الاقتناء في التمويل", "sol.home.l3": "للأفراد والمهنيين والمغاربة المقيمين بالخارج المتوفرين على حساب بنكي في المغرب",
      "sol.accounts.t": "الحساب البنكي", "sol.accounts.d": "حساب جارٍ تحت الطلب لبطائقكم وشيكاتكم وتحويلاتكم واقتطاعاتكم وعمليات الإيداع والسحب.",
      "sol.accounts.fact": "مصاريف تسيير الحساب", "sol.accounts.l1": "تاريخ القيمة هو تاريخ تسجيل العملية",
      "sol.auto.alt": "زبون بنك الصفاء بجانب سيارته الجديدة", "sol.auto.t": "تمويل السيارات",
      "sol.auto.d": "سيارة جديدة أو مستعملة: يشتريها بنك الصفاء بطلب منكم ثم يبيعها لكم مقابل هامش ربح متفق عليه مسبقًا، تسددونه على أقساط ثابتة.",
      "sol.auto.showroom": "Assafa Showroom",
      "sol.save.tag": "المضاربة والتكافل", "sol.save.t": "الادخار والاستثمار",
      "sol.save.d": "الوديعة الاستثمارية مبنية على عقد مضاربة، يستثمر بموجبه البنك أموالكم في مشاريعه، وتوزَّع العوائد المحققة حسب النسب المتفق عليها مسبقًا.",
      "sol.save.l1": "مرونة في فترات الاستثمار", "sol.save.l2": "شفافية تامة في شروط توزيع العوائد", "sol.save.l3": "الصفاء تكافل للتقاعد، مع تكافل الوفاء",
      "sol.cards.t": "البطاقات البنكية", "sol.cards.d": "مرتبطة بحساب الصفاء للسحب والأداء، بما في ذلك الأداء الآمن عبر الإنترنت بفضل تقنية 3D Secure.",
      "sol.cards.oude.alt": "بطاقة العود البنكية", "sol.cards.oude.t": "بطاقة العود", "sol.cards.oude": "2000 درهم في اليوم و5000 درهم في الأسبوع",
      "sol.cards.anbar.alt": "بطاقة العنبر البنكية", "sol.cards.anbar.t": "بطاقة العنبر", "sol.cards.anbar": "حتى 10.000 درهم في اليوم و25.000 درهم في الأسبوع",
      "sol.cards.cta": "اكتشف البطاقات",
      "sol.pro.alt": "أصحاب المهن الحرة: طبيب ومهندس معماري ومحامٍ", "sol.pro.t": "حلول للمهنيين",
      "sol.pro.d": "أصحاب المهن الحرة والتجار والمقاولون والشركات: حلول تمويلية متوافقة مع قيمكم لمشاريعكم المهنية.",
      "sol.pro.l1": "عقار مهني الصفاء: محل تجاري أو مهني", "sol.pro.l2": "مرابحة تجهيز مهني: التجهيزات المهنية",
      "sol.pro.l3": "بناء الصفاء: مواد ومعدات البناء", "sol.pro.l4": "عروض مخصصة لأصحاب المهن الحرة", "sol.pro.cta": "لقاء مستشار",
      "sim.title": "احسب تمويلك بالمرابحة", "sim.type": "نوع التمويل", "sim.tab.home": "عقاري", "sim.tab.auto": "سيارات",
      "sim.lead": "قدّروا أقساطكم فورًا حسب ثمن العقار ومدة العقد. محاكاة مجانية ومجهولة الهوية ودون أي التزام.",
      "sim.price.home": "ثمن العقار", "u.cur": "درهم", "sim.down": "المساهمة الشخصية", "sim.years": "مدة العقد", "u.years": "سنة",
      "sim.income": "الدخل الشهري الصافي", "u.dhmonth": "درهم/شهر", "sim.charges": "الالتزامات الجارية",
      "sim.income.hint": "يُستعمل دخلكم والتزاماتكم الجارية لتقدير الحصة المخصصة للأقساط من دخلكم.",
      "sim.monthly": "قسطكم الشهري التقديري", "sim.l.down": "المساهمة", "sim.l.fin": "المبلغ المموَّل",
      "sim.r.fin": "المبلغ المموَّل", "sim.r.total": "مجموع الأقساط", "sim.debt": "حصة الأقساط من دخلكم",
      "sim.cta": "طلب هذا التمويل",
      "sim.note": "محاكاة استدلالية وغير تعاقدية. بصفته بنكًا تشاركيًا، لا يتعامل بنك الصفاء بالفائدة: تتضمن أقساطكم هامش ربح متفقًا عليه ومحددًا مسبقًا بعد دراسة ملفكم.",
      "sim.monthly.short": "القسط التقديري", "sim.cta.short": "قدّم طلبك",
      "dig.title": "Assafa Mobile، بنكك معك أينما كنت",
      "dig.lead": "افتحوا حسابكم عن بعد، واطلعوا على حساباتكم وتتبعوا عملياتكم من هاتفكم، بكل أمان.",
      "dig.tablist": "خصائص تطبيق Assafa Mobile",
      "dig.f1.t": "فتح الحساب عن بعد", "dig.f1.d": "امسحوا بطاقتكم الوطنية، واختاروا باقتكم ووكالتكم، ثم وقّعوا عقودكم.",
      "dig.f2.t": "الاطلاع على الحسابات", "dig.f2.d": "أرصدتكم وتمويلاتكم في شاشة واحدة.",
      "dig.f3.t": "تتبع العمليات", "dig.f3.d": "سجل عملياتكم متاح في أي وقت.",
      "dig.f4.t": "التحويلات", "dig.f4.d": "حوّلوا الأموال إلى المستفيدين من التطبيق.",
      "dig.f5.t": "الأداء عبر الإنترنت 3D Secure", "dig.f5.d": "يتم تأكيد كل عملية شراء عبر الإنترنت برمز صالح لمرة واحدة يصلكم عبر رسالة نصية.",
      "store.ios.s": "حمّله من", "store.and.s": "متوفر على",
      "dig.t1": "ولوج آمن إلى فضائكم الخاص", "dig.t2": "دليل أمان التطبيق",
      "ph.su.t": "كن زبونًا", "ph.su.step": "المرحلة 3 من 4", "ph.su.1": "ملء الاستمارة", "ph.su.2": "التحقق من الهوية (البطاقة الوطنية)", "ph.su.3": "اختيار الباقة والوكالة", "ph.su.4": "توقيع العقود", "ph.su.cta": "وقّع عقودي",
      "ph.hello": "مرحبًا سلمى", "ph.acc.t": "حساباتي", "ph.acc.total": "الرصيد المتاح", "ph.acc.dep": "الوديعة الاستثمارية",
      "ph.op.t": "عملياتي", "ph.op.1": "أداء بالبطاقة", "ph.op.2": "تحويل وارد", "ph.op.3": "قسط سكن الصفاء", "ph.op.4": "سحب من الشباك الأوتوماتيكي", "ph.op.5": "فاتورة الماء والكهرباء",
      "ph.tr.t": "تحويل جديد", "ph.tr.add": "إضافة", "ph.tr.amount": "المبلغ", "ph.tr.reason": "السبب: الكراء", "ph.tr.cta": "تأكيد التحويل",
      "ph.3d.t": "أداء عبر الإنترنت", "ph.3d.m": "موقع التاجر", "ph.3d.msg": "أدخلوا رمز 3D Secure الذي توصلتم به عبر رسالة نصية", "ph.3d.cta": "تأكيد الأداء",
      "ph.tab.1": "الرئيسية", "ph.tab.2": "العمليات", "ph.tab.3": "التحويلات", "ph.tab.4": "حسابي",
      "eng.alt1": "المقر الرئيسي لبنك الصفاء", "eng.caption": "المقر الرئيسي لبنك الصفاء", "eng.title": "التزامنا",
      "eng.quote": "بنك تشاركي مغربي 100%، وفيّ للقيم التي تشكل جوهر هويتنا.",
      "eng.lead": "يقترح بنك الصفاء مجموعة متكاملة من المنتجات البنكية الأخلاقية، المطابقة لتوصيات المجلس العلمي الأعلى. وتستند خبرته إلى دار الصفاء، الحاضرة في مجال التمويل البديل منذ سنة 2010 ضمن مجموعة التجاري وفا بنك.",
      "eng.n1": "وكالة عبر ربوع المغرب", "eng.n2": "مدينة، من طنجة إلى الداخلة", "eng.n3": "الرأي الإيجابي للجنة مؤسسات الائتمان", "eng.n4": "إنشاء دار الصفاء، رائدة التمويلات البديلة",
      "eng.values.t": "بنك مرتكز على خمس قيم",
      "eng.v1.t": "الابتكار", "eng.v1.d": "لنبنِ معًا بنكًا عصريًا، من خلال التطوير المستمر لحلول تواكب تطلعات زبنائنا وتلبي احتياجاتهم.",
      "eng.v2.t": "الاستباقية", "eng.v2.d": "نحرص على القرب الدائم من زبنائنا، من خلال فهم تطلعاتهم ومواكبة احتياجاتهم اليوم وغدًا.",
      "eng.v3.t": "النزاهة", "eng.v3.d": "لنعمل يوميًا بروح الاحترام والأخلاق والمسؤولية، أوفياء للقيم التي تشكل جوهر هويتنا.",
      "eng.v4.t": "المثابرة", "eng.v4.d": "لنتقدّم معًا بتواضع وعزيمة، متجاوزين أنفسنا كل يوم لمواجهة مختلف التحديات وتحقيق النجاح.",
      "eng.v5.t": "الفعالية", "eng.v5.d": "لنوحّد خبراتنا وطاقاتنا لبلوغ التميز وبناء نجاح جماعي ومستدام.",
      "eng.p1.alt": "تكوين الفرق في مجال المالية التشاركية", "eng.p1.t": "خبرة تشاركية",
      "eng.p1.d": "فرقنا مكوّنة في مبادئ المالية التشاركية، ومنتجاتنا مطابقة لآراء اللجنة الشرعية للمالية التشاركية المنبثقة عن المجلس العلمي الأعلى.",
      "eng.p2.alt": "واجهة وكالة بنك الصفاء", "eng.p2.t": "قريبون منكم", "eng.p2.d": "أكثر من 40 وكالة في 22 مدينة عبر المملكة، ومركز للعلاقة مع الزبناء على الرقم 6066.",
      "eng.p3.alt": "زبون يطّلع على خدمات بنك الصفاء عبر لوحته الإلكترونية", "eng.p3.t": "بنك مبتكر",
      "eng.p3.d": "فتح الحساب عن بعد عبر Assafa Mobile، والبنك عبر الإنترنت الصفاء نت، ومنصات Assafa Showroom لاختيار سيارتكم أو مسكنكم.",
      "ag.title": "شبكة الوكالات", "ag.lead": "أكثر من 40 وكالة عبر ربوع المغرب. جدوا أقرب وكالة إليكم، واتصلوا بها أو اطلبوا موعدًا مع مستشار.",
      "ag.search.label": "ابحث عن مدينة أو حي أو عنوان", "ag.search.ph": "المدينة، الحي، العنوان…", "ag.locate": "الوكالات القريبة مني",
      "news.title": "مستجدات بنك الصفاء", "news.lead": "آخر أحداث ومستجدات بنك الصفاء.", "news.all": "كل المستجدات",
      "news.c.event": "حدث", "news.c.product": "منتجات جديدة",
      "news.1.alt": "مهنيو البناء أمام ورش", "news.1.date": "من 25 إلى 29 نونبر 2026، الجديدة",
      "news.1.t": "بنك الصفاء يشارك في المعرض الدولي للبناء SIB – CONSTRUMAR 2026",
      "news.1.d": "قدّم خبراؤنا سكن الصفاء وبناء الصفاء وعقار مهني الصفاء ومرابحة تجهيز مهني لتحقيق مشاريعكم العقارية والمهنية.",
      "news.2.alt": "سيارة كهربائية أمام رواق بنك الصفاء", "news.2.date": "من 27 إلى 29 أكتوبر 2026، الدار البيضاء",
      "news.2.t": "بنك الصفاء في معرض السيارات الكهربائية (EVS)", "news.2.d": "بالمعرض الدولي للدار البيضاء، قدّم فريقنا حلولنا التمويلية للتنقل الكهربائي.",
      "news.3.alt": "الندوة الصحفية لبنك الصفاء وتكافل الوفاء", "news.3.date": "13 فبراير 2024",
      "news.3.t": "منتجان تكافليان جديدان مع تكافل الوفاء", "news.3.d": "الصفاء تكافل للتقاعد، أول حل تشاركي للادخار من أجل التقاعد في السوق، والصفاء تكافل الصبر لمصاريف الجنازة.",
      "nl.title": "توصلوا بالنشرة الإخبارية لبنك الصفاء", "nl.lead": "مستجداتنا وعروضنا وأحداثنا، مباشرة في بريدكم الإلكتروني.", "nl.ph": "بريدك@الإلكتروني", "nl.cta": "اشترك",
      "ctaband.title": "انضموا إلى بنك الصفاء، بكل ثقة", "ctaband.lead": "افتحوا حسابكم عن بعد عبر Assafa Mobile، أو التقوا بمستشار في إحدى وكالاتنا.",
      "footer.tagline": "البنك التشاركي المغربي 100%.", "footer.call": "مركز العلاقة مع الزبناء", "footer.or": "أو",
      "footer.c1": "بنك الصفاء", "footer.l.about": "من نحن", "footer.l.ccfp": "اللجنة الشرعية للمالية التشاركية", "footer.l.org": "الهيكل التنظيمي", "footer.l.fin": "البيانات المالية",
      "footer.l.careers": "التوظيف", "footer.l.news": "المستجدات", "footer.c2": "المنتجات والخدمات", "footer.l.cards": "البطاقات البنكية", "footer.l.takaful": "التأمين التكافلي",
      "footer.c3": "المساعدة", "footer.l.contact": "اتصل بنا", "footer.l.faq": "تساؤلاتكم", "footer.l.claims": "الشكايات", "footer.l.fees": "قائمة الأسعار",
      "footer.l.security": "دليل الأمان", "footer.l.zakat": "محاكاة قدر نصاب الزكاة", "footer.l.block": "التعرض على البطاقة", "footer.c4": "تابعونا", "footer.l.net": "الصفاء نت، البنك عبر الإنترنت",
      "footer.legal": "الإشعار القانوني", "footer.privacy": "حماية المعطيات الشخصية", "footer.cookies": "ملفات تعريف الارتباط والأمان", "footer.sitemap": "خريطة الموقع",
      "footer.copy": "© 2026 بنك الصفاء، مجموعة التجاري وفا بنك. جميع الحقوق محفوظة.",
      "onb.title": "افتحوا حسابكم عن بعد", "onb.lead": "افتحوا حسابكم البنكي التشاركي عبر الإنترنت بواسطة تطبيق Assafa Mobile، في أربع مراحل.",
      "onb.s1.t": "حمّلوا تطبيق Assafa Mobile", "onb.s1.d": "انقروا على «كن زبونًا» واملؤوا الاستمارة.",
      "onb.s2.t": "تحققوا من هويتكم", "onb.s2.d": "امسحوا بطاقتكم الوطنية أو هويتكم الرقمية.",
      "onb.s3.t": "اختاروا باقتكم", "onb.s3.d": "والوكالة التي سترافقكم.",
      "onb.s4.t": "وقّعوا عقودكم", "onb.s4.d": "يتم استكمال طلبكم.",
      "onb.cb.title": "تفضلون المرافقة؟", "onb.cb.lead": "اتركوا معلوماتكم ليتصل بكم مستشار لتحضير فتح حسابكم، أو احجزوا موعدًا في الوكالة التي تختارونها.",
      "onb.cb.submit": "اتصلوا بي",
      "f.fullname": "الاسم الكامل", "f.phone": "الهاتف المحمول", "f.city": "المدينة", "f.first": "الاسم الشخصي", "f.last": "الاسم العائلي", "f.email": "البريد الإلكتروني",
      "f.status": "الوضعية المهنية", "f.choose": "اختر",
      "f.st.employee": "أجير", "f.st.civil": "موظف", "f.st.trader": "تاجر", "f.st.liberal": "مهنة حرة", "f.st.ceo": "مسير شركة", "f.st.mre": "مغربي مقيم بالخارج", "f.st.other": "أخرى",
      "f.consent": "لقد قرأت وأوافق على شروط الاستخدام العامة الظاهرة في الإشعار القانوني، وخاصة الإشارة المتعلقة بحماية المعطيات الشخصية.",
      "f.cndp": "وفقًا للقانون 09-08، لديكم حق الولوج إلى معطياتكم الشخصية وتصحيحها والتعرض على معالجتها. هذه المعالجة مرخص لها تحت الرقم A-GC-315/2020.",
      "acc.title": "الولوج إلى فضائكم الخاص", "acc.lead": "اطلعوا على حساباتكم وأنجزوا عملياتكم عبر الإنترنت بواسطة الصفاء نت، أو من هاتفكم عبر Assafa Mobile.",
      "acc.net": "الدخول إلى الصفاء نت", "acc.note": "لا تشاركوا أبدًا معرّفاتكم أو رموزكم، لا عبر الهاتف ولا البريد الإلكتروني ولا الرسائل النصية ولا رمز QR.", "acc.guide": "اقرأ دليل الأمان",
      "lead.title": "طلب التمويل الخاص بكم", "lead.submit": "إرسال طلبي", "lead.note": "دون أي التزام: يدرس مستشار مشروعكم ثم يتصل بكم.",
      "rdv.title": "حجز موعد", "rdv.agency": "الوكالة", "rdv.topic": "موضوع الموعد",
      "rdv.t.account": "فتح حساب", "rdv.t.home": "تمويل عقاري", "rdv.t.auto": "تمويل السيارات", "rdv.t.savings": "الوديعة الاستثمارية", "rdv.t.takaful": "التأمين التكافلي", "rdv.t.pro": "مشروع مهني",
      "rdv.date": "التاريخ المرغوب", "rdv.hint": "من الاثنين إلى الجمعة. سيتصل بكم مستشاركم لتأكيد التوقيت.", "rdv.slot": "التوقيت المرغوب", "rdv.submit": "طلب هذا الموعد",
      "p.crumb.home": "الرئيسية", "pp.pill": "سكن الصفاء، التمويل العقاري", "pp.title": "امتلكوا مسكنكم، بما ينسجم مع قيمكم",
      "pp.lead": "مع سكن الصفاء، أو مرابحة السكن، يشتري البنك العقار الذي اخترتموه شراءً حقيقيًا، ثم يبيعه لكم مقابل هامش ربح متفق عليه ومحدد مسبقًا. تسددون الثمن على أقساط شهرية ثابتة.",
      "pp.cta.apply": "قدّموا طلبكم عبر الإنترنت",
      "pp.f1.t": "المرابحة", "pp.f1": "عقد مطابق لآراء المجلس العلمي الأعلى", "pp.f2.t": "هامش ربح ثابت", "pp.f2": "متفق عليه ومحدد مسبقًا",
      "pp.f3.t": "أقساط ثابتة", "pp.f3": "في مدة محددة مسبقًا", "pp.f4.t": "المصاريف مدمجة", "pp.f4": "إمكانية دمج مصاريف الاقتناء في التمويل",
      "pp.offers.t": "حل لكل مشروع عقاري",
      "pp.offers.lead": "للأفراد والمهنيين (الموظف، الأجير، المهن الحرة، المقاول، التاجر، المغاربة المقيمين بالخارج) المتوفرين على حساب بنكي في المغرب.",
      "pp.o1.t": "اقتناء مسكن", "pp.o1.d": "عقار جديد أو قديم من أجل السكن، أو بقعة أرضية من أجل بناء مسكنكم.",
      "pp.o2.t": "البناء", "pp.o2.d": "يشتري البنك مواد ومعدات بناء عقاركم، ثم يبيعها لكم مقابل هامش ربح متفق عليه مسبقًا.",
      "pp.o3.t": "محل مهني", "pp.o3.d": "عقار أو بقعة أرضية للاستعمال المهني، ويمكن للتمويل أن يغطي مصاريف كلتا العمليتين.",
      "pp.o4.tag": "الصفاء تكافل داري", "pp.o4.t": "حماية تمويلكم", "pp.o4.d": "الصفاء تكافل داري والصفاء تكافل أسرة، مع تكافل الوفاء، لتأمين مرابحتكم العقارية.",
      "pp.sim.t": "قدّروا أقساطكم الشهرية",
      "pp.steps.t": "كيف تتم المرابحة",
      "pp.s1.t": "المحاكاة", "pp.s1.d": "قدّروا أقساطكم حسب ثمن العقار ومدة العقد.",
      "pp.s2.t": "طلب التمويل", "pp.s2.d": "أرسلوا طلبكم عبر الإنترنت أو التقوا بمستشار في الوكالة.",
      "pp.s3.t": "شراء البنك للعقار", "pp.s3.d": "يشتري بنك الصفاء العقار الذي اخترتموه، بطلب منكم.",
      "pp.s4.t": "البيع والأقساط", "pp.s4.d": "يبيعكم البنك العقار مقابل هامش ربح محدد مسبقًا، وتسددون الثمن على أقساط شهرية ثابتة.",
      "pp.docs.t": "تحضير ملفكم", "pp.docs.lead": "لائحة استدلالية: سيحدد لكم مستشاركم الوثائق المطلوبة حسب وضعيتكم.",
      "pp.d1": "البطاقة الوطنية للتعريف الإلكترونية", "pp.d2": "ما يثبت الدخل حديثًا", "pp.d3": "كشوفات الحساب للأشهر الأخيرة", "pp.d4": "وثائق العقار: وعد البيع، الرسم العقاري",
      "pp.faq.t": "أسئلة شائعة",
      "pp.q1": "ما المقصود بعقد سكن الصفاء؟", "pp.a1": "سكن الصفاء عقد مرابحة للسكن يشتري بموجبه البنك، بطلب منكم، العقار الذي حددتموه، ثم يبيعه لكم مقابل هامش ربح متفق عليه ومحدد مسبقًا. ويتم التسديد على أقساط شهرية ثابتة في مدة محددة مسبقًا.",
      "pp.q2": "هل يمكن أن يتغير هامش الربح خلال العقد؟", "pp.a2": "لا. هامش الربح متفق عليه ومحدد مسبقًا، وتبقى أقساطكم الشهرية ثابتة طوال مدة العقد.",
      "pp.q3": "هل يمكن تمويل مصاريف الاقتناء؟", "pp.a3": "نعم، يمكن دمج جميع مصاريف الاقتناء في التمويل.",
      "pp.q4": "من يمكنه الاستفادة؟", "pp.a4": "الأفراد والمهنيون المتوفرون على حساب بنكي في المغرب: الموظفون والأجراء وأصحاب المهن الحرة والمقاولون والتجار والمغاربة المقيمون بالخارج.",
      "pp.q5": "كيف أحمي تمويلي؟", "pp.a5": "الصفاء تكافل داري والصفاء تكافل أسرة، اللذان أُطلقا مع تكافل الوفاء، يؤمّنان المرابحة العقارية.",
      "pp.req.t": "اطلبوا تمويل سكن الصفاء", "pp.req.lead": "اتركوا معلوماتكم: يدرس مستشار مشروعكم ثم يتصل بكم.",
      "pp.req.b1": "دراسة مخصصة لمشروعكم", "pp.req.b2": "دون أي التزام", "pp.req.b3": "لديكم سؤال؟ اتصلوا بالرقم",
      "pp.f.type": "نوع العقار", "pp.t.social": "سكن اجتماعي", "pp.t.flat": "شقة", "pp.t.house": "منزل", "pp.t.villa": "فيلا", "pp.t.riad": "رياض أو عقار تقليدي",
      "pp.t.land": "بقعة أرضية عارية", "pp.t.build": "بناء", "pp.t.shop": "محل تجاري", "pp.t.office": "مكتب مهني",
      "pp.f.amount": "ثمن العقار", "pp.f.down": "مبلغ المساهمة"
    }
  };

  /* Chaînes générées par le JavaScript (les trois langues) */
  const DYN = {
    fr: {
      "err.required": "Ce champ est obligatoire.", "err.email": "Saisissez une adresse e-mail valide.",
      "err.phone": "Saisissez un numéro marocain valide, par exemple 06 12 34 56 78.", "err.consent": "Merci d'accepter les conditions pour continuer.",
      "err.workday": "Choisissez un jour ouvré, du lundi au vendredi.", "err.past": "Choisissez une date à partir de demain.", "err.slot": "Choisissez un créneau.",
      "err.number": "Saisissez un montant valide.", "err.form": "Merci de corriger les champs signalés.", "err.send": "L'envoi n'a pas abouti. Réessayez ou appelez le 6066.",
      "ok.title": "Merci, c'est noté", "ok.ref": "Référence",
      "ok.lead": "Un conseiller Bank Assafa étudie votre projet et vous recontacte.",
      "ok.callback": "Un conseiller Bank Assafa vous rappelle pour préparer votre ouverture de compte.",
      "ok.rdv": "Votre demande de rendez-vous est enregistrée. Votre conseiller vous contacte pour la confirmer.",
      "ok.newsletter": "Votre inscription à la newsletter est enregistrée.",
      "ok.demo": "Mode démonstration : aucune donnée n'a été transmise à un serveur.",
      "sim.price.home": "Prix du bien", "sim.price.auto": "Prix du véhicule",
      "sim.rateline": "sur {y}, soit {n} redevances constantes",
      "sim.debt.none": "Renseignez votre revenu pour estimer la part consacrée aux redevances.",
      "sim.debt.ok": "Votre projet reste sous le seuil de 40 % généralement retenu.",
      "sim.debt.warn": "Au-delà de 40 % de vos revenus, un apport plus important ou une durée plus longue est conseillé.",
      "sim.product.home": "Assafa Sakane, financement immobilier", "sim.product.auto": "Assafa Sayarat, financement automobile",
      "sim.s.product": "Projet", "sim.s.price": "Prix", "sim.s.down": "Apport", "sim.s.years": "Durée", "sim.s.monthly": "Redevance estimée",
      "u.month": "/mois", "u.cur": "DH",
      "yrs.one": "{n} an", "yrs.other": "{n} ans",
      "ag.count.one": "{n} agence", "ag.count.other": "{n} agences",
      "ag.empty": "Aucune agence ne correspond à votre recherche. Essayez une autre ville.",
      "ag.rdv": "Prendre rendez-vous", "ag.route": "Itinéraire", "ag.rdv.short": "Rendez-vous", "ag.rdv.for": "Prendre rendez-vous à l'agence {n}", "ag.route.g": "Itinéraire vers l'agence {n} avec Google Maps", "ag.route.w": "Itinéraire vers l'agence {n} avec Waze", "ag.locating": "Recherche de votre position…",
      "ag.geoerr": "Position indisponible : saisissez votre ville dans le champ de recherche.", "ag.sorted": "Agences triées de la plus proche à la plus éloignée.",
      "ag.km": "{d} km", "ag.map": "Carte des agences Bank Assafa au Maroc",
      "f.choose": "Sélectionner",
      "video.pause": "Mettre la vidéo en pause", "video.play": "Lire la vidéo", "video.unmute": "Activer le son", "video.mute": "Couper le son"
    },
    en: {
      "err.required": "This field is required.", "err.email": "Enter a valid email address.",
      "err.phone": "Enter a valid Moroccan number, e.g. 06 12 34 56 78.", "err.consent": "Please accept the terms to continue.",
      "err.workday": "Choose a working day, Monday to Friday.", "err.past": "Choose a date from tomorrow onwards.", "err.slot": "Choose a time slot.",
      "err.number": "Enter a valid amount.", "err.form": "Please correct the highlighted fields.", "err.send": "Sending failed. Try again or call 6066.",
      "ok.title": "Thank you, all noted", "ok.ref": "Reference",
      "ok.lead": "A Bank Assafa advisor will review your project and get back to you.",
      "ok.callback": "A Bank Assafa advisor will call you back to prepare your account opening.",
      "ok.rdv": "Your appointment request has been recorded. Your advisor will contact you to confirm it.",
      "ok.newsletter": "Your newsletter subscription has been recorded.",
      "ok.demo": "Demo mode: no data was sent to a server.",
      "sim.price.home": "Property price", "sim.price.auto": "Vehicle price",
      "sim.rateline": "over {y}, i.e. {n} constant instalments",
      "sim.debt.none": "Enter your income to estimate the share spent on instalments.",
      "sim.debt.ok": "Your project stays below the commonly used 40% threshold.",
      "sim.debt.warn": "Above 40% of your income, a larger down payment or a longer term is recommended.",
      "sim.product.home": "Assafa Sakane, home financing", "sim.product.auto": "Assafa Sayarat, car financing",
      "sim.s.product": "Project", "sim.s.price": "Price", "sim.s.down": "Down payment", "sim.s.years": "Term", "sim.s.monthly": "Estimated instalment",
      "u.month": "/month", "u.cur": "MAD",
      "yrs.one": "{n} year", "yrs.other": "{n} years",
      "ag.count.one": "{n} branch", "ag.count.other": "{n} branches",
      "ag.empty": "No branch matches your search. Try another city.",
      "ag.rdv": "Book an appointment", "ag.route": "Directions", "ag.rdv.short": "Appointment", "ag.rdv.for": "Book an appointment at the {n} branch", "ag.route.g": "Directions to the {n} branch with Google Maps", "ag.route.w": "Directions to the {n} branch with Waze", "ag.locating": "Finding your location…",
      "ag.geoerr": "Location unavailable: type your city in the search field.", "ag.sorted": "Branches sorted from nearest to farthest.",
      "ag.km": "{d} km", "ag.map": "Map of Bank Assafa branches in Morocco",
      "f.choose": "Select",
      "video.pause": "Pause the video", "video.play": "Play the video", "video.unmute": "Turn sound on", "video.mute": "Turn sound off"
    },
    ar: {
      "err.required": "هذا الحقل إلزامي.", "err.email": "أدخلوا عنوان بريد إلكتروني صحيحًا.",
      "err.phone": "أدخلوا رقمًا مغربيًا صحيحًا، مثلًا 06 12 34 56 78.", "err.consent": "المرجو قبول الشروط للمتابعة.",
      "err.workday": "اختاروا يوم عمل، من الاثنين إلى الجمعة.", "err.past": "اختاروا تاريخًا ابتداءً من الغد.", "err.slot": "اختاروا توقيتًا.",
      "err.number": "أدخلوا مبلغًا صحيحًا.", "err.form": "المرجو تصحيح الحقول المشار إليها.", "err.send": "تعذر الإرسال. أعيدوا المحاولة أو اتصلوا بالرقم 6066.",
      "ok.title": "شكرًا، تم التسجيل", "ok.ref": "المرجع",
      "ok.lead": "يدرس مستشار بنك الصفاء مشروعكم ثم يتصل بكم.",
      "ok.callback": "سيتصل بكم مستشار بنك الصفاء لتحضير فتح حسابكم.",
      "ok.rdv": "تم تسجيل طلب موعدكم. سيتصل بكم مستشاركم لتأكيده.",
      "ok.newsletter": "تم تسجيل اشتراككم في النشرة الإخبارية.",
      "ok.demo": "نسخة تجريبية: لم تُرسَل أي معطيات إلى خادم.",
      "sim.price.home": "ثمن العقار", "sim.price.auto": "ثمن السيارة",
      "sim.rateline": "على مدى {y}، أي {n} قسطًا ثابتًا",
      "sim.debt.none": "أدخلوا دخلكم لتقدير الحصة المخصصة للأقساط.",
      "sim.debt.ok": "يبقى مشروعكم دون عتبة 40% المعتمدة عادة.",
      "sim.debt.warn": "فوق 40% من دخلكم، يُنصح بمساهمة أكبر أو مدة أطول.",
      "sim.product.home": "سكن الصفاء، التمويل العقاري", "sim.product.auto": "سيارات الصفاء، تمويل السيارات",
      "sim.s.product": "المشروع", "sim.s.price": "الثمن", "sim.s.down": "المساهمة", "sim.s.years": "المدة", "sim.s.monthly": "القسط التقديري",
      "u.month": "/شهر", "u.cur": "درهم",
      "yrs.zero": "{n} سنة", "yrs.one": "سنة واحدة", "yrs.two": "سنتان", "yrs.few": "{n} سنوات", "yrs.many": "{n} سنة", "yrs.other": "{n} سنة",
      "ag.count.zero": "لا توجد وكالات", "ag.count.one": "وكالة واحدة", "ag.count.two": "وكالتان", "ag.count.few": "{n} وكالات", "ag.count.many": "{n} وكالة", "ag.count.other": "{n} وكالة",
      "ag.empty": "لا توجد وكالة تطابق بحثكم. جربوا مدينة أخرى.",
      "ag.rdv": "حجز موعد", "ag.route": "المسار", "ag.rdv.short": "موعد", "ag.rdv.for": "حجز موعد بوكالة {n}", "ag.route.g": "المسار إلى وكالة {n} عبر Google Maps", "ag.route.w": "المسار إلى وكالة {n} عبر Waze", "ag.locating": "جارٍ تحديد موقعكم…",
      "ag.geoerr": "تعذر تحديد الموقع: اكتبوا مدينتكم في خانة البحث.", "ag.sorted": "الوكالات مرتبة من الأقرب إلى الأبعد.",
      "ag.km": "{d} كلم", "ag.map": "خريطة وكالات بنك الصفاء بالمغرب",
      "f.choose": "اختر",
      "video.pause": "إيقاف الفيديو مؤقتًا", "video.play": "تشغيل الفيديو", "video.unmute": "تشغيل الصوت", "video.mute": "كتم الصوت"
    }
  };
  /* Pluriels arabes pour le nombre de redevances (« قسطًا » au-delà de 10) */
  DYN.ar["sim.rateline"] = "على مدى {y}، أي {n} قسطًا ثابتًا";

  const LOCALES = { fr: "fr-FR", ar: "ar-MA", en: "en-GB" };
  const SUPPORTED = ["fr", "ar", "en"];
  const originals = new WeakMap();
  const attrOriginals = new WeakMap();
  let current = "fr";
  let frTitle = "";

  function capture(root) {
    root.querySelectorAll("[data-i18n]").forEach((el) => { if (!originals.has(el)) originals.set(el, el.innerHTML); });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      if (attrOriginals.has(el)) return;
      const map = {};
      el.dataset.i18nAttr.split(";").forEach((pair) => { const [attr] = pair.split(":"); map[attr.trim()] = el.getAttribute(attr.trim()); });
      attrOriginals.set(el, map);
    });
  }

  function apply(lang, root = document) {
    root.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const val = lang === "fr" ? originals.get(el) : STATIC[lang] && STATIC[lang][key];
      if (val != null) el.innerHTML = val;
      else if (lang !== "fr" && originals.has(el)) { el.innerHTML = originals.get(el); console.warn("[i18n] clé manquante", lang, key); }
    });
    root.querySelectorAll("[data-i18n-attr]").forEach((el) => {
      const orig = attrOriginals.get(el) || {};
      el.dataset.i18nAttr.split(";").forEach((pair) => {
        const [attr, key] = pair.split(":").map((s) => s.trim());
        const val = lang === "fr" ? orig[attr] : STATIC[lang] && STATIC[lang][key];
        if (val != null) el.setAttribute(attr, val);
      });
    });
  }

  function setLang(lang, opts = {}) {
    if (!SUPPORTED.includes(lang)) lang = "fr";
    current = lang;
    const html = document.documentElement;
    html.lang = lang === "ar" ? "ar-MA" : lang === "en" ? "en" : "fr-MA";
    html.dir = lang === "ar" ? "rtl" : "ltr";
    apply(lang);
    if (!frTitle) frTitle = document.title;
    const alt = lang === "ar" ? document.body.dataset.titleAr : lang === "en" ? document.body.dataset.titleEn : "";
    document.title = alt || frTitle;
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
    try { localStorage.setItem("assafa.lang", lang); } catch (e) { /* stockage indisponible */ }
    if (!opts.silent) document.dispatchEvent(new CustomEvent("assafa:lang", { detail: { lang } }));
  }

  function t(key, vars) {
    let s = (DYN[current] && DYN[current][key]) || DYN.fr[key] || key;
    if (vars) Object.keys(vars).forEach((k) => { s = s.replace("{" + k + "}", vars[k]); });
    return s;
  }

  /* Pluriels selon les règles CLDR de chaque langue (l'arabe en distingue six) */
  function tp(key, n) {
    const cat = new Intl.PluralRules(LOCALES[current]).select(n);
    const dict = DYN[current] || DYN.fr;
    const k = dict[key + "." + cat] != null ? key + "." + cat : key + ".other";
    return t(k, { n: fmtNumber(n) });
  }

  function fmtNumber(n, digits = 0) {
    return new Intl.NumberFormat(LOCALES[current], { minimumFractionDigits: digits, maximumFractionDigits: digits }).format(n);
  }
  function fmtMoney(n, digits = 0) { return fmtNumber(n, digits) + " " + t("u.cur"); }
  function fmtPercent(n, digits = 0) { return fmtNumber(n, digits) + (current === "fr" ? " %" : "%"); }

  function initialLang() {
    const q = new URLSearchParams(location.search).get("lang");
    if (SUPPORTED.includes(q)) return q;
    try { const s = localStorage.getItem("assafa.lang"); if (SUPPORTED.includes(s)) return s; } catch (e) { /* ignore */ }
    return "fr";
  }

  A.i18n = {
    init() { capture(document); setLang(initialLang(), { silent: true }); },
    capture, apply: (root) => apply(current, root), setLang, t, tp,
    get lang() { return current; },
    fmtNumber, fmtMoney, fmtPercent, STATIC
  };
})(window.Assafa);
