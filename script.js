/*
  EDIT YOUR RESUME HERE.
  Keep the text inside quotes. You can add/remove items by copying an item
  and changing its details. The website design is in styles.css.
*/
const resume = {
  name: "Harshika Madaan",
  headline: "Commerce Undergraduate | Design, Marketing & Business Operations",
  location: "Delhi, India",
  email: "harshikamadaan138@gmail.com",
  linkedin: "https://www.linkedin.com/in/harshika-madaan-295998341/",
  degreeShort: "B.Com (Hons.) · Gargi College",
  summary: "A commerce undergraduate bringing together creative thinking, communication and hands-on experience across design, digital marketing, business development, project coordination and HR operations.",
  profile: "Commerce undergraduate with diverse, hands-on experience across graphic design, digital marketing, business development, project coordination, and HR operations, gained through six internships and campus leadership roles. Combines strong creative and communication skills with exposure to team leadership, stakeholder outreach, and process coordination. Seeking opportunities across commerce, marketing, design, and business operations.",
  interests: ["Graphic design", "Digital marketing", "Business operations", "People & HR", "Project coordination", "Creative communication"],
  experience: [
    { role: "HRM Intern", company: "Edlernity Tech OPC Pvt Ltd", date: "Mar 2026 – Apr 2026", location: "Remote", points: ["Supported recruitment, onboarding, and employee relations processes, including screening candidates, conducting interviews, and coordinating onboarding schedules.", "Worked under the guidance of the assigned manager on HR operations and team communication; received a Certificate of Appreciation for performance."] },
    { role: "Graphic Designer Intern", company: "GStudios India", date: "Dec 2025 – Apr 2026", location: "Delhi, India", points: ["Designed social media creatives, promotional posts, and branding assets, collaborating closely with the marketing team on campaign visuals.", "Received a Letter of Recommendation and Certificate of Completion for consistent contribution to design deliverables over the internship."] },
    { role: "Business Development Intern", company: "Yaadgar Safar", date: "Dec 2025 – Jan 2026", location: "Delhi, India", points: ["Conducted research to identify potential customers and partnerships while supporting promotional strategies to improve brand reach."] },
    { role: "Campus Ambassador", company: "Timbuckdo", date: "Nov 2025 – Present", location: "Delhi, India", points: ["Representing Timbuckdo on campus by promoting brand awareness and engaging with student communities.", "Organizing promotional events, creating digital content, and building partnerships to expand brand presence in the college ecosystem."] },
    { role: "Project Manager Intern", company: "Omysha Foundation (VONG & A4G)", date: "Oct 2025 – Nov 2025", location: "Delhi, India", points: ["Led and coordinated 3 teams, overseeing task delegation, progress tracking, and cross-team communication.", "Gained hands-on exposure to project structuring and people management through an intensive onboarding and induction process."] },
    { role: "Media & Public Relations Intern", company: "Uttejana Foundation", date: "Jun 2025 – Sep 2025", location: "Delhi, India", points: ["Assisted in digital outreach campaigns, drafted communication content, and coordinated messaging to enhance brand awareness."] },
    { role: "Outreach Intern", company: "SocialBeeWithUdit", date: "May 2025 – Aug 2025", location: "Not specified", points: ["Identified and approached potential brands for digital growth services with personalized pitches."] }
  ],
  education: [
    { title: "Bachelor of Commerce (Honours)", place: "Gargi College, University of Delhi · Delhi, India", detail: "CGPA: 8.00/10", date: "2024 – 2027" },
    { title: "Senior Secondary (XII), CBSE", place: "Good Shepherd Public School · Sri Ganganagar, India", detail: "94.20%", date: "2024" },
    { title: "Secondary (X), CBSE", place: "Good Shepherd Public School · Sri Ganganagar, India", detail: "92.60%", date: "2022" }
  ],
  development: [
    { name: "Forward Program — McKinsey.org", detail: "Problem-solving & leadership frameworks", date: "2026 · Badge earned" },
    { name: "Bank of America Global Markets Analyst Simulation — Forage", detail: "Sales, trading & market analysis fundamentals", date: "Jun 2025" },
    { name: "Deloitte Cybersecurity Analyst Simulation — Forage", detail: "Threat identification & vulnerability analysis", date: "Jun 2025" }
  ],
  certifications: [
    { name: "Getting Started with Artificial Intelligence · IBM SkillsBuild", date: "Feb 2026" },
    { name: "Stock Market Certification · Sidinvesting", date: "Apr 2024" },
    { name: "Financial Literacy Training · ArthNirmiti", date: "Dec 2024" },
    { name: "Digital Marketing Course · Gargi College", date: "Sep – Dec 2024" },
    { name: "AI in Digital Marketing · IIDE – The Digital School", date: "Sep 2024" },
    { name: "AI-Powered Digital Marketing Bootcamp · Pankaj Kumar SEO", date: "Apr 2025" },
    { name: "Calligraphy Workshop · Mr. Tank Calligraphy", date: "Jun 2021" }
  ],
  skills: [
    { title: "Design & Marketing", items: "Graphic Design, Canva, Social Media Marketing, Digital Marketing, Content Creation" },
    { title: "Business & HR", items: "Business Development, Client Interaction, Recruitment & Onboarding Support, Employee Relations, Project Coordination, Team Leadership" },
    { title: "Core Competencies", items: "Communication, Creative Thinking, Teamwork, Problem-Solving, Time Management, Adaptability, Financial Literacy" },
    { title: "Creative & Other", items: "Calligraphy, Painting, Presentation Skills" },
    { title: "Languages", items: "English, Hindi" }
  ],
  highlights: [
    "Won 1st Prize and Best Model Award in Idea Fest organized by school, recognized for an innovative and well-executed model combining creativity with practical application.",
    "Won 2nd Prize in an article writing competition organized by a college society on “Gandhian Principles and Their Relevance in Modern Workplaces”.",
    "Featured in the annual magazine of Avni: The Eco Club, Gargi College, for the poem “A Letter from Wind”; received a Certificate of Appreciation.",
    "Led the Quilling Stall at the School Winter Carnival — managed stall setup, team coordination, customer interaction, and sales.",
    "Member, Avni – The Eco Club, Gargi College — participated in eco-awareness drives and sustainability events.",
    "Creative Member, Samarth: The Enabling Unit, Gargi College (2025 – Present) — contributing to creative design and visual communication for inclusivity and accessibility campaigns."
  ]
};

const $ = (selector) => document.querySelector(selector);
const make = (tag, className, text) => {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
};

document.title = `${resume.name} | Digital Resume`;
$("#hero-kicker").textContent = resume.headline;
$("#hero-summary").textContent = resume.summary;
$("#hero-location").textContent = resume.location;
$("#hero-degree").textContent = resume.degreeShort;
$("#about-text").textContent = resume.profile;
$("#contact-location").textContent = resume.location;
$("#year").textContent = new Date().getFullYear();

[ $("#hero-email"), $("#contact-email") ].forEach(link => link.href = `mailto:${resume.email}`);
$("#linkedin-link").href = resume.linkedin;

resume.interests.forEach(item => $("#interests").append(make("span", "interest-pill", item)));

resume.experience.forEach((job, index) => {
  const article = make("article", "timeline-item");
  article.append(make("div", "timeline-date", job.date));
  const body = make("div", "timeline-body");
  const heading = make("div", "timeline-role");
  heading.append(make("h3", "", job.role), make("span", "timeline-location", job.location));
  body.append(heading, make("p", "timeline-company", job.company));
  const list = make("ul");
  job.points.forEach(point => list.append(make("li", "", point)));
  body.append(list);
  article.append(body);
  $("#experience-list").append(article);
});

resume.education.forEach(item => {
  const card = make("article", "education-card");
  card.append(make("span", "education-year", item.date), make("h3", "", item.title), make("p", "", `${item.place} · ${item.detail}`));
  $("#education-list").append(card);
});

function addCredentials(items, target, showDetail) {
  items.forEach(item => {
    const row = make("div", "credential-item");
    const left = make("div");
    left.append(make("strong", "", item.name));
    if (showDetail && item.detail) left.append(make("div", "", item.detail));
    row.append(left, make("span", "", item.date));
    target.append(row);
  });
}
addCredentials(resume.development, $("#development-list"), true);
addCredentials(resume.certifications, $("#certification-list"), false);

resume.skills.forEach((skill, index) => {
  const card = make("article", "skill-card");
  card.append(make("span", "skill-number", `0${index + 1}`), make("h3", "", skill.title), make("p", "", skill.items));
  $("#skills-list").append(card);
});
resume.highlights.forEach(item => $("#highlights-list").append(make("div", "highlight", item)));

// Scroll reveals and staggered experience timeline.
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal, .timeline-item").forEach((el, index) => {
  el.style.transitionDelay = `${Math.min(index % 5, 4) * 75}ms`;
  observer.observe(el);
});

// Mobile navigation.
const menuButton = $(".menu-toggle");
const nav = $(".nav");
menuButton.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
  menuButton.textContent = open ? "×" : "☰";
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.textContent = "☰";
}));
