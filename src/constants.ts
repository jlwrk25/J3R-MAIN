
export interface SubSection {
  id: string;
  title: string;
  description: string;
  appUrl?: string;
  imagePrompt: string;
}

export interface NavigationItem {
  id: string;
  title: string;
  icon: string;
  subsections: SubSection[];
}

export const NAVIGATION_DATA: NavigationItem[] = [
  {
    id: "inventory",
    title: "Inventory Management",
    icon: "Package",
    subsections: [
      {
        id: "product-inventory",
        title: "Product Inventory",
        description: "AI-optimized stock tracking and predictive replenishment algorithms that minimize overstock and stockouts.",
        appUrl: "https://www.appsheet.com/start/ac03b0ef-7564-47b2-bb9e-d8d434e8f2e4",
        imagePrompt: "furistic warehouse management system interface, holographic stock levels, blue and black aesthetic, cinematic lighting, ultra-modern UI"
      },
      {
        id: "supplies-monitoring",
        title: "Supplies Monitoring",
        description: "Real-time resource utilization tracking powered by machine learning to identify wastage patterns.",
        imagePrompt: "digital supply chain monitoring dashboard, energy consumption graphs, sleek dark mode interface, data visualization"
      },
      {
        id: "assets-management",
        title: "Assets Management",
        description: "Enterprise-grade asset lifecycle tracking with integrated QR and AI-vision verification.",
        appUrl: "https://www.appsheet.com/start/4beae88d-e8f3-4277-8a81-75e38b1a0c49",
        imagePrompt: "industrial asset tracking software screen, 3D model of factory machinery, high-tech diagnostic interface"
      }
    ]
  },
  {
    id: "hr",
    title: "Human Resource",
    icon: "Users",
    subsections: [
      {
        id: "training-development",
        title: "Training and Development",
        description: "Adaptive learning paths that evolve with employee performance metrics using Google-powered AI insights.",
        imagePrompt: "modern corporate learning platform, AI personality mentor, digital skill tree, abstract knowledge nodes"
      },
      {
        id: "employee-management",
        title: "Employee Management",
        description: "Centrally managed employee data with automated role-based access and sentiment analysis.",
        appUrl: "https://www.appsheet.com/start/87336f7c-fb3b-4f36-871d-671e013ce8c5",
        imagePrompt: "human resources dashboard, employee profiles with glowing data points, professional networking visualization"
      },
      {
        id: "dtr-payroll",
        title: "DTR and Payroll",
        description: "Automated attendance verification and tax-compliant payroll processing with blockchain-level security.",
        imagePrompt: "financial processing interface, digital ledger, secure clock-in system, biometric data visualization"
      }
    ]
  },
  {
    id: "logistics",
    title: "Logistics and Transport",
    icon: "Truck",
    subsections: [
      {
        id: "transport-records",
        title: "Transport Records",
        description: "Global fleet movement tracking with real-time route optimization and fuel efficiency analytics.",
        appUrl: "https://www.appsheet.com/start/ca132e85-0445-4df3-8a7e-45e1738865b6",
        imagePrompt: "global logistics map, glowing trade routes, fleet telematics dashboard, night city background"
      },
      {
        id: "storage-management",
        title: "Storage Management",
        description: "Volumetric spatial analysis and automated storage allocation for maximum facility utility.",
        imagePrompt: "automated storage facility visualization, 3D cargo arrangement, warehouse robotics interface"
      },
      {
        id: "special-orders",
        title: "Special Orders",
        description: "Custom fulfillment workflows with dedicated concierge-level AI processing for high-value priority items.",
        appUrl: "https://www.appsheet.com/start/d4ddab0b-7980-49b6-917c-59f1f3bfee2a",
        imagePrompt: "luxury fulfillment software, premium order tracking, golden particles, high-end logistics interface"
      }
    ]
  },
  {
    id: "sales",
    title: "Sales and Customers",
    icon: "LineChart",
    subsections: [
      {
        id: "sales-customer-entries",
        title: "Sales and customer Entries",
        description: "Integrated CRM systems with predictive purchase behavior and automated lead scoring.",
        appUrl: "https://www.appsheet.com/start/105b8393-d87b-4e03-80ec-e638218c7f54",
        imagePrompt: "customer relationship management interface, spider charts of consumer behavior, futuristic sales data"
      },
      {
        id: "marketing",
        title: "Marketing",
        description: "Hyper-personalized marketing campaigns generated and optimized by generative AI models.",
        imagePrompt: "digital marketing command center, viral growth graphs, social media heatmaps, neon aesthetic"
      },
      {
        id: "frame-to-fit",
        title: "Frame to fit",
        description: "Virtual try-on technology powered by computer vision for perfect frame selection.",
        appUrl: "https://ais-pre-osd3tq3fnxdxonksuxifa6-103366284307.asia-southeast1.run.app",
        imagePrompt: "augmented reality eyewear try-on, facial recognition points, stylish glasses on digital face"
      },
      {
        id: "lifestyle-eye-care",
        title: "Lifestyle Eye Care",
        description: "Personalized ocular health monitoring and vision care management.",
        imagePrompt: "healthcare app interface for ophthalmology, eye scan visualization, medical data aesthetic"
      }
    ]
  },
  {
    id: "user-management",
    title: "User Management",
    icon: "ShieldAlert",
    subsections: [
      {
        id: "user-access-control",
        title: "User Access Control",
        description: "Granular permission layers with biometric and multi-factor authentication (MFA) protocols.",
        appUrl: "https://www.appsheet.com/start/7c974a01-6664-4f63-aaf6-10085c3d67f4",
        imagePrompt: "digital security vault, biometric fingerprint scan, encrypted data blocks, dark tech vibe"
      },
      {
        id: "user-management-core",
        title: "User Management",
        description: "Universal identity management for global scale organizational structures.",
        imagePrompt: "user profile management system, network of interconnected nodes, digital identity verification"
      }
    ]
  }
];
