export interface DiagnosticItem {
  id: string;
  name: string;
  clinic: 'pathology' | 'skin';
  category: string;
  fee: string;
  description: string;
  turnaround: string;
}

export interface EquipmentItem {
  id: string;
  title: string;
  group: 'Blood Analyzers' | 'Histopathology & Microscopy' | 'Sample Prep, Sterilization & Storage';
  feeRange?: string;
  description: string;
}

export const CLINIC_INFO = {
  entityName: 'Atharva Pathology Lab & Surya Skin and Laser Clinic',
  shortBrand: 'Atharva Pathology Lab & Surya Skin Clinic',
  phoneDisplay: '+91 94228 67266',
  phoneHref: 'tel:+919422867266',
  address: 'Saraswat Chowk, Avadhutwadi, Yavatmal - 445 001',
  pathologyLogo: `${import.meta.env.BASE_URL}assets/aistudio/logo_pathology_lab_a792b8af.jpg`,
  skinLogo: `${import.meta.env.BASE_URL}assets/aistudio/logo_skin_clinic_84e4295e.jpg`,
  doctors: {
    pathology: {
      clinicName: 'Atharva Pathology Lab',
      doctorName: 'Dr. Trupti Saraswat',
      qualifications: 'MBBS, DPB (Mumbai)',
      regNo: 'Regd. No. 2000/02/0938',
      focus: 'Haematology, Biochemistry, Serology, Histopathology, Hormones, Microbiology & Allergy Testing',
    },
    skin: {
      clinicName: 'Surya Skin and Laser Clinic',
      doctorName: 'Dr. Anand Saraswat',
      qualifications: 'MBBS, MD (Skin)',
      regNo: 'MD Dermatology & Venereology',
      focus:
        'General Dermatology, Hair & Nail Disorders, Medical Lasers, Cosmetic & Dermato-Surgical Care, Skin Allergy Tests & STD Counseling',
    },
  },
};

export const BLOOD_ANALYZERS: EquipmentItem[] = [
  {
    id: 'hematology',
    title: 'Hematology Analyzer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Counts blood cells and measures hemoglobin and hematocrit levels with automated precision.',
  },
  {
    id: 'biochemistry',
    title: 'Biochemistry Analyzer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Runs chemical tests on blood and urine, including glucose, liver, and kidney function panels.',
  },
  {
    id: 'immunoassay',
    title: 'Immunoassay / ELISA Analyzer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Detects hormones, antigens, antibodies, and infectious markers for endocrinology and serology.',
  },
  {
    id: 'coagulometer',
    title: 'Coagulometer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Tests how quickly blood clots to support pre-operative screening and bleeding evaluations.',
  },
  {
    id: 'esr',
    title: 'ESR Analyzer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Measures how fast red blood cells settle to check for systemic inflammation.',
  },
  {
    id: 'urine',
    title: 'Urine Analyzer',
    group: 'Blood Analyzers',
    feeRange: '₹50 – ₹300',
    description: 'Automates routine urine chemistry and microscopic sediment checks.',
  },
];

export const HISTOPATHOLOGY_ITEMS: EquipmentItem[] = [
  {
    id: 'microscopes',
    title: 'Multi-Head & Fluorescence Microscopes',
    group: 'Histopathology & Microscopy',
    feeRange: '₹500 – ₹5,000',
    description: 'Light, binocular, fluorescence, and multi-head microscopes used to examine cells, microorganisms, and stained tissue slides.',
  },
  {
    id: 'tissue-processor',
    title: 'Automated Tissue Processor',
    group: 'Histopathology & Microscopy',
    feeRange: '₹500 – ₹5,000',
    description: 'Prepares biopsy and surgical tissue samples by dehydrating, clearing, and infiltrating them with paraffin wax.',
  },
];

export const SAMPLE_PREP_STORAGE: EquipmentItem[] = [
  {
    id: 'centrifuge',
    title: 'High-Speed Centrifuge',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Spins samples at high speed to cleanly separate serum, plasma, or cellular components.',
  },
  {
    id: 'autoclave',
    title: 'Pressurized Autoclave',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Uses pressurized steam to sterilize reusable instruments and safely neutralize biohazardous waste.',
  },
  {
    id: 'incubator',
    title: 'Incubator & Water Bath',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Maintains steady, calibrated temperatures for microbial cultures, reagent reactions, and tissue floating.',
  },
  {
    id: 'biosafety',
    title: 'Biosafety Cabinet / Laminar Flow Hood',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Protects clinical staff and diagnostic specimens from aerosols and cross-contamination.',
  },
  {
    id: 'pcr',
    title: 'PCR Thermal Cycler',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Amplifies DNA or RNA sequences for molecular and infectious disease testing.',
  },
  {
    id: 'refrigerators',
    title: 'Refrigerators & Deep Freezers',
    group: 'Sample Prep, Sterilization & Storage',
    description: 'Stores diagnostic reagents, blood components, and archived specimens at strictly controlled temperatures.',
  },
];

export interface SkinServiceItem {
  id: string;
  number: string;
  title: string;
  fee: string;
  summary: string;
  details: string;
}

export const SKIN_SERVICES: SkinServiceItem[] = [
  {
    id: 'general-derm',
    number: '01',
    title: 'General Dermatology',
    fee: '₹400',
    summary: 'Comprehensive clinical diagnosis for acute & chronic skin conditions.',
    details: 'Consultation with Dr. Anand Saraswat [MBBS, MD (Skin)] for eczema, psoriasis, acne, infections, pigmentation, and allergy evaluation.',
  },
  {
    id: 'hair-disorders',
    number: '02',
    title: 'Hair Disorders',
    fee: 'Consult ₹400',
    summary: 'Medical evaluation for hair fall, alopecia, and scalp conditions.',
    details: 'Diagnostic pairing with Atharva Pathology hormone & ferritin panels when indicated, plus targeted medical restoration plans.',
  },
  {
    id: 'nail-disorders',
    number: '03',
    title: 'Nail Disorders',
    fee: 'Consult ₹400',
    summary: 'Specialized evaluation of fungal, inflammatory, and structural nail issues.',
    details: 'Supported by on-site microscopy and fungal KOH mount checks for rapid, accurate diagnosis.',
  },
  {
    id: 'lasers',
    number: '04',
    title: 'Medical Lasers',
    fee: '₹1,000 – ₹5,000',
    summary: 'Targeted laser sessions for pigment, scar resurfacing, and hair reduction.',
    details: 'Calibrated dermatological laser protocols tailored to Indian skin phototypes under MD dermatologist supervision.',
  },
  {
    id: 'cosmetic',
    number: '05',
    title: 'Cosmetic Procedures',
    fee: '₹1,000 – ₹3,000',
    summary: 'Clinical skin rejuvenation, chemical peels, and texture correction.',
    details: 'Evidence-based aesthetic treatments performed in a sterile clinical setting with transparent session pricing.',
  },
  {
    id: 'dermato-surgical',
    number: '06',
    title: 'Dermato-Surgical Procedures',
    fee: 'Varies by procedure',
    summary: 'Minor surgical excisions, mole/cyst removal, and skin biopsies.',
    details: 'Histopathology specimens are processed directly next door at Atharva Pathology Lab for seamless diagnostic continuity.',
  },
  {
    id: 'skin-allergy',
    number: '07',
    title: 'Skin Allergy Tests and Counseling',
    fee: 'Varies by panel',
    summary: 'Diagnostic patch & allergy testing with individualized trigger avoidance counseling.',
    details: 'Clinical identification of contact dermatitis, food or environmental triggers, paired with Atharva Pathology IgE/allergy testing and structured preventive counseling.',
  },
  {
    id: 'std-care',
    number: '08',
    title: 'STD Treatment and Counseling',
    fee: 'Confidential Consult',
    summary: 'Discreet medical evaluation, diagnostic screening, and counseling for sexually transmitted infections.',
    details: 'Confidential MD dermatology & venereology care backed by on-site serology, ELISA, and PCR screening at Atharva Pathology Lab.',
  },
  {
    id: 'inhouse-pharmacy',
    number: '09',
    title: 'Attached In-House Pharmacy',
    fee: 'Direct Dispensing',
    summary: 'Authentic prescribed dermatological formulations on-site.',
    details: 'Immediate access to verified topical therapies, sunscreens, medicated cleansers, and oral prescriptions right after consultation.',
  },
];

export const SEARCHABLE_CATALOG: DiagnosticItem[] = [
  {
    id: 'cat-1',
    name: 'Complete Blood Count (Hematology Analyzer)',
    clinic: 'pathology',
    category: 'Blood Analyzers',
    fee: '₹50 – ₹300',
    description: 'Automated cell count, hemoglobin, and hematocrit levels.',
    turnaround: 'Same day',
  },
  {
    id: 'cat-2',
    name: 'Glucose, Liver & Kidney Panel (Biochemistry)',
    clinic: 'pathology',
    category: 'Blood Analyzers',
    fee: '₹50 – ₹300',
    description: 'Blood & urine chemical panels run on automated biochemistry analyzers.',
    turnaround: 'Same day',
  },
  {
    id: 'cat-3',
    name: 'Hormones, Antigens & Antibodies (ELISA)',
    clinic: 'pathology',
    category: 'Blood Analyzers',
    fee: '₹50 – ₹300',
    description: 'Immunoassay & ELISA detection for thyroid, hormones, and infectious markers.',
    turnaround: 'Same / Next day',
  },
  {
    id: 'cat-4',
    name: 'Coagulation & Clotting Profile (Coagulometer)',
    clinic: 'pathology',
    category: 'Blood Analyzers',
    fee: '₹50 – ₹300',
    description: 'Measures clotting time prior to dermatological or general procedures.',
    turnaround: '2–4 hours',
  },
  {
    id: 'cat-5',
    name: 'Inflammation & Routine Urine Check (ESR / Urine)',
    clinic: 'pathology',
    category: 'Blood Analyzers',
    fee: '₹50 – ₹300',
    description: 'Automated ESR sedimentation rate and urine chemistry / sediment analysis.',
    turnaround: '1–2 hours',
  },
  {
    id: 'cat-6',
    name: 'Histopathology Biopsy & Slide Examination',
    clinic: 'pathology',
    category: 'Histopathology & Microscopy',
    fee: '₹500 – ₹5,000',
    description: 'Paraffin wax tissue processing & multi-head / fluorescence microscopy.',
    turnaround: '2–4 days',
  },
  {
    id: 'cat-7',
    name: 'General Dermatology Consultation',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: '₹400',
    description: 'In-person skin, hair, or nail evaluation with Dr. Anand Saraswat [MBBS, MD (Skin)].',
    turnaround: 'Walk-in / Appt',
  },
  {
    id: 'cat-8',
    name: 'Laser Therapy Session',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: '₹1,000 – ₹5,000',
    description: 'Physician-supervised dermatological laser sessions.',
    turnaround: 'By session',
  },
  {
    id: 'cat-9',
    name: 'Cosmetic Dermatology Procedure',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: '₹1,000 – ₹3,000',
    description: 'Clinical peels, scar protocols, and aesthetic dermatology.',
    turnaround: 'By session',
  },
  {
    id: 'cat-10',
    name: 'Dermato-Surgical Procedure + Biopsy Link',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: 'Varies by procedure',
    description: 'Sterile minor excision with direct tissue processing at Atharva Pathology Lab.',
    turnaround: 'Scheduled',
  },
  {
    id: 'cat-11',
    name: 'Skin Allergy Tests and Counseling',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: 'Varies by panel',
    description: 'Patch & allergy testing with trigger-avoidance counseling by Dr. Anand Saraswat.',
    turnaround: 'Walk-in / Appt',
  },
  {
    id: 'cat-12',
    name: 'STD Treatment and Counseling',
    clinic: 'skin',
    category: 'Surya Skin & Laser Clinic',
    fee: 'Confidential Consult',
    description: 'Private venereology evaluation, serology/PCR coordination, and treatment.',
    turnaround: 'Walk-in / Appt',
  },
];

export const MARQUEE_SPECIALTIES = [
  'Haematology',
  'Biochemistry',
  'Serology',
  'Histopathology',
  'Hormones & ELISA',
  'Microbiology',
  'Allergy Testing',
  'PCR Molecular Diagnostics',
  'General Dermatology (₹400)',
  'Hair & Nail Disorders',
  'Skin Allergy Tests & Counseling',
  'STD Treatment & Counseling',
  'Medical Lasers (₹1,000–₹5,000)',
  'Cosmetic Procedures (₹1,000–₹3,000)',
  'Dermato-Surgery',
  'In-House Pharmacy',
];
