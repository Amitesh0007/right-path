export const siteData = {
  company: {
    name: "Right Way Career Consultants",
    address: "173-AR, opposite Reliance Smart Bazaar, Meerut Fine, Model Town, Yamuna Nagar, Haryana 135001",
    phones: ["+91 97295 70097", "+91 70270 18860"],
    email: "Info@rightwaycareers.com",
    social: {
      facebook: "https://www.facebook.com/share/1CJvsC5hUC/?mibextid=wwXIfr",
      instagram: "https://www.instagram.com/rightway_career_consultants?igsh=MXJqdGdrZjZqZjFpMw==",
      youtube: "https://youtube.com/@rightwaycareerconsultants?si=7O4n9y1zcm07-PeG",
      google: "https://share.google/us9SQG9G4gNb65FeM"
    }
  },

  about: {
    title: "Turning Global Dreams into Reality",
    description: "Founded with the aim of providing excellent solutions for global education, Right Way Career Consultants focuses on international academic and immigration services to broaden perspectives and transform lives. We believe every student deserves the chance to experience world-class education and build a global career.",
    highlights: [
      "Expert Team of Certified Counselors",
      "End-to-End Visa Processing Support",
      "Partnerships with Top Global Universities",
      "Proven Track Record of Success"
    ]
  },

  stats: [
    { label: "Study Visas Received", value: 100, suffix: "+" },
    { label: "PR Received", value: 20, suffix: "+" },
    { label: "Tourist Visas Received", value: 100, suffix: "+" },
    { label: "Happy Students", value: 500, suffix: "+" }
  ],

  services: [
    { title: "Student Visa", icon: "GraduationCap", desc: "Expert guidance for applying and obtaining student visas to your dream destinations." },
    { title: "Tourist Visa", icon: "Map", desc: "Hassle-free tourist visa processing to explore countries around the globe." },
    { title: "Business Visa", icon: "Briefcase", desc: "Fast-tracked business visa services for professionals and entrepreneurs." },
    { title: "Permanent Residency", icon: "Home", desc: "Comprehensive support for PR applications in top countries like Canada and Australia." }
  ],

  consultancyServices: [
    { title: "Profile Assessment", icon: "🎯", desc: "Get a thorough evaluation of your academic and professional profile to identify the best study and immigration pathways." },
    { title: "Documentation Assistance", icon: "📋", desc: "Complete support with SOPs, LORs, financial documents, and application forms for a flawless submission." },
    { title: "University & Country Selection", icon: "🌍", desc: "Expert advice on choosing the right university and country based on your goals, budget, and career aspirations." },
    { title: "Visa Interview Coaching", icon: "🎤", desc: "One-on-one mock interview sessions to prepare you with confidence for your visa interview." }
  ],

  countries: {
    canada: {
      name: "Canada",
      flag: "🇨🇦",
      image: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?ixlib=rb-4.0.3&w=800&q=80",
      tuition: "CAD 13,000 - 20,000/yr",
      facts: ["Internationally Recognized Education", "High Quality of Life", "Work Opportunities During Study (up to 24 hrs/wk)"],
      jobs: ["Developer/Programmer", "Healthcare", "Business Development"]
    },
    australia: {
      name: "Australia",
      flag: "🇦🇺",
      image: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=800",
      tuition: "AUD 24,505/yr (living cost est.)",
      facts: ["World-Class Universities", "Diverse Range of Courses", "Post-Study Work Rights (2-4 years)"],
      jobs: ["IT/Cybersecurity", "Healthcare", "Engineering"]
    },
    uk: {
      name: "United Kingdom",
      flag: "🇬🇧",
      image: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?ixlib=rb-4.0.3&w=800&q=80",
      tuition: "Variable",
      facts: ["Academic Excellence", "Shorter Duration (3yr Bachelors, 1yr Masters)", "Graduate Route Visa"],
      jobs: ["Business & Finance", "Technology", "Healthcare"]
    },
    germany: {
      name: "Germany",
      flag: "🇩🇪",
      image: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=800",
      tuition: "Tuition-Free Public Unis",
      facts: ["Tuition-Free Education", "High Academic Standards", "18-month Post-Study Work Visa"],
      jobs: ["Engineering", "IT", "Nursing"]
    },
    usa: {
      name: "USA",
      flag: "🇺🇸",
      image: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=800",
      tuition: "Variable",
      facts: ["Top Ranked Universities", "STEM OPT Extension", "Diverse Culture"],
      jobs: ["Technology & Software", "Healthcare", "Advanced Manufacturing"]
    },
    newZealand: {
      name: "New Zealand",
      flag: "🇳🇿",
      image: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=800",
      tuition: "Variable",
      facts: ["High Quality Education", "Safe Environment", "Post-Study Work Visa"],
      jobs: ["Health and Social Services", "Construction & Infrastructure", "IT"]
    }
  },

  testimonials: [
    { name: "Chauhan Pankaj", review: "I enrolled in the IELTS coaching at Right Way and it was a game changer. The structured approach and regular mock tests helped me achieve a band score of 7.5. The teachers are experienced and truly supportive.", rating: 5 },
    { name: "Mahak Saini", review: "Right Way Career Consultants made my UK visa process incredibly smooth. From document preparation to visa interview coaching, they guided me every step of the way. Highly recommended!", rating: 5 },
    { name: "Rahul S.", review: "Right Way Careers made my Canada visa process so smooth. The team is professional and always available. Got my study visa approved on the first attempt!", rating: 5 },
    { name: "Priya M.", review: "Best IELTS coaching in Yamunanagar. The mock tests and personalized feedback really helped me score 7.5. Thank you Right Way team!", rating: 5 },
    { name: "Amit K.", review: "Professional and transparent. Got my PR for Australia without any hassle. The consultants are knowledgeable and keep you updated throughout the process.", rating: 5 }
  ],

  genericPages: {
    // ===== STUDY ABROAD PAGES =====
    "study-in-canada": {
      title: "Study in Canada",
      subtitle: "Your ultimate guide to world-class education in a welcoming, diverse, and vibrant environment.",
      imageUrl: "https://images.unsplash.com/photo-1517732306149-e8f829eb588a?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Why Study in Canada?" },
        { type: "paragraph", text: "Canada is widely recognized as one of the most attractive countries for higher education. Every year thousands of students travel to Canada to pursue academic programs at internationally respected universities and colleges. With internationally recognized education, innovative learning methods, and a welcoming multicultural environment, Canada offers the perfect setting for academic excellence." },
        { type: "list", items: ["Internationally Recognized Education", "Reasonable Tuition Fees (CAD 13,000 - 20,000 per year)", "High Quality of Life", "Work Opportunities During Study (up to 24 hours per week)", "Post-Graduation Work Permit (PGWP) up to 3 years"] },
        { type: "heading", text: "Academic Programs" },
        { type: "paragraph", text: "Canadian institutions offer a wide range of programs. Undergraduate courses typically span 1–3 years, while postgraduate programs range from 1–2 years. Canada's Designated Learning Institutions (DLIs) are recognized for their quality standards." },
        { type: "heading", text: "Eligibility Requirements" },
        { type: "paragraph", text: "To study in Canada, you must prove your proficiency in English or French. Most universities accept IELTS (usually 6.0 to 6.5), TOEFL, or PTE. You will also need a valid passport, letter of acceptance from a DLI, proof of financial support, and a clean criminal record." },
        { type: "heading", text: "Top Scholarships" },
        { type: "list", items: ["Canadian Commonwealth Scholarship", "Ontario Trillium Scholarship", "EduCanada Scholarship Program", "Vanier Canada Graduate Scholarships", "University-specific merit scholarships"] },
        { type: "heading", text: "Post-Study Work" },
        { type: "paragraph", text: "The Post-Graduation Work Permit (PGWP) allows you to stay and work in Canada for up to 3 years depending on the duration of your program. This is an excellent pathway to Canadian permanent residency." }
      ]
    },
    "study-in-australia": {
      title: "Study in Australia",
      subtitle: "Complete guide to studying abroad in Australia — world-class universities, vibrant culture, and post-study opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "Why Study in Australia?" },
        { type: "paragraph", text: "Australia is home to some of the world's best universities and offers a high quality of life with flexible academic support. With diverse courses, stunning landscapes, and a multicultural society, Australia is one of the top choices for international students." },
        { type: "list", items: ["7 of the world's Top 100 Universities", "Post-Study Work Rights (2-4 years)", "Work up to 48 hours per fortnight during study", "Multicultural & Safe Environment", "High Standard of Living"] },
        { type: "heading", text: "Student Visa (Subclass 500)" },
        { type: "paragraph", text: "To study in Australia, you need a Student Visa (Subclass 500). Requirements include a Confirmation of Enrollment (CoE) from an Australian institution, Overseas Student Health Cover (OSHC), proof of financial capacity, and English language proficiency (IELTS 6.0+)." },
        { type: "heading", text: "Top Universities" },
        { type: "list", items: ["University of New South Wales (UNSW)", "University of Queensland", "Monash University", "University of Sydney", "Australian National University", "University of Melbourne"] },
        { type: "heading", text: "Scholarships" },
        { type: "list", items: ["Australia Awards Scholarships", "Destination Australia Program", "Research Training Program (RTP)", "University-specific scholarships and fee waivers"] },
        { type: "heading", text: "Living in Australia" },
        { type: "paragraph", text: "Estimated living costs are around AUD 24,505 per year. Australia offers a fantastic lifestyle with beautiful beaches, vibrant cities like Sydney, Melbourne, and Brisbane, and a welcoming culture for international students." }
      ]
    },
    "study-in-uk": {
      title: "Study in United Kingdom",
      subtitle: "Explore globally recognized degrees, shorter program durations, and excellent career prospects in the UK.",
      imageUrl: "https://images.unsplash.com/photo-1505761671935-60b3a7427bad?ixlib=rb-4.0.3&w=2000&q=80",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "Why Study in the UK?" },
        { type: "paragraph", text: "The UK is renowned for its high-quality education system and globally recognized degrees. With shorter program durations (3-year Bachelor's and 1-year Master's), studying in the UK is both time-efficient and cost-effective compared to many other destinations." },
        { type: "list", items: ["Globally Recognized Degrees", "Shorter Duration (3yr Bachelors, 1yr Masters)", "Graduate Route Visa (2 years post-study work)", "Part-Time Work Opportunities", "Rich Cultural Experience"] },
        { type: "heading", text: "Visa Types" },
        { type: "paragraph", text: "The main visa types for students are the Student Visa (General) for those aged 16+ enrolling in a course with a licensed student sponsor, and the Child Student Visa for 4-17 year olds at independent schools." },
        { type: "heading", text: "Top Scholarships" },
        { type: "list", items: ["Commonwealth Scholarships", "Chevening Scholarships", "GREAT Scholarships", "Charles Wallace India Trust Scholarships", "University-specific funding"] },
        { type: "heading", text: "Costs & Living" },
        { type: "paragraph", text: "Tuition fees vary by university and program. Living costs include accommodation (university halls or private apartments), daily expenses, and travel. London tends to be more expensive, with other cities like Manchester, Edinburgh, and Birmingham offering more affordable options." }
      ]
    },
    "study-in-germany": {
      title: "Study in Germany",
      subtitle: "Affordable, world-class education with zero tuition at public universities — your gateway to global careers.",
      imageUrl: "https://images.unsplash.com/photo-1533504818451-d41c42f360ac?ixlib=rb-4.0.3&w=2000&q=80",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Why Study in Germany?" },
        { type: "paragraph", text: "Germany is one of the most popular study destinations thanks to its low or zero tuition fees at public universities. With high academic standards, cutting-edge research facilities, and an 18-month post-study work visa, Germany is an excellent choice for ambitious students." },
        { type: "list", items: ["Tuition-Free Education at Public Universities", "High Academic Standards", "18-Month Post-Study Work Visa", "Strong Economy with Excellent Job Prospects", "Central Location in Europe"] },
        { type: "heading", text: "Education System" },
        { type: "paragraph", text: "Germany's higher education system includes Research Universities (Universitäten), Universities of Applied Sciences (Fachhochschulen), and Colleges of Art, Film, and Music. Many programs are offered in English, especially at the Master's level." },
        { type: "heading", text: "Requirements" },
        { type: "list", items: ["German or English language proficiency (TestDaF, DSH, or IELTS/TOEFL)", "Blocked Account with €11,208 for living expenses", "Valid passport and health insurance", "Academic transcripts and certificates", "Motivation letter and CV"] },
        { type: "heading", text: "Top Universities" },
        { type: "list", items: ["Technical University of Munich (TUM)", "Ludwig Maximilian University (LMU)", "Karlsruhe Institute of Technology (KIT)", "Humboldt University of Berlin", "RWTH Aachen University"] }
      ]
    },
    "study-in-usa": {
      title: "Study in USA",
      subtitle: "A complete guide to studying at top-ranked American universities with world-leading research and career opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "Why Study in the USA?" },
        { type: "paragraph", text: "The United States is home to the world's top-ranked universities and offers unparalleled research opportunities. With a flexible education system, diverse culture, and excellent post-study career prospects through OPT, the USA remains the top destination for international students." },
        { type: "list", items: ["Top Ranked Universities Globally", "STEM OPT Extension (up to 3 years)", "Flexible Education System", "Diverse Cultural Experience", "World-Leading Research Facilities"] },
        { type: "heading", text: "Visa Types" },
        { type: "paragraph", text: "F-1 Visa is for full-time academic students, J-1 Visa is for exchange visitors and scholars, and M-1 Visa is for vocational and non-academic programs. Most Indian students apply for the F-1 visa." },
        { type: "heading", text: "Scholarships" },
        { type: "list", items: ["Fulbright-Nehru Fellowship", "Inlaks Shivdasani Foundation Scholarship", "Aga Khan Foundation Scholarship", "Hubert Humphrey Fellowship", "University-specific merit and need-based aid"] },
        { type: "heading", text: "Application Process" },
        { type: "paragraph", text: "The process involves online application submission, standardized tests (GRE, GMAT, SAT), document preparation (transcripts, SOPs, LORs), and a mandatory visa interview at the US Embassy." }
      ]
    },
    "study-in-new-zealand": {
      title: "Study in New Zealand",
      subtitle: "Safe, student-friendly environment with world-class universities and excellent post-study work opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1469521669194-babbdf9aa9bf?ixlib=rb-4.0.3&w=2000&q=80",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "Why Study in New Zealand?" },
        { type: "paragraph", text: "New Zealand offers a safe, student-friendly environment with a balanced lifestyle and world-class education. Its universities are globally recognized, and the country provides excellent post-study work visas based on your qualifications." },
        { type: "list", items: ["Safe & Student-Friendly Environment", "High Quality Education System", "Post-Study Work Visa (up to 3 years)", "Work up to 20 hours per week during study", "Beautiful Natural Landscapes"] },
        { type: "heading", text: "Top Universities" },
        { type: "list", items: ["University of Auckland", "University of Otago", "Victoria University of Wellington", "University of Canterbury", "Massey University", "Auckland University of Technology"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Living costs in New Zealand are moderate compared to Australia and the UK. Students should budget approximately NZD 20,000–25,000 per year for accommodation, food, transport, and personal expenses." },
        { type: "heading", text: "Work Opportunities" },
        { type: "paragraph", text: "International students can work up to 20 hours per week during term time and full-time during holidays. After graduation, the Post-Study Work Visa allows you to gain practical experience and potentially transition to a resident visa." }
      ]
    },

    // ===== JOBS ABROAD PAGES =====
    "jobs-in-canada": {
      title: "Jobs in Canada",
      subtitle: "Discover pathways to excellent career progression and permanent residency in high-demand sectors.",
      imageUrl: "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["Technology & IT: Software Developers, Data Analysts, IT Project Managers, Blockchain Engineers", "Healthcare: Registered Nurses, Pharmacists, Physiotherapists", "Business & Finance: Accountants, Marketing Managers, HR Managers"] },
        { type: "heading", text: "Post-Graduation Work Permit (PGWP)" },
        { type: "paragraph", text: "International students who graduate from a Designated Learning Institution (DLI) can apply for a PGWP. This open work permit allows you to work for any employer in Canada for up to 3 years." },
        { type: "heading", text: "Part-Time Jobs for Students" },
        { type: "paragraph", text: "While studying, you can work up to 24 hours per week. Common roles include Customer Service Representatives, Retail Sales Associates, and Delivery Drivers. Typical pay rates range from CAD 15 to CAD 25 per hour." },
        { type: "heading", text: "Pathway to Permanent Residency" },
        { type: "paragraph", text: "Canadian work experience gained through PGWP significantly boosts your Express Entry profile for permanent residency. The Canadian Experience Class (CEC) is specifically designed for skilled workers with Canadian experience." }
      ]
    },
    "jobs-in-australia": {
      title: "Jobs in Australia",
      subtitle: "Explore thriving career opportunities in Australia's booming technology, healthcare, and engineering sectors.",
      imageUrl: "https://images.unsplash.com/photo-1506973035872-a4ec16b8e8d9?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["IT & Cybersecurity: Software Engineers, Cloud Architects, Cybersecurity Analysts", "Healthcare: Nurses, Aged Care Workers, Medical Practitioners", "Engineering: Civil Engineers, Electrical Engineers, Mining Engineers", "Construction: Project Managers, Quantity Surveyors, Site Supervisors"] },
        { type: "heading", text: "Work Rights for Students" },
        { type: "paragraph", text: "International students on a Student Visa (Subclass 500) can work up to 48 hours per fortnight during term time and unlimited hours during scheduled course breaks." },
        { type: "heading", text: "Post-Study Work Visa" },
        { type: "paragraph", text: "The Temporary Graduate Visa (Subclass 485) allows graduates to stay and work in Australia for 2-4 years depending on their qualification level. This is an excellent pathway to skilled migration." },
        { type: "heading", text: "Average Salaries" },
        { type: "paragraph", text: "Australia offers competitive salaries. Software Engineers earn AUD 80,000-120,000/year, Nurses earn AUD 65,000-85,000/year, and Engineers earn AUD 75,000-110,000/year on average." }
      ]
    },
    "jobs-in-uk": {
      title: "Jobs in United Kingdom",
      subtitle: "Build your global career in the UK's diverse and dynamic job market across finance, technology, and healthcare.",
      imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["Business & Finance: Financial Analysts, Investment Bankers, Accountants", "Technology: Software Developers, Data Scientists, AI Engineers", "Healthcare: Doctors, Nurses, Pharmacists, Care Workers", "Education: Lecturers, Teaching Assistants, Researchers"] },
        { type: "heading", text: "Graduate Route Visa" },
        { type: "paragraph", text: "The Graduate Route Visa allows international students who have completed a degree in the UK to stay and work for 2 years (3 years for PhD graduates). No sponsorship is required." },
        { type: "heading", text: "Part-Time Work for Students" },
        { type: "paragraph", text: "Students on a Tier 4 visa can work up to 20 hours per week during term time and full-time during holidays. Popular student jobs include retail, hospitality, tutoring, and administrative roles." },
        { type: "heading", text: "Skilled Worker Visa" },
        { type: "paragraph", text: "For long-term employment, the Skilled Worker Visa allows you to work in the UK with a licensed sponsor employer. This can lead to Indefinite Leave to Remain (ILR) after 5 years." }
      ]
    },
    "jobs-in-usa": {
      title: "Jobs in USA",
      subtitle: "Tap into the world's largest economy with career opportunities in technology, healthcare, and more.",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["Technology: Software Engineers, AI/ML Specialists, Cloud Engineers", "Healthcare: Registered Nurses, Physicians, Medical Technologists", "Finance: Financial Analysts, CPAs, Risk Managers", "Advanced Manufacturing: Robotics Engineers, Quality Managers"] },
        { type: "heading", text: "OPT & CPT" },
        { type: "paragraph", text: "Optional Practical Training (OPT) allows F-1 students to work for up to 12 months after graduation. STEM graduates can extend OPT for an additional 24 months. Curricular Practical Training (CPT) allows employment during studies." },
        { type: "heading", text: "H-1B Visa" },
        { type: "paragraph", text: "The H-1B visa is the primary work visa for skilled professionals. It allows employment for up to 6 years and can be a pathway to a Green Card through employer sponsorship." },
        { type: "heading", text: "Average Salaries" },
        { type: "paragraph", text: "The USA offers some of the highest salaries globally. Software Engineers earn $100,000-$150,000/year, Healthcare professionals earn $70,000-$120,000/year, and Finance professionals earn $80,000-$130,000/year." }
      ]
    },
    "jobs-in-new-zealand": {
      title: "Jobs in New Zealand",
      subtitle: "Find rewarding careers in New Zealand's growing healthcare, construction, and technology industries.",
      imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["Health & Social Services: Nurses, Aged Care Workers, Social Workers", "Construction & Infrastructure: Project Managers, Civil Engineers, Electricians", "IT & Digital: Software Developers, IT Support Specialists, Data Analysts", "Agriculture & Horticulture: Farm Managers, Viticulturists"] },
        { type: "heading", text: "Post-Study Work Visa" },
        { type: "paragraph", text: "Graduates from New Zealand institutions can apply for a Post-Study Work Visa for 1-3 years depending on their qualification level and location of study." },
        { type: "heading", text: "Work Rights for Students" },
        { type: "paragraph", text: "International students can work up to 20 hours per week during term time and full-time during scheduled holidays. This helps offset living costs and gain valuable work experience." },
        { type: "heading", text: "Skilled Migrant Category" },
        { type: "paragraph", text: "New Zealand's Skilled Migrant Category (SMC) is a points-based system for permanent residency. Work experience in New Zealand, qualifications, and job offers all contribute to your points score." }
      ]
    },
    "jobs-in-germany": {
      title: "Jobs in Germany",
      subtitle: "Leverage Germany's strong economy and engineering excellence for outstanding career prospects.",
      imageUrl: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "High-Demand Job Sectors" },
        { type: "list", items: ["Engineering: Mechanical, Automotive, Electrical Engineers", "IT & Software: Software Developers, SAP Consultants, IT Architects", "Nursing & Healthcare: Nurses, Physiotherapists, Lab Technicians", "Research & Academia: Research Associates, PhD Researchers"] },
        { type: "heading", text: "18-Month Job Seeker Visa" },
        { type: "paragraph", text: "After completing your studies in Germany, you can apply for an 18-month residence permit to find a job related to your qualification. This generous period gives graduates ample time to secure employment." },
        { type: "heading", text: "EU Blue Card" },
        { type: "paragraph", text: "The EU Blue Card is Germany's premium work permit for highly qualified professionals. It requires a recognized degree and a minimum salary threshold, and leads to permanent residency after 21-33 months." },
        { type: "heading", text: "Working While Studying" },
        { type: "paragraph", text: "International students in Germany can work 120 full days or 240 half days per year without requiring a separate work permit. Student assistant (HiWi) positions at universities are also popular." }
      ]
    },

    // ===== LIFE IN PAGES =====
    "life-in-australia": {
      title: "Life in Australia",
      subtitle: "Experience a vibrant culture, stunning landscapes, and a high standard of living.",
      imageUrl: "https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "Living in Australia" },
        { type: "paragraph", text: "Australia is known for its friendly, welcoming people and its stunning natural landscapes. International students enjoy a safe and secure environment with a high quality of life." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Multicultural Society with 200+ ethnic groups", "Excellent Healthcare System (Medicare)", "Favorable Climate year-round", "Vibrant Cities like Sydney, Melbourne, and Brisbane", "World-class public transportation"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Average living costs for international students are approximately AUD 24,505 per year, covering accommodation, food, transport, and personal expenses. Part-time work helps offset these costs significantly." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "Australian universities offer vibrant campus life with clubs, sports teams, and cultural events. The country's beaches, national parks, and wildlife sanctuaries provide endless weekend adventure opportunities." }
      ]
    },
    "life-in-canada": {
      title: "Life in Canada",
      subtitle: "Discover a multicultural, safe, and welcoming country with clear pathways to permanent residency.",
      imageUrl: "https://images.unsplash.com/photo-1503614472-8c93d56e92ce?ixlib=rb-4.0.3&w=2000&q=80",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Living in Canada" },
        { type: "paragraph", text: "Canada consistently ranks among the world's best countries for quality of life. Its multicultural society, safety, excellent healthcare, and stunning natural beauty make it an ideal destination for international students." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Multicultural exposure with 200+ ethnic origins", "Universal Healthcare System", "Safe and welcoming communities", "Clear immigration pathways for students", "Stunning natural landscapes — mountains, lakes, and forests"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Living costs vary by city. Toronto and Vancouver are more expensive, while cities like Winnipeg, Halifax, and Edmonton offer more affordable options. Average costs range from CAD 12,000-18,000 per year outside of major cities." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "Canadian campuses offer diverse student organizations, sports facilities, and cultural events. Weekend trips to Niagara Falls, the Rocky Mountains, or charming small towns enrich the student experience." }
      ]
    },
    "life-in-uk": {
      title: "Life in United Kingdom",
      subtitle: "Immerse yourself in rich history, world-class culture, and a dynamic lifestyle in the UK.",
      imageUrl: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "Living in the UK" },
        { type: "paragraph", text: "The UK offers a unique blend of rich history, modern culture, and academic excellence. From London's bustling streets to the Scottish Highlands, every region has something special to offer international students." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Rich Cultural Heritage & World-Class Museums", "National Health Service (NHS) access", "Excellent public transportation", "Diverse food scene and multicultural communities", "Easy travel access to Europe"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "London is the most expensive city, with living costs of £12,000-15,000/year. Other cities like Manchester, Birmingham, and Leeds offer a more affordable lifestyle at £9,000-12,000/year." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "UK universities offer a vibrant social scene with societies, sports clubs, and events. The country's pub culture, theatre scene, and weekend trips to historical landmarks make for an unforgettable experience." }
      ]
    },
    "life-in-usa": {
      title: "Life in USA",
      subtitle: "Experience the American dream — diverse culture, world-class education, and endless opportunities.",
      imageUrl: "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "Living in the USA" },
        { type: "paragraph", text: "The United States offers an incredibly diverse experience — from the tech hubs of Silicon Valley to the cultural richness of New York City. Every state provides a unique lifestyle and endless opportunities for personal growth." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Diverse Culture & Inclusive Communities", "World's largest economy with vast opportunities", "Advanced infrastructure and technology", "Extensive entertainment and leisure options", "Wide variety of climates and landscapes"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Costs vary dramatically by location. Major cities like NYC, San Francisco, and LA are expensive ($15,000-25,000/year), while mid-sized cities in the Midwest and South offer more affordable options ($10,000-15,000/year)." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "American campuses are known for their vibrant culture — from football games and Greek life to hackathons and community service. The co-curricular opportunities are vast and enriching." }
      ]
    },
    "life-in-new-zealand": {
      title: "Life in New Zealand",
      subtitle: "Enjoy a balanced, adventure-filled lifestyle in one of the world's safest and most beautiful countries.",
      imageUrl: "https://images.unsplash.com/photo-1507699622108-4be3abd695ad?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Living in New Zealand" },
        { type: "paragraph", text: "New Zealand is renowned for its breathtaking landscapes, friendly people, and high quality of life. It consistently ranks as one of the safest and most peaceful countries in the world." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Safe, peaceful, and welcoming environment", "Stunning natural beauty — mountains, fjords, beaches", "Balanced lifestyle with outdoor adventure culture", "High-quality public services", "Strong commitment to environmental sustainability"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Living costs are moderate at approximately NZD 20,000-25,000 per year. Auckland is the most expensive city, while Wellington and Christchurch offer slightly lower costs." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "New Zealand offers an incredible outdoor lifestyle with hiking, skiing, bungee jumping, and more. Kiwi culture is warm and inclusive, making international students feel right at home." }
      ]
    },
    "life-in-germany": {
      title: "Life in Germany",
      subtitle: "Experience Europe's largest economy with rich culture, efficient infrastructure, and affordable living.",
      imageUrl: "https://images.unsplash.com/photo-1467269204594-9661b134dd2b?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "Living in Germany" },
        { type: "paragraph", text: "Germany offers an exceptional quality of life with efficient public transportation, affordable healthcare, and a rich cultural scene. As Europe's largest economy, it provides stability and opportunity for international students." },
        { type: "heading", text: "Key Benefits" },
        { type: "list", items: ["Affordable living compared to other Western European countries", "Excellent public transportation (Deutsche Bahn, U-Bahn)", "Rich cultural heritage — museums, festivals, castles", "Central European location for easy travel", "Strong social security system"] },
        { type: "heading", text: "Cost of Living" },
        { type: "paragraph", text: "Germany is remarkably affordable for students. The Blocked Account requirement of €11,208/year covers basic living costs. Student discounts on transportation, dining, and cultural events further reduce expenses." },
        { type: "heading", text: "Student Life" },
        { type: "paragraph", text: "German universities offer a lively student culture with Studentenwerk services, sports facilities, and cultural clubs. Oktoberfest, Christmas markets, and summer festivals are highlights of the German experience." }
      ]
    },

    // ===== LEARN ENGLISH PAGES =====
    "ielts-coaching": {
      title: "IELTS Coaching",
      subtitle: "Achieve your desired band score with Yamunanagar's top-rated expert trainers.",
      imageUrl: "https://images.unsplash.com/photo-1543269865-cbf427effbad?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Why Choose Our IELTS Coaching?" },
        { type: "paragraph", text: "The International English Language Testing System (IELTS) is the world's most popular English language proficiency test for higher education and global migration. Our expert trainers at Right Way Career Consultants have helped hundreds of students achieve their target band scores." },
        { type: "list", items: ["Experienced Trainers with proven track records", "Complete Module Preparation: Listening, Reading, Writing, Speaking", "Small Batch Size for personalized attention", "Regular Mock Tests with detailed feedback", "Flexible batch timings — morning and evening"] },
        { type: "heading", text: "Test Formats" },
        { type: "paragraph", text: "IELTS Academic is for students applying for higher education or professional registration. IELTS General Training is for those going to English-speaking countries for secondary education, work experience, or migration." },
        { type: "heading", text: "Our Approach" },
        { type: "list", items: ["Diagnostic test to assess current level", "Customized study plan for each student", "Daily practice sessions with expert guidance", "Weekly full-length mock tests", "One-on-one speaking practice sessions"] },
        { type: "heading", text: "Get Started" },
        { type: "paragraph", text: "Join Right Way Career Consultants today to guarantee your success and achieve your desired band score! Contact us for a free demo class." }
      ]
    },
    "ielts-general": {
      title: "IELTS General Training",
      subtitle: "Prepare for IELTS General to unlock migration, work, and life opportunities abroad.",
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "About IELTS General Training" },
        { type: "paragraph", text: "IELTS General Training is designed for those planning to migrate to English-speaking countries for work experience, training programs, or secondary education. It measures English language proficiency in a practical, everyday context." },
        { type: "list", items: ["Accepted for PR applications in Canada, Australia, and New Zealand", "Required for many work visa categories", "Tests practical English skills for everyday situations", "Scored on a 9-band scale"] },
        { type: "heading", text: "Test Components" },
        { type: "list", items: ["Listening: 30 minutes + 10 minutes transfer time", "Reading: 60 minutes (general interest passages)", "Writing: 60 minutes (letter + essay)", "Speaking: 11-14 minutes (face-to-face interview)"] },
        { type: "heading", text: "Our Training Program" },
        { type: "paragraph", text: "Our comprehensive training program covers all four modules with special emphasis on writing and speaking — the areas where most students need the most improvement. Regular mock tests ensure you are fully prepared for test day." }
      ]
    },
    "pte-coaching": {
      title: "PTE Coaching",
      subtitle: "Fast-track your language proficiency with our expert-led PTE training — results in 48 hours!",
      imageUrl: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "Why PTE?" },
        { type: "paragraph", text: "The Pearson Test of English (PTE) is a computer-based language test that offers fast results (within 48 hours) and is accepted by thousands of institutions worldwide. Our coaching focuses on smart strategies to help you score 65+ or 79+." },
        { type: "heading", text: "Our Training Approach" },
        { type: "list", items: ["Computer-based Practice on PTE simulators", "AI-Scored Mock Tests for accurate assessment", "Personalized Strategy Sessions", "Flexible Batch Timings", "Focus on scoring techniques and time management"] },
        { type: "heading", text: "Test Modules" },
        { type: "list", items: ["Speaking & Writing (combined section)", "Reading comprehension and vocabulary", "Listening and oral fluency", "Integrated skills assessment"] },
        { type: "heading", text: "Benefits of PTE" },
        { type: "paragraph", text: "PTE is 100% computer-based with AI scoring, ensuring unbiased results. With results available in just 48 hours and year-round test availability, PTE is the fastest path to proving your English proficiency." }
      ]
    },
    "spoken-english": {
      title: "Spoken English Course",
      subtitle: "Build confidence and fluency in English with our structured speaking programs.",
      imageUrl: "https://images.unsplash.com/photo-1516321497487-e288fb19713f?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Why Spoken English?" },
        { type: "paragraph", text: "Fluent English communication is essential in today's globalized world. Whether you're preparing for studies abroad, professional growth, or daily conversations, our Spoken English course builds your confidence and fluency from the ground up." },
        { type: "heading", text: "Course Highlights" },
        { type: "list", items: ["Interactive conversation practice sessions", "Grammar and vocabulary building", "Pronunciation and accent training", "Group discussions and debates", "Presentation skills development", "Real-world scenario practice"] },
        { type: "heading", text: "Who Should Join?" },
        { type: "list", items: ["Students preparing for study abroad", "Working professionals seeking career growth", "Beginners looking to build communication skills", "Anyone wanting to improve their English fluency"] },
        { type: "heading", text: "Course Structure" },
        { type: "paragraph", text: "Our course is designed for both beginners and intermediate learners. With small batch sizes and experienced trainers, we ensure personalized attention and rapid improvement in your speaking skills." }
      ]
    },
    "duolingo-det": {
      title: "Duolingo English Test",
      subtitle: "Affordable, convenient, and fast — take the Duolingo English Test from the comfort of your home.",
      imageUrl: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "About the Duolingo English Test" },
        { type: "paragraph", text: "The Duolingo English Test (DET) is an online English proficiency test that you can take from home in just 1 hour. With results available in 48 hours and a fraction of the cost of traditional tests, DET is gaining rapid popularity among international students." },
        { type: "heading", text: "Key Advantages" },
        { type: "list", items: ["Take the test from home — no test center needed", "Results in just 48 hours", "Affordable — significantly cheaper than IELTS/TOEFL", "Accepted by 4,000+ institutions worldwide", "Adaptive testing for accurate skill assessment", "Unlimited score sharing with institutions"] },
        { type: "heading", text: "Test Format" },
        { type: "paragraph", text: "The test includes adaptive reading, writing, listening, and speaking questions. It also includes a video interview and writing sample that are shared with institutions. The test takes approximately 1 hour to complete." },
        { type: "heading", text: "Our Preparation Program" },
        { type: "paragraph", text: "Our DET preparation course covers all question types with practice tests, vocabulary building, and strategy sessions to help you achieve your target score." }
      ]
    },
    "celpip": {
      title: "CELPIP Coaching",
      subtitle: "Specifically designed for Canadian PR and citizenship — prepare with expert trainers.",
      imageUrl: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=2000",
      animationType: "zoom-in",
      content: [
        { type: "heading", text: "What is CELPIP?" },
        { type: "paragraph", text: "The Canadian English Language Proficiency Index Program (CELPIP) is a 100% computer-delivered English proficiency test specifically designed for those seeking Canadian permanent residency and citizenship. It is accepted by IRCC as proof of English language proficiency." },
        { type: "heading", text: "Test Types" },
        { type: "list", items: ["CELPIP General: For permanent residency applications (all 4 skills)", "CELPIP General LS: For citizenship applications (Listening & Speaking only)"] },
        { type: "heading", text: "Why Choose CELPIP?" },
        { type: "list", items: ["Specifically designed for Canadian immigration", "100% computer-delivered — no face-to-face interview", "One single test session (3 hours)", "Canadian English context and accents", "Fast results available online"] },
        { type: "heading", text: "Our Training" },
        { type: "paragraph", text: "Our CELPIP coaching covers all four components with Canadian English focus. We provide mock tests on computer-based platforms to simulate the real test experience and develop effective strategies for each section." }
      ]
    },

    // ===== CAREER ASSESSMENT PAGES =====
    "dmit-test": {
      title: "DMIT Career Assessment",
      subtitle: "Discover your innate potential through Dermatoglyphics Multiple Intelligence Test.",
      imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "What is DMIT?" },
        { type: "paragraph", text: "DMIT (Dermatoglyphics Multiple Intelligence Test) is a scientific study associated with fingerprint patterns and brain lobes. It helps discover intrinsic qualities, latent potential, and natural talents based on the analysis of dermatoglyphic patterns." },
        { type: "heading", text: "Benefits of DMIT" },
        { type: "list", items: ["Understand your personality type and behavioral patterns", "Identify your preferred learning style (visual, auditory, kinesthetic)", "Discover your natural talents and aptitudes", "Make informed career choices based on innate abilities", "Improve parent-child communication and understanding", "Optimize academic and professional performance"] },
        { type: "heading", text: "Who Should Take DMIT?" },
        { type: "list", items: ["Students confused about career choices", "Parents seeking guidance for their children", "Professionals considering a career change", "Anyone wanting to understand their potential"] },
        { type: "heading", text: "Our Process" },
        { type: "paragraph", text: "Our certified DMIT counselors collect your fingerprint samples, analyze them using advanced software, and provide a detailed report with personalized career recommendations and learning strategies." }
      ]
    },
    "psychometrics-test": {
      title: "Psychometric Test",
      subtitle: "Scientific career guidance through standardized psychological assessments for informed decisions.",
      imageUrl: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?q=80&w=2000",
      animationType: "slide-right",
      content: [
        { type: "heading", text: "What is a Psychometric Test?" },
        { type: "paragraph", text: "Psychometric tests are standardized psychological assessments that measure an individual's aptitude, personality traits, interests, and cognitive abilities. These scientifically validated tests provide objective insights for career guidance and personal development." },
        { type: "heading", text: "Types of Assessments" },
        { type: "list", items: ["Aptitude Tests: Logical reasoning, numerical ability, verbal ability", "Personality Assessments: MBTI, Big Five personality traits", "Interest Inventories: Holland's RIASEC model", "Emotional Intelligence Assessment", "Career Values Assessment"] },
        { type: "heading", text: "Benefits" },
        { type: "list", items: ["Data-driven career recommendations", "Identify strengths and areas for improvement", "Better academic stream selection for students", "Enhanced self-awareness and confidence", "Objective basis for career planning"] },
        { type: "heading", text: "Our Approach" },
        { type: "paragraph", text: "Our certified psychometricians administer internationally recognized assessment tools and provide detailed interpretation sessions. We combine test results with counseling to create personalized career roadmaps." }
      ]
    },

    // ===== FRENCH LANGUAGE =====
    "french-language": {
      title: "French Language Course",
      subtitle: "Learn French to unlock opportunities in Canada, France, Belgium, Switzerland, and beyond.",
      imageUrl: "https://images.unsplash.com/photo-1431274172761-fca41d930114?q=80&w=2000",
      animationType: "fade-up",
      content: [
        { type: "heading", text: "Why Learn French?" },
        { type: "paragraph", text: "French is spoken by over 300 million people across 5 continents. Learning French opens doors to immigration opportunities in Canada (Quebec), employment in France and Belgium, and gives you a competitive edge in the global job market." },
        { type: "heading", text: "Course Levels" },
        { type: "list", items: ["A1 — Beginner: Basic communication and introductions", "A2 — Elementary: Everyday conversations and simple tasks", "B1 — Intermediate: Independent use for travel and work", "B2 — Upper Intermediate: Complex texts and fluent interactions", "C1/C2 — Advanced: Professional and academic fluency"] },
        { type: "heading", text: "Course Highlights" },
        { type: "list", items: ["Experienced native-level French trainers", "Interactive audio-visual learning methods", "TEF/TCF exam preparation", "Small batch sizes for personalized attention", "Flexible timing for students and working professionals"] },
        { type: "heading", text: "Career Benefits" },
        { type: "paragraph", text: "French proficiency adds significant points to your Canadian PR application (especially for Quebec immigration). It also opens career opportunities with international organizations, MNCs, and in the tourism and hospitality sectors." }
      ]
    }
  }
};
