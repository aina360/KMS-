export const site = {
  name: "KPS Prime Wealth",
  tagline: "Wealth • Trust • Growth",
  url: "https://kpsprimewealth.com",
  phone: "+91 99033 72199",
  phoneHref: "tel:+919903372199",
  whatsapp: "919903372199",
  email: "krishna@kpsprimewealth.com",
  arn: "ARN – 361610",
  gstin: "19ABFFK5974M1ZI",
  address: ["Mirania Horizon, 1005, E.M. Bypass", "1st Floor, Room No: 116", "Kolkata, West Bengal – 700105", "India"],
  mapQuery: "Mirania Horizon, 1005 E.M. Bypass, Kolkata, West Bengal 700105",
  // TODO: replace with the firm's real Google Business Profile / reviews link
  gbpUrl: "https://www.google.com/maps/search/?api=1&query=Mirania+Horizon+E.M.+Bypass+Kolkata+700105",
  // TODO: replace with the advisor-specific FundsIndia login / signup links
  loginUrl: "https://www.fundsindia.com/",
  signupUrl: "https://www.fundsindia.com/",
  social: [
    { label: "Twitter", href: "#" },
    { label: "Facebook", href: "#" },
    { label: "LinkedIn", href: "#" },
  ],
};

export const founder = {
  name: "Krishna Prasad Singh",
  role: "Founder & Managing Partner",
  photo: "/images/founder-photo.jpg",
  experience: "20+ years of experience",
  // TODO: draft based on his bio – Krishna must approve or replace this before launch, as it is shown as his own words
  quote: "Building wealth is not about chasing the market. It is about a plan that fits your life, complete transparency, and a relationship you can trust. My commitment is to help every family move towards their goals with clarity and confidence.",
};

export const waLink = (msg = "Hello KPS Prime Wealth, I would like to book a free consultation.") =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(msg)}`;

export const nav = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Calculators", href: "/calculators" },
  { label: "Insights", href: "/insights" },
  { label: "Contact Us", href: "/contact" },
];

export type Service = {
  slug: string;
  title: string;
  short: string;
  intro: string[];
  helpTitle: string;
  helpIntro: string;
  points: string[];
  secondTitle: string;
  secondIntro: string;
  secondPoints: string[];
  icon: "mf" | "bond" | "pms" | "aif" | "insurance" | "tax";
};

export const services: Service[] = [
  {
    slug: "mutual-funds",
    title: "Mutual Funds",
    short: "Smart mutual fund investment solutions focused on long-term wealth creation and financial growth.",
    intro: [
      "Access a curated portfolio of high-quality mutual fund schemes across asset classes. We offer unbiased guidance to help you invest smart, track progress, and grow steadily.",
      "As an AMFI Registered Mutual Fund Distributor, we help you build goal-based portfolios with disciplined investing through SIPs and lumpsum investments.",
    ],
    helpTitle: "How Our Mutual Fund Advisory Helps",
    helpIntro: "We map every investment to a goal, your time horizon and your risk profile — and review it regularly.",
    points: [
      "Goal-based mutual fund portfolios",
      "Unbiased scheme selection across asset classes",
      "SIP and lumpsum investment planning",
      "Regular tracking and portfolio review",
      "Transparent, jargon-free guidance",
    ],
    secondTitle: "Investing Made Simple",
    secondIntro: "From first SIP to long-term wealth, we support you at every step.",
    secondPoints: ["Define goals and risk appetite", "Choose suitable schemes", "Invest online through the FundsIndia platform", "Track and rebalance as life changes"],
    icon: "mf",
  },
  {
    slug: "bonds",
    title: "Bonds",
    short: "Reliable bond investment options offering stable returns with reduced financial risk.",
    intro: [
      "Bond investments offer a reliable and low-risk approach to building financial stability while generating consistent returns over time. We help clients choose suitable bond investment opportunities based on their financial goals, income expectations, and risk profile.",
      "Our services include Government Bonds, Corporate Bonds, Tax-Free Bonds, Fixed Income Securities, and other debt investment solutions designed to provide capital protection and predictable returns.",
    ],
    helpTitle: "How Our Bond Investment Services Help",
    helpIntro: "We analyse market conditions, interest rate trends and investment opportunities to recommend suitable bond strategies for stable income and portfolio diversification.",
    points: [
      "Stable and predictable investment returns",
      "Lower investment risk compared to equities",
      "Diversified fixed-income investment solutions",
      "Long-term wealth preservation strategies",
    ],
    secondTitle: "Fixed Income Planning & Wealth Stability",
    secondIntro: "We don’t just recommend bond investments — we create stable financial strategies designed for consistent returns and long-term wealth security.",
    secondPoints: ["Government & Corporate Bonds matched to your goals and risk profile", "Stable income & capital protection with fixed-income solutions"],
    icon: "bond",
  },
  {
    slug: "pms",
    title: "PMS (Portfolio Management Services)",
    short: "Personalized portfolio management strategies designed to match your investment goals and risk profile.",
    intro: [
      "Portfolio Management Services (PMS) offer customized investment strategies designed for high-net-worth individuals seeking professional wealth management and optimized portfolio performance.",
      "We provide personalized PMS solutions focused on long-term capital appreciation, risk management, and strategic asset allocation — combining detailed market research, investment analysis and active portfolio monitoring.",
    ],
    helpTitle: "How Our PMS Services Help",
    helpIntro: "Our investment professionals continuously monitor market trends and portfolio performance to deliver personalized wealth management designed for long-term financial success.",
    points: [
      "Customized portfolio investment strategies",
      "Active portfolio monitoring and management",
      "Professional market research and analysis",
      "Diversified and risk-balanced investments",
      "Long-term capital growth planning",
    ],
    secondTitle: "Strategic Portfolio Planning & Wealth Creation",
    secondIntro: "We help investors build strong and diversified portfolios through personalized investment planning designed for long-term financial growth.",
    secondPoints: ["Tailored portfolios based on your goals, risk appetite and market opportunities", "Continuous monitoring of performance, trends and asset allocation"],
    icon: "pms",
  },
  {
    slug: "aif",
    title: "AIF (Alternative Investment Funds)",
    short: "Diversified alternative investment opportunities aimed at enhancing portfolio performance and growth.",
    intro: [
      "Alternative Investment Funds (AIF) provide advanced investment opportunities designed for investors seeking diversified portfolio strategies and enhanced long-term wealth creation.",
      "We offer professionally guided AIF solutions focused on capital growth, portfolio diversification, and strategic investment planning — helping clients access alternative asset opportunities beyond traditional investments.",
    ],
    helpTitle: "How Our AIF Services Help",
    helpIntro: "We evaluate investment opportunities, market trends and diversification strategies to create customized AIF solutions for sustainable financial growth.",
    points: [
      "Diversified alternative investment strategies",
      "Long-term capital appreciation planning",
      "Professionally managed investment portfolios",
      "Strategic wealth diversification solutions",
      "Risk-balanced investment opportunities",
    ],
    secondTitle: "Strategic Investment & Portfolio Diversification",
    secondIntro: "We assist individuals and investors in:",
    secondPoints: ["Portfolio diversification and asset allocation", "Risk assessment and investment analysis", "Long-term capital appreciation strategies", "Financial planning and portfolio stability"],
    icon: "aif",
  },
  {
    slug: "insurance",
    title: "Insurance",
    short: "Comprehensive insurance planning to protect your family, health, and future — with peace of mind.",
    intro: [
      "Insurance planning plays a vital role in securing your family, health, income, and future financial stability. We provide personalized insurance solutions designed to protect individuals and families against life’s uncertainties.",
      "Our offerings include Life Insurance, Health Insurance, Term Plans, Retirement Planning, and Wealth Protection Solutions tailored to your needs — without the jargon or pressure.",
    ],
    helpTitle: "How Our Insurance Services Help",
    helpIntro: "We analyse your financial responsibilities, future goals and protection requirements to recommend suitable plans for complete financial security.",
    points: [
      "Personalized insurance planning solutions",
      "Family and health financial protection",
      "Long-term wealth and retirement security",
      "Risk management and financial stability",
      "Trusted guidance and policy support",
    ],
    secondTitle: "Financial Protection & Future Security",
    secondIntro: "Strong financial security begins with the right insurance and long-term protection strategy.",
    secondPoints: ["Comprehensive life and health insurance solutions", "Financial protection and risk management strategies", "Retirement and future security planning", "Wealth protection and family financial stability"],
    icon: "insurance",
  },
  {
    slug: "income-tax",
    title: "Income Tax",
    short: "Professional income tax consultancy for better tax planning and compliance.",
    intro: [
      "Managing taxes effectively is essential for financial growth, savings, and long-term wealth management. We provide professional income tax consultancy designed to help individuals, salaried professionals, business owners, and investors achieve better tax efficiency and compliance.",
      "Planning your taxes in advance helps you manage finances better, increase savings, and avoid unnecessary stress. Our guidance ensures accurate filing, proper documentation, and effective tax-saving opportunities.",
    ],
    helpTitle: "How We Help With Income Tax",
    helpIntro: "We analyse income, investments, expenses and financial goals to create customized tax strategies with timely compliance.",
    points: [
      "Tax return filing assistance",
      "Tax-saving investment guidance",
      "Capital gains planning",
      "Financial compliance support",
      "Personalized consultancy",
    ],
    secondTitle: "Tax Planning & Financial Strategy",
    secondIntro: "Integrating tax-saving strategies into your financial journey for better savings and long-term stability.",
    secondPoints: ["Tax planning & savings", "Financial compliance", "Investment tax strategy", "Wealth & retirement planning"],
    icon: "tax",
  },
];

export const audiences = [
  { title: "Retirement", text: "Stay worry-free to enjoy your post-retirement life. Retirement is a major life milestone — and we help you reach it with confidence." },
  { title: "Wealth", text: "Customized portfolios that align with your risk appetite and long-term financial aspirations." },
  { title: "Health", text: "Stay prepared for unexpected healthcare expenses with reliable health insurance and peace of mind during medical emergencies." },
  { title: "Education", text: "Plan your child’s education with smart investment solutions that help secure a brighter, financially stable future." },
  { title: "NRI", text: "Ensure your loved ones are financially secure even if you live abroad, with coverage for your entire lifetime." },
];

export const steps = [
  { n: "01", title: "Identify and define your goals", text: "Retirement, education, a home or wealth creation — we start with what matters to you." },
  { n: "02", title: "Create an achievable plan", text: "A personalized plan built around your goals, time horizon and cash flows." },
  { n: "03", title: "Analyze your risk appetite", text: "Investments that match how much risk you can and want to take." },
  { n: "04", title: "Execute the plan and invest", text: "Invest seamlessly and track progress with regular reviews." },
];

export const testimonials = [
  { quote: "Trusted KPS Prime Wealth for strategic investment planning and long-term financial growth solutions tailored to his financial goals and future security.", name: "Mr. Mukherjee", tag: "Investment Planning" },
  { quote: "Benefited from personalized wealth management and financial services focused on stability, savings, and smart investment planning.", name: "Mrs. Mukherjee", tag: "Wealth Management" },
  { quote: "Received expert guidance in financial planning, investment diversification, and wealth protection strategies for a secure financial future.", name: "Ms. Maheswari", tag: "Financial Planning" },
  { quote: "Appreciated the transparent and client-focused approach in managing investments, insurance planning, and financial growth opportunities.", name: "Mrs. Dutta", tag: "Transparency" },
  { quote: "Experienced personalized financial guidance with tailored wealth management strategies aligned with long-term aspirations and secure future planning.", name: "Mrs. Mathur", tag: "Personalised Guidance" },
  { quote: "Partnered with KPS Prime Wealth for professional financial services designed to create stability, security, and sustainable wealth growth.", name: "Dr. Bose", tag: "Long-term Growth" },
];

export const insights = [
  { slug: "building-wealth", title: "Building Wealth with Strategy & Trust", date: "May 25, 2026", img: "/images/wealth.png", excerpt: "From investment planning to long-term financial growth, our wealth management solutions help you make smarter financial decisions and create a secure future with confidence." },
  { slug: "protect-what-matters", title: "Protect What Matters Most Securely", date: "May 25, 2026", img: "/images/insurance.png", excerpt: "Comprehensive insurance solutions designed to safeguard your family, health, and financial future. Secure peace of mind with customized protection plans built around your needs." },
  { slug: "secure-investments", title: "Secure Investments. Stable Returns.", date: "May 25, 2026", img: "/images/tax.png", excerpt: "Protect your future with reliable bond investment opportunities designed to provide stability, security, and consistent returns. Ideal for smart investors seeking balanced financial growth." },
  { slug: "smart-investments", title: "Smart Investments for a Better Tomorrow", date: "May 25, 2026", img: "/images/hero.png", excerpt: "Grow your wealth confidently with professionally managed mutual fund solutions tailored to your financial goals. Start your investment journey with expert guidance and strategic planning for long-term success." },
];

export const faqs = [
  { q: "What financial services do you offer?", a: "We provide Mutual Funds, Bonds, PMS, AIF, Insurance Planning, and Income Tax Consultancy tailored to your financial goals." },
  { q: "How can KPS Prime Wealth help me grow my wealth?", a: "Our strategies focus on long-term wealth creation, risk management, and personalized investment planning." },
  { q: "Why should I choose KPS Prime Wealth?", a: "With over 20 years of financial expertise, we offer trusted services, transparent guidance, and client-focused solutions." },
  { q: "Do you provide personalized investment solutions?", a: "Yes. We create customized strategies based on your goals, investment horizon, and risk profile." },
  { q: "Can you help with insurance and tax planning?", a: "Absolutely. We offer comprehensive insurance solutions and income tax consultancy for better protection and compliance." },
  { q: "Who leads KPS Prime Wealth?", a: "KPS Prime Wealth is led by Krishna Prasad Singh, a seasoned banking and wealth management professional." },
];

export const disclaimer = "Mutual fund investments are subject to market risks, read all scheme related documents carefully.";

/**
 * Team members. Real names / photos are not available yet — replace each entry with the
 * actual person (add `name` and `photo`, e.g. "/images/team/xyz.jpg") before launch.
 */
export const team: { role: string; focus: string; name?: string; photo?: string }[] = [
  { role: "Senior Relationship Manager", focus: "Client onboarding & portfolio reviews" },
  { role: "Investment Analyst", focus: "Mutual funds, bonds & PMS research" },
  { role: "Insurance Advisor", focus: "Life, health & term protection" },
  { role: "Tax & Compliance Associate", focus: "Income tax filing & documentation" },
];
