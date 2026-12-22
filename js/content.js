/* =====================================================================
   YOUR DETAILS: everything personal on the page is in this one block.
   Pictures: put the file in the images folder and write its path here.
   Resume: put resume.pdf beside index.html and set resume to "resume.pdf".
   Leave a link empty ("") until you have it. A project's GitHub and Demo
   buttons stay hidden until you fill in code and demo. The same goes for
   the Phone card and phone.
   ===================================================================== */
const CONTENT = {
  name: "Aleem Ahmad Shahid",
  tagline: "Automation &amp; AI Agent Developer with about <b>3&nbsp;years</b> of experience",
  intro: "I build Python services on Apache Kafka and AI agents. BS (Hons.) in Software Engineering, University of Central Punjab.",
  footer: "Automation & AI Agent Developer | Python and Apache Kafka | React",
  photo: "images/me.jpg",
  links: { resume: "resume.pdf", github: "https://github.com/AleemAhmadShahid", linkedin: "https://www.linkedin.com/in/aleemahmadshahid/" },
  email: "aashahids@gmail.com",
  phone: "",
  location: "Kasur, Punjab, Pakistan",
  stats: [["10+", "Websites Deployed"], ["~3", "Years Exp"], ["100%", "On-Time Delivery"]],
  skills: [
    ["code", "Programming Languages", ["Python", "TypeScript", "JavaScript", "SQL", "Java", "C++", "C", "PHP"]],
    ["database", "Databases & Messaging", ["Apache Kafka", "PostgreSQL", "Redis", "MongoDB", "Milvus", "Neo4j"]],
    ["sparkles", "AI & Machine Learning", ["AI Agents", "OpenAI API", "TensorFlow", "scikit-learn", "pandas", "NumPy", "Jupyter", "NLP", "Fine-Tuning"]],
    ["globe", "Web & Architecture", ["React", "Node.js", "Bootstrap", "REST APIs", "Microservices", "Event-Driven Architecture"]],
    ["settings", "Developer Tools & Observability", ["Docker", "Docker Compose", "Git", "Langfuse", "Prometheus", "Grafana", "VS Code"]],
    ["test-tube", "Automation & Testing", ["Playwright", "Selenium", "Agentic Automation", "Unit Testing"]]
  ],
  jobs: [
    { role: "Automation & AI Agent Developer", company: "Consforc", dates: "Oct 2026 - Present", place: "Lahore, Pakistan",
      text: "I build asynchronous Python services on Apache Kafka that stream messages between the event-driven microservices of DOMRUN, a multi-tenant AI agent platform, and I develop an AI agent that streamlines complex workflows. I also optimize semantic search on Milvus and Neo4j, where I found and fixed background indexing blind spots to keep retrieval low-latency. Langfuse, Prometheus and Grafana are how I track agent runs, trace errors and profile backend performance.",
      tags: ["Python", "Apache Kafka", "Milvus", "Neo4j", "Langfuse", "Prometheus", "Grafana"] },
    { role: "Automation Developer Intern", company: "Consforc", dates: "Apr 2026 - Oct 2026", place: "Lahore, Pakistan",
      text: "I designed multi-step browser automation pipelines with task planning, deterministic failure recovery and secure session management, and wrote Playwright and Python scripts for data extraction and testing. I also managed the Docker Compose environments for the automation workers, tuning memory limits and resource allocation.",
      tags: ["Python", "Playwright", "Browser Automation", "Docker Compose"] },
    { role: "Web Developer", company: "DurdanaSaleem (Pvt. Ltd.)", dates: "Dec 2023 - Feb 2026", place: "Remote (USA)",
      text: "I reduced average page load times by 40% by building dynamic React UIs and optimizing asset delivery. I designed and deployed 10+ responsive, mobile-first websites, increasing client engagement by 35%, and kept 100% on-time delivery by working in Agile workflows to define technical requirements.",
      tags: ["React", "JavaScript", "Responsive Design", "Agile"] }
  ],
  education: [
    { degree: "Bachelor of Science in Software Engineering (Hons.)", school: "University of Central Punjab", dates: "Sep 2020 - Aug 2024", place: "Lahore, Pakistan",
      text: "CGPA: 3.50/4.00, with concentrations in Intelligence and Modeling/Simulations. Coursework:",
      tags: ["Machine Learning", "Natural Language Processing", "Data Structures & Algorithms", "Web Engineering", "Software Design", "Data Warehouse & Mining"] }
  ],
  projects: [
    { title: "Social Media Marketing Bot", image: "images/marketing-bot.svg", code: "https://github.com/AleemAhmadShahid/social-media-marketing-bot", demo: "",
      text: "Turns marketing emails into vertical video reels using an AI agent, Remotion and text-to-speech. Reels are approved in a React front end, then posted automatically to Instagram and Facebook through the Meta Graph API.",
      tags: ["TypeScript", "React", "Remotion", "Node.js", "MongoDB", "Redis"] },
    { title: "Remote Teamwork Administrator", image: "images/teamwork.svg", code: "https://github.com/AleemAhmadShahid/RTA", demo: "",
      text: "A 7-module full-stack application I engineered as Team Lead, with a React front end on REST APIs. It summarizes meetings automatically with the OpenAI API and tracks attendance with facial recognition.",
      tags: ["React", "REST APIs", "OpenAI API"] },
    { title: "Context-Aware Language Modeling", image: "images/language-model.svg", code: "", demo: "",
      text: "A fine-tuned language model that predicts text for the individual user, optimized for perplexity and accuracy.",
      tags: ["NLP", "Fine-Tuning"] }
  ]
};
