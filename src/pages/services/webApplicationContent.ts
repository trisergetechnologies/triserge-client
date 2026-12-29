import type { ServiceKey } from "./serviceRoutes";

export const seo = {
  title: "Web Application Development Company | Triserge Technologies",
  description:
    "Triserge Technologies develops custom web applications, business portals, dashboards and digital platforms tailored to your business requirements.",
  image: "/images/og/web-application-development.png",
  imageAlt: "Triserge Technologies — Web Application Development Services for Modern Businesses",
};

export const hero = {
  eyebrow: "WEB APPLICATION DEVELOPMENT",
  paragraphs: [
    "Businesses need more than static websites to manage operations, connect with customers and deliver digital services.",
    "Triserge Technologies designs and develops web applications that work through modern browsers. From business dashboards and customer portals to complex web-based platforms, we build interactive applications around your requirements, users and business objectives.",
  ],
};

export const understanding = {
  heading: "What Is Web Application Development?",
  definition:
    "Web application development is the process of designing, building and maintaining interactive software applications that users access through web browsers.",
  paragraphs: [
    "Unlike a traditional informational website, a web application allows users to perform tasks, interact with data, manage accounts, submit information and use specific digital functionalities.",
    "Web applications can support internal business operations, customer-facing services, online platforms and complex digital workflows. Their functionality and architecture depend on the purpose of the application and its users.",
  ],
  comparison: [
    {
      title: "Website",
      points: [
        "Primarily presents information and content.",
        "Users mainly browse and navigate pages.",
        "Often focuses on visibility, communication and content.",
      ],
    },
    {
      title: "Web Application",
      points: [
        "Provides interactive functionality.",
        "Users can perform actions and manage information.",
        "Often includes authentication, databases, dashboards and business workflows.",
      ],
    },
  ],
  note: "This distinction is a general guide rather than a strict technical rule. Websites and web applications often overlap, and a single digital product may combine informational pages with interactive features.",
};

export const solutions = {
  heading: "Web Applications Designed for Different Business Requirements",
  intro:
    "Every web application serves a different purpose. We develop browser-based solutions based on the users, functionality and operational requirements of each project.",
  note: "These categories describe the kinds of web application projects Triserge Technologies can take on. Functionality for each one is defined during project planning.",
  items: [
    {
      title: "Business Web Applications",
      description:
        "Applications that help businesses manage information, processes, users and day-to-day operations through a central browser-based interface.",
    },
    {
      title: "Customer Portals",
      description:
        "Secure web-based environments where customers can access relevant information, manage their accounts, submit requests and interact with business services.",
    },
    {
      title: "Admin Panels and Management Dashboards",
      description:
        "Centralised interfaces for managing application data, users, operations, content and administrative activities.",
    },
    {
      title: "SaaS Web Applications",
      description:
        "Browser-based software products designed to deliver digital services to users through an online platform.",
    },
    {
      title: "Booking and Management Platforms",
      description:
        "Applications that support bookings, scheduling, service management, user interactions and related workflows.",
    },
    {
      title: "E-learning and Education Platforms",
      description:
        "Web applications that support learning activities, course management, student access and educational workflows.",
    },
    {
      title: "Marketplace and Service Platforms",
      description:
        "Web-based platforms that connect users, service providers, products or business participants through defined application workflows.",
    },
    {
      title: "Data-Driven Web Applications",
      description:
        "Applications that organise, process and present business information through dashboards, reports and interactive interfaces.",
    },
  ],
};

export const features = {
  heading: "Powerful Features for Interactive Web Applications",
  intro:
    "The right features depend on what the application needs to achieve. We plan functionality around user requirements, business processes and the intended application experience.",
  note: "These are possible features. Each web application includes only the functionality agreed for its scope.",
  groups: [
    {
      label: "Users and Access",
      items: [
        {
          title: "User Authentication and Access Control",
          description: "Account registration, login, permissions and role-based access where required.",
        },
        {
          title: "Admin and User Management",
          description: "Tools to manage application users, records and activities.",
        },
        {
          title: "Notifications and Communication",
          description: "Suitable notification and communication features.",
        },
      ],
    },
    {
      label: "Data and Integrations",
      items: [
        {
          title: "Database Integration",
          description: "Structured data storage, retrieval and management.",
        },
        {
          title: "API Integration",
          description: "Communication with third-party platforms and external services through supported APIs.",
        },
        {
          title: "Reporting and Analytics",
          description: "Data presentation and reporting functionality based on application requirements.",
        },
      ],
    },
    {
      label: "Interface and Experience",
      items: [
        {
          title: "Interactive Dashboards",
          description: "Application interfaces that present relevant information and actions.",
        },
        {
          title: "Search and Filtering",
          description: "Functional interfaces for finding and organising relevant information.",
        },
        {
          title: "Responsive User Interfaces",
          description: "Interfaces that adapt to desktop, tablet and mobile browser screens.",
        },
      ],
    },
  ],
};

export const developmentProcess = {
  heading: "From Requirements to a Working Web Application",
  intro:
    "We follow a structured development approach to ensure the application's functionality, interface and technical architecture align with its intended purpose.",
  items: [
    {
      title: "01. Requirement Discovery",
      description: "Understand the application idea, target users, business objectives and required functionality.",
    },
    {
      title: "02. Application Planning",
      description:
        "Define the scope, user roles, application modules, technical requirements and development priorities.",
    },
    {
      title: "03. UI/UX Design",
      description: "Create user flows, wireframes and interface designs focused on usability and accessibility.",
    },
    {
      title: "04. Frontend Development",
      description: "Develop the user-facing application interface, interactive components and responsive layouts.",
    },
    {
      title: "05. Backend and Database Development",
      description:
        "Implement application logic, APIs, authentication, database structures and integrations according to project requirements.",
    },
    {
      title: "06. Testing and Deployment",
      description:
        "Test application functionality, responsiveness, integrations and relevant security considerations before deployment.",
    },
    {
      title: "07. Support and Further Development",
      description:
        "Discuss maintenance, improvements, additional modules and future application requirements under the agreed engagement scope.",
    },
  ],
};

export const technology = {
  heading: "Technologies Behind Our Web Applications",
  paragraphs: [
    "We select technologies according to the application's functionality, architecture, performance requirements and long-term maintenance needs.",
    "Our development approach considers both the user-facing experience and the underlying systems that make an application work.",
  ],
  categories: [
    {
      title: "Frontend Development",
      items: ["React.js", "Next.js", "JavaScript", "TypeScript", "HTML5", "CSS3", "Tailwind CSS", "Material UI"],
    },
    {
      title: "Backend Development",
      items: ["Node.js", "Express.js", "Python", "Flask"],
    },
    {
      title: "Database and Data Management",
      items: ["MongoDB", "MySQL", "PostgreSQL", "Redis"],
    },
    {
      title: "API and Integrations",
      items: ["REST APIs", "GraphQL", "WebSockets", "Third-party API integrations"],
    },
  ],
};

export const audiences = {
  heading: "Web Application Development for Different Business Models",
  intro:
    "Web applications can support businesses at different stages, from launching a digital product to improving existing operations.",
  items: [
    {
      title: "Startups and Founders",
      description: "Develop an MVP, validate a product idea or launch a browser-based digital platform.",
    },
    {
      title: "Small and Medium-Sized Businesses",
      description: "Build applications that support customer interactions, internal processes and business management.",
    },
    {
      title: "Growing Businesses",
      description: "Extend existing digital systems with new functionality, integrations and application modules.",
    },
    {
      title: "Enterprises and Organisations",
      description:
        "Develop specialised web applications for complex workflows, user access requirements and operational needs.",
    },
  ],
};

export const partnership = {
  heading: "A Web Application Development Partner Focused on Your Goals",
  paragraphs: [
    "Developing a successful web application requires more than writing code. It requires an understanding of how users interact with the application and how its functionality supports the business behind it.",
    "Triserge Technologies combines thoughtful interface design, practical engineering and business-focused development to build web applications around real requirements.",
  ],
  items: [
    {
      title: "User-Focused Application Design",
      description: "We consider the needs, tasks and expectations of the people who will use the application.",
    },
    {
      title: "Frontend and Backend Development",
      description: "We approach the user interface, application logic and data layer as connected parts of one product.",
    },
    {
      title: "Requirement-Based Architecture",
      description: "We plan the application's structure around its functionality, integrations and expected usage.",
    },
    {
      title: "Future-Ready Development Approach",
      description: "We consider maintainability and potential expansion when planning the application architecture.",
    },
  ],
};

export const related = {
  heading: "Explore Related Software Development Services",
  services: ["customSoftware", "mobileApp", "saas", "ecommerce", "aiSolutions"] as ServiceKey[],
};

export const faqs = {
  heading: "Web Application Development — Frequently Asked Questions",
  items: [
    {
      question: "What is a web application?",
      answer:
        "A web application is an interactive software application that users access through a web browser. It can provide features such as user accounts, dashboards, data management, online services and business workflows.",
    },
    {
      question: "What is the difference between a website and a web application?",
      answer:
        "A website generally focuses on presenting information, while a web application provides interactive functionality that allows users to perform tasks and work with data. Some digital products combine both.",
    },
    {
      question: "How much does web application development cost?",
      answer:
        "The cost depends on application complexity, features, design requirements, user roles, integrations, infrastructure and development effort. A project estimate requires an understanding of the actual requirements.",
    },
    {
      question: "How long does it take to develop a web application?",
      answer:
        "The timeline depends on the application scope, technical complexity, number of modules, integrations and testing requirements. The development schedule should be established after project discovery and planning.",
    },
    {
      question: "Can a web application work on mobile devices?",
      answer:
        "Yes. Web applications can be designed with responsive interfaces that adapt to mobile browsers, tablets and desktop screens. The appropriate approach depends on the application's functionality and user requirements.",
    },
    {
      question: "Can you develop a web application with an admin panel?",
      answer:
        "Yes. An admin panel can be developed as part of a web application to manage users, content, records, settings and other administrative functions.",
    },
    {
      question: "Can a web application integrate with third-party services?",
      answer:
        "Yes, where the external service provides suitable integration capabilities. APIs and other supported integration methods can connect the application with relevant platforms.",
    },
    {
      question: "Can you develop a SaaS product as a web application?",
      answer:
        "Yes. SaaS products commonly use browser-based applications to deliver software functionality to users. Their architecture may include user accounts, subscription management, access controls and other product-specific features.",
    },
    {
      question: "Do you provide ongoing support after deployment?",
      answer:
        "Maintenance, updates and further development can be discussed according to the project's agreed support and engagement arrangement.",
    },
    {
      question: "How do I start a web application development project?",
      answer:
        "Share your application idea, target users, required functionality and business objectives. The requirements can then be reviewed to establish a suitable project scope and development approach.",
    },
  ],
};

export const closing = {
  eyebrow: "BUILD YOUR NEXT WEB APPLICATION",
  heading: "Have an Application Idea? Let's Bring It to Life.",
  paragraphs: [
    "Whether you need a business application, customer portal, management dashboard or a complete digital platform, Triserge Technologies can help you plan and develop the right solution.",
    "Let's discuss your requirements and explore how we can turn your idea into a working web application.",
  ],
};
