const consultationCta = {
  label: "Book a free consultation",
  href: "#contact",
} as const;

export const site = {
  brand: {
    name: "Cloud Krown Operations",
    wordmark: "Cloud Krown",
    descriptor: "Operations",
    homeLabel: "Cloud Krown Operations home",
  },
  accessibility: {
    skipLink: "Skip to content",
    primaryNav: "Main navigation",
    mobileNav: "Mobile navigation",
    footerNav: "Footer navigation",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    menu: "Menu",
  },
  navigation: [
    { label: "PM solutions", href: "#pm-solution" },
    { label: "Services", href: "#services" },
    { label: "Who we serve", href: "#audiences" },
    { label: "Our approach", href: "#how" },
  ],
  primaryCta: { label: "Talk to us", href: "#contact" },
  meta: {
    title:
      "Cloud Krown Operations | Property Management Back Office & AI-Enabled Accounting",
    description:
      "Outsource your property management back office and property accounting together—or choose PM operations or bookkeeping alone. AI-enabled experts also support businesses across industries.",
  },
  hero: {
    eyebrow: "Property management back office · Cloud bookkeeping & accounting",
    headline: "Smarter Property Management & Accounting.",
    headlineAccent: "One Back-Office Partner. Powered by People and AI.",
    paragraphs: [
      "Cloud Krown Operations is an AI-enabled BPO providing end-to-end property management and accounting support through one coordinated team. We combine experienced industry specialists with intelligent automation to streamline workflows and manage your ongoing back-office operations.",
      "Need support in just one area? Our property management and cloud bookkeeping services are also available independently, with accounting solutions for businesses beyond real estate.",
    ],
    primaryCta: {
      label: "Explore our solutions",
      href: "#services",
    },
    secondaryCta: consultationCta,
    supportingLine:
      "Your Back-Office, Re-Imagined. AI-skilled specialists · Smart workflow automation · Ongoing human-led service",
    workflow: {
      label: "One connected workforce",
      inputs: [
        { title: "AI workflows", detail: "Repetitive tasks" },
        { title: "Automation", detail: "Connected processes" },
      ],
      checkpoint: "Human checkpoint",
      specialists: "Experienced specialists",
      responsibilities: "Exceptions. Decisions. Quality control.",
      output: "Your back office",
      outputDetail: "Property operations + accounting",
      caption: "Illustrative operating model, not a product interface.",
    },
  },
  flagship: {
    eyebrow: "Our flagship solution for property management businesses",
    headline: "Two Expert Teams. One Smarter Property Management Back Office.",
    description:
      "Outsource your property management operations and accounting through one coordinated partner. Our specialists automate suitable workflows and provide ongoing support to keep your back office running.",
    cards: [
      {
        label: "Property management operations",
        title: "Keep the properties running",
        description:
          "Our dedicated PM team handles the recurring coordination and communication behind your portfolio.",
        items: [
          "Tenant communication & follow-ups",
          "Maintenance requests & vendors",
          "Leasing and move-in/out administration",
          "Day-to-day PM back-office tasks",
        ],
      },
      {
        label: "Property accounting & bookkeeping",
        title: "Keep the books in order",
        description:
          "Our accounting specialists manage the financial work tied to your properties and operating entities.",
        items: [
          "Rent and ledger activity",
          "AP / AR & bank reconciliations",
          "Owner reporting & statements",
          "Trust and security deposit support",
        ],
      },
    ],
    callout: {
      title: "One Partner. Two Expert Teams. AI-Enabled Workflows.",
      detail:
        "Our specialists streamline repetitive processes through automation, manage exceptions with human judgment, and provide ongoing back-office support.",
      cta: { label: "Discuss a complete PM solution", href: "#contact" },
    },
  },
  audiences: {
    eyebrow: "Who we serve",
    headline:
      "Specialized in Property Management. Supporting Businesses Across Industries.",
    description:
      "Property management and real estate are our primary focus. Our cloud bookkeeping and accounting practice also supports businesses in other industries that need reliable ongoing financial operations.",
    cards: [
      {
        title: "Property Management Companies & Managers",
        description:
          "Scale your portfolio and reduce daily operational workload with outsourced property management and accounting support.",
      },
      {
        title: "Property Owners, Landlords & Investors",
        description:
          "Keep your rental operations organized and financial records accurate without building an in-house back office.",
      },
      {
        title: "Accounting & Bookkeeping Firms",
        description:
          "Expand your capacity with specialist bookkeeping support, reconciliations, and recurring accounting services for your clients.",
      },
      {
        title: "Businesses Across Industries",
        description:
          "Outsource cloud bookkeeping, accounts payable and receivable, reconciliations, and financial reporting to experienced accounting specialists.",
      },
    ],
  },
  problem: {
    eyebrow: "The back-office challenge",
    headline: "As your business grows, so does the back-office workload.",
    description:
      "More transactions, requests, follow-ups, and reporting create growing administrative demands. Without efficient workflows and the right expertise, routine work can consume valuable time.",
    pressures: [
      {
        icon: "refresh",
        title: "Repetitive Work",
        description:
          "Invoices, reconciliations, maintenance requests, and follow-ups keep piling up.",
      },
      {
        icon: "workflow",
        title: "Disconnected Workflows",
        description:
          "Poor coordination between teams can cause delays, missed updates, and unnecessary rework.",
      },
      {
        icon: "shield",
        title: "Accuracy & Accountability",
        description:
          "Financial records, exceptions, and critical decisions require experienced oversight.",
      },
    ],
  },
  solution: {
    eyebrow: "Our AI-integrated delivery model",
    headline:
      "We understand your processes. Automate what makes sense. Then own the ongoing work.",
    description:
      "Our property management and accounting specialists use AI to improve suitable repetitive workflows—not to replace judgment or accountability. Whether you choose our combined package or one service, the people running your back office remain responsible for quality, communication, and exceptions.",
    steps: [
      {
        label: "Understand",
        title: "Map your workflow",
        description:
          "We learn your systems, recurring tasks, exceptions and review requirements.",
      },
      {
        label: "Automate",
        title: "Improve repeatable work",
        description:
          "Our AI-skilled specialists apply suitable automation with client-approved controls and human review.",
      },
      {
        label: "Operate",
        title: "Deliver ongoing support",
        description:
          "Our teams manage daily work, communicate, handle exceptions and maintain accountability.",
      },
    ],
    closing:
      "Automation is part of how we deliver ongoing support—not a separate tool you must manage yourself.",
  },
  services: {
    eyebrow: "Choose the support you need",
    headline: "One complete solution—or exactly the service you need.",
    description:
      "Our combined property management back-office solution is our specialty. Every service is also available independently, so you can outsource one function or both.",
    packages: [
      {
        number: "01",
        label: "Combined PM + accounting",
        title: "Complete PM back-office support",
        description:
          "For property management businesses looking for one partner to handle both operational coordination and property accounting.",
        items: [
          "Dedicated property operations support",
          "Property bookkeeping & reporting",
          "Coordinated workflows between teams",
          "Ongoing AI-assisted service delivery",
        ],
        link: {
          label: "Talk about the complete package",
          href: "#contact",
        },
        featured: true,
      },
      {
        number: "02",
        label: "PM operations only",
        title: "Property management support",
        description:
          "Already have an accounting team? Outsource the day-to-day PM workload to our dedicated operations department.",
        items: [
          "Maintenance & vendor coordination",
          "Tenant communication",
          "Leasing administration",
          "Recurring PM follow-ups",
        ],
        link: {
          label: "Explore PM-only support",
          href: "#contact",
        },
        featured: false,
      },
      {
        number: "03",
        label: "Bookkeeping & accounting only",
        title: "Cloud bookkeeping & accounting",
        description:
          "For property management and real estate businesses and companies across other industries. No PM operations engagement required.",
        items: [
          "General Accounting & Bookkeeping",
          "Financial Management & Reporting",
          "Accounts & Payroll Management",
          "Real Estate & Property Accounting",
        ],
        link: {
          label: "Explore accounting-only support",
          href: "#accounting-services",
        },
        featured: false,
      },
    ],
    accounting: {
      headline: "Our Accounting Services",
      groups: [
        {
          icon: "bookkeeping",
          title: "General Accounting & Bookkeeping",
          items: [
            "Full-Cycle Bookkeeping",
            "General Ledger Management",
            "Bank & Credit Card Reconciliation",
          ],
        },
        {
          icon: "reporting",
          title: "Financial Management & Reporting",
          items: [
            "Financial Statements & Reporting",
            "Budgeting & Cash Flow Forecasting",
            "Financial Analysis & Performance Monitoring",
          ],
        },
        {
          icon: "payroll",
          title: "Accounts & Payroll Management",
          items: [
            "Accounts Payable & Receivable",
            "Payroll Processing & Reconciliation",
            "Month-End & Year-End Closing",
          ],
        },
        {
          icon: "property",
          title: "Real Estate & Property Accounting",
          items: [
            "Property-Level Accounting & Reconciliation",
            "Rental Income & Expense Management",
            "Construction Accounting & Job Costing",
          ],
        },
      ],
      cta: consultationCta,
    },
    note: {
      label: "Flexible by design.",
      detail:
        "You can engage a dedicated PM team, an accounting team, or both. Each engagement begins with your specific workflows, systems, and service requirements.",
    },
  },
  why: {
    eyebrow: "Why Cloud Krown",
    headline:
      "One partner when you need both. Focused experts when you need one.",
    description:
      "Our advantage is the combination of real estate specialization, separate operational and accounting expertise, and AI-skilled teams that stay involved after workflows are improved.",
    cards: [
      {
        label: "Property management first",
        title: "Built for the PM back office",
        description:
          "A dedicated PM operations department and property accounting specialists can work together as one coordinated back-office partner.",
      },
      {
        label: "Accounting beyond real estate",
        title: "Bookkeeping for any business",
        description:
          "Our bookkeeping and accounting teams also support companies outside real estate—without requiring property management services.",
      },
      {
        label: "AI-skilled, human-accountable",
        title: "Better workflows, ongoing ownership",
        description:
          "Our specialists look for repeatable work to automate, then continue handling daily operations, review and exceptions.",
      },
    ],
    callout: {
      title: "How we work with your team",
      detail:
        "We review each engagement's systems, access needs, handoffs and reporting expectations before deciding which workflows can be automated. Sensitive information and critical accounting decisions remain subject to appropriate human oversight.",
    },
  },
  platforms: {
    eyebrow: "Working in your existing systems",
    headline: "The software our team already uses.",
    description:
      "Support for workflows across property management and accounting platforms.",
    items: [
      {
        name: "AppFolio",
        logo: "/images/platforms/appfolio.svg",
        width: 1200,
        height: 310,
      },
      {
        name: "Buildium",
        logo: "/images/platforms/buildium.svg",
        width: 329,
        height: 105,
      },
      {
        name: "Rent Manager",
        logo: "/images/platforms/rent-manager.png",
        width: 800,
        height: 223,
      },
      {
        name: "DoorLoop",
        logo: "/images/platforms/doorloop.svg",
        width: 128,
        height: 33,
      },
      {
        name: "Yardi",
        logo: "/images/platforms/yardi.svg",
        width: 285,
        height: 70,
      },
      {
        name: "QuickBooks",
        logo: "/images/platforms/quickbooks.svg",
        width: 270,
        height: 69,
      },
      {
        name: "Xero",
        logo: "/images/platforms/xero.svg",
        width: 79,
        height: 22,
      },
    ],
    note: "Platform names and logos indicate workflow compatibility only, not partnerships or endorsements. All trademarks are the property of their respective owners.",
  },
  team: {
    eyebrow: "Our team",
    headline: "The people behind the workflow.",
    description:
      "Property operations and accounting specialists working alongside AI and automation, with human judgment where it matters.",
    note: "Placeholder profiles and portrait artwork. Names, roles, and details are illustrative pending owner approval.",
    controls: {
      label: "Team profiles",
      pause: "Pause carousel",
      resume: "Resume carousel",
      previous: "Previous team member",
      next: "Next team member",
      show: "Show profile for",
    },
    members: [
      {
        name: "Jordan Ellis",
        role: "Property Operations Lead",
        focus: "Day-to-day portfolio operations and escalations.",
      },
      {
        name: "Priya Raman",
        role: "Property Accounting Lead",
        focus: "AP/AR, reconciliations, and financial reporting.",
      },
      {
        name: "Marcus Lee",
        role: "Leasing Operations Specialist",
        focus: "Leasing, renewals, and move-in coordination.",
      },
      {
        name: "Sofia Alvarez",
        role: "Resident & Owner Support",
        focus: "Communication, follow-through, and issue resolution.",
      },
      {
        name: "Daniel Kim",
        role: "Maintenance Coordinator",
        focus: "Work orders, vendor follow-up, and scheduling.",
      },
      {
        name: "Aisha Carter",
        role: "Automation & Quality Lead",
        focus: "Workflow design, review, and quality control.",
      },
    ],
  },
  vision: {
    eyebrow: "The vision",
    headline: "Beyond outsourcing. A different way to grow.",
    description:
      "Our vision is a back office where operational capacity grows with the portfolio, without headcount growing in proportion.",
    detail:
      "Automate what machines do best. Keep experienced professionals where human judgment matters. Build the two into one operating workforce.",
    cta: { label: "Talk about your portfolio", href: "#contact" },
  },
  contact: {
    heading: "Contact",
    eyebrow: "Let's talk",
    headline: "What would you like to take off your plate?",
    description:
      "Tell us whether you need a complete property management back office, PM operations only, or bookkeeping and accounting only—including accounting for businesses outside real estate.",
    descriptionDetail:
      "We’ll discuss your current systems, recurring work, opportunities for sensible automation, and the ongoing support model that fits.",
    required: "All fields are required.",
    sensitiveInfo:
      "Please don't include tenant, owner, banking, or other sensitive information.",
    directEmail: "Prefer email?",
    fallback: "You can also email us at",
    submit: "Send message",
    submitting: "Sending...",
    sendAnother: "Send another message",
    noScript:
      "JavaScript is required to submit this form. Please use the email link instead.",
    successTitle: "Thank you for getting in touch.",
    successDetail: "Your message has been sent to the Cloud Krown team.",
    emailSubject: "Cloud Krown Operations: new contact request",
    fields: {
      name: "Your name",
      email: "Work email",
      representation: "I represent",
      supportNeeded: "Support needed",
      message: "What would you like help with?",
      website: "Leave this field empty",
    },
    selectPlaceholder: "Choose one",
    representationOptions: [
      { value: "pm-firm", label: "Property management firm" },
      { value: "owner-investor", label: "Owner / landlord / investor" },
      { value: "accounting-firm", label: "Accounting / bookkeeping firm" },
      {
        value: "business-outside-real-estate",
        label: "Business outside real estate",
      },
      { value: "other", label: "Other" },
    ],
    supportOptions: [
      {
        value: "combined",
        label: "Complete PM back office — PM + accounting",
      },
      {
        value: "pm-only",
        label: "Property management operations only",
      },
      {
        value: "real-estate-accounting",
        label: "Property / real estate accounting only",
      },
      {
        value: "general-accounting",
        label: "General business bookkeeping & accounting only",
      },
      { value: "unsure", label: "Not sure yet" },
    ],
    validation: {
      name: "Enter your name using up to 100 characters.",
      email: "Enter a valid email address using up to 254 characters.",
      representation: "Select who you represent.",
      supportNeeded: "Select the support you need.",
      message: "Enter a message using up to 4,000 characters.",
    },
    messages: {
      invalidRequest:
        "We couldn't process this request. Refresh the page and try again.",
      invalidFields: "Please check the highlighted fields.",
      tooLarge: "Your message is too large. Shorten it and try again.",
      rateLimited: "Too many requests. Please try again shortly.",
      unavailable:
        "We couldn't send your message. Please try again or email us directly.",
    },
  },
  footer: {
    legalPlaceholder:
      "[PLACEHOLDER: Privacy policy and terms links pending approved pages]",
    copyright: "Cloud Krown Operations",
    tagline:
      "Complete PM back-office support · Cloud bookkeeping & accounting · AI-enabled, human-accountable",
  },
} as const;
