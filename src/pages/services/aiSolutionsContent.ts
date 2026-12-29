import type { ServiceKey } from "./serviceRoutes";

export const seo = {
  title: "AI-Powered Solutions & AI Integration Services | Triserge Technologies",
  description:
    "Explore AI-powered solutions from Triserge Technologies. We integrate AI APIs, develop intelligent applications and automate business workflows.",
  image: "/images/og/ai-powered-solutions.png",
  imageAlt: "Triserge Technologies — AI-Powered Solutions and AI Integration Services for Businesses",
};

export const cta = {
  primary: "Discuss Your AI Project",
  secondary: "Explore Our Services",
  secondaryHref: "/services/",
};

export const hero = {
  eyebrow: "AI-POWERED SOLUTIONS",
  paragraphs: [
    "Bring intelligence into your business operations with practical AI-powered solutions. Triserge Technologies helps businesses integrate AI into applications, automate workflows and build intelligent digital experiences around their requirements.",
    "From AI assistants and chatbot integrations to document processing and intelligent automation, we help turn AI capabilities into useful business applications.",
  ],
};

export const understanding = {
  heading: "What Are AI-Powered Solutions?",
  definition:
    "AI-powered solutions are software applications, features and workflows that use artificial intelligence to handle tasks involving language, information or patterns.",
  paragraphs: [
    "When AI is built into an application or business process, it can process information, understand what a user is asking, generate responses, identify patterns in data and carry out selected tasks that would otherwise be done by hand.",
    "For most businesses, adopting AI means connecting established AI services to the software their teams and customers already use. The right starting point depends on the problem being solved and the systems already in place.",
  ],
  approaches: [
    {
      title: "AI Integration into Existing Applications",
      description:
        "Adds an AI capability, such as summarisation or a support assistant, to software you already run, while keeping the rest of the application in place.",
    },
    {
      title: "New AI-Enabled Applications",
      description:
        "Builds a new product or internal tool in which AI is part of the core experience from the start, such as a knowledge assistant or document review tool.",
    },
    {
      title: "AI-Assisted Workflow Automation",
      description:
        "Uses AI within a business process to read, sort or draft information between steps, with people reviewing the results where judgement is needed.",
    },
  ],
};

export const solutions = {
  heading: "AI Applications Designed Around Real Business Needs",
  intro:
    "Triserge Technologies plans each AI application around a specific task, the people who will use it and the information it needs to work with.",
  note: "These solutions do not all rely on the same AI technology. The model, service and implementation approach are chosen for each use case and its technical requirements.",
  items: [
    {
      title: "AI Chatbots & Virtual Assistants",
      description:
        "Build conversational interfaces that help users find information, ask questions and interact with business systems.",
    },
    {
      title: "Generative AI Integration",
      description:
        "Integrate generative AI capabilities into applications for content generation, summarisation, text processing and other relevant workflows.",
    },
    {
      title: "Intelligent Workflow Automation",
      description:
        "Use AI integrations to reduce repetitive manual tasks and support business processes that involve information processing and decision-making.",
    },
    {
      title: "AI-Powered Document Processing",
      description:
        "Develop solutions that help extract, classify, summarise and process information from supported documents.",
    },
    {
      title: "AI Search & Knowledge Assistants",
      description:
        "Create intelligent search and question-answering experiences that help users retrieve relevant information from connected knowledge sources.",
    },
    {
      title: "Recommendation & Personalisation Systems",
      description:
        "Integrate recommendation capabilities that help applications present relevant content, products or information based on available data.",
    },
    {
      title: "AI-Powered Business Applications",
      description:
        "Add intelligent features to business software, customer portals, dashboards and other digital applications.",
    },
    {
      title: "AI API & Third-Party Integrations",
      description:
        "Connect applications with suitable AI services and APIs to introduce intelligent capabilities into existing or newly developed systems.",
    },
  ],
};

export const applications = {
  heading: "Where Can AI Make a Difference in Your Business?",
  intro:
    "AI tends to be most useful where teams repeatedly read, search, draft or organise information. The examples below show how different business functions might apply it.",
  items: [
    { title: "Customer Support", description: "AI-assisted responses, information retrieval and support workflows." },
    { title: "Business Operations", description: "Automation of repetitive information-handling tasks." },
    {
      title: "Sales & Marketing",
      description: "Content assistance, lead information processing and customer interaction support.",
    },
    { title: "E-commerce", description: "Product discovery, recommendation capabilities and customer assistance." },
    {
      title: "Education",
      description: "Learning assistants, information retrieval and educational workflow support.",
    },
    {
      title: "Internal Knowledge Management",
      description: "Search and retrieval across connected business documents and information.",
    },
  ],
};

export const approach = {
  heading: "From Business Requirements to Practical AI Integration",
  intro:
    "Our AI application development process starts with the business problem and checks feasibility before any integration work begins.",
  note: "The quality of AI output depends on the use case, the input data, the selected models and how the solution is implemented. Each of these is reviewed during development.",
  items: [
    {
      title: "Use Case Discovery",
      description: "Understand the business problem and identify where AI can provide practical value.",
    },
    {
      title: "Technical Assessment",
      description: "Evaluate data availability, integrations, APIs, security and feasibility.",
    },
    {
      title: "Solution Planning",
      description: "Define the architecture, AI services, application requirements and implementation scope.",
    },
    {
      title: "Development & Integration",
      description: "Build the application features and connect the required AI capabilities.",
    },
    {
      title: "Evaluation & Refinement",
      description: "Review outputs, handling of edge cases and suitability for the intended workflow.",
    },
    {
      title: "Deployment & Support",
      description: "Deploy the solution and provide ongoing improvements according to the agreed scope.",
    },
  ],
};

export const technology = {
  heading: "Technologies Behind Our AI-Powered Solutions",
  intro:
    "An AI feature sits inside a wider application. We combine third-party AI model APIs with the frontend, backend and data technologies needed to deliver it, selecting each according to the project's requirements.",
  categories: [
    { title: "AI Models & APIs", items: ["OpenAI API", "Claude API", "Gemini API"] },
    {
      title: "Application Development",
      items: ["Python", "JavaScript", "TypeScript", "React.js", "Next.js", "Node.js", "Express.js", "Flask"],
    },
    { title: "Data & Backend", items: ["MongoDB", "MySQL", "PostgreSQL", "Redis"] },
    { title: "Integration & Communication", items: ["REST APIs", "WebSockets", "Third-party API integrations"] },
  ],
};

export const audiences = {
  heading: "AI Solutions for Businesses at Different Stages",
  intro:
    "The scope of an AI project can range from a single feature to integration across several systems. We shape the engagement to match where your business is today.",
  items: [
    {
      title: "Startups & Founders",
      description: "Build AI-enabled products, validate ideas and introduce intelligent features into new applications.",
    },
    {
      title: "Small & Medium Businesses",
      description: "Automate selected workflows and introduce AI capabilities into existing business operations.",
    },
    {
      title: "Growing Companies",
      description:
        "Improve digital processes and integrate intelligent features into business applications as requirements expand.",
    },
    {
      title: "Enterprises",
      description:
        "Explore AI integration across internal systems, information workflows and customer-facing applications, subject to technical and security requirements.",
    },
  ],
};

export const partnership = {
  heading: "Practical AI Engineering with a Business-First Approach",
  paragraphs: [
    "AI is worth building when it solves a clear problem for your team or customers. Triserge Technologies treats AI as one part of a working software product, alongside its interface, data and integrations.",
    "We help you decide where AI fits, what it needs to work well and how it should be introduced into your existing operations.",
  ],
  items: [
    {
      title: "Business-Focused Implementation",
      description: "We start from the outcome your business needs and recommend AI only where it serves that purpose.",
    },
    {
      title: "Integration with Existing Systems",
      description: "We plan AI features to connect with the applications, data sources and tools your team already uses.",
    },
    {
      title: "Shaped Around Your Requirements",
      description: "Each solution is defined by your workflows, users and constraints instead of a fixed template.",
    },
    {
      title: "Data Handling, Security and Feasibility",
      description:
        "We consider what data is involved, how it is handled and whether the approach is technically feasible before development.",
    },
    {
      title: "Room for Future Improvements",
      description: "We structure the implementation so prompts, models and features can be refined as needs change.",
    },
  ],
};

export const related: { heading: string; services: { key: ServiceKey; description: string }[] } = {
  heading: "Explore Related Development Services",
  services: [
    {
      key: "customSoftware",
      description: "Build the business system that hosts your AI features and connects them to your operations.",
    },
    {
      key: "webApplication",
      description: "Deliver AI assistants, search and automation through browser-based portals and dashboards.",
    },
    {
      key: "mobileApp",
      description: "Bring AI-assisted features to customers and teams on their smartphones.",
    },
    {
      key: "saas",
      description: "Turn an AI-enabled idea into a subscription product with accounts, plans and user management.",
    },
    {
      key: "ecommerce",
      description: "Create the online store where product discovery and shopping assistance can be added.",
    },
  ],
};

export const faqs = {
  heading: "Frequently Asked Questions About AI Development",
  items: [
    {
      question: "What are AI-powered solutions?",
      answer:
        "AI-powered solutions are applications, features or workflows that use artificial intelligence to process information, understand user input, generate responses, recognise patterns or automate selected tasks.",
    },
    {
      question: "Can AI be integrated into an existing business application?",
      answer:
        "Yes. AI capabilities can often be added to an existing application through its APIs or backend services. Feasibility depends on the application's architecture, the data available and its security requirements.",
    },
    {
      question: "What types of AI applications can Triserge Technologies develop?",
      answer:
        "Triserge Technologies can develop AI chatbots and virtual assistants, knowledge and search assistants, document processing tools, workflow automation, recommendation features and business applications with integrated AI capabilities.",
    },
    {
      question: "Can you integrate OpenAI, Claude or Gemini APIs into an application?",
      answer:
        "Yes. We can integrate the OpenAI, Claude and Gemini APIs into new or existing applications. The choice of provider and model depends on the use case, data handling needs and the provider's terms.",
    },
    {
      question: "Can AI automate repetitive business tasks?",
      answer:
        "AI can support or automate selected repetitive tasks, such as sorting enquiries, extracting details from documents, summarising text and drafting responses. Tasks that need judgement or carry higher risk should keep human review in the process.",
    },
    {
      question: "How much does AI application development cost?",
      answer:
        "The cost depends on the use case, the features required, the integrations involved, data preparation and the level of testing. Ongoing AI API usage is usually billed separately by the provider. An estimate can be prepared once the project requirements are understood.",
    },
    {
      question: "How long does it take to develop an AI-powered application?",
      answer:
        "The timeline depends on the scope of the solution, the number of integrations, data readiness and the evaluation needed before launch. A schedule is defined after use case discovery and technical assessment.",
    },
    {
      question: "Is AI integration suitable for startups and small businesses?",
      answer:
        "Yes. Startups and small businesses can begin with a focused use case, such as a support assistant or a single automated workflow, using existing AI APIs. The solution can then be extended as requirements grow.",
    },
  ],
};

export const closing = {
  eyebrow: "LET'S BUILD SOMETHING INTELLIGENT",
  heading: "Ready to Bring AI into Your Business?",
  paragraphs: [
    "Whether you want to integrate AI into an existing application, automate a business workflow or develop a new intelligent product, Triserge Technologies can help you explore the right technical approach.",
    "Let's discuss your requirements and identify where AI can create practical value for your business.",
  ],
};
