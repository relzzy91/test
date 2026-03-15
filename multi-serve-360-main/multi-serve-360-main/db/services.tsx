import type React from "react";
import {
  FileText,
  Settings,
  Building2,
  Banknote,
  Megaphone,
  Globe,
} from "lucide-react";
interface Service {
  id: string;
  title: string;
  icon: React.ReactNode;
  shortDesc: string;
  fullDesc: string;
  sectionContent: string;
}

const services: Service[] = [
  {
    id: "utilities",
    title: "Utilities",
    icon: <FileText className="w-8 h-8" />,
    shortDesc: "Bill payments and recharges",
    fullDesc:
      "Access the most reliable utility services powered by government-authorized payment channels—instant mobile recharge, electricity & DTH bills, water payments, and educational fee settlements.",
    sectionContent: "Quick recharges, and bill payment with total security.",
  },
  {
    id: "software",
    title: "Software",
    icon: <Settings className="w-8 h-8" />,
    shortDesc: "GST software solutions",
    fullDesc:
      "Our suite of GST software streamlines your workflow: Automated invoicing tools to create and file GST-compliant returns, E-way bill printing with integrated IRN and QR codes, Lead generation powered by real-time GST defaulter search. Experience accounting automation, regulatory alerts, and seamless digital operations.",
    sectionContent:
      "Automate invoicing and GST filings, generate leads, and print compliant e-way bills—boosting accuracy and growth.",
  },
  {
    id: "government",
    title: "Government Services",
    icon: <Building2 className="w-8 h-8" />,
    shortDesc: "PAN, GST, Company registration",
    fullDesc:
      "Get access to India's essential government services: PAN card registration and corrections, G2C (Government to Citizen) schemes, E-Shram registrations, Company KYC, LLP, Private, OPC, partnership registrations, Company closure & other regulatory compliance processes. Government procedures made simple—timely, accurate, and fully guided.",
    sectionContent:
      "PAN cards, G2C services, E-Shram registration—trust our experts for all government application needs.",
  },
  {
    id: "insurance",
    title: "Financial Insurance",
    icon: <Banknote className="w-8 h-8" />,
    shortDesc: "Loans, credit cards, insurance",
    fullDesc:
      "Comprehensive financial and insurance solutions: Loans for business, personal, and startups, Credit card recommendations and approvals, Savings, current, and DMAT account setup, Wide range of insurance policies (life, health, asset). Get expert guidance for financial growth and secure coverage for you and your business family.",
    sectionContent:
      "Loans, credit cards, savings accounts, and all types of insurance—your financial safety starts here.",
  },
  {
    id: "marketing",
    title: "Marketing",
    icon: <Megaphone className="w-8 h-8" />,
    shortDesc: "Digital marketing & branding",
    fullDesc:
      "Full-spectrum marketing for business impact: Classified submissions and directory listing for off-page SEO, On-page SEO, Printing kit for banners, pamphlets, letterheads, and branded stationery, Event and festival poster design (business and political), Meta/Facebook/Google ads setup, social media strategy, and SEO optimization. Convert traffic to customers—creative campaigns, local ads, and full brand support.",
    sectionContent:
      "Powerful classified submission, digital ads, printing kits, and event posters to accelerate your visibility.",
  },
  {
    id: "web",
    title: "Web Services",
    icon: <Globe className="w-8 h-8" />,
    shortDesc: "Website design & hosting",
    fullDesc:
      "Elevate your online presence with: Secure SSL integration and website technical support, SEO-driven content writing and web optimization, Custom and e-commerce website design packages, Logo, visiting card, brochure, and pamphlet creation, Local online marketing and Google/Facebook ad solutions. Get a winning website and digital assets tailored to your business goals.",
    sectionContent:
      "Custom website packages, SSL, content writing, and graphic design—all your digital needs in one place.",
  },
];

export default services;
