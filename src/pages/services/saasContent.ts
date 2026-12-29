import type { ServiceKey } from "./serviceRoutes";

export const seo = {
  title: "SaaS Development Company | SaaS Product Development Services",
  description:
    "Build your software product with Triserge Technologies. We develop custom SaaS applications, MVPs and subscription-based software platforms.",
  image: "/images/og/saas-development.png",
  imageAlt: "Triserge Technologies — SaaS Development Services for Building Scalable Software Products",
};

export const ctaLabel = "Discuss Your SaaS Project";

export const hero = {
  eyebrow: "SAAS DEVELOPMENT",
  paragraphs: [
    "Building a successful SaaS product requires more than developing an application. It involves understanding the product idea, defining its features, designing the user experience and creating a reliable foundation for future growth.",
    "Triserge Technologies helps startups and businesses plan, develop and launch SaaS applications tailored to their product vision and business objectives. From initial MVP development to feature-rich software platforms, we turn product requirements into functional digital experiences.",
  ],
};

export const understanding = {
  heading: "What Is SaaS Development?",
  definition:
    "SaaS, or Software as a Service, is a software delivery model in which users access an application over the internet, typically through a subscription or other service arrangement.",
  paragraphs: [
    "SaaS development involves designing, building and maintaining the software platform, infrastructure and functionality required to deliver that service to users.",
    "A SaaS product may include user registration, account management, subscription plans, access permissions, dashboards, billing integrations and administrative tools. Its architecture depends on the product's requirements, expected usage and business model.",
  ],
  comparison: [
    {
      title: "Traditional Software",
      points: [
        "May be installed and managed separately by individual users or organisations.",
        "Deployment and updates may depend on individual installations.",
        "Licensing and access arrangements vary.",
      ],
    },
    {
      title: "SaaS Products",
      points: [
        "Commonly accessed through web browsers or connected applications.",
        "Software is operated as an online service.",
        "Updates can be managed centrally.",
        "Access and billing may be organised through subscription plans.",
      ],
    },
  ],
};

export const solutions = {
  heading: "SaaS Solutions Built Around Your Product Vision",
  intro:
    "Every SaaS product serves a different market and solves a different problem. We develop software platforms based on the product concept, target users, required functionality and intended business model.",
  note: "These are examples of SaaS project types that Triserge Technologies can develop for clients according to their requirements.",
  items: [
    {
      title: "B2B SaaS Platforms",
      description:
        "Software products designed for businesses to manage operations, workflows, information and professional services.",
    },
    {
      title: "B2C SaaS Applications",
      description: "Digital software services designed to deliver functionality directly to individual users.",
    },
    {
      title: "Subscription-Based Software Platforms",
      description:
        "Applications that support subscription plans, user access and recurring service arrangements through suitable billing integrations.",
    },
    {
      title: "Business Management SaaS",
      description:
        "Platforms that help organisations manage business activities, records, users and operational workflows.",
    },
    {
      title: "CRM and Sales Management SaaS",
      description:
        "Applications designed to manage customer information, leads, sales activities and business relationships.",
    },
    {
      title: "HRMS and Workforce Management SaaS",
      description:
        "Platforms that support employee information, attendance, workforce workflows and related HR operations.",
    },
    {
      title: "Industry-Specific SaaS Products",
      description: "Purpose-built software platforms for specialised markets, industries and business models.",
    },
    {
      title: "AI-Enabled SaaS Applications",
      description:
        "Software products that incorporate relevant AI capabilities through suitable models, APIs and integrations.",
    },
  ],
};

export const features = {
  heading: "Core Features That Power a SaaS Product",
  intro:
    "A SaaS platform needs a combination of user-facing features and underlying management capabilities. The right functionality depends on the product's users, service model and operational requirements.",
  note: "SaaS products differ in their features and architecture. The capabilities above are selected and shaped for each product.",
  groups: [
    {
      label: "Accounts and Access",
      items: [
        {
          title: "User Registration and Authentication",
          description: "Account creation, login, profile management and suitable authentication options.",
        },
        {
          title: "User Roles and Permissions",
          description: "Manage access to application features and information according to defined user roles.",
        },
        {
          title: "Multi-Tenant Architecture",
          description:
            "Where appropriate, design the application to serve multiple customers or organisations within a shared software platform, with suitable tenant-level data separation and access controls.",
        },
      ],
    },
    {
      label: "Subscriptions and Billing",
      items: [
        {
          title: "Subscription and Plan Management",
          description: "Support subscription tiers, plan selection, renewals and access rules where required.",
        },
        {
          title: "Payment and Billing Integration",
          description: "Connect suitable payment providers to support subscription or transaction workflows.",
        },
      ],
    },
    {
      label: "Platform Operations",
      items: [
        {
          title: "Admin and Super Admin Dashboard",
          description: "Provide tools to manage users, accounts, application settings and platform operations.",
        },
        {
          title: "Analytics and Reporting",
          description: "Present relevant application usage, customer activity and business information.",
        },
        {
          title: "API and Third-Party Integrations",
          description:
            "Connect the SaaS platform with external services and business applications through supported APIs.",
        },
        {
          title: "Notifications and Communication",
          description: "Provide suitable email, in-app or push notification functionality.",
        },
        {
          title: "File and Data Management",
          description: "Support relevant document uploads, storage, retrieval and data management.",
        },
      ],
    },
  ],
};

export const mvp = {
  heading: "Start with an MVP. Build Towards a Complete SaaS Product.",
  paragraphs: [
    "Launching a SaaS product does not always require building every planned feature from the beginning.",
    "A Minimum Viable Product (MVP) focuses on the core functionality needed to test a product concept, gather feedback and understand how users interact with the solution.",
    "Triserge Technologies can help translate your product idea into a defined MVP scope, prioritise essential features and develop an initial working version that can evolve through future iterations.",
  ],
  items: [
    {
      title: "01. Product Idea and Validation Planning",
      description: "Understand the problem, intended users, product concept and initial objectives.",
    },
    {
      title: "02. MVP Feature Prioritisation",
      description: "Identify essential features and distinguish them from functionality that can be introduced later.",
    },
    {
      title: "03. MVP Design and Development",
      description: "Design and develop the initial product around its core user journeys and required functionality.",
    },
    {
      title: "04. Feedback and Product Evolution",
      description: "Use user feedback and changing requirements to plan further improvements and feature development.",
    },
  ],
};

export const developmentProcess = {
  heading: "Our SaaS Development Process",
  intro:
    "Building a SaaS product requires coordinated product planning, interface design, engineering and testing. We follow a structured approach to move from an initial concept to a working software platform.",
  items: [
    {
      title: "01. Product Discovery",
      description: "Understand the product concept, target market, intended users and business objectives.",
    },
    {
      title: "02. Requirements and Feature Planning",
      description: "Define product functionality, user roles, core modules, integrations and project priorities.",
    },
    {
      title: "03. UI/UX and Product Design",
      description: "Plan the user experience, application navigation, dashboards and key product workflows.",
    },
    {
      title: "04. SaaS Architecture and Development",
      description:
        "Plan the application structure and develop frontend, backend, database and required platform functionality.",
    },
    {
      title: "05. Integrations and Subscription Workflows",
      description:
        "Implement relevant third-party integrations, billing functionality, access controls and subscription-related workflows.",
    },
    {
      title: "06. Testing and Deployment",
      description:
        "Test product functionality, user permissions, integrations and relevant security considerations before deployment.",
    },
    {
      title: "07. Product Improvements and Support",
      description:
        "Discuss further features, maintenance, product enhancements and ongoing development according to the agreed engagement scope.",
    },
  ],
};

export const technology = {
  heading: "Technologies Behind Our SaaS Development Solutions",
  paragraphs: [
    "We select technologies based on product functionality, architecture, integrations, expected usage and long-term maintenance requirements.",
    "Our development approach considers the complete product, including the frontend experience, backend systems, data management and deployment environment.",
  ],
  categories: [
    {
      title: "Frontend Development",
      items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
    },
    { title: "Backend Development", items: ["Node.js", "Express.js", "Python", "Flask"] },
    { title: "Database and Data Management", items: ["MongoDB", "PostgreSQL", "MySQL", "Redis"] },
    {
      title: "Cloud and Infrastructure",
      items: ["AWS", "Google Cloud Platform", "Docker", "Kubernetes", "Linux", "Nginx", "CI/CD"],
    },
    {
      title: "APIs and Integrations",
      items: ["REST APIs", "GraphQL", "WebSockets", "Payment gateway integrations", "AI API integrations"],
    },
  ],
};

export const audiences = {
  heading: "Building SaaS Products at Different Stages",
  intro:
    "Whether you are starting with a new product idea or improving an existing software platform, the development approach should reflect your current product stage and future objectives.",
  items: [
    {
      title: "Founders and Entrepreneurs",
      description: "Turn a software product concept into an initial working application with a defined feature scope.",
    },
    {
      title: "Early-Stage Startups",
      description: "Develop an MVP, establish core product functionality and prepare for initial user feedback.",
    },
    {
      title: "Growing SaaS Companies",
      description: "Introduce additional features, integrations and improvements as product requirements evolve.",
    },
    {
      title: "Established Businesses",
      description:
        "Develop specialised SaaS platforms or transform suitable business services into online software offerings.",
    },
  ],
};

export const partnership = {
  heading: "Your Technology Partner for SaaS Product Development",
  paragraphs: [
    "Building a SaaS product involves both technology and product decisions. The development team needs to understand the intended users, business model, core functionality and technical requirements.",
    "At Triserge Technologies, we combine business-focused planning, practical engineering and thoughtful design to help businesses develop software products around their goals.",
  ],
  items: [
    {
      title: "Product-Focused Understanding",
      description:
        "We consider the product concept, target users and intended value before defining the development approach.",
    },
    {
      title: "Requirement-Based Architecture",
      description:
        "We plan the software structure around the product's functionality, user requirements and technical needs.",
    },
    {
      title: "Integrated Product Development",
      description:
        "We consider frontend, backend, data management and third-party integrations as connected parts of the product.",
    },
    {
      title: "Long-Term Product Thinking",
      description:
        "We consider maintainability, future functionality and potential product evolution during development planning.",
    },
  ],
};

export const related = {
  heading: "Explore Related Software Development Services",
  services: ["customSoftware", "webApplication", "mobileApp", "ecommerce", "aiSolutions"] as ServiceKey[],
};

export const faqs = {
  heading: "SaaS Development — Frequently Asked Questions",
  items: [
    {
      question: "What is SaaS development?",
      answer:
        "SaaS development is the process of building software products that users access over the internet as a service. It involves product design, application development, infrastructure, user management and relevant service functionality.",
    },
    {
      question: "What is the difference between SaaS and a web application?",
      answer:
        "A web application is software accessed through a web browser. SaaS is a software delivery model in which an application is provided as an online service. A SaaS product commonly uses a web application as its user interface, but not every web application is a SaaS product.",
    },
    {
      question: "How much does SaaS development cost?",
      answer:
        "The cost depends on product complexity, feature requirements, user management, architecture, integrations, infrastructure and development effort. A realistic estimate requires reviewing the product concept and scope.",
    },
    {
      question: "How long does it take to develop a SaaS product?",
      answer:
        "The timeline depends on the number of features, technical architecture, integrations and testing requirements. An MVP may have a smaller scope than a complete product platform. A schedule should be defined after product discovery and planning.",
    },
    {
      question: "What is a SaaS MVP?",
      answer:
        "A SaaS MVP is an initial version of a software product containing the essential features needed to test its core concept and gather feedback from early users.",
    },
    {
      question: "What is multi-tenant SaaS architecture?",
      answer:
        "Multi-tenant architecture allows multiple customers or organisations to use a shared software application while maintaining appropriate separation of their data, access and configurations.",
    },
    {
      question: "Can you develop a subscription-based SaaS application?",
      answer:
        "Yes. Subscription functionality can be planned and integrated using suitable billing and payment services, depending on the product's business model and provider requirements.",
    },
    {
      question: "Can you build a SaaS product from an idea?",
      answer:
        "Yes. The process can begin with your product concept, intended users and core requirements. These can be evaluated to define an initial scope and suitable development approach.",
    },
    {
      question: "Can an existing SaaS platform be upgraded?",
      answer:
        "Yes. Existing platforms can be assessed for additional features, integrations, interface improvements, technical changes and further development requirements.",
    },
    {
      question: "Can a SaaS application support multiple users and organisations?",
      answer:
        "Yes. User accounts, organisation-level access and permission structures can be designed according to the application's requirements and architecture.",
    },
    {
      question: "Do you provide support after SaaS product launch?",
      answer:
        "Maintenance, updates, feature enhancements and further product development can be discussed under an agreed support or engagement arrangement.",
    },
  ],
};

export const closing = {
  eyebrow: "HAVE A SAAS PRODUCT IDEA?",
  heading: "Let's Build Your Next Software Product Together.",
  paragraphs: [
    "Whether you're starting with an idea, planning an MVP or developing an existing SaaS platform, Triserge Technologies can help you define the right development approach.",
    "Let's discuss your product vision, understand your requirements and plan the next step.",
  ],
};
