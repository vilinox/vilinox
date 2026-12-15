import type { Dictionary } from "./zh";

/** English copy — must match the structure of zh.ts */
const en: Dictionary = {
  site: {
    fullName: "Shenzhen Vilinox Technology Co., Ltd.",
    slogan: "Make every device, a little smarter.",
    description: "From chip selection to mass production — one-stop smart hardware solutions.",
    address:
      "1902A, Tower B, Fencheng Zhigu Mansion, No. 60 Tiezai Road, Xixiang, Bao'an District, Shenzhen",
    metaDescription:
      "Shenzhen Vilinox Technology Co., Ltd. From chip selection to mass production — one-stop smart hardware solutions.",
  },

  nav: {
    home: "Home",
    solutions: "Solutions",
    products: "Products",
    download: "Download",
    about: "About",
    contact: "Contact Us",
    mainNav: "Main navigation",
    openMenu: "Open menu",
    homeAria: "Home",
    switchLanguage: "切换到中文",
    languageShort: "中文",
    close: "Close",
  },

  menu: {
    browseSolutions: "Explore Solutions",
    byChip: "By Chip Platform",
    cooperation: "Work With Us",
    allSolutions: "All Solutions",
    consult: "Request a Consultation",
    custom: "Custom Development",
    chipPlatforms: "Chip Platforms",
    chipTypes: "Chip Types",
    support: "Support",
    allProducts: "All Products",
    datasheet: "Request a Datasheet",
    chipConsult: "Chip Selection Advice",
    aboutVilinox: "About Vilinox",
    companyIntro: "Company",
    mission: "Mission & Vision",
    contactInfo: "Get in Touch",
    message: "Send a Message",
    business: "Partnerships",
  },

  footer: {
    solutions: "Solutions",
    products: "Products",
    about: "About Vilinox",
    download: "Download apps",
    rights: "All rights reserved.",
    icpLabel: "ICP Filing",
  },

  appDownload: {
    pageTitle: "Download apps",
    pageEyebrow: "Apps",
    pageHeroTitle: "Get VTag and V Ink.",
    pageHeroDesc:
      "International iOS and Android APK builds are available now. China store listings are in progress.",
    iosTitle: "iOS (International)",
    iosSubtitle: "App Store — global regions",
    iosCta: "Open App Store",
    androidTitle: "Android APK",
    androidSubtitle: "Direct package download",
    androidCta: "Download APK",
    mobileQrHint: "Or screenshot and scan with another phone",
    privacyLink: "Privacy policy",
    apps: {
      vtag: {
        eyebrow: "VTag",
        title: "Download VTag",
        description:
          "On your phone, tap a button to install. On desktop, scan a QR code or open the download page.",
        qrAlt: "VTag {platform} download QR code",
        note: "China domestic store listings are pending regulatory filing. For now, use the international iOS build or the Android APK.",
      },
      vink: {
        eyebrow: "V Ink",
        title: "Download V Ink",
        description:
          "Companion app for Vilinox e-ink badges. Tap to install on your phone, or scan a QR code on desktop.",
        qrAlt: "V Ink {platform} download QR code",
        note: "China domestic store listings are pending regulatory filing. For now, use the international iOS build or the Android APK.",
      },
    },
  },

  cta: {
    title: "Your next great product starts here.",
    description: "Tell us your idea. We'll help make it real.",
    contact: "Contact Us",
    browse: "Browse all solutions",
  },

  common: {
    learnMore: "Learn more",
    consult: "Enquire",
    chipAlt: "chip",
    listSeparator: ", ",
  },

  home: {
    heroImageAlt: "A hand holding an automotive knob display",
    exploreSolutions: "Explore solutions",
    exploreChips: "Discover chip platforms",
    consultSolution: "Request a consultation",
    chipEyebrow: "Chip Platforms",
    chipTitle: "Powerful cores behind every solution.",
    chipDesc:
      "Bluetooth Low Energy, Wi-Fi AIoT and Bluetooth audio — proven JieLi chip platforms that make products reliable and fast to market.",
    allProducts: "View all products",
    processTitle: "From idea to mass production.",
    processDesc: "One team, with you at every step.",
    steps: [
      { title: "Define", desc: "Clarify needs and define the product." },
      { title: "Design", desc: "Chip selection and system architecture." },
      { title: "Develop", desc: "Firmware, app and mechanics in sync." },
      { title: "Validate", desc: "Reliability testing and certification." },
      { title: "Produce", desc: "Line ramp-up and ongoing support." },
    ],
  },

  solutionsPage: {
    title: "Solutions",
    heroTitle: "Tailor-made for smart hardware.",
    heroDesc:
      "From remotes to AI toys, from wearables to in-car controls. Production-proven solutions that turn your idea into a product, faster.",
    consult: "Enquire about this solution",
    ctaTitle: "Didn't find the right fit?",
    ctaDesc: "We also offer custom development. Tell us what you need.",
  },

  productsPage: {
    title: "Products",
    metaDescription:
      "Built on JieLi chip platforms, covering Bluetooth Low Energy, Wi-Fi AIoT and Bluetooth audio.",
    eyebrow: "Chip Platforms",
    heroTitle: "Powerful cores. Rock-solid reliability.",
    heroDesc:
      "Built on JieLi (JL) chip platforms, covering Bluetooth Low Energy, Wi-Fi AIoT and Bluetooth audio. Every chip comes with proven solutions ready to deploy.",
    datasheet: "Request a datasheet",
    applications: "Typical Applications",
    vilinoxSolutions: "Vilinox Solutions",
    compareTitle: "Which one is right for you?",
    compareDesc: "Compare our four chip platforms and find the best core for your product.",
    rowCategory: "Type",
    rowWireless: "Wireless",
    rowCore: "Architecture",
    rowFocus: "Best for",
    disclaimer:
      "Chip information is compiled from official JieLi materials and public sources. Refer to official JieLi datasheets for exact specifications.",
    ctaTitle: "The right chip makes all the difference.",
    ctaDesc: "Not sure which one to choose? Our engineers will help you decide.",
  },

  aboutPage: {
    title: "About",
    eyebrow: "About Vilinox",
    heroTitle: "Great hardware should be simple, and smart.",
    heroDesc:
      "Vilinox specializes in smart hardware solutions. We refine chips, firmware and apps into production-ready solutions, so you can focus on the product itself.",
    oneStop: "One-Stop Service",
    oneStopLead: "From chip selection and firmware to app design and production ramp-up — ",
    oneStopEmphasis: "one team, end to end.",
    stages: [
      { title: "Chip Selection", desc: "The right platform for your power, cost and feature needs." },
      { title: "Firmware", desc: "Stable low-level software and connectivity protocols." },
      { title: "App Development", desc: "Device control apps that balance experience and function." },
      { title: "Production Support", desc: "Testing, line ramp-up and support after launch." },
    ],
    beliefs: "What we believe.",
    missionImageAlt: "Miniature PCB Bluetooth module",
    mission: "Mission",
    missionLead: "Using chips and software to make every device ",
    missionTail: "a little smarter.",
    vision: "Vision",
    visionLead: "To be the most trusted ",
    visionTail: "technology partner for hardware teams.",
    valuesTitle: "Values",
    values: [
      { title: "Customer First", desc: "Our customers' success defines ours." },
      { title: "Practical Innovation", desc: "Real technology for real problems." },
      { title: "Open Collaboration", desc: "Candid with customers and partners, growing together." },
      { title: "Pursuit of Excellence", desc: "A little better, in every detail." },
    ],
    contactTitle: "Let's talk about your next product.",
    contactDesc: "Tell us what you need. We'll reply within 1 business day.",
    labelCompany: "Company",
    labelAddress: "Address",
    labelPhone: "Phone",
    labelEmail: "Email",
  },

  contactForm: {
    title: "Send a Message",
    description: "Tell us what you need and we'll be in touch soon.",
    sentTitle: "Your email app has been opened",
    sentLead: "Please press send in your email. If it didn't open, email us directly at",
    sentTail: ". We'll reply within 1 business day.",
    again: "Send another message",
    name: "Name",
    namePlaceholder: "Your name",
    company: "Company",
    companyPlaceholder: "Company name",
    contact: "Contact",
    contactPlaceholder: "Phone or email",
    message: "Requirements",
    messagePlaceholder: "Briefly describe what you need",
    submit: "Submit",
    mailSubject: "Website enquiry",
    colon: ": ",
    parenOpen: " (",
    parenClose: ")",
  },

  gallery: {
    prev: "Previous image",
    next: "Next image",
    view: "View full size: ",
    switchTo: "Show: ",
    close: "Close",
    hint: "Image {i} of {n}. Use the arrow keys to navigate, Esc to close.",
  },

  chips: {
    aw33n: {
      category: "BLE SoC",
      tagline: "Tiny package. Ultra-low power.",
      desc: "An SoC platform for low- to mid-cost BLE applications. Ultra-low power, compact and cost-effective, focused on data transfer and control. Multiple models are available, from minimal pass-through to rich features.",
      highlights: [
        { value: "BLE", label: "Single-mode Bluetooth Low Energy" },
        { value: "4 models", label: "Tiered resources and interfaces" },
        { value: "Compact", label: "Fits tight mechanical designs" },
      ],
      specs: {
        wireless: "Bluetooth Low Energy (BLE)",
        core: "Multiple models, tiered by resources",
        focus: "Data, control, low power",
      },
      applications: ["Remotes", "Anti-loss tags", "Wearables", "Smart home", "BT modules", "E-ink devices"],
    },
    aw31n: {
      category: "BLE SoC",
      tagline: "Small, and efficient.",
      desc: "A low-cost, low-power Bluetooth data SoC. Both the BLE link layer and host stack support version 5.4 and are officially Bluetooth-certified, from development and evaluation through to mass production.",
      highlights: [
        { value: "BLE 5.4", label: "Officially certified Bluetooth stack" },
        { value: "Multi-link", label: "Central and peripheral multi-link" },
        { value: "500μs", label: "Proprietary low-latency mode (single link)" },
      ],
      specs: {
        wireless: "Bluetooth Low Energy 5.4",
        core: "powerdown / poweroff low-power modes",
        focus: "Pass-through, HID control",
      },
      applications: ["Remotes", "Selfie remotes", "Presenters", "Keyboards & mice", "Pass-through modules", "Personal care"],
    },
    ac791n: {
      category: "Wi-Fi + BT AIoT SoC",
      tagline: "Built for AI interaction.",
      desc: "An AIoT chip with integrated Wi-Fi and dual-mode Bluetooth. Dual-core architecture with audio and camera interfaces plus voice wake-up — ideal for AI toys and voice-interactive devices.",
      highlights: [
        { value: "Dual-core", label: "Up to 320MHz" },
        { value: "Wi-Fi + BT", label: "802.11 b/g/n and dual-mode Bluetooth" },
        { value: "A/V", label: "Camera and voice wake-up support" },
      ],
      specs: {
        wireless: "Wi-Fi 802.11 b/g/n + dual-mode BT",
        core: "Dual-core, up to 320MHz",
        focus: "Connectivity, voice, imaging",
      },
      applications: ["AI companion toys", "Voice devices", "Smart cameras", "Connected IoT devices"],
    },
    jl701n: {
      category: "Bluetooth Audio SoC",
      tagline: "Born for great sound.",
      desc: "JieLi's mid-to-high-end Bluetooth audio platform. A 32-bit dual-core DSP with multi-mic call noise reduction and voice wake-up, widely used in speakers and headphones, and well suited to smart devices with audio interaction.",
      highlights: [
        { value: "Dual DSP", label: "32-bit audio processing" },
        { value: "Multi-mic ENC", label: "Clear calls and voice interaction" },
        { value: "Premium", label: "Main controller for speakers & headphones" },
      ],
      specs: {
        wireless: "Dual-mode Bluetooth audio",
        core: "32-bit dual-core DSP",
        focus: "Audio, noise reduction, voice",
      },
      applications: ["Bluetooth speakers", "TWS earbuds", "Headphones", "In-car interaction"],
    },
  },

  solutions: {
    "bt-controller": {
      title: "Bluetooth Controller",
      tagline: "One press. Instant response.",
      desc: "Made for selfie remotes, presenters and media control. Low-energy Bluetooth with fully customizable shapes and button layouts.",
      points: [
        { title: "Low Power", desc: "BLE connectivity for longer battery life." },
        { title: "Fully Custom", desc: "Buttons, shape and colors designed to order." },
        { title: "Plug & Play", desc: "Driver-free pairing with iOS and Android." },
      ],
      imageAlts: [
        "Purple Bluetooth controller",
        "Pink Bluetooth controller",
        "Black oval Bluetooth controller",
        "Ring-shaped Bluetooth controller",
      ],
    },
    wearable: {
      title: "Smart Wearables",
      tagline: "Smart, at your fingertips.",
      desc: "For smart rings and other micro wearables — stable connectivity and data capture in the smallest of spaces.",
      points: [
        { title: "Ultra Compact", desc: "Small enough to fit inside a ring." },
        { title: "Long Standby", desc: "Low-power design: wear longer, charge less." },
        { title: "Sensing", desc: "Supports a range of sensors and data reporting." },
      ],
      imageAlts: ["Smart ring"],
    },
    "ai-plush": {
      title: "AI Plush Toy",
      tagline: "A companion that talks back.",
      desc: "Voice interaction and large language models inside a plush toy — it listens, talks and keeps you company.",
      points: [
        { title: "Natural Conversation", desc: "LLM-powered: it understands and answers." },
        { title: "Dual-Mode", desc: "Wi-Fi and Bluetooth for easy network setup." },
        { title: "Any Form", desc: "A puppy, a fluffy ball, or whatever you imagine." },
      ],
      imageAlts: ["Plush ball pet", "AI smart dog", "AI smart dog", "Plush ball pet"],
    },
    automotive: {
      title: "Automotive Electronics",
      tagline: "Take control with a twist.",
      desc: "A round display paired with a rotary knob — drive modes, ambient lighting and in-car features, one turn away.",
      points: [
        { title: "Round Display", desc: "A crisp round screen, clear at a glance." },
        { title: "Knob Control", desc: "Turn and press, precise even without looking." },
        { title: "Drive Modes", desc: "Switch between Normal, Sport and Custom." },
      ],
      imageAlts: ["RSS knob display", "RSS knob display"],
    },
    massage: {
      title: "Health & Massage",
      tagline: "Relaxation, on the go.",
      desc: "A portable massage patch with multiple intensity levels, controlled with a tap on your phone.",
      points: [
        { title: "Multi-Level", desc: "Switch intensity and modes as you like." },
        { title: "App Control", desc: "Connects to your phone over Bluetooth." },
        { title: "Portable", desc: "Small and light, relax anywhere." },
      ],
      imageAlts: ["Massage patch"],
    },
    "bt-module": {
      title: "Bluetooth Module",
      tagline: "Small size. Big connections.",
      desc: "A highly integrated micro PCB module that drops into any device and cuts development time dramatically.",
      points: [
        { title: "Micro Design", desc: "Tiny footprint for compact enclosures." },
        { title: "Highly Integrated", desc: "Minimal external parts, simpler hardware." },
        { title: "Fast to Market", desc: "A proven design for quicker mass production." },
      ],
      imageAlts: ["Miniature PCB Bluetooth module"],
    },
    eink: {
      title: "E-Ink Display",
      tagline: "Power off. Picture stays.",
      desc: "A color e-ink driver solution with ultra-low-power display for electronic labels, desk displays and info terminals.",
      points: [
        { title: "Color Display", desc: "Drives color e-ink panels." },
        { title: "Zero-Power Hold", desc: "The image stays without any power." },
        { title: "Wireless Updates", desc: "Update content anytime over Bluetooth." },
      ],
      imageAlts: ["E-ink display and driver board"],
    },
  },
};

export default en;
