const pageTitles = {
  dashboard: "तुमच्या भविष्यासाठी योग्य दिशा",
  fields: "Career चे क्षेत्र explore करा",
  opportunities: "Career च्या संधी आणि दिशा",
  guidance: "AI chatbot कडून मार्गदर्शन घ्या",
};

const fields = [
  {
    icon: "IT",
    title: "Technology & IT",
    text: "Software, AI, Data, Cyber Security आणि Cloud मधील आधुनिक careers.",
    color: "#0e7c7b",
    tags: ["Coding", "AI", "Data"],
  },
  {
    icon: "MD",
    title: "Medical & Healthcare",
    text: "Doctor, nursing, pharmacy, physiotherapy, lab science आणि public health.",
    color: "#c44536",
    tags: ["NEET", "Care", "Science"],
  },
  {
    icon: "DS",
    title: "Design & Creative",
    text: "UI/UX, animation, graphic design, fashion, architecture आणि media.",
    color: "#6d5bd0",
    tags: ["Portfolio", "Art", "UX"],
  },
  {
    icon: "FN",
    title: "Finance & Commerce",
    text: "CA, banking, accounting, business analytics आणि financial planning.",
    color: "#2f6c9f",
    tags: ["CA", "Banking", "Business"],
  },
  {
    icon: "GV",
    title: "Government & Defence",
    text: "UPSC, MPSC, SSC, police, defence आणि public administration.",
    color: "#5b8e3e",
    tags: ["MPSC", "UPSC", "Defence"],
  },
  {
    icon: "ED",
    title: "Education & Research",
    text: "Teacher, professor, researcher, education technology आणि training.",
    color: "#d49b14",
    tags: ["Teaching", "PhD", "EdTech"],
  },
  {
    icon: "AG",
    title: "Agriculture & Environment",
    text: "Agri engineering, food technology, forestry आणि sustainability careers.",
    color: "#3e7f56",
    tags: ["Agri", "Food", "Climate"],
  },
  {
    icon: "HM",
    title: "Hospitality & Tourism",
    text: "Hotel management, travel, event management आणि customer experience.",
    color: "#b55d38",
    tags: ["Hotel", "Travel", "Events"],
  },
  {
    icon: "LW",
    title: "Law & Legal Studies",
    text: "Law, judiciary, corporate legal, cyber law आणि public policy मधील careers.",
    color: "#7a4f9f",
    tags: ["CLAT", "LLB", "Policy"],
  },
  {
    icon: "SP",
    title: "Sports & Fitness",
    text: "Sports coaching, physiotherapy, fitness training, sports management आणि nutrition.",
    color: "#0b8f68",
    tags: ["Fitness", "Coach", "Sports"],
  },
  {
    icon: "AV",
    title: "Aviation & Logistics",
    text: "Pilot, cabin crew, airport management, supply chain आणि logistics operations.",
    color: "#315c9b",
    tags: ["Pilot", "Airport", "Supply"],
  },
  {
    icon: "MN",
    title: "Media & Communication",
    text: "Journalism, content writing, public relations, film, radio आणि digital media.",
    color: "#c26b2d",
    tags: ["Media", "Content", "PR"],
  },
];

const opportunities = [
  {
    title: "Data Analyst",
    stream: "tech",
    icon: "DA",
    color: "#0e7c7b",
    text: "Excel, SQL, Python आणि dashboards वापरून business decisions मध्ये मदत.",
    badge: "High demand",
  },
  {
    title: "UI/UX Designer",
    stream: "arts",
    icon: "UX",
    color: "#6d5bd0",
    text: "Apps आणि websites वापरण्यास सोपे, सुंदर आणि user-friendly बनवणे.",
    badge: "Portfolio based",
  },
  {
    title: "Chartered Accountant",
    stream: "commerce",
    icon: "CA",
    color: "#2f6c9f",
    text: "Accounting, audit, tax आणि finance मध्ये professional career.",
    badge: "Commerce path",
  },
  {
    title: "Healthcare Technician",
    stream: "science",
    icon: "HT",
    color: "#c44536",
    text: "Medical labs, imaging, emergency care आणि hospital systems मध्ये काम.",
    badge: "Science path",
  },
  {
    title: "Digital Marketing Specialist",
    stream: "commerce",
    icon: "DM",
    color: "#d49b14",
    text: "Social media, ads, SEO, content आणि brand growth वर काम.",
    badge: "Skill based",
  },
  {
    title: "Civil Services",
    stream: "arts",
    icon: "CS",
    color: "#5b8e3e",
    text: "Administration, policy, public service आणि leadership साठी direction.",
    badge: "Exam based",
  },
  {
    title: "Cyber Security Analyst",
    stream: "tech",
    icon: "CY",
    color: "#102b2b",
    text: "Networks, systems आणि data सुरक्षित ठेवण्यासाठी security monitoring आणि ethical hacking basics.",
    badge: "Future skill",
  },
  {
    title: "Pharmacist",
    stream: "science",
    icon: "PH",
    color: "#c44536",
    text: "Medicines, healthcare counselling, pharmacy business आणि hospital pharmacy मध्ये संधी.",
    badge: "Healthcare",
  },
  {
    title: "Psychologist / Counsellor",
    stream: "arts",
    icon: "PS",
    color: "#6d5bd0",
    text: "Mental health, student counselling, HR आणि community support मध्ये meaningful career.",
    badge: "People focused",
  },
  {
    title: "Business Analyst",
    stream: "commerce",
    icon: "BA",
    color: "#2f6c9f",
    text: "Business process, data, client requirements आणि technology team यांच्यात bridge role.",
    badge: "Hybrid role",
  },
  {
    title: "Agri Entrepreneur",
    stream: "science",
    icon: "AG",
    color: "#5b8e3e",
    text: "Modern farming, food processing, agri-tech, dairy आणि rural business opportunities.",
    badge: "Local growth",
  },
  {
    title: "Hotel Management",
    stream: "arts",
    icon: "HM",
    color: "#b55d38",
    text: "Hospitality, tourism, events, customer experience आणि international job opportunities.",
    badge: "Service career",
  },
];

const guidanceLibrary = [
  {
    group: "After 10th",
    title: "10वी नंतरचे मार्ग",
    details: ["Science, Commerce, Arts", "Diploma Engineering", "ITI / Skill courses", "Fine Arts / Design foundation"],
    advice: "तुमचे marks, आवड आणि घरची परिस्थिती पाहून stream निवडा. फक्त मित्रांनी घेतले म्हणून stream निवडू नका.",
  },
  {
    group: "After 12th Science",
    title: "Science career options",
    details: ["Engineering / B.Tech", "MBBS / BDS / BAMS", "B.Sc Data Science", "Pharmacy / Nursing / Physiotherapy"],
    advice: "JEE/NEET सोबत alternative careers तयार ठेवा. Biology आणि Maths दोन्हीला वेगळ्या दिशा आहेत.",
  },
  {
    group: "After 12th Commerce",
    title: "Commerce career options",
    details: ["B.Com / BBA", "CA / CS / CMA", "Banking & Insurance", "Business Analytics / Digital Marketing"],
    advice: "Accounting, communication, Excel आणि finance basics लवकर मजबूत करा.",
  },
  {
    group: "After 12th Arts",
    title: "Arts career options",
    details: ["BA / Psychology", "Law", "Journalism / Mass Media", "Civil Services / MPSC / UPSC"],
    advice: "Reading, writing, current affairs आणि communication skills career growth साठी महत्त्वाचे आहेत.",
  },
  {
    group: "Technology",
    title: "High-growth tech skills",
    details: ["Python / JavaScript", "Data Analytics", "Cyber Security", "Cloud Computing / AI tools"],
    advice: "एक skill निवडा, 60 दिवस practice करा आणि छोटा project portfolio मध्ये ठेवा.",
  },
  {
    group: "Design",
    title: "Creative career तयारी",
    details: ["UI/UX Design", "Graphic Design", "Animation", "Fashion / Interior / Architecture"],
    advice: "Portfolio हे marks इतकेच महत्त्वाचे असते. रोज एक design exercise करा.",
  },
  {
    group: "Government",
    title: "Competitive exams direction",
    details: ["MPSC / UPSC", "SSC / Banking", "Police / Defence", "Railway exams"],
    advice: "Daily current affairs, reasoning, language आणि weekly mock test routine तयार करा.",
  },
  {
    group: "Interview Ready",
    title: "Job readiness checklist",
    details: ["Resume", "LinkedIn / portfolio", "Communication practice", "Internship / project proof"],
    advice: "Degree सोबत practical proof तयार ठेवा. Recruiter ला तुमचे काम दिसले पाहिजे.",
  },
];

const fieldGrid = document.querySelector("#fieldGrid");
const opportunityList = document.querySelector("#opportunityList");
const guidanceLibraryEl = document.querySelector("#guidanceLibrary");
const pageTitle = document.querySelector("#pageTitle");
const searchInput = document.querySelector("#careerSearch");
const streamFilter = document.querySelector("#streamFilter");

function renderFields(query = "") {
  const normalized = query.trim().toLowerCase();
  const visible = fields.filter((field) => {
    const text = `${field.title} ${field.text} ${field.tags.join(" ")}`.toLowerCase();
    return text.includes(normalized);
  });

  fieldGrid.innerHTML = visible
    .map(
      (field) => `
        <article class="field-card">
          <span class="field-icon" style="background:${field.color}">${field.icon}</span>
          <h4>${field.title}</h4>
          <p>${field.text}</p>
          <ul>${field.tags.map((tag) => `<li>${tag}</li>`).join("")}</ul>
        </article>
      `,
    )
    .join("");
}

function renderOpportunities() {
  const filter = streamFilter.value;
  const query = searchInput.value.trim().toLowerCase();
  const visible = opportunities.filter((item) => {
    const matchesStream = filter === "all" || item.stream === filter;
    const text = `${item.title} ${item.text} ${item.badge}`.toLowerCase();
    return matchesStream && text.includes(query);
  });

  opportunityList.innerHTML = visible
    .map(
      (item) => `
        <article class="opportunity-card">
          <span class="thumb" style="background:${item.color}">${item.icon}</span>
          <div>
            <h4>${item.title}</h4>
            <p>${item.text}</p>
          </div>
          <span class="badge">${item.badge}</span>
        </article>
      `,
    )
    .join("");
}

function renderGuidanceLibrary() {
  guidanceLibraryEl.innerHTML = guidanceLibrary
    .map(
      (item) => `
        <article class="library-card">
          <span>${item.group}</span>
          <h4>${item.title}</h4>
          <ul>${item.details.map((detail) => `<li>${detail}</li>`).join("")}</ul>
          <p>${item.advice}</p>
        </article>
      `,
    )
    .join("");
}

function setView(viewId) {
  document.querySelectorAll(".view").forEach((view) => {
    view.classList.toggle("active", view.id === viewId);
  });
  document.querySelectorAll(".nav-item").forEach((button) => {
    button.classList.toggle("active", button.dataset.view === viewId);
  });
  pageTitle.textContent = pageTitles[viewId];
  document.body.classList.remove("page-dashboard", "page-fields", "page-opportunities", "page-guidance");
  document.body.classList.add(`page-${viewId}`);
  window.location.hash = viewId;
}

document.querySelectorAll("[data-view]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.view));
});

document.querySelectorAll("[data-jump]").forEach((button) => {
  button.addEventListener("click", () => setView(button.dataset.jump));
});

searchInput.addEventListener("input", () => {
  renderFields(searchInput.value);
  renderOpportunities();
});

streamFilter.addEventListener("change", renderOpportunities);

const chatMessages = document.querySelector("#chatMessages");
const chatForm = document.querySelector("#chatForm");
const chatInput = document.querySelector("#chatInput");
const interestSelect = document.querySelector("#interestSelect");
const strengthSelect = document.querySelector("#strengthSelect");
const assessmentBtn = document.querySelector("#assessmentBtn");

function addMessage(text, type) {
  const message = document.createElement("div");
  message.className = `message ${type}`;
  message.textContent = text;
  chatMessages.append(message);
  chatMessages.scrollTop = chatMessages.scrollHeight;
}

function careerReply(question) {
  const q = question.toLowerCase();
  if (q.includes("computer") || q.includes("coding") || q.includes("data")) {
    return "तुमच्यासाठी Data Analyst, UI/UX Designer आणि Software Testing हे 3 options चांगले ठरू शकतात. पुढील पाऊल: basic Excel/SQL, design thinking किंवा HTML-CSS शिकून छोटा project करा.";
  }
  if (q.includes("drawing") || q.includes("design") || q.includes("art")) {
    return "Design field तुमच्यासाठी योग्य दिसते. UI/UX, Graphic Design, Animation आणि Architecture explore करा. पुढील पाऊल: 5 best works चा portfolio बनवा आणि design entrance/course माहिती तपासा.";
  }
  if (q.includes("biology") || q.includes("neet") || q.includes("medical")) {
    return "Biology आवडत असेल तर MBBS सोबत B.Pharm, Nursing, Physiotherapy, BSc Biotechnology आणि Lab Technology देखील पाहा. पुढील पाऊल: eligibility, entrance exams आणि fees compare करा.";
  }
  if (q.includes("business") || q.includes("commerce") || q.includes("finance")) {
    return "Business/Commerce साठी B.Com, BBA, CA, Digital Marketing, Banking आणि Business Analytics चांगल्या दिशा आहेत. पुढील पाऊल: communication, Excel आणि basic accounting मजबूत करा.";
  }
  return "छान! तुमच्या उत्तरावरून आधी 3 गोष्टी लिहा: आवडते subjects, strong skills आणि तुम्हाला नको असलेले काम. मग Technology, Design, Healthcare, Commerce किंवा Government यापैकी 2 क्षेत्र shortlist करा.";
}

chatForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const value = chatInput.value.trim();
  if (!value) return;
  addMessage(value, "user");
  chatInput.value = "";
  setTimeout(() => addMessage(careerReply(value), "bot"), 260);
});

document.querySelectorAll("[data-question]").forEach((button) => {
  button.addEventListener("click", () => {
    chatInput.value = button.dataset.question;
    chatForm.requestSubmit();
  });
});

const roadmapMap = {
  tech: "Technology roadmap: 1) Computer basics + typing 2) HTML/CSS किंवा Excel-SQL 3) छोटा project 4) Data Analyst, UI/UX, Testing किंवा Software Development shortlist करा.",
  design: "Design roadmap: 1) Drawing/visual sense मजबूत करा 2) Canva/Figma शिका 3) portfolio तयार करा 4) UI/UX, Graphic Design, Animation किंवा Fashion Design explore करा.",
  medical: "Medical roadmap: 1) Biology concepts मजबूत करा 2) NEET सोबत B.Pharm, Nursing, Physiotherapy, Lab Tech तपासा 3) eligibility आणि fees compare करा 4) counsellor सोबत final plan करा.",
  business: "Business roadmap: 1) Communication + basic accounting 2) Excel आणि presentation skills 3) B.Com/BBA/CA/Digital Marketing compare करा 4) internship किंवा small business project करा.",
  government: "Government roadmap: 1) Newspaper/current affairs routine 2) Marathi/English आणि reasoning 3) MPSC/UPSC/SSC pattern समजून घ्या 4) weekly test आणि study timetable तयार करा.",
};

const strengthAddons = {
  problem: "तुमची problem solving ताकद असल्याने analytics, engineering आणि competitive exams मध्ये फायदा होईल.",
  communication: "Communication चांगले असल्यास management, marketing, teaching आणि counselling-related careers चांगले बसू शकतात.",
  creativity: "Creativity असल्यास design, media, content, UI/UX आणि product thinking मध्ये संधी चांगल्या आहेत.",
  care: "Helping nature असल्यास healthcare, psychology, teaching आणि social work दिशा explore करा.",
  discipline: "Discipline असल्यास government exams, defence, finance आणि long-term professional courses योग्य ठरू शकतात.",
};

assessmentBtn.addEventListener("click", () => {
  const roadmap = roadmapMap[interestSelect.value];
  const addon = strengthAddons[strengthSelect.value];
  setView("guidance");
  addMessage(`${roadmap} ${addon}`, "bot");
});

renderFields();
renderOpportunities();
renderGuidanceLibrary();
document.body.classList.add("page-dashboard");

const initial = window.location.hash.replace("#", "");
if (pageTitles[initial]) setView(initial);
