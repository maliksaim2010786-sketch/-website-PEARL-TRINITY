import { SolutionItem, IndustryItem, ApproachStep, WhyChooseItem } from '../types';

export const COMPANY_INFO = {
  name: "PEARL TRINITY",
  legalName: "PEARL TRINITY SDN. BHD.",
  tagline: "Building Digital Solutions That Drive Business Growth",
  subtitle: "Your Partner for Software Development, AI Innovation & Digital Transformation",
  description: "Pearl Trinity is a Malaysia-based technology solutions company helping businesses transform ideas into powerful digital experiences. We design and develop custom software solutions, web platforms, mobile applications, cloud-based systems, and intelligent digital solutions that enable organisations to improve efficiency, enhance customer experiences, and grow in the digital era.",
  mission: "From concept to deployment, we combine technology expertise, creative design, and business understanding to deliver solutions that create real impact.",
  motto: "Innovate. Develop. Transform.",
  regNo: "202501046299 (1647707-X)",
  country: "Malaysia",
  email: "info@pearltrinity.com",
};

export const SOLUTIONS_DATA: SolutionItem[] = [
  {
    id: "custom-software",
    title: "Custom Software Development",
    category: "Software",
    description: "We build scalable software solutions tailored to your business requirements — helping organisations automate processes, improve productivity, and create new digital capabilities.",
    features: [
      "Enterprise Software Applications",
      "Business Management Systems",
      "Custom Web Applications",
      "SaaS Platforms",
      "API Development & Integration"
    ],
    icon: "Code"
  },
  {
    id: "web-mobile",
    title: "Web & Mobile Application Development",
    category: "Applications",
    description: "We create modern digital platforms that deliver seamless experiences across web and mobile devices.",
    features: [
      "Corporate Websites",
      "E-Commerce Platforms",
      "Customer Portals",
      "Mobile Applications",
      "Cross-Platform Solutions"
    ],
    icon: "Smartphone"
  },
  {
    id: "ai-automation",
    title: "AI & Intelligent Automation",
    category: "Artificial Intelligence",
    description: "We help businesses leverage Artificial Intelligence to improve decision-making, automate operations, and unlock new opportunities.",
    features: [
      "AI-Powered Applications",
      "Intelligent Automation",
      "AI Chatbots & Virtual Assistants",
      "Data Analytics Solutions",
      "Business Intelligence Platforms"
    ],
    icon: "Cpu"
  },
  {
    id: "cloud-solutions",
    title: "Cloud Solutions",
    category: "Cloud Infrastructure",
    description: "We design secure and scalable cloud solutions that support business growth, flexibility, and operational efficiency.",
    features: [
      "Cloud Application Development",
      "Cloud Migration",
      "Cloud Infrastructure Solutions",
      "System Integration",
      "Digital Platform Deployment"
    ],
    icon: "Cloud"
  },
  {
    id: "blockchain-tech",
    title: "Blockchain & Emerging Technologies",
    category: "Emerging Tech",
    description: "We help businesses explore emerging technologies to create secure, transparent, and innovative digital ecosystems.",
    features: [
      "Blockchain Applications",
      "Smart Contract Solutions",
      "Digital Platforms",
      "Web3 Technologies"
    ],
    icon: "ShieldCheck"
  },
  {
    id: "ui-ux-design",
    title: "UI/UX Design & Digital Experience",
    category: "Design",
    description: "Great technology starts with great experiences. Our design team creates intuitive and engaging digital experiences that improve usability and customer satisfaction.",
    features: [
      "User Interface Design",
      "User Experience Design",
      "Product Design",
      "Prototyping",
      "Digital Experience Design"
    ],
    icon: "Palette"
  }
];

export const APPROACH_STEPS: ApproachStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "Understanding your business objectives and technology needs through deep consultation and alignment.",
    icon: "Search"
  },
  {
    step: "02",
    title: "Design",
    description: "Creating user-focused and scalable solution strategies with meticulous UI/UX blueprints and architecture.",
    icon: "Layout"
  },
  {
    step: "03",
    title: "Develop",
    description: "Building secure, high-performance digital solutions using cutting-edge engineering standards.",
    icon: "Terminal"
  },
  {
    step: "04",
    title: "Deliver",
    description: "Launching solutions that create measurable business value with robust testing and seamless deployment.",
    icon: "Rocket"
  }
];

export const WHY_CHOOSE_US: WhyChooseItem[] = [
  {
    title: "End-to-End Digital Capability",
    description: "From strategy and design to development and implementation under one roof.",
    icon: "Layers"
  },
  {
    title: "Modern Technology Expertise",
    description: "Using advanced technologies to solve real business challenges and future-proof operations.",
    icon: "Zap"
  },
  {
    title: "Business-Focused Solutions",
    description: "Creating solutions specifically engineered to improve efficiency and accelerate growth.",
    icon: "TrendingUp"
  },
  {
    title: "Scalable & Secure Development",
    description: "Building technology ready for future expansion with enterprise-grade security.",
    icon: "Lock"
  },
  {
    title: "Long-Term Technology Partnership",
    description: "Supporting businesses throughout their entire digital journey with dedicated care.",
    icon: "HeartHandshake"
  }
];

export const INDUSTRIES_SUPPORTED: IndustryItem[] = [
  {
    title: "Technology Companies",
    description: "Accelerating product roadmaps and scalable tech infrastructure.",
    icon: "Server"
  },
  {
    title: "Financial Services",
    description: "Building secure, compliant fintech applications and customer portals.",
    icon: "DollarSign"
  },
  {
    title: "Healthcare",
    description: "Digital patient records, telemedicine apps, and secure data workflows.",
    icon: "Activity"
  },
  {
    title: "Retail & E-Commerce",
    description: "Omnichannel e-commerce platforms and automated inventory systems.",
    icon: "ShoppingBag"
  },
  {
    title: "Professional Services",
    description: "Custom management systems and client collaboration platforms.",
    icon: "Briefcase"
  },
  {
    title: "Manufacturing",
    description: "IoT integration, supply chain tracking, and automation systems.",
    icon: "Factory"
  },
  {
    title: "Startups & Growing Businesses",
    description: "MVP development, rapid scaling, and innovative digital transformation.",
    icon: "Sparkles"
  }
];
