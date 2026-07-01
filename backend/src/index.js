require("dotenv").config();
const express = require("express");
const cors = require("cors");
const nodemailer = require("nodemailer");
const axios = require("axios");
const fs = require("fs");
const path = require("path");

const app = express();
app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:3000" }));
app.use(express.json());

// ─── Data file paths ───────────────────────────────────────────────
const DATA_DIR = path.join(__dirname, "../data");
if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });

const CONTENT_FILE = path.join(DATA_DIR, "content.json");
const SERVICES_FILE = path.join(DATA_DIR, "services.json");

// Load initial data if files don't exist
if (!fs.existsSync(CONTENT_FILE)) {
  const defaultContent = {
    companyName: "TaxBridge Advisors",
    tagline: "Your Trusted Partner for Legal & Tax Advisory Services",
    heroTitle: "Expert Legal & Tax Advisory",
    heroSubtitle: "Simplifying Compliance, Empowering Growth",
    aboutTitle: "Welcome to TaxBridge Advisors",
    aboutText: "TaxBridge Advisors positions itself as a strategic partner rather than just a service provider. We aim to become a valued part of our clients' success stories. Our experienced team brings strong cross-industry expertise and provides comprehensive support for company incorporation, business setup, tax planning, litigation support, auditing, GST compliance, income tax filings, ROC filings, and regulatory compliance.",
    aboutText2: "As a leading Tax Advisory Firm, we understand that today's fast-paced and compliance-driven business environment requires clear, professional guidance. Whether you are looking for simple tax support or strategic advice, our team helps you navigate complex laws, finances, and governance requirements.",
    phone: "+91 98765 43210",
    email: "info@tattvaadvisors.com",
    address: "123, Business Tower, Sector 18, Gurugram, Haryana - 122001",
    founderName: "Advocate Rajesh Kumar",
    founderQualification: "B.Com, LLB, LLM",
    founderBio: "Founder and visionary leader with more than 20 years of experience in corporate law, tax disputes, and business registrations. Has won complex cases for clients across many different industries.",
    stats: [
      { label: "Happy Clients Across Sectors", value: "500+" },
      { label: "Experts Delivering Excellence", value: "20+" },
      { label: "Industries Navigated Successfully", value: "15+" },
      { label: "Years of Experience", value: "20+" }
    ],
    whyUs: [
      { title: "Business Launch Partner", icon: "🚀" },
      { title: "Simplified GST Compliance", icon: "📊" },
      { title: "Defenders Against Tax Challenges", icon: "🛡️" },
      { title: "Corporate Compliance Without Complications", icon: "✅" },
      { title: "Your Partner in Growth", icon: "📈" },
      { title: "Assured Financial Integrity", icon: "💼" }
    ],
    testimonials: [
      { name: "Amit Sharma", text: "TaxBridge Advisors has handled many legal matters for us over the years and has always achieved the outcome we were looking for. Highly recommended." },
      { name: "Priya Mehta", text: "The auditing services are impeccable. Their attention to detail and thoroughness have earned our complete trust." },
      { name: "Rohit Gupta, Director", text: "Their team is dedicated to achieving the best possible outcomes. Strategic advice and legal acumen have been invaluable." }
    ],
    careerText: "Join our team of dedicated professionals. We are always looking for talented individuals who are passionate about delivering excellence in legal and tax advisory services.",
    careerOpenings: [
      { title: "Chartered Accountant", type: "Full Time", location: "Gurugram", description: "3+ years experience in taxation and audit. CA qualified." },
      { title: "Company Secretary", type: "Full Time", location: "Gurugram", description: "CS qualified with experience in corporate compliances and ROC filings." },
      { title: "Tax Associate", type: "Full Time", location: "Gurugram", description: "1-3 years experience in income tax return filing and GST compliance." },
      { title: "Legal Associate", type: "Full Time", location: "Gurugram", description: "LLB with 1-2 years experience in corporate and tax litigation." }
    ],
    socialLinks: {
      linkedin: "https://linkedin.com",
      twitter: "https://twitter.com",
      facebook: "https://facebook.com",
      instagram: "https://instagram.com"
    }
  };
  fs.writeFileSync(CONTENT_FILE, JSON.stringify(defaultContent, null, 2));
}

if (!fs.existsSync(SERVICES_FILE)) {
  const defaultServices = [
    {
      id: "domestic-global-tax",
      category: "Domestic & Global Tax",
      icon: "🌐",
      items: [
        "Taxation Overview",
        "Non-Resident Taxation",
        "Tax Treaty Advisory",
        "Expatriate Taxation & Advisory",
        "Filing of Form 15CA-CB",
        "Residential Status Determination",
        "Tax Residency Certificate"
      ]
    },
    {
      id: "income-tax",
      category: "Income Tax Compliances",
      icon: "📋",
      items: [
        "Income Tax Compliance",
        "Corporate Taxation",
        "Income Tax Return Filing",
        "E-Proceeding of Income Tax",
        "Lower Tax Deduction Certificate",
        "80G and 12AB Registration"
      ]
    },
    {
      id: "corporate-compliances",
      category: "Corporate Compliances",
      icon: "🏢",
      items: [
        "Company Registration",
        "Company Annual Compliances",
        "LLP Registration",
        "LLP Annual Filings",
        "FC-GPR & RBI Compliances",
        "Foreign Company Registration in India",
        "Company Strike Off & LLP Closure"
      ]
    },
    {
      id: "gst",
      category: "Goods & Service Tax",
      icon: "📑",
      items: [
        "GST Overview",
        "GST Consultancy Services",
        "GST Audit",
        "GST Compliance Services",
        "GST Refunds",
        "GST Return Filings"
      ]
    },
    {
      id: "transfer-pricing",
      category: "Transfer Pricing",
      icon: "⚖️",
      items: [
        "Transfer Pricing Overview",
        "TP Audit & Compliance",
        "TP Study Report"
      ]
    },
    {
      id: "audit-assurance",
      category: "Audit & Assurance",
      icon: "🔍",
      items: [
        "Audit & Assurance Overview",
        "Tax Audit",
        "Statutory Audit",
        "Certification & Attestation Services"
      ]
    },
    {
      id: "accounting-payroll",
      category: "Accounting and Payroll",
      icon: "💰",
      items: [
        "Accounting Services",
        "Accounts Outsourcing",
        "Payroll Management"
      ]
    },
    {
      id: "litigation",
      category: "Litigation Services",
      icon: "⚖️",
      items: [
        "Income Tax Litigation Services",
        "GST Litigation Services",
        "RoC Litigation Services",
        "IPR Litigation"
      ]
    },
    {
      id: "loan-fund",
      category: "Syndication of Loan & Fund Raising",
      icon: "🏦",
      items: [
        "Overview Advisory",
        "Loan Syndication",
        "Fund Raising Services",
        "Due Diligence & Compliance",
        "Post Fund Raising Support"
      ]
    },
    {
      id: "miscellaneous",
      category: "Miscellaneous",
      icon: "📌",
      items: [
        "Partnership Firm Registration",
        "Trademark Registration",
        "MSME Registration",
        "Trust / Society (NGO Registration)",
        "Niti Aayog Registration"
      ]
    }
  ];
  fs.writeFileSync(SERVICES_FILE, JSON.stringify(defaultServices, null, 2));
}

// ─── Helpers ───────────────────────────────────────────────────────
const readJSON = (file) => JSON.parse(fs.readFileSync(file, "utf-8"));
const writeJSON = (file, data) => fs.writeFileSync(file, JSON.stringify(data, null, 2));

// ─── Auth Middleware ───────────────────────────────────────────────
function adminAuth(req, res, next) {
  const auth = req.headers["x-admin-auth"];
  const expected = Buffer.from(
    `${process.env.ADMIN_USERNAME || "admin"}:${process.env.ADMIN_PASSWORD || "admin123"}`
  ).toString("base64");
  if (auth === expected) return next();
  res.status(401).json({ error: "Unauthorized" });
}

// ─── Public Routes ─────────────────────────────────────────────────
app.get("/api/content", (req, res) => res.json(readJSON(CONTENT_FILE)));
app.get("/api/services", (req, res) => res.json(readJSON(SERVICES_FILE)));

// ─── Admin Routes ──────────────────────────────────────────────────
app.put("/api/content", adminAuth, (req, res) => {
  writeJSON(CONTENT_FILE, req.body);
  res.json({ success: true });
});

app.put("/api/services", adminAuth, (req, res) => {
  writeJSON(SERVICES_FILE, req.body);
  res.json({ success: true });
});

// ─── Enquiry Form ──────────────────────────────────────────────────
app.post("/api/enquiry", async (req, res) => {
  const { name, email, mobile, subject, message } = req.body;

  if (!name || !email || !mobile || !subject || !message) {
    return res.status(400).json({ error: "All fields are required" });
  }

  const errors = [];

  // 1. Send Email
  try {
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
      }
    });

    await transporter.sendMail({
      from: `"Website Enquiry" <${process.env.EMAIL_USER}>`,
      replyTo: `"${name}" <${email}>`,
      to: process.env.RECEIVER_EMAIL,
      subject: `New Enquiry: ${subject}`,
      html: `
        <div style="font-family: Georgia, serif; max-width: 600px; margin: 0 auto; border: 1px solid #c8a96e; border-radius: 4px; overflow: hidden;">
          <div style="background: #1a2332; padding: 24px; text-align: center;">
            <h2 style="color: #c8a96e; margin: 0; letter-spacing: 2px;">NEW ENQUIRY RECEIVED</h2>
          </div>
          <div style="padding: 32px; background: #fff;">
            <table style="width: 100%; border-collapse: collapse;">
              <tr><td style="padding: 10px 0; color: #666; width: 120px; font-size: 14px;">Name</td><td style="padding: 10px 0; font-weight: bold; color: #1a2332;">${name}</td></tr>
              <tr style="border-top: 1px solid #f0f0f0;"><td style="padding: 10px 0; color: #666; font-size: 14px;">Email</td><td style="padding: 10px 0; color: #1a2332;"><a href="mailto:${email}" style="color: #c8a96e; text-decoration: none;">${email}</a></td></tr>
              <tr style="border-top: 1px solid #f0f0f0;"><td style="padding: 10px 0; color: #666; font-size: 14px;">Mobile</td><td style="padding: 10px 0; color: #1a2332;">${mobile}</td></tr>
              <tr style="border-top: 1px solid #f0f0f0;"><td style="padding: 10px 0; color: #666; font-size: 14px;">Subject</td><td style="padding: 10px 0; color: #1a2332;">${subject}</td></tr>
              <tr style="border-top: 1px solid #f0f0f0;"><td style="padding: 10px 0; color: #666; font-size: 14px; vertical-align: top;">Message</td><td style="padding: 10px 0; color: #1a2332;">${message}</td></tr>
            </table>
          </div>
          <div style="background: #f8f4ee; padding: 16px; text-align: center; font-size: 12px; color: #999;">
            Sent from your website enquiry form
          </div>
        </div>
      `
    });
  } catch (err) {
    console.error("Email error:", err.message);
    errors.push("email");
  }

  // 2. Send WhatsApp via CallMeBot
  try {
    const text = encodeURIComponent(
      `📩 New Enquiry!\n\nName: ${name}\nEmail: ${email}\nMobile: ${mobile}\nSubject: ${subject}\nMessage: ${message}`
    );
    await axios.get(
      `https://api.callmebot.com/whatsapp.php?phone=${process.env.WHATSAPP_PHONE}&text=${text}&apikey=${process.env.WHATSAPP_APIKEY}`
    );
  } catch (err) {
    console.error("WhatsApp error:", err.message);
    errors.push("whatsapp");
  }

  if (errors.length === 2) {
    return res.status(500).json({ error: "Failed to send notifications" });
  }

  res.json({
    success: true,
    message: "Enquiry submitted successfully",
    notified: {
      email: !errors.includes("email"),
      whatsapp: !errors.includes("whatsapp")
    }
  });
});

// ─── Admin Login ───────────────────────────────────────────────────
app.post("/api/admin/login", (req, res) => {
  const { username, password } = req.body;
  if (
    username === (process.env.ADMIN_USERNAME || "admin") &&
    password === (process.env.ADMIN_PASSWORD || "admin123")
  ) {
    const token = Buffer.from(`${username}:${password}`).toString("base64");
    res.json({ success: true, token });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
