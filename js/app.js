// Page components. Content comes from js/data.js.
const { useState } = React;
const h = React.createElement;
const icon = (n) => h("i", { className:"bi bi-" + n + " me-2", "aria-hidden":"true" });

function Nav() {
  const [open, setOpen] = useState(false);
  return h("nav", { className:"nav", "aria-label":"Main" },
    h("a", { className:"brand", href:"#top" }, h("b", null, "BK"), "Bhaskar Kadle"),
    h("button", { className:"burger", "aria-expanded":open, onClick:() => setOpen(!open) }, open ? "Close" : "Menu"),
    h("ul", { className: open ? "open" : "" },
      links.map(l => h("li", { key:l[1] }, h("a", { href:"#"+l[1], onClick:() => setOpen(false) }, l[0]))),
      h("li", null, h("a", { className:"cta", href:"#contact", onClick:() => setOpen(false) }, "Contact"))));
}

function Phone() {
  return h("div", null,
    h("div", { className:"phone" },
      h("div", { className:"ph-h" }, "Hello, I’m Bhaskar"),
      h("div", { className:"steps" }, h("span", { className:"on" }), h("span"), h("span")),
      h("label", null, "Name"), h("div", { className:"fld" }, "Bhaskar Kadle"),
      h("label", null, "Position"), h("div", { className:"fld" }, "Web Designer, Frontend Developer & UI/UX Designer"),
      h("div", { className:"sel" },
        h("i", { className:"tl" }), h("i", { className:"tr" }), h("i", { className:"bl" }), h("i", { className:"br" }),
        h("span", { className:"sel-tag" }, "Button, primary"),
        h("div", { className:"ph-btn" }, "Explore my work"))),
    h("p", { className:"cap" }, "Switch to Code to see the same profile as a developer object."));
}

function Hero() {
  const [mode, setMode] = useState("design");
  return h("header", { className:"container hero", id:"top" },
    h("div", { className:"row align-items-center g-5" },
      h("div", { className:"col-lg-7" },
        h("p", { className:"avail" }, h("span", { className:"dot" }), "Web Designer | Frontend Developer | UI/UX Designer"),
        h("h1", null, "Designing Better Experiences. Building Better Websites."),
        h("p", { className:"lead" }, "I’m a designer and front-end developer with 3.8+ years of experience creating responsive websites, designing intuitive interfaces and improving digital experiences across fintech, banking and gaming platforms. I enjoy turning ideas into practical solutions, from requirements and design to development, performance and deployment."),
        h("div", { className:"d-flex flex-wrap gap-3 mt-4" },
          h("a", { className:"btn btn-ink", href:"#projects" }, "Explore My Work"),
          h("a", { className:"btn btn-line", href:RESUME, download:true }, icon("download"), "Download Resume"),
          h("a", { className:"btn btn-line", href:"#contact" }, "Contact Me")),
        h("ul", { className:"facts" }, facts.map(f => h("li", { key:f[0] }, h("b", null, f[0]), f[1])))),
      h("div", { className:"col-lg-5" },
        h("div", { className:"stage" },
          h("div", { className:"seg", role:"tablist" },
            [["design","Design"],["code","Code"]].map(m =>
              h("button", { key:m[0], role:"tab", "aria-selected":mode===m[0], className:mode===m[0]?"on":"", onClick:() => setMode(m[0]) }, m[1]))),
          mode === "design" ? h(Phone) : h("pre", { className:"code" }, h("code", { dangerouslySetInnerHTML:{ __html:codeHtml } }))))));
}

function Frame(p) {
  return h("section", { id:p.id, className:"sec container" },
    h("div", { className:"ftag" }, p.tag),
    h("div", { className:"frame " + (p.cls || "") }, p.children));
}

function Steps(p) {
  return h("div", { className:"flow" }, p.items.map((f, n) =>
    h("div", { className:"step", key:f[0] }, h("small", null, p.numbered ? "0" + (n + 1) : ""), h("b", null, f[0]), h("span", null, f[1]))));
}

function About() {
  const [i, setI] = useState(0);
  const l = aboutLayers[i];
  return h(Frame, { id:"about", tag:"About" },
    h("div", { className:"row g-4" },
      h("div", { className:"col-lg-5" },
        h("h2", null, "Three layers, one person"),
        h("p", { className:"sub" }, "Over 3.8 years I’ve worked on gaming, banking and fintech interfaces, owned a live gaming website end to end, and worked with designers and development teams. Most recently I learned ReactJS and used it to build this portfolio."),
        h("p", { className:"journey" }, "Understand → Research → Design → Develop → Improve"),
        h("div", { className:"plist", role:"tablist", "aria-label":"About layers" },
          aboutLayers.map((x, n) => h("button", { key:x.name, role:"tab", "aria-selected":n===i, className:"pbtn" + (n===i ? " on" : ""), onClick:() => setI(n) },
            h("b", null, x.name), h("span", null, x.hint)))),
        h("div", { className:"edu mt-4" },
          h("h3", null, "B.Tech, Computer Science & Engineering"),
          h("p", null, "TKR College of Engineering and Technology, Hyderabad"),
          h("p", null, "2017 to 2021"))),
      h("div", { className:"col-lg-7" },
        h("div", { className:"pdet", role:"tabpanel" },
          h("h3", null, l.title),
          h("p", { className:"mt-3" }, l.text),
          h("dl", { className:"props" }, l.props.map(p =>
            h(React.Fragment, { key:p[0] }, h("dt", null, p[0]), h("dd", null, p[1]))))))));
}

function Experience() {
  return h(Frame, { id:"experience", tag:"Experience" },
    h("h2", null, "Where I’ve worked"),
    h("p", { className:"sub" }, "Ownership, problem-solving and delivery, from UI development to running a live platform’s redesign."),
    jobs.map(j => h("article", { className:"job", key:j.co + j.when },
      h("div", { className:"when" }, j.when),
      h("div", null, h("h3", null, j.role), h("p", { className:"co" }, j.co),
        h("ul", null, j.pts.map(t => h("li", { key:t }, t))),
        j.flow && h(Steps, { items:j.flow, numbered:true })))));
}

function Projects() {
  const [i, setI] = useState(0);
  const p = projects[i];
  return h(Frame, { id:"projects", tag:"Projects" },
    h("h2", null, "Selected work"),
    h("p", { className:"sub" }, "Pick a project to see my role and what I did."),
    h("div", { className:"row g-4" },
      h("div", { className:"col-lg-4" }, h("div", { className:"plist", role:"tablist" },
        projects.map((q, n) => h("button", { key:q.name, role:"tab", "aria-selected":n===i, className:"pbtn" + (n===i ? " on" : ""), onClick:() => setI(n) },
          h("b", null, q.name), h("span", null, q.kind))))),
      h("div", { className:"col-lg-8" }, h("div", { className:"pdet", role:"tabpanel" },
        h("h3", null, p.name),
        h("div", { className:"co" }, p.co),
        h("p", null, h("b", null, "Role: "), p.role),
        h("p", null, h("b", null, "Objective: "), p.goal),
        h("span", { className:"res" }, p.result),
        h("ul", null, p.pts.map(t => h("li", { key:t }, t))),
        p.tags.map(t => h("span", { className:"tag", key:t }, t)),
        h("div", { className:"mt-4" }, h("a", { className:"btn btn-ink", href:p.url, target:"_blank", rel:"noopener" }, "Visit project link"))))));
}

function Skills() {
  return h(Frame, { id:"skills", tag:"Skills" },
    h("h2", null, "Tools I design and build with"),
    h("p", { className:"sub" }, "Design and code in the same toolkit, so handoff is a conversation rather than a gap."),
    h("div", { className:"row g-4" }, skills.map(g =>
      h("div", { className:"col-md-6 grp", key:g[0] }, h("h3", null, g[0]),
        g[1].map(s => h("span", { className:"chip", key:s }, s))))));
}

function Capabilities() {
  return h(Frame, { id:"capabilities", tag:"Capabilities" },
    h("h2", null, "What I can bring to a team"),
    h("p", { className:"sub" }, "Six areas, so you can quickly see where I fit."),
    h(Steps, { items:capabilities }));
}

function Process() {
  return h(Frame, { id:"process", tag:"Process" },
    h("h2", null, "How I work"),
    h("p", { className:"sub" }, "I don’t only write code or design screens. I understand the problem, gather requirements, propose improvements and ship them. The 7Seas redesign above followed this path."),
    h(Steps, { items:process, numbered:true }));
}

function Contact() {
  return h(Frame, { id:"contact", tag:"Contact", cls:"contact" },
    h("h2", null, "Have an interface that needs to be clearer?"),
    h("p", { className:"sub" }, "I’m open to design and front-end roles, and to freelance projects."),
    h("div", { className:"d-flex flex-wrap gap-3" },
      h("a", { className:"btn btn-ink", href:"mailto:" + EMAIL }, icon("envelope-fill"), "Email me"),
      h("a", { className:"btn btn-line", href:"tel:+918121482210" }, icon("telephone-fill"), "Call +91 81214 82210"),
      h("a", { className:"btn btn-line", href:LINKEDIN, target:"_blank", rel:"noopener" }, icon("linkedin"), "LinkedIn"),
      h("a", { className:"btn btn-line", href:GITHUB, target:"_blank", rel:"noopener" }, icon("github"), "GitHub"),
      h("a", { className:"btn btn-line", href:RESUME, download:true }, icon("download"), "Resume")));
}

function App() {
  return h(React.Fragment, null,
    h(Nav), h(Hero),
    h("main", null, h(About), h(Experience), h(Projects), h(Skills), h(Capabilities), h(Process), h(Contact)),
    h("footer", null, "Designed and built by Bhaskar Kadle with HTML, CSS, Bootstrap and React."));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
