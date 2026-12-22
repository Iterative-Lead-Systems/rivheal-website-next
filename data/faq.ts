// FAQ content for the /faq help center page.
// Answers may contain trusted, static HTML (lists, bold, links).

export type FaqAudience =
  "platform" | "subscriptions" | "patients" | "homecare" | "emr";

export type FaqIcon =
  | "Building2"
  | "HeartPulse"
  | "Home"
  | "Zap"
  | "ClipboardList"
  | "CreditCard"
  | "RefreshCw"
  | "Lock";

export interface FaqCategory {
  id: string;
  audience: FaqAudience;
  title: string;
  description: string;
  icon: FaqIcon;
}

export interface Faq {
  id: string;
  category: string;
  popular: boolean;
  question: string;
  answer: string;
}

export const audiences: { id: "all" | FaqAudience; label: string }[] = [
  { id: "all", label: "All Topics" },
  { id: "platform", label: "General Platform" },
  { id: "subscriptions", label: "Subscriptions & Billing" },
  { id: "patients", label: "For Patients" },
  { id: "homecare", label: "Home Care Services" },
  { id: "emr", label: "Hospital & EMR" },
];

export const popularTopics = [
  { label: "Home Care", term: "home care" },
  { label: "AI Features", term: "AI" },
  { label: "Cancel Subscription", term: "cancel" },
  { label: "Escrow & Refunds", term: "escrow" },
  { label: "Family Accounts", term: "family" },
];

export const categories: FaqCategory[] = [
  {
    id: "about-platform",
    audience: "platform",
    title: "About the RivHeal Platform",
    description:
      "How RivHeal connects patients, hospitals, clinics, and emergency care.",
    icon: "Building2",
  },
  {
    id: "patient-guide",
    audience: "patients",
    title: "Patient Guide & Family Health",
    description:
      "Booking appointments, live queue tracking, family accounts, care programs, and personal records.",
    icon: "HeartPulse",
  },
  {
    id: "home-care-services",
    audience: "homecare",
    title: "On-Demand Home Care",
    description:
      "Booking home visits, practitioner verification, escrow payments, safety, and emergency escalation.",
    icon: "Home",
  },
  {
    id: "ai-upcoming",
    audience: "platform",
    title: "AI Features & Smart Tools",
    description:
      "Multilingual AI health assistant, wait time prediction, dynamic pricing, and wearable device sync.",
    icon: "Zap",
  },
  {
    id: "emr-clinical",
    audience: "emr",
    title: "Hospital EMR & Clinical Workflows",
    description:
      "Patient records, dental charting, lab orders, wards, emergency routing, and staff roles.",
    icon: "ClipboardList",
  },
  {
    id: "billing-setup",
    audience: "platform",
    title: "Billing, HMO & Hospital Setup",
    description:
      "Payments, insurance claims, onboarding, and connecting hospital equipment.",
    icon: "CreditCard",
  },
  {
    id: "subscriptions",
    audience: "subscriptions",
    title: "Subscriptions & Cancellation",
    description:
      "How hospital subscriptions on the RivHeal Marketplace, auto renewal, and cancellations work.",
    icon: "RefreshCw",
  },
  {
    id: "security-support",
    audience: "platform",
    title: "Login, Security & User Support",
    description:
      "Authentication codes, data safety, offline behaviour, and getting help.",
    icon: "Lock",
  },
];

export const faqs: Faq[] = [
  // --- 1. ABOUT THE RIVHEAL PLATFORM ---
  {
    id: "what-is-rivheal",
    category: "about-platform",
    popular: true,
    question: "What is RivHeal?",
    answer: `RivHeal is a healthcare platform that connects patients, hospitals, clinics, home care practitioners, and emergency services. Patients use it to book visits, check wait times, and view their health records. Hospitals use it to run their daily operations, including Electronic Medical Record (EMR) tools.`,
  },
  {
    id: "who-can-use-rivheal",
    category: "about-platform",
    popular: false,
    question: "Who can use RivHeal?",
    answer: `Both patients and healthcare providers can use RivHeal. Patients have their own accounts to book appointments, check wait times, request home care, and view their health records. Hospitals and clinics use it for their doctors, nurses, pharmacists, lab and radiology staff, cashiers, and administrators.`,
  },
  {
    id: "facility-types",
    category: "about-platform",
    popular: false,
    question: "What types of healthcare facilities can use RivHeal?",
    answer: `RivHeal works for general and specialist hospitals, outpatient clinics, dental clinics, diagnostic centres, and hospital groups with multiple branches.`,
  },
  {
    id: "choose-features",
    category: "about-platform",
    popular: false,
    question: "Can a hospital choose which RivHeal features to use?",
    answer: `Yes. Hospitals can start with the tools they need today and add more features as they grow.`,
  },

  // --- 2. PATIENT GUIDE & FAMILY HEALTH ---
  {
    id: "patient-signup",
    category: "patient-guide",
    popular: false,
    question: "How do I get started as a patient?",
    answer: `You can sign up on RivHeal in a few minutes using your phone number and basic details. You do not need a credit card to create an account. If you are not comfortable using smartphones, a Patient Service Officer (PSO) at partner hospitals can also help book visits for you.`,
  },
  {
    id: "patient-book-appointment",
    category: "patient-guide",
    popular: false,
    question: "How do I book or reschedule an appointment?",
    answer: `Search for a hospital or clinic on RivHeal, see how many slots are open in each department, and pick a time. You will get reminders before your visit, and you can reschedule or cancel from your phone (with at least 24 hours notice).`,
  },
  {
    id: "patient-live-queue",
    category: "patient-guide",
    popular: true,
    question: "How does live queue tracking work?",
    answer: `Check in online or scan the hospital's QR code when you arrive to see your exact spot in line and estimated wait time. You can wait comfortably in your car, a nearby cafe, or at home, and RivHeal sends alerts when you are 15 minutes and 5 minutes away from being called.`,
  },
  {
    id: "patient-records",
    category: "patient-guide",
    popular: false,
    question:
      "Can I view and share my medical records across different hospitals?",
    answer: `Yes. Your lab results, prescriptions, imaging, and visit history stay in your RivHeal vault. You can export records as a PDF or generate a temporary 24-hour one-time code (OTP) to share specific records with a doctor at any partner hospital.`,
  },
  {
    id: "patient-privacy",
    category: "patient-guide",
    popular: false,
    question: "Who controls my medical records?",
    answer: `You do. Your health records stay private, are protected with individual encryption keys, and are only shared with care providers when you grant access or book an active visit.`,
  },
  {
    id: "patient-family-management",
    category: "patient-guide",
    popular: false,
    question:
      "Can I manage health records and appointments for my children or aging parents?",
    answer: `Yes. You can link up to 5 family members (such as children, a spouse, or elderly parents) under one dashboard to manage their appointments, medication reminders, and health budgets. You can also set up emergency access so pre-authorized family members can view your records if you are ever incapacitated.`,
  },
  {
    id: "patient-specialized-programs",
    category: "patient-guide",
    popular: false,
    question:
      "Does RivHeal have tools for pregnancy, baby vaccines, or chronic conditions?",
    answer: `Yes. RivHeal includes dedicated care trackers for:
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>Child Immunization:</strong> Automated reminders following the Nigerian immunization schedule (BCG, Polio, DPT, Measles, Yellow Fever).</li>
                    <li><strong>Pregnancy & Antenatal Care:</strong> Trimester guidance, antenatal visit reminders, and postnatal check-ins.</li>
                    <li><strong>Chronic Conditions & Medications:</strong> Dosage reminders, missed-dose alerts, refill notifications, and drug interaction checks for diabetes, hypertension, and asthma.</li>
                    <li><strong>Telemedicine:</strong> Secure video consultations for follow-ups and mental health therapy sessions.</li>
                </ul>`,
  },
  {
    id: "patient-symptom-checker",
    category: "patient-guide",
    popular: false,
    question: "What is the AI Symptom Checker feature?",
    answer: `Before visiting a hospital, you can enter your symptoms in RivHeal to get an idea of which department to visit and how urgent your situation might be. This is only a guide and does not replace a doctor's diagnosis.`,
  },
  {
    id: "patient-emergency",
    category: "patient-guide",
    popular: false,
    question: "How does RivHeal help in an emergency?",
    answer: `RivHeal's Emergency Referral Network tracks live emergency room bed availability, ICU capacity, oxygen, and on-call specialists across partner hospitals. During an emergency, it reserves a bed and routes ambulances to the nearest hospital that actually has space, preventing dangerous delays.`,
  },
  {
    id: "patient-emr-access",
    category: "patient-guide",
    popular: false,
    question: "Can patients use the RivHeal EMR?",
    answer: `No. The EMR is only for authorised hospital and clinic staff. Patients have their own separate access for booking appointments, checking wait times, requesting home care, and viewing personal health records.`,
  },

  // --- 3. ON-DEMAND HOME CARE ---
  {
    id: "homecare-services-offered",
    category: "home-care-services",
    popular: true,
    question: "What medical services can I book for a home visit?",
    answer: `You can request six main categories of care at home:
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>Nursing Care:</strong> Wound dressing, injections, IV drips, catheter care, and vital signs checks.</li>
                    <li><strong>Doctor Home Visits:</strong> General practitioner (GP) or specialist consultations at home with digital prescriptions.</li>
                    <li><strong>Lab Sample Collection:</strong> Home blood draws and sample collection, with results uploaded straight to your app within 24 hours.</li>
                    <li><strong>Physiotherapy:</strong> Post-surgery rehab, mobility training, and pain management.</li>
                    <li><strong>Diagnostic Services:</strong> Portable ECG, ultrasound, and blood pressure monitoring.</li>
                    <li><strong>Pharmacy Delivery:</strong> Prescription verification and doorstep medication delivery.</li>
                </ul>`,
  },
  {
    id: "homecare-how-booking-works",
    category: "home-care-services",
    popular: false,
    question: "How does booking a Home Care visit work?",
    answer: `You can either pick a service directly from the Home Care menu or describe your symptoms to the AI assistant so it recommends the right practitioner type. Confirm your address using the GPS pin, choose either ASAP (within 2 hours) or a scheduled date and time, and review the full price breakdown before confirming. RivHeal notifies verified practitioners within 5 km and shares your practitioner's photo, license badge, live GPS location, and estimated arrival time once accepted.`,
  },
  {
    id: "homecare-hours-surcharges",
    category: "home-care-services",
    popular: false,
    question: "What are Home Care operating hours, and are there extra fees?",
    answer: `Standard Home Care hours run from <strong>7:00 AM to 7:00 PM (Monday to Saturday)</strong>. After-hours requests (7:00 PM to 7:00 AM) carry a 30% surcharge, and Sunday or public holiday visits are available for urgent needs with a 50% surcharge. If your practitioner travels more than 3 km to reach you, a small per-kilometre distance fee applies. All fees are calculated and displayed upfront before you pay.`,
  },
  {
    id: "homecare-practitioner-vetting",
    category: "home-care-services",
    popular: false,
    question:
      "How does RivHeal verify Home Care practitioners and keep visits safe?",
    answer: `Every practitioner goes through strict vetting before taking a visit:
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li>Active license verification with regulatory councils (MDCN, NMCN, or PCN).</li>
                    <li>Government ID verification, reference checks, and police background screening.</li>
                    <li>Mandatory clinical, safety, and hygiene training plus a supervised 10-job trial period.</li>
                </ul>
                <p class="mt-2">During the visit, your practitioner shows their digital ID badge matching the photo in your app, GPS tracking stays active, phone calls mask personal numbers, and both you and the practitioner have an in-app Emergency button.</p>`,
  },
  {
    id: "homecare-escrow-refunds",
    category: "home-care-services",
    popular: true,
    question: "How do Home Care escrow payments and refunds work?",
    answer: `When you book a visit, your payment is held safely in <strong>escrow</strong> and is not released to the practitioner until you tap <strong>Confirm & Rate</strong> after the visit finishes. If you do not confirm or report an issue within 24 hours, funds release automatically. If a practitioner fails to show up, forgets required equipment, or you cancel before they arrive, you receive a full refund.`,
  },
  {
    id: "homecare-emergency-escalation",
    category: "home-care-services",
    popular: false,
    question: "What happens if my condition gets worse during a home visit?",
    answer: `If a practitioner detects an urgent red flag (such as severe chest pain, breathing trouble, or uncontrolled bleeding), they stabilize you immediately and press the in-app Emergency button. Our Emergency Coordinator locates the nearest partner hospital with an open ER bed, dispatches an ambulance using your live GPS pin, and shares your medical summary with the receiving hospital team before you arrive.`,
  },
  {
    id: "homecare-join-practitioner",
    category: "home-care-services",
    popular: false,
    question:
      "How can licensed doctors, nurses, or lab techs join as Home Care practitioners?",
    answer: `Licensed practitioners can apply through the RivHeal app or website by uploading their practicing license (MDCN, NMCN, or PCN), government ID, proof of address, CV, and two professional references. Once verified and trained, practitioners choose their own hours, accept nearby jobs, and earn 80% of every service fee with weekly bank payouts.`,
  },

  // --- 4. AI FEATURES & SMART TOOLS ---
  {
    id: "ai-features-overview",
    category: "ai-upcoming",
    popular: true,
    question: "What AI features does RivHeal offer?",
    answer: `RivHeal uses AI across both patient care and hospital operations:
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>24/7 AI Health Assistant:</strong> Checks your symptoms in plain language, tells you how urgent your care is, and points you to the right hospital department or Home Care specialist.</li>
                    <li><strong>AI Wait Time & Queue Prediction:</strong> Estimates how long before a doctor sees you based on live queue length, time of day, and consultation averages so you can wait from home or your car.</li>
                    <li><strong>Smart Hospital Operations:</strong> Helps hospitals predict missed appointments, spot ER patient surges ahead of time, and flag duplicate or unusual insurance claims.</li>
                </ul>`,
  },
  {
    id: "ai-local-languages-voice",
    category: "ai-upcoming",
    popular: false,
    question:
      "Does the AI Health Assistant understand Nigerian languages and voice input?",
    answer: `Yes. Alongside English, RivHeal's AI Health Assistant supports <strong>Nigerian Pidgin, Yoruba, Igbo, and Hausa</strong>, including voice recognition tuned for Nigerian accents so users who prefer speaking over typing can get guidance easily.`,
  },
  {
    id: "smart-tools-ecosystem",
    category: "ai-upcoming",
    popular: false,
    question: "What other smart tools are available on RivHeal?",
    answer: `RivHeal includes several connected tools to make care easier and more affordable:
                <ul class="list-disc pl-5 mt-2 space-y-1">
                    <li><strong>Wearable Device Sync:</strong> Connect smartwatches, blood pressure cuffs, and glucometers to track chronic conditions and alert doctors if readings spike.</li>
                    <li><strong>Dynamic Off-Peak Discounts:</strong> Get AI-driven discounts of 10% to 40% when you book hospital appointments during quieter off-peak hours.</li>
                    <li><strong>Health Insurance Marketplace:</strong> Compare HMO plans side by side and track claims in real time.</li>
                    <li><strong>Partner Pharmacy Delivery:</strong> Order prescriptions directly for 2-hour delivery through partner pharmacies like Pharmarun and MedPlus.</li>
                </ul>`,
  },

  // --- 5. HOSPITAL EMR & CLINICAL WORKFLOWS ---
  {
    id: "is-rivheal-only-emr",
    category: "emr-clinical",
    popular: false,
    question: "Is RivHeal only an EMR?",
    answer: `No. RivHeal is a full healthcare platform, and the EMR is one part of it. Alongside digital medical records, RivHeal handles patient bookings, live queue tracking, hospital billing, inventory, analytics, on-demand home care, and emergency bed routing.`,
  },
  {
    id: "who-uses-emr",
    category: "emr-clinical",
    popular: false,
    question: "Who can use the RivHeal EMR?",
    answer: `Only authorised hospital and clinic staff can use the EMR. This includes doctors, nurses, pharmacists, lab staff, radiology staff, cashiers, and hospital administrators. Patients cannot access it.`,
  },
  {
    id: "multi-branch",
    category: "emr-clinical",
    popular: false,
    question: "Can the EMR support multiple hospital branches?",
    answer: `Yes. RivHeal supports multiple branches and departments under one organisation. Each staff member's access is tied to their assigned hospital, branch, department, and role.`,
  },
  {
    id: "role-permissions",
    category: "emr-clinical",
    popular: false,
    question: "Can different staff members have different levels of access?",
    answer: `Yes. Administrators decide what each staff member can see and do, so everyone only sees the tools and patient records needed for their job.`,
  },
  {
    id: "staff-roles-breakdown",
    category: "emr-clinical",
    popular: false,
    question: "What can different hospital staff roles do on the EMR?",
    answer: `<ul class="list-disc pl-5 space-y-1.5">
                    <li><strong>Doctors & Specialists:</strong> View daily patient queues, read past records, write consultation notes, send e-prescriptions, send digital referral letters, and order or review labs and scans.</li>
                    <li><strong>Nurses:</strong> Handle triage, record vital signs, update care notes, track medication schedules, and monitor ward patients.</li>
                    <li><strong>Front Desk & Reception:</strong> Register patients, check insurance, manage appointments, and collect initial payments.</li>
                    <li><strong>Pharmacists:</strong> Receive e-prescriptions, dispense drugs, check interactions, and track pharmacy stock.</li>
                    <li><strong>Lab & Radiology Staff:</strong> Receive test and scan orders, update progress, and upload final reports.</li>
                    <li><strong>Cashiers & Billing:</strong> Generate itemized bills, apply HMO coverage, record payments, and balance daily collections.</li>
                    <li><strong>Hospital Administrators:</strong> Manage staff accounts and permissions, review performance reports, and track supplies across branches.</li>
                </ul>`,
  },
  {
    id: "dental-module",
    category: "emr-clinical",
    popular: false,
    question: "Does RivHeal support dental clinics?",
    answer: `Yes. RivHeal includes a dental module where dentists can chart and track teeth and treatments using both <strong>FDI</strong> and <strong>Universal</strong> numbering systems inside the patient's record.`,
  },
  {
    id: "lab-radiology",
    category: "emr-clinical",
    popular: false,
    question: "How do lab and radiology orders work?",
    answer: `Doctors can order lab tests or scans directly from the patient's record. The order goes to the lab or radiology team, and once they upload the results, the report shows up in the patient's file.`,
  },
  {
    id: "inpatient-wards",
    category: "emr-clinical",
    popular: false,
    question: "Does RivHeal support inpatient and ward care?",
    answer: `Yes. Hospitals can handle patient admissions, live bed occupancy across ER, ICU, and general wards, daily ward rounds, nursing notes, and discharge summaries.`,
  },
  {
    id: "clinic-resources",
    category: "emr-clinical",
    popular: false,
    question:
      "Can RivHeal manage physical clinic spaces, oxygen, and blood bank stock?",
    answer: `Yes. Hospitals can assign and track spaces like outpatient chairs and clinic rooms so they are never booked twice, while also tracking blood bank levels, oxygen cylinder counts, and equipment maintenance schedules with low-stock alerts.`,
  },
  {
    id: "audit-logs",
    category: "emr-clinical",
    popular: false,
    question: "Can RivHeal track who performed an action?",
    answer: `Yes. Important actions are saved in immutable activity logs (audit logs), allowing authorised administrators to see who made changes and when.`,
  },
  {
    id: "remove-staff-access",
    category: "emr-clinical",
    popular: false,
    question: "Can a staff member’s access be removed?",
    answer: `Yes. Administrators can deactivate an account or change permissions anytime a staff member leaves or switches roles.`,
  },
  {
    id: "inventory-analytics",
    category: "emr-clinical",
    popular: false,
    question:
      "Can RivHeal track hospital supplies and show leadership analytics?",
    answer: `Yes. Aside from pharmacy medications, hospitals can track general medical supplies, lab materials, PPE, stock levels, and expiry dates. Hospital leaders also get live dashboards showing patient numbers, wait times, bed occupancy, department performance, and revenue across branches.`,
  },

  // --- 6. BILLING, HMO & HOSPITAL SETUP ---
  {
    id: "hospital-billing",
    category: "billing-setup",
    popular: false,
    question: "Does RivHeal handle hospital billing and payments?",
    answer: `Yes. Hospitals can create itemized bills before payment for consultations, lab tests, procedures, and medications so there are no surprise charges. Patients can pay via in-app wallet, debit/credit card, bank transfer, or USSD, and receive digital QR receipts.`,
  },
  {
    id: "insurance-hmo",
    category: "billing-setup",
    popular: false,
    question: "Does RivHeal support health insurance and HMOs?",
    answer: `Yes. Staff can check a patient's insurance or HMO coverage in real time, calculate co-payments, split bills between the patient and the insurer, and track claims.`,
  },
  {
    id: "financial-reports",
    category: "billing-setup",
    popular: false,
    question: "Can hospitals view financial reports on RivHeal?",
    answer: `Yes. Finance teams and administrators can check daily collections, department earnings, payment method breakdowns, and HMO reimbursement timelines whenever they need to.`,
  },
  {
    id: "hospital-setup",
    category: "billing-setup",
    popular: false,
    question: "How is RivHeal set up for hospitals?",
    answer: `Our onboarding team works with your hospital administrators to set up your branches, staff accounts, and daily workflows. We also help move over existing data and train your staff before you go live.`,
  },
  {
    id: "third-party-tools",
    category: "billing-setup",
    popular: false,
    question: "Can RivHeal connect with other tools or medical equipment?",
    answer: `Yes. Where supported, RivHeal connects with tools your hospital already uses, including payment gateways (Paystack, Flutterwave, Interswitch), accounting software, health insurance platforms, and modern lab equipment for direct result uploads.`,
  },
  {
    id: "get-started-hospital",
    category: "billing-setup",
    popular: false,
    question: "How can a hospital or clinic get started with RivHeal?",
    answer: `Book a demo through <a href="https://www.rivheal.com/" target="_blank" class="text-primary underline font-medium">rivheal.com</a> or email <strong>info@rivheal.com</strong>. Our team will walk through your needs and plan your setup.`,
  },

  // --- 7. SUBSCRIPTIONS & CANCELLATION ---
  {
    id: "is-emr-subscription-based",
    category: "subscriptions",
    popular: true,
    question: "Is the EMR subscription based?",
    answer: `Yes. The RivHeal EMR is subscription based, and hospitals can subscribe to and manage their plans directly through the <strong>RivHeal Marketplace</strong>.`,
  },
  {
    id: "can-hospital-cancel",
    category: "subscriptions",
    popular: true,
    question: "Can a hospital cancel their subscription?",
    answer: `Yes. Authorised Hospital Super Admins can cancel their facility's subscription at any time from the <strong>RivHeal Marketplace</strong>.
                <p class="mt-2">Cancelling turns off <strong>auto renewal</strong> so you will not be billed again when your current billing cycle ends. Your hospital keeps full access until the end of your already paid period, after which the subscription closes.</p>`,
  },
  {
    id: "patient-plans-pricing",
    category: "subscriptions",
    popular: false,
    question: "Is RivHeal free for patients, or are there paid plans?",
    answer: `Core features for patients are free, including registration, appointment booking, digital medical records access, and the AI health assistant. RivHeal also offers optional paid plans for families managing up to 5 members, monthly telemedicine video consultations, priority queue placement, and wearable device syncing. Home care visits are billed transparently per service.`,
  },

  // --- 8. LOGIN, SECURITY & USER SUPPORT ---
  {
    id: "auth-code-why",
    category: "security-support",
    popular: true,
    question: "Why am I asked for an authentication code when logging in?",
    answer: `RivHeal asks for an authentication code along with your login details to keep your account and health information protected. If you do not get the code or it does not work, request a new one. If that still fails, hospital staff should contact their hospital administrator, and patients should contact RivHeal support.`,
  },
  {
    id: "cannot-login",
    category: "security-support",
    popular: false,
    question: "What should I do if I cannot log in?",
    answer: `Check that your login details and authentication code are correct, and make sure the code has not expired. If you are hospital staff and still cannot log in, contact your hospital administrator. If you are a patient, contact RivHeal support.`,
  },
  {
    id: "cannot-see-feature",
    category: "security-support",
    popular: false,
    question: "What should I do if I cannot see or use a feature?",
    answer: `Your account may not have permission for that feature. Hospital staff should check with their hospital administrator to confirm their access level.`,
  },
  {
    id: "who-to-contact",
    category: "security-support",
    popular: false,
    question: "Who should I contact when I run into a problem?",
    answer: `<ul class="list-disc pl-5 space-y-1.5">
                    <li><strong>Hospital staff:</strong> Contact your hospital administrator and share details of the issue, such as the screen or workflow affected. Your administrator can pass it to the RivHeal support team if needed.</li>
                    <li><strong>Patients:</strong> Reach out to RivHeal support through the app or email <strong>info@rivheal.com</strong>.</li>
                </ul>`,
  },
  {
    id: "data-safety",
    category: "security-support",
    popular: false,
    question: "Is my data safe on RivHeal?",
    answer: `Yes. RivHeal is NDPR compliant with primary data storage hosted in Nigeria. All records are encrypted in transit and at rest, patients can use biometric login (Face ID or fingerprint), and you can check an access log in your app showing exactly who viewed your records and when.`,
  },
  {
    id: "internet-down",
    category: "security-support",
    popular: false,
    question: "What happens if the internet goes down?",
    answer: `Patients can still view their saved medical records, upcoming appointments, and medication schedules offline in the mobile app. For hospitals, critical workflows are built to handle temporary outages and sync back up once your connection returns.`,
  },
  {
    id: "backups-recovery",
    category: "security-support",
    popular: false,
    question: "How is data backed up and recovered if something goes wrong?",
    answer: `RivHeal runs automated daily backups stored in separate secure locations. If a major outage happens, our disaster recovery process restores your data within hours so your team can get back to work.`,
  },
];
