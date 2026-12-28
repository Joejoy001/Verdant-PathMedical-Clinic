export interface Service {
  id: string;
  serviceId: string;
  title: string;
  description: string;
}

export interface Provider {
  id: string;
  providerId: string;
  name: string;
  specialty: string;
  headshotUrl: string;
  quote: string;
}

export interface Faq {
  id: string;
  faqId: string;
  question: string;
  answer: string;
}

export const SERVICES: Service[] = [
  {
    id: "svc-01",
    serviceId: "SVC-01",
    title: "Primary Care",
    description:
      "Ongoing, personal medical care for everyday health, from first concerns to long-term follow-up.",
  },
  {
    id: "svc-02",
    serviceId: "SVC-02",
    title: "Family Medicine",
    description:
      "One trusted clinic for every generation, with care plans shaped around your household.",
  },
  {
    id: "svc-03",
    serviceId: "SVC-03",
    title: "Pediatrics",
    description:
      "Gentle, thorough care for babies, children and teens, with time for every question.",
  },
  {
    id: "svc-04",
    serviceId: "SVC-04",
    title: "Women's Health",
    description:
      "Attentive care through every stage, from preventive checks to hormonal health.",
  },
  {
    id: "svc-05",
    serviceId: "SVC-05",
    title: "Health Screenings",
    description:
      "Preventive checks and clear results explained in plain, calm language.",
  },
  {
    id: "svc-06",
    serviceId: "SVC-06",
    title: "Vaccinations",
    description:
      "Travel and seasonal vaccinations delivered by experienced nurses.",
  },
  {
    id: "svc-07",
    serviceId: "SVC-07",
    title: "Mental Wellbeing",
    description:
      "Confidential support for stress, sleep and mood, at a pace that feels right.",
  },
  {
    id: "svc-08",
    serviceId: "SVC-08",
    title: "Lab Diagnostics",
    description:
      "On-site blood work and testing with fast, carefully explained results.",
  },
];

export const PROVIDERS: Provider[] = [
  {
    id: "prv-01",
    providerId: "PRV-01",
    name: "Dr. Elin Sandberg",
    specialty: "Family Medicine",
    headshotUrl:
      "https://media.base44.com/images/public/6b2c0733075339dbd76a05d2/5f4f9b0e094dde90a946f203c604c943_generated_image.png",
    quote:
      "Good care begins with listening long enough to understand the whole person.",
  },
  {
    id: "prv-02",
    providerId: "PRV-02",
    name: "Dr. Anders Lindqvist",
    specialty: "Internal Medicine",
    headshotUrl:
      "https://media.base44.com/images/public/6b2c0733075339dbd76a05d2/5f8bb2741270947b68e7915e3680d401_generated_image.png",
    quote:
      "Clear answers and honest guidance are part of the treatment.",
  },
  {
    id: "prv-03",
    providerId: "PRV-03",
    name: "Maja Ekström, RN",
    specialty: "Pediatric Nursing",
    headshotUrl:
      "https://media.base44.com/images/public/6b2c0733075339dbd76a05d2/a5aed40a8334ac667a0f8b5707cd6673_generated_image.png",
    quote:
      "Children feel safe when the grown-ups around them feel calm.",
  },
];

export const FAQS: Faq[] = [
  {
    id: "faq-01",
    faqId: "FAQ-01",
    question: "Do I need a referral to book a visit?",
    answer:
      "No. You can request an appointment directly and our care team will confirm a time that suits you, usually within one business day.",
  },
  {
    id: "faq-02",
    faqId: "FAQ-02",
    question: "Which insurances do you work with?",
    answer:
      "We work with most major Swedish health insurances and region-funded care. Bring your insurance details and we will confirm your coverage before your visit.",
  },
  {
    id: "faq-03",
    faqId: "FAQ-03",
    question: "What should I bring to my first appointment?",
    answer:
      "Bring photo ID, your insurance or personnummer details, a list of any medications, and any previous test results you have.",
  },
  {
    id: "faq-04",
    faqId: "FAQ-04",
    question: "Can I get help in English?",
    answer:
      "Yes. Our clinicians consult in Swedish and English, and we can arrange interpretation for other languages on request.",
  },
  {
    id: "faq-05",
    faqId: "FAQ-05",
    question: "How long does a first visit take?",
    answer:
      "First visits are booked for 40 minutes so there is time to talk through your history, concerns and goals without rushing.",
  },
  {
    id: "faq-06",
    faqId: "FAQ-06",
    question: "Where are you located?",
    answer:
      "We are at Sveavägen 42 in central Stockholm, a short walk from Rådmansgatan metro station. The clinic is step-free.",
  },
];

export const CLINIC = {
  name: "Verdant Path Medical Clinic",
  phoneDisplay: "08-123 456 78",
  phoneHref: "tel:+46812345678",
  email: "care@verdantpath.se",
  addressLines: ["Sveavägen 42", "111 34 Stockholm, Sweden"],
  hours: ["Mon–Fri: 8am–6pm", "Saturday: 9am–1pm"],
};

export const INSURANCE_IMAGE =
  "https://media.base44.com/images/public/6a54c763af87edae537951d8/938b89d62_untitled_Gemini_3__Nano_Banana_Pro__2026-07-16_07-17-40.png";
export const CONTACT_IMAGE =
  "https://media.base44.com/images/public/6a54c763af87edae537951d8/6a2c50307_untitled_Gemini3NanoBananaPro_2026-07-15_11-17-02.png";
