import { db, schemesTable } from "@workspace/db";

const schemes = [
  {
    name: "PMEGP (Prime Minister's Employment Generation Programme)",
    description: "Credit-linked subsidy for setting up new micro-enterprises, covering manufacturing and service sectors.",
    category: "Subsidy",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: 50,
    benefitAmount: "Up to ₹25 lakh (manufacturing) / ₹10 lakh (service)",
    applicationLink: "https://www.kviconline.gov.in/pmegpeportal/",
    issuingBody: "Ministry of MSME",
  },
  {
    name: "CGTMSE (Credit Guarantee Fund Trust for Micro and Small Enterprises)",
    description: "Collateral-free credit guarantee cover for loans to micro and small enterprises.",
    category: "Loan",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "Guarantee cover up to ₹5 crore",
    applicationLink: "https://www.cgtmse.in/",
    issuingBody: "Ministry of MSME / SIDBI",
  },
  {
    name: "MUDRA Loan Scheme",
    description: "Collateral-free loans up to ₹10 lakh under Shishu, Kishor, and Tarun categories for micro businesses.",
    category: "Loan",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: 20,
    benefitAmount: "Up to ₹10 lakh",
    applicationLink: "https://www.mudra.org.in/",
    issuingBody: "MUDRA / NBFCs & Banks",
  },
  {
    name: "GST Composition Scheme",
    description: "Simplified quarterly tax filing at a lower fixed rate for small businesses with turnover under ₹1.5 crore.",
    category: "Tax Benefit",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: "1.5 crore",
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "Reduced tax rate (1-6%) with quarterly filing",
    applicationLink: "https://www.gst.gov.in/",
    issuingBody: "GST Council",
  },
  {
    name: "Stand-Up India Scheme",
    description: "Bank loans for greenfield enterprises set up by SC/ST and women entrepreneurs.",
    category: "Loan",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "₹10 lakh to ₹1 crore",
    applicationLink: "https://www.standupmitra.in/",
    issuingBody: "Department of Financial Services",
  },
  {
    name: "ZED Certification Scheme",
    description: "Subsidized certification helping MSMEs adopt Zero Defect manufacturing and improve quality standards.",
    category: "Training",
    eligibilityIndustry: "Manufacturing",
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "Up to 80% subsidy on certification cost",
    applicationLink: "https://zed.org.in/",
    issuingBody: "Ministry of MSME",
  },
  {
    name: "Udyam Registration Support",
    description: "Free registration providing recognition and access to government scheme benefits for MSMEs.",
    category: "Subsidy",
    eligibilityIndustry: null,
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "Free registration + priority sector lending access",
    applicationLink: "https://udyamregistration.gov.in/",
    issuingBody: "Ministry of MSME",
  },
  {
    name: "Technology Upgradation Fund Scheme (TUFS)",
    description: "Capital subsidy for technology modernization in the textile and apparel sector.",
    category: "Subsidy",
    eligibilityIndustry: "Textile",
    eligibilityTurnoverMax: null,
    eligibilityState: null,
    eligibilityEmployeeMax: null,
    benefitAmount: "Up to 15% capital subsidy",
    applicationLink: "https://texmin.nic.in/",
    issuingBody: "Ministry of Textiles",
  },
];

async function seed() {
  const existing = await db.select().from(schemesTable);
  if (existing.length > 0) {
    console.log(`Schemes table already has ${existing.length} rows, skipping seed.`);
    return;
  }
  await db.insert(schemesTable).values(schemes);
  console.log(`Seeded ${schemes.length} government schemes.`);
}

seed()
  .then(() => process.exit(0))
  .catch((err) => {
    console.error(err);
    process.exit(1);
  });
