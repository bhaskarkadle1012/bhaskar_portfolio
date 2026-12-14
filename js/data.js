const RESUME = "assets/Bhaskar_Kadle_Resume.pdf";
const EMAIL = "bhaskar.kadle@gmail.com";

const links = [["Skills","skills"],["Experience","experience"],["Projects","projects"],["About","about"]];

const facts = [
  ["3.8 years","designing and building interfaces"],
  ["Gaming and fintech","ICICI Bank, Axis Bank, Flattrade"],
  ["30% faster","gaming platform redesign"]
];

const skills = [
  ["Design", ["Figma","Adobe XD","Photoshop","Wireframes and user flows","High-fidelity mockups","Design tokens","Typography and colour"]],
  ["Frontend", ["HTML5","CSS3","JavaScript","React.js","Bootstrap 5","Tailwind CSS","WordPress"]],
  ["UI/UX", ["UI Design","UX Research","Requirements gathering","Usability testing","UX reviews","Responsive, mobile-first","Cross-browser testing"]],
  ["Workflow", ["Git","Component libraries","Stakeholder presentations","Claude Code","ChatGPT","Gemini"]]
];

const jobs = [
  { role:"Web Developer & UX Designer", co:"7Seas Entertainment Ltd, Hyderabad", when:"May 2025 to May 2026", pts:[
    "Owned design and front-end work for the redesign of onlinerealgames.com, from requirements and user flows to high-fidelity mockups and built pages.",
    "Analysed user behaviour to find friction points, then simplified layouts and task flows.",
    "Applied responsive design and layout simplification for a 30% improvement in performance and responsiveness."] },
  { role:"Frontend Developer", co:"Innodigital Solutions Pvt Ltd, Hyderabad", when:"May 2024 to Oct 2024", pts:[
    "Designed fintech trading and eKYC interfaces for ICICI Bank, Axis Bank and Flattrade.",
    "Built a Figma component library and design system with design tokens, cutting prototyping time.",
    "Presented wireframes, flows and prototypes to product and engineering, and adjusted layouts after usability testing."] },
  { role:"Freelance Frontend Developer", co:"Freelance", when:"Jun 2023 to Apr 2024", pts:[
    "Designed responsive, mobile-first interfaces for multiple clients, from requirements to delivery.",
    "Reached a 90% client satisfaction rate.",
    "Validated UI across Chrome, Firefox, Safari and Edge."] },
  { role:"UI Designer", co:"Saralam Technologies Pvt Ltd, Hyderabad", when:"Feb 2022 to Mar 2023", pts:[
    "Turned wireframes and mockups into cross-browser HTML and CSS interfaces with product teams.",
    "Used usability sessions and user feedback to improve navigation flows."] }
];

const projects = [
  { name:"Online Real Games", kind:"Gaming platform UX overhaul", co:"7Seas Entertainment", url:"https://onlinerealgames.com",
    result:"30% improvement in performance and responsiveness",
    pts:["Redesigned core user flows, page layouts and UI components for a live gaming platform.","Built the redesign in front-end code.","Simplified task flows after analysing where users got stuck."],
    tags:["Figma","HTML5","CSS3","JavaScript"] },
  { name:"Axis Bank eKYC", kind:"Mobile-first onboarding flow", co:"Innodigital Solutions", url:"https://office.innodigital.in/axis-ekyc/mobile",
    result:"Mobile-first eKYC journey for Axis Bank",
    pts:["Designed and prototyped the flow in Figma with clear steps and readable forms.","Used accessible patterns for inputs and feedback."],
    tags:["Figma","Prototyping","HTML5","CSS3"] },
  { name:"ABM eKYC", kind:"eKYC onboarding portal", co:"Innodigital Solutions", url:"https://office.innodigital.in/abm-ekyc",
    result:"Responsive eKYC portal built at Innodigital",
    pts:["Built the interface for the ABM eKYC journey with clear steps and readable forms.","Kept screens responsive and consistent across browsers."],
    tags:["HTML5","CSS3","Bootstrap","Responsive"] }
];

// Code tab shown in the hero
const codeHtml =
'<span class="k">const</span> developer = {\n' +
'  name: <span class="s">"Bhaskar Kadle"</span>,\n' +
'  role: <span class="s">"UI Designer & Front-End Developer"</span>,\n' +
'  experience: <span class="s">3.8</span>,\n' +
'  location: <span class="s">"Hyderabad, IN"</span>,\n' +
'  stack: [\n' +
'    <span class="s">"React.js"</span>, <span class="s">"Bootstrap 5"</span>,\n' +
'    <span class="s">"WordPress"</span>, <span class="s">"Figma"</span>\n' +
'  ],\n' +
'  domains: [\n' +
'    <span class="s">"Gaming"</span>, <span class="s">"Fintech"</span>\n' +
'  ],\n' +
'  available: <span class="s">true</span>\n' +
'};\n\n' +
'<span class="c">// Let’s build something great</span>';
