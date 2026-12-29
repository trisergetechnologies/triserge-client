import type { ServiceKey } from "./serviceRoutes";

export const seo = {
  title: "Mobile App Development Company | Triserge Technologies",
  description:
    "Triserge Technologies provides mobile app development services for Android, iOS and cross-platform applications tailored to business needs.",
  image: "/images/og/mobile-app-development.png",
  imageAlt: "Triserge Technologies — Mobile App Development Services for Businesses and Startups",
};

export const hero = {
  eyebrow: "MOBILE APP DEVELOPMENT",
  paragraphs: [
    "Mobile applications help businesses connect with customers, deliver digital services and make essential functionality accessible on the go.",
    "Triserge Technologies designs and develops custom mobile applications around your business objectives and user requirements. From business-focused applications to customer-facing digital products, we help turn mobile app ideas into practical digital experiences.",
  ],
};

export const understanding = {
  heading: "What Is Mobile App Development?",
  definition:
    "Mobile app development is the process of designing, building, testing and deploying software applications for mobile devices such as smartphones and tablets.",
  paragraphs: [
    "A mobile application can help users access services, manage accounts, communicate, make transactions and interact with digital products through a mobile interface.",
    "The development approach depends on the target platforms, application functionality, user experience requirements, integrations and long-term product goals.",
  ],
  approaches: [
    {
      title: "Native App Development",
      description:
        "Applications developed specifically for a mobile operating system, such as Android or iOS, using its supported development technologies.",
    },
    {
      title: "Cross-Platform App Development",
      description:
        "Applications developed using a shared codebase or cross-platform framework to support multiple operating systems.",
    },
    {
      title: "Hybrid App Development",
      description:
        "Applications that combine web technologies with a native application container or framework to deliver mobile experiences.",
    },
  ],
  note: "No single approach is right for every app. The appropriate choice depends on the project's technical requirements, budget, functionality and maintenance needs.",
};

export const solutions = {
  heading: "Mobile Applications Designed Around Your Business Needs",
  intro:
    "Different businesses need different mobile experiences. We plan application functionality around the intended users, business model and purpose of the product.",
  note: "Each category represents a type of mobile application that can be developed to match the requirements of a specific project.",
  items: [
    {
      title: "Business and Enterprise Mobile Applications",
      description:
        "Applications that support internal operations, employee workflows, business information and organisational activities.",
    },
    {
      title: "Customer-Facing Mobile Applications",
      description:
        "Mobile experiences that allow customers to access services, manage accounts, explore products and interact with businesses.",
    },
    {
      title: "On-Demand Service Applications",
      description:
        "Applications that support service discovery, booking workflows, customer interactions and service-provider coordination.",
    },
    {
      title: "E-commerce and Shopping Applications",
      description:
        "Mobile applications that help customers browse products, manage carts, place orders and interact with digital commerce services.",
    },
    {
      title: "Education and E-learning Applications",
      description:
        "Applications designed to support digital learning, course access, educational content and student engagement.",
    },
    {
      title: "Booking and Appointment Applications",
      description: "Applications that allow users to explore availability, schedule appointments and manage bookings.",
    },
    {
      title: "Social and Community Applications",
      description:
        "Applications that support user profiles, communication, content sharing and community interactions.",
    },
    {
      title: "Startup and MVP Applications",
      description:
        "Initial mobile products designed to validate an idea, test core functionality and establish a foundation for further development.",
    },
  ],
};

export const features = {
  heading: "Essential Features for Modern Mobile Applications",
  intro:
    "A successful mobile application should provide a useful experience while supporting the functionality required by the business. Features are selected according to the application's purpose and target users.",
  note: "The features included in a mobile app are chosen for that project. Not every application needs all of them.",
  items: [
    {
      title: "User Registration and Authentication",
      description: "Account creation, login, profile management and suitable authentication options.",
    },
    {
      title: "User Profiles and Account Management",
      description: "Personalised user information, preferences and account-related functionality.",
    },
    {
      title: "Push Notifications",
      description:
        "Relevant notifications to communicate updates, reminders and application activities, subject to user permissions and platform requirements.",
    },
    {
      title: "API and Backend Integration",
      description:
        "Connect the mobile application with backend services, databases and supported third-party platforms.",
    },
    {
      title: "Payment Gateway Integration",
      description: "Enable supported digital payment workflows through suitable payment service providers.",
    },
    {
      title: "Location-Based Functionality",
      description:
        "Implement location-aware features where relevant to the application and permitted by device settings.",
    },
    {
      title: "Real-Time Communication",
      description: "Support suitable real-time features such as messaging, status updates and live information.",
    },
    {
      title: "Media and File Uploads",
      description: "Allow users to upload or access images, documents and other supported media.",
    },
    {
      title: "Admin Panel and Management",
      description:
        "Provide a management interface for application data, users, content and operational activities where required.",
    },
    {
      title: "Analytics and Reporting",
      description:
        "Integrate suitable analytics and reporting functionality to understand application usage and relevant business activity.",
    },
  ],
};

export const developmentProcess = {
  heading: "From Mobile App Idea to Launch",
  intro:
    "We follow a structured approach to transform an application idea into a working mobile product. Each stage considers user requirements, functionality and the technical needs of the target platforms.",
  items: [
    {
      title: "01. Idea and Requirement Discovery",
      description: "Understand the business idea, target audience, application purpose and expected functionality.",
    },
    {
      title: "02. Platform and Technical Planning",
      description:
        "Determine the target platforms, development approach, application architecture and project scope.",
    },
    {
      title: "03. UI/UX Design",
      description: "Plan mobile user journeys, screen layouts, navigation and interaction patterns.",
    },
    {
      title: "04. Mobile App Development",
      description:
        "Develop the application interface, functionality, device integrations and required application modules.",
    },
    {
      title: "05. Backend and API Integration",
      description:
        "Connect the mobile application with backend systems, databases, authentication services and third-party APIs where required.",
    },
    {
      title: "06. Testing and Deployment",
      description:
        "Test application functionality, device compatibility, responsiveness, integrations and relevant platform requirements before release.",
    },
    {
      title: "07. Maintenance and Further Development",
      description:
        "Discuss application updates, improvements, additional features and ongoing support according to the agreed engagement scope.",
    },
  ],
};

export const platforms = {
  heading: "Choosing the Right Mobile App Development Approach",
  intro:
    "Choosing the right development approach is an important part of building a mobile application. The decision should consider the target audience, application functionality, device requirements, budget and future plans.",
  items: [
    {
      title: "Android App Development",
      description:
        "Develop applications for Android devices, considering platform-specific interfaces, device compatibility and relevant Android requirements.",
    },
    {
      title: "iOS App Development",
      description:
        "Develop applications for Apple's iPhone and iPad ecosystem, considering iOS interface conventions and platform requirements.",
    },
    {
      title: "Cross-Platform App Development",
      description:
        "Develop applications for multiple mobile operating systems using suitable cross-platform technologies and a shared development approach where appropriate.",
    },
  ],
  table: {
    caption: "Comparison of native and cross-platform mobile app development",
    headers: ["Consideration", "Native Development", "Cross-Platform Development"],
    rows: [
      ["Codebase", "Platform-specific", "Shared codebase or shared components"],
      ["Platform access", "Direct platform integration", "Depends on framework and plugins"],
      ["Development approach", "Separate platform implementations", "Common development approach"],
      ["Maintenance", "Platform-specific updates", "Shared and platform-specific updates"],
      ["Best suited for", "Platform-specific requirements", "Projects targeting multiple platforms"],
    ],
  },
  note: "This comparison describes general differences. Actual cost, performance and effort depend on the specific application and its requirements.",
};

export const technology = {
  heading: "Technologies We Use for Mobile Application Development",
  intro:
    "We select mobile development technologies according to application requirements, platform needs, integrations and long-term maintenance considerations.",
  categories: [
    { title: "Mobile Development", items: ["React Native", "Expo", "Flutter"] },
    { title: "Programming Languages", items: ["JavaScript", "TypeScript", "Dart"] },
    { title: "Backend and APIs", items: ["Node.js", "Express.js", "Python", "REST APIs", "WebSockets"] },
    { title: "Database and Cloud Services", items: ["MongoDB", "MySQL", "PostgreSQL", "Firebase", "Supabase"] },
    {
      title: "Mobile Integrations",
      items: ["Firebase Cloud Messaging", "Agora SDK", "Payment gateway integrations", "Device and location integrations"],
    },
  ],
};

export const audiences = {
  heading: "Mobile App Development for Different Business Models",
  intro:
    "Mobile applications can support businesses at different stages, from launching a new digital product to making existing services accessible through smartphones.",
  items: [
    {
      title: "Startups and Founders",
      description: "Build an MVP, test a product idea or launch a new mobile-first business.",
    },
    {
      title: "Small and Medium-Sized Businesses",
      description: "Create mobile experiences for customers, employees and business operations.",
    },
    {
      title: "Growing Businesses",
      description: "Extend digital services and introduce mobile access to existing business systems.",
    },
    {
      title: "Established Organisations",
      description:
        "Develop specialised applications for employees, customers, partners and operational requirements.",
    },
  ],
};

export const partnership = {
  heading: "Your Technology Partner for Mobile App Development",
  paragraphs: [
    "Building a mobile application requires a clear understanding of its users, purpose and technical requirements.",
    "At Triserge Technologies, we combine practical engineering, thoughtful interface design and business-focused development to help organisations create mobile applications aligned with their goals.",
  ],
  items: [
    {
      title: "User-Centred Mobile Experiences",
      description: "We consider mobile usability, navigation, accessibility and the needs of the intended audience.",
    },
    {
      title: "Requirement-Based Development",
      description: "Application functionality and technical decisions are guided by the project's actual requirements.",
    },
    {
      title: "Connected Digital Systems",
      description:
        "We consider how mobile applications interact with backend services, APIs and existing business systems.",
    },
    {
      title: "Product-Focused Engineering",
      description: "We consider maintainability, future features and the application's long-term development needs.",
    },
  ],
};

export const related = {
  heading: "Explore Related Software Development Services",
  services: ["customSoftware", "webApplication", "saas", "ecommerce", "aiSolutions"] as ServiceKey[],
};

export const faqs = {
  heading: "Mobile App Development — Frequently Asked Questions",
  items: [
    {
      question: "What is mobile app development?",
      answer:
        "Mobile app development is the process of designing, building, testing and deploying software applications for smartphones and tablets.",
    },
    {
      question: "How much does mobile app development cost?",
      answer:
        "The cost depends on the application's features, complexity, target platforms, UI/UX requirements, backend functionality, integrations and development effort. A realistic estimate requires understanding the project scope.",
    },
    {
      question: "How long does it take to develop a mobile application?",
      answer:
        "The timeline depends on application complexity, functionality, platform requirements, integrations and testing. The schedule should be defined after understanding the project requirements.",
    },
    {
      question: "Should I build an Android app, an iOS app or both?",
      answer:
        "The decision depends on your target audience, business objectives, budget and application requirements. A cross-platform approach may also be suitable when targeting both operating systems.",
    },
    {
      question: "What is cross-platform mobile app development?",
      answer:
        "Cross-platform development uses suitable frameworks and technologies to build applications for multiple operating systems through a shared development approach or codebase.",
    },
    {
      question: "Can you develop a mobile app for my startup idea?",
      answer:
        "Yes. You can discuss your startup idea, core functionality and target users to evaluate an appropriate MVP or full application development approach.",
    },
    {
      question: "Can a mobile application connect to an existing website or backend?",
      answer:
        "Yes. A mobile application can connect to suitable backend systems and web services through APIs and supported integration methods.",
    },
    {
      question: "Can you integrate payment gateways into mobile applications?",
      answer:
        "Yes, where supported by the selected payment provider and platform requirements. The integration approach depends on the type of payment and application.",
    },
    {
      question: "Can mobile applications support push notifications?",
      answer:
        "Yes. Push notifications can be implemented through suitable notification services, subject to device permissions and platform requirements.",
    },
    {
      question: "Do you help with publishing applications on Google Play and the Apple App Store?",
      answer:
        "App release preparation and publishing requirements can be discussed as part of the project scope. Store approval remains subject to the respective platform's policies and review process.",
    },
    {
      question: "Do you provide updates and maintenance after launch?",
      answer:
        "Application maintenance, updates, bug fixes and additional development can be discussed under an agreed support arrangement.",
    },
  ],
};

export const closing = {
  eyebrow: "HAVE A MOBILE APP IDEA?",
  heading: "Let's Turn Your Mobile App Idea Into Reality.",
  paragraphs: [
    "Whether you're planning a new mobile product, building an MVP or extending your existing digital services, Triserge Technologies can help you explore the right development approach.",
    "Let's discuss your idea, understand your requirements and plan the next step.",
  ],
};
