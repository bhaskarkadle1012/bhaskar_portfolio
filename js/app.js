const { useState } = React;
const h = React.createElement;

function Nav() {
  const [open, setOpen] = useState(false);
  return h("nav", { className:"nav", "aria-label":"Main" },
    h("a", { className:"brand", href:"#top" }, h("b", null, "BK"), "Bhaskar Kadle"),
    h("button", { className:"burger", "aria-expanded":open, onClick:() => setOpen(!open) }, open ? "Close" : "Menu"),
    h("ul", { className: open ? "open" : "" },
      links.map(l => h("li", { key:l[1] }, h("a", { href:"#"+l[1], onClick:() => setOpen(false) }, l[0]))),
      h("li", null, h("a", { className:"cta", href:"#contact", onClick:() => setOpen(false) }, "Hire me"))));
}

function Phone() {
  return h("div", null,
    h("div", { className:"phone" },
      h("div", { className:"ph-h" }, "Hello, I’m Bhaskar"),
      h("div", { className:"steps" }, h("span", { className:"on" }), h("span"), h("span")),
      h("label", null, "Name"), h("div", { className:"fld" }, "Bhaskar Kadle"),
      h("label", null, "Position"), h("div", { className:"fld" }, "Frontend Developer & UI/UX Designer"),
      h("div", { className:"sel" },
        h("i", { className:"tl" }), h("i", { className:"tr" }), h("i", { className:"bl" }), h("i", { className:"br" }),
        h("span", { className:"sel-tag" }, "Button, primary"),
        h("div", { className:"ph-btn" }, "View my work"))),
    h("p", { className:"cap" }, "Switch to Code to see the same profile as a developer object."));
}

function Hero() {
  const [mode, setMode] = useState("design");
  return h("header", { className:"container hero", id:"top" },
    h("div", { className:"row align-items-center g-5" },
      h("div", { className:"col-lg-7" },
        h("p", { className:"avail" }, h("span", { className:"dot" }), "Open to UI/UX design and front-end roles"),
        h("h1", null, "I design the screen, then I build it."),
        h("p", { className:"lead" }, "I’m Bhaskar Kadle, a Front-end developer and UI/UX designer in Hyderabad. I take an interface from sketch to Figma prototype to working HTML, CSS and JavaScript, for gaming and fintech products."),
        h("div", { className:"d-flex flex-wrap gap-3 mt-4" },
          h("a", { className:"btn btn-ink", href:"#projects" }, "See projects"),
          h("a", { className:"btn btn-line", href:RESUME, download:true }, "Download resume")),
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

function Skills() {
  return h(Frame, { id:"skills", tag:"Skills" },
    h("h2", null, "Tools I design and build with"),
    h("p", { className:"sub" }, "Design and code in the same toolkit, so handoff is a conversation rather than a gap."),
    h("div", { className:"row g-4" }, skills.map(g =>
      h("div", { className:"col-md-6 grp", key:g[0] },
        h("h3", null, g[0]),
        g[1].map(s => h("span", { className:"chip", key:s }, s))))));
}

function Experience() {
  return h(Frame, { id:"experience", tag:"Experience" },
    h("h2", null, "Where I’ve worked"),
    h("p", { className:"sub" }, "From UI/UX design to owning a live platform’s redesign."),
    jobs.map(j => h("article", { className:"job", key:j.co + j.when },
      h("div", { className:"when" }, j.when),
      h("div", null, h("h3", null, j.role), h("p", { className:"co" }, j.co),
        h("ul", null, j.pts.map(t => h("li", { key:t }, t)))))));
}

function Projects() {
  const [i, setI] = useState(0);
  const p = projects[i];
  return h(Frame, { id:"projects", tag:"Projects" },
    h("h2", null, "Selected work"),
    h("p", { className:"sub" }, "Pick a project to see what I did on it."),
    h("div", { className:"row g-4" },
      h("div", { className:"col-lg-4" }, h("div", { className:"plist", role:"tablist" },
        projects.map((q, n) => h("button", { key:q.name, role:"tab", "aria-selected":n===i, className:"pbtn" + (n===i ? " on" : ""), onClick:() => setI(n) },
          h("b", null, q.name), h("span", null, q.kind))))),
      h("div", { className:"col-lg-8" }, h("div", { className:"pdet", role:"tabpanel" },
        h("h3", null, p.name),
        h("div", { className:"co" }, p.co),
        h("span", { className:"res" }, p.result),
        h("ul", null, p.pts.map(t => h("li", { key:t }, t))),
        p.tags.map(t => h("span", { className:"tag", key:t }, t)),
        h("div", { className:"mt-4" }, h("a", { className:"btn btn-ink", href:p.url, target:"_blank", rel:"noopener" }, "Open live site"))))));
}

const aboutLayers = [
  { name:"Designer", hint:"Wireframes, flows, Figma mockups", title:"I start with the user, then the pixels",
    text:"I begin with requirements and sketches, then move through wireframes, user flows and high-fidelity mockups. Hierarchy, type and colour do the work, not decoration.",
    props:[["Starts with","Requirements, sketches, user flows"],["Delivers","Wireframes, mockups, prototypes"],["Tools","Figma, Adobe XD, Photoshop"]] },
  { name:"Developer", hint:"React, Bootstrap, WordPress", title:"I build what I design",
    text:"I turn the design into HTML, CSS and JavaScript so what ships matches the mockup. I work closely with product managers and engineers, and show drafts early.",
    props:[["Builds with","HTML5, CSS3, JavaScript, React.js, Bootstrap 5"],["Newest","WordPress"],["Checks","Responsive layouts, cross-browser"]] },
  { name:"Creator", hint:"Logos, video, AI art reels", title:"I make things for fun too",
    text:"Outside product work, I occasionally design logos and edit video, and I run an Instagram page of AI art reels about me and my best friend. It keeps my eye for visual detail and social content sharp.",
    props:[["Makes","Logos, video edits, AI art reels"],["Shares on","Instagram"],["Knows","Social media content"]] }
];

function About() {
  const [i, setI] = useState(0);
  const l = aboutLayers[i];
  return h(Frame, { id:"about", tag:"About" },
    h("div", { className:"row g-4" },
      h("div", { className:"col-lg-5" },
        h("h2", null, "Three layers, one person"),
        h("p", { className:"sub" }, "Select a layer to see how I work."),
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

function Contact() {
  return h(Frame, { id:"contact", tag:"Contact", cls:"contact" },
    h("h2", null, "Have an interface that needs to be clearer?"),
    h("p", { className:"sub" }, "I’m open to UI/UX design and front-end roles, and to freelance projects."),
    h("div", { className:"d-flex flex-wrap gap-3" },
    h("a", { className:"btn btn-ink", href:"mailto:" + EMAIL },
    h("i", { className:"bi bi-envelope-fill me-2", "aria-hidden":"true" }), "Email me"),
    h("a", { className:"btn btn-line", href:"tel:+918121482210" },
    h("i", { className:"bi bi-telephone-fill me-2", "aria-hidden":"true" }), "Call +91 81214 82210"),
    h("a", { className:"btn btn-line", href:"https://www.linkedin.com/in/bhaskar-kadle-1090761b8", target:"_blank", rel:"noopener" },
    h("i", { className:"bi bi-linkedin me-2", "aria-hidden":"true" }), "LinkedIn")));
}

function App() {
  return h(React.Fragment, null,
    h(Nav), h(Hero), h("main", null, h(Skills), h(Experience), h(Projects), h(About), h(Contact)),
    h("footer", null, "Designed and built by Bhaskar Kadle with HTML, CSS, Bootstrap and React."));
}

ReactDOM.createRoot(document.getElementById("root")).render(h(App));
