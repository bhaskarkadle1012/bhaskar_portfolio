// Edit your content here. The page layout lives in js/app.js.

const RESUME = "assets/Bhaskar_Kadle_Frontend_UIUX_Resume.pdf";
const EMAIL = "bhaskar.kadle@gmail.com";
const GITHUB = "https://github.com/bhaskarkadle1012";
const LINKEDIN = "https://www.linkedin.com/in/bhaskar-kadle-1090761b8";

const links = [["About","about"],["Experience","experience"],["Projects","projects"],["Skills","skills"]];

const facts = [
  ["3.8+ years","web design, UI/UX and front-end"],
  ["Fintech, banking, gaming","Axis Bank, ICICI Bank, Flattrade"],
  ["About 30% faster","onlinerealgames.com, via Lighthouse"]
];

const aboutLayers = [
  { name:"Designer", hint:"Wireframes, flows, Figma mockups", title:"I start with the user, then the pixels",
    text:"I begin with requirements and sketches, then move through wireframes, user flows, high-fidelity UI and interactive prototypes. Hierarchy, type and colour do the work, not decoration.",
    props:[["Starts with","Requirements, research, user flows"],["Delivers","Wireframes, UI designs, prototypes"],["Tools","Figma, FigJam"]] },
  { name:"Developer", hint:"HTML, CSS, JavaScript, Bootstrap, React", title:"I build what I design",
    text:"I turn approved designs into responsive HTML, CSS, Bootstrap and JavaScript, so what ships matches the mockup. ReactJS is a recent skill that I applied by building this portfolio.",
    props:[["Builds with","HTML5, CSS3, JavaScript, Bootstrap"],["Recently learned","ReactJS"],["Checks","Responsive layouts, cross-browser"]] },
  { name:"Creator", hint:"Logos, video, AI art reels", title:"Outside work, I make things for fun",
    text:"I occasionally design logos and edit video, and I run an Instagram page of AI art reels about me and my best friend. It keeps my eye for visual detail and social content sharp.",
    props:[["Makes","Logos, video edits, AI art reels"],["Shares on","Instagram"],["Knows","Social media content"]] }
];

const skills = [
  ["UI/UX & Product Design", ["Figma","Wireframing","High-fidelity UI design","Interactive prototyping","User flows","Visual hierarchy","Design systems","Component libraries","Responsive design"]],
  ["Frontend Development", ["HTML5","CSS3","JavaScript","ReactJS (recently learned)","Bootstrap","Responsive web development","Component-based UI","Cross-browser compatibility"]],
  ["Web Design & Optimization", ["Website redesign","Landing page design","UI implementation","Website maintenance","Image optimization","WebP conversion","Google Lighthouse","PageSpeed Insights"]],
  ["Research & Problem Solving", ["Requirement gathering","Feedback collection","Competitor research","Feature identification","Usability improvements","Analytics dashboards"]],
  ["Tools & Technologies", ["Figma","FigJam","Git","GitHub","WordPress (basic)","AI-assisted development (Claude Code, ChatGPT, Gemini)"]]
];

const jobs = [
  { role:"Web Developer & UI/UX Designer", co:"7Seas Entertainment Ltd, Hyderabad", when:"May 2025 to May 2026", pts:[
    "Sole web developer and UI/UX designer for a live gaming website, from problem identification to deployment.",
    "Improved performance by about 30%, validated with Google Lighthouse and PageSpeed Insights.",
    "Standardised game thumbnails, converted images to WebP, added voice-based search and built analytics dashboards for daily visitors, uploads, top 10 and trending games.",
    "Worked with game designers on game UI, and used AI tools for development while validating every change before deployment."],
    flow:[
    ["Identify","Reviewed the existing site and found interface and usability pain points."],
    ["Research","Collected colleague feedback with a Google Form and studied modern gaming websites."],
    ["Define","Turned findings into requirements and prioritised enhancements."],
    ["Design","Improved layouts and player-facing UI with game designers; standardised thumbnails."],
    ["Develop & deploy","Built and shipped the changes, including voice search and WebP images."],
    ["Measure & improve","Verified speed with Lighthouse and PageSpeed; tracked activity with dashboards."]] },
  { role:"Frontend Developer (UX Focus)", co:"Innodigital Solutions Pvt Ltd, Hyderabad", when:"May 2024 to Oct 2024", pts:[
    "Designed mobile-first eKYC and fintech interfaces for projects linked to Axis Bank, ICICI Bank and Flattrade.",
    "Created wireframes, high-fidelity UI and interactive prototypes in Figma, with reusable components for consistency.",
    "Converted approved designs into responsive HTML, CSS and Bootstrap layouts.",
    "Presented design concepts and user flows to product and engineering teams."] },
  { role:"Frontend Designer & Developer", co:"Freelance", when:"Jun 2023 to Apr 2024", pts:[
    "Designed and built responsive, mobile-first websites for multiple clients with HTML, CSS, Bootstrap and JavaScript.",
    "Managed each project from requirements to delivery, focusing on usability and cross-browser compatibility.",
    "Reached a 90% client satisfaction rate."] },
  { role:"UI Developer", co:"Saralam Technologies Pvt Ltd, Hyderabad", when:"Feb 2022 to Mar 2023", pts:[
    "Converted wireframes and mockups into functional, responsive HTML and CSS interfaces.",
    "Worked with designers and developers to improve visual consistency, navigation and usability."] }
];

const projects = [
  { name:"OnlineRealGames", kind:"Gaming platform | Website redesign | UI/UX | Frontend", co:"7Seas Entertainment", url:"https://www.onlinerealgames.com/",
    role:"Sole web developer and UI/UX designer", goal:"Improve the experience and performance of a live online gaming website.",
    result:"About 30% performance improvement, validated with Lighthouse and PageSpeed Insights",
    pts:["Owned the redesign, enhancement and deployment end to end.","Collected colleague feedback with a Google Form and researched modern gaming sites to define requirements.","Worked with game designers on UI, standardised thumbnails and converted images to WebP.","Added voice-based search and analytics dashboards for visitors, uploads and trending games.","Found and fixed a memory leak that slowed the site over long sessions, using AI tools to help diagnose it and validating the fix."],
    tags:["HTML5","CSS3","JavaScript","PHP","MySQL","WebP","Google Lighthouse"] },
  { name:"Axis Bank Mobile eKYC", kind:"Banking | Fintech | UI design | Frontend", co:"Innodigital Solutions", url:"https://office.innodigital.in/axis-ekyc/mobile",
    role:"UI designer and frontend developer", goal:"A clear, mobile-first eKYC onboarding experience.",
    result:"Mobile-first design carried through to responsive code",
    pts:["Designed the mobile-first interface in Figma.","Translated the approved designs into responsive HTML, CSS and Bootstrap layouts.","Followed a design-to-development workflow with product and engineering."],
    tags:["Figma","HTML5","CSS3","Bootstrap"] },
  { name:"ABM eKYC", kind:"Banking | Fintech | UI design", co:"Innodigital Solutions", url:"https://office.innodigital.in/abm-ekyc",
    role:"Interface design and frontend work", goal:"An eKYC interface for a banking project.",
    result:"Banking eKYC interface work",
    pts:["Worked on interface design and frontend-related work for an eKYC banking project."],
    tags:["UI design","HTML5","CSS3","Bootstrap"] }
];

const capabilities = [
  ["UI/UX Design","Turning requirements into intuitive layouts, wireframes and prototypes."],
  ["Frontend Development","Converting designs into responsive, functional interfaces."],
  ["Website Redesign","Identifying existing problems and improving website experiences."],
  ["Performance Optimization","Improving loading performance through practical optimization."],
  ["Product Thinking","Researching user expectations, collecting feedback and identifying useful features."],
  ["Independent Ownership","Managing work from problem identification to implementation and deployment."]
];

const process = [
  ["Understand","Clarify the problem, users and business goal."],
  ["Research","Review the current product, competitors and user feedback."],
  ["Plan","Turn findings into prioritised requirements."],
  ["Design","Wireframes, UI and prototypes in Figma."],
  ["Develop","Responsive front-end code that matches the design."],
  ["Test","Check responsiveness, browsers and performance."],
  ["Improve","Measure results and keep refining."]
];

// Code tab shown in the hero
const codeHtml =
'<span class="k">const</span> developer = {\n' +
'  name: <span class="s">"Bhaskar Kadle"</span>,\n' +
'  role: <span class="s">"Web Designer | Frontend Developer | UI/UX Designer"</span>,\n' +
'  experience: <span class="s">"3.8+ years"</span>,\n' +
'  location: <span class="s">"Hyderabad, IN"</span>,\n' +
'  stack: [\n' +
'    <span class="s">"Figma"</span>, <span class="s">"HTML/CSS/JS"</span>,\n' +
'    <span class="s">"Bootstrap"</span>, <span class="s">"React"</span>\n' +
'  ],\n' +
'  domains: [\n' +
'    <span class="s">"Gaming"</span>, <span class="s">"Banking"</span>, <span class="s">"Fintech"</span>\n' +
'  ],\n' +
'  available: <span class="s">true</span>\n' +
'};\n\n' +
'<span class="c">// Let’s build something great</span>';
