import type {
  Advocate,
  ChambersConfig,
  LegalArticle,
  LegalResource,
  PracticeArea,
} from '@prisma/client';

const NOW = new Date('2026-12-01T00:00:00Z');

export const FALLBACK_CONFIG: ChambersConfig = {
  id: 'default',
  brandName: 'CRK LAW CHAMBERS',
  brandConceptEn: 'The Architecture of Law',
  brandConceptTe: 'న్యాయ నిర్మాణ శాస్త్రం',
  officeAddressEn:
    '[Verified Street Address Pending Publication Approval], Vijayawada, NTR District, Andhra Pradesh 520001, India',
  officeAddressTe:
    '[ప్రచురణ ఆమోదం కోసం వేచి ఉన్న ధృవీకరించబడిన వీధి చిరునామా], విజయవాడ, ఎన్టీఆర్ జిల్లా, ఆంధ్రప్రదేశ్ 520001, భారతదేశం',
  city: 'Vijayawada',
  state: 'Andhra Pradesh',
  country: 'India',
  telephone: '[Verified Telephone Pending]',
  email: 'chambers@crklawchambers.example',
  officeHoursEn:
    'Monday to Saturday — 09:30 IST to 18:30 IST (By Prior Appointment)',
  officeHoursTe:
    'సోమవారం నుండి శనివారం వరకు — ఉదయం 09:30 నుండి సాయంత్రం 06:30 వరకు (ముందస్తు అనుమతితో)',
  mapEmbedUrl: null,
  mapApproved: false,
  disclaimerEn:
    'The information contained on this website is provided for informational purposes only and is not intended to constitute advertising, solicitation or legal advice. By proceeding, the visitor acknowledges that they are accessing this information voluntarily. Accessing this website does not establish an advocate-client relationship.',
  disclaimerTe:
    'ఈ వెబ్‌సైట్‌లో ఉన్న సమాచారం కేవలం సమాచార ప్రయోజనాల కోసం మాత్రమే అందించబడింది మరియు ఇది ప్రకటన, అభ్యర్థన లేదా న్యాయ సలహాగా ఉద్దేశించబడలేదు. కొనసాగడం ద్వారా, సందర్శకులు ఈ సమాచారాన్ని స్వచ్ఛందంగా పొందుతున్నారని అంగీకరిస్తున్నారు. ఈ వెబ్‌సైట్‌ను సందర్శించడం వలన న్యాయవాది-క్లయింట్ సంబంధం ఏర్పడదు.',
  googleVerification: null,
  bingVerification: null,
  complianceStatus: 'APPROVED',
  approvedById: null,
  approvedAt: NOW,
  updatedAt: NOW,
};

export const FALLBACK_ADVOCATES: Advocate[] = [
  {
    id: 'fallback-advocate-1',
    slug: 'principal-advocate-placeholder',
    fullNameEn: '[Advocate Full Name — Pending Verification]',
    fullNameTe: '[న్యాయవాది పూర్తి పేరు — ధృవీకరణ పెండింగ్‌లో ఉంది]',
    designationEn: 'Advocate (Particulars Pending Publication Approval)',
    designationTe: 'న్యాయవాది (వివరాలు ప్రచురణ ఆమోదం కోసం వేచి ఉన్నాయి)',
    academicQualificationsEn: '[Academic Degree(s) — Pending Verification]',
    academicQualificationsTe: '[విద్యార్హతలు — ధృవీకరణ పెండింగ్‌లో ఉంది]',
    professionalQualificationsEn: '[LL.B. / Bar Qualification — Pending Verification]',
    professionalQualificationsTe: '[ఎల్.ఎల్.బి / వృత్తిపరమైన అర్హత — ధృవీకరణ పెండింగ్‌లో ఉంది]',
    enrolmentNumber: '[State Bar Council Enrolment No. Pending]',
    enrolmentDate: '[Enrolment Date Pending]',
    originalBarCouncilEn: '[Original State Bar Council — Pending Verification]',
    originalBarCouncilTe: '[మొదటి రాష్ట్ర బార్ కౌన్సిల్ — ధృవీకరణ పెండింగ్‌లో ఉంది]',
    currentBarCouncilEn: 'Bar Council of Andhra Pradesh [Verification Pending]',
    currentBarCouncilTe: 'ఆంధ్రప్రదేశ్ బార్ కౌన్సిల్ [ధృవీకరణ పెండింగ్]',
    barAssociationEn: '[Bar Association Membership — Pending Verification]',
    barAssociationTe: '[బార్ అసోసియేషన్ సభ్యత్వం — ధృవీకరణ పెండింగ్‌లో ఉంది]',
    verifiedPracticeAreas: [
      'Civil Law',
      'Criminal Law',
      'Family and Matrimonial Law',
      'Property and Real Estate Law',
      'Constitutional Law',
      'Arbitration and Dispute Resolution',
    ],
    contactInfoEn: 'Vijayawada Chambers — Official Correspondence Only',
    contactInfoTe: 'విజయవాడ ఛాంబర్స్ — అధికారిక ఉత్తరప్రత్యుత్తరాలు మాత్రమే',
    portraitUrl: null,
    portraitApproved: false,
    bioSummaryEn:
      'Verified advocate particulars, enrolment credentials, and academic qualifications are configured through the Chambers Compliance Workflow prior to public publication.',
    bioSummaryTe:
      'ధృవీకరించబడిన న్యాయవాది వివరాలు, నమోదు సంఖ్య మరియు విద్యార్హతలు బహిరంగ ప్రచురణకు ముందు ఛాంబర్స్ నియంత్రణ ఆమోద ప్రక్రియ ద్వారా నవీకరించబడతాయి.',
    publicationStatus: 'APPROVED',
    isPrimary: true,
    displayOrder: 1,
    userId: null,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const FALLBACK_PRACTICE_AREAS: PracticeArea[] = [
  {
    id: 'pa-1',
    slug: 'civil-law',
    code: '01',
    titleEn: 'Civil Law',
    titleTe: 'సివిల్ చట్టం (పౌర న్యాయశాస్త్రం)',
    summaryEn:
      'Suits for declaration, injunctions, recovery, partition, and appellate proceedings under the Code of Civil Procedure, 1908.',
    summaryTe:
      'సివిల్ ప్రొసీజర్ కోడ్, 1908 ప్రకారం డిక్లరేషన్, నిషేధాజ్ఞలు, రికవరీ, ఆస్తి విభజన దావాలు మరియు అప్పీలు ప్రక్రియలు.',
    descriptionEn:
      'Representation before civil courts in Vijayawada and appellate forums in Andhra Pradesh concerning declaratory reliefs, specific performance, permanent and temporary injunctions, money recovery, partition suits, and execution proceedings under the Code of Civil Procedure, 1908.',
    descriptionTe:
      'విజయవాడలోని సివిల్ కోర్టులు మరియు ఆంధ్రప్రదేశ్ అప్పీలేట్ ఫోరమ్‌లలో డిక్లరేటరీ రిలీఫ్‌లు, స్పెసిఫిక్ పెర్ఫార్మెన్స్, శాశ్వత మరియు తాత్కాలిక నిషేధాజ్ఞలు, రుణ వసూలు, ఆస్తి విభజన దావాలు మరియు అమలు ప్రక్రియలపై ప్రాతినిధ్యం.',
    imageUrl: '/images/chamber-desk.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 1,
    seoTitleEn: 'Civil Law | CRK Law Chambers Vijayawada',
    seoTitleTe: 'సివిల్ చట్టం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Suits for declaration, injunctions, recovery, partition, and appellate proceedings under the Code of Civil Procedure, 1908.',
    seoDescTe: 'సివిల్ ప్రొసీజర్ కోడ్, 1908 ప్రకారం సివిల్ దావాలు.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'pa-2',
    slug: 'criminal-law',
    code: '02',
    titleEn: 'Criminal Law',
    titleTe: 'క్రిమినల్ చట్టం (నేర న్యాయశాస్త్రం)',
    summaryEn:
      'Bail proceedings, trial defence, quash petitions, and criminal appeals under the Bharatiya Nagarik Suraksha Sanhita and Bharatiya Nyaya Sanhita.',
    summaryTe:
      'భారతీయ నాగరిక్ సురక్ష సంహిత మరియు భారతీయ న్యాయ సంహిత కింద బెయిల్, విచారణ రక్షణ, క్వాష్ పిటిషన్లు మరియు క్రిమినల్ అప్పీళ్లు.',
    descriptionEn:
      'Procedural defence, regular and anticipatory bail applications, trial representation, revision petitions, and appellate advocacy before Magistrate Courts, Sessions Courts, and the High Court of Andhra Pradesh under applicable statutory frameworks.',
    descriptionTe:
      'మేజిస్ట్రేట్ కోర్టులు, సెషన్స్ కోర్టులు మరియు ఆంధ్రప్రదేశ్ హైకోర్టు ఎదుట రెగ్యులర్ మరియు ముందస్తు బెయిల్ దరఖాస్తులు, విచారణ వాదనలు, రివిజన్ పిటిషన్లు మరియు అప్పీలేట్ ప్రాతినిధ్యం.',
    imageUrl: '/images/chamber-courtyard.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 2,
    seoTitleEn: 'Criminal Law | CRK Law Chambers Vijayawada',
    seoTitleTe: 'క్రిమినల్ చట్టం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Bail proceedings, trial defence, quash petitions, and criminal appeals under BNSS and BNS.',
    seoDescTe: 'బిఎన్ఎస్ఎస్ మరియు బిఎన్ఎస్ కింద క్రిమినల్ ప్రాతినిధ్యం.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'pa-3',
    slug: 'family-and-matrimonial-law',
    code: '03',
    titleEn: 'Family and Matrimonial Law',
    titleTe: 'కుటుంబ మరియు వైవాహిక చట్టం',
    summaryEn:
      'Matrimonial proceedings, maintenance, child custody, guardianship, and succession matters before Family Courts.',
    summaryTe:
      'కుటుంబ న్యాయస్థానాల ఎదుట వైవాహిక ప్రక్రియలు, భరణం, పిల్లల సంరక్షణ మరియు వారసత్వ విషయాలు.',
    descriptionEn:
      'Confidential handling of statutory matrimonial proceedings, maintenance applications, custody and guardianship petitions, restitution proceedings, and succession certificates before Family Courts and Civil Courts.',
    descriptionTe:
      'కుటుంబ మరియు సివిల్ కోర్టులలో చట్టబద్ధమైన వైవాహిక ప్రక్రియలు, భరణం దరఖాస్తులు, పిల్లల సంరక్షణ మరియు వారసత్వ ధృవపత్రాల వ్యవహారాల గోప్యమైన నిర్వహణ.',
    imageUrl: '/images/chamber-conference.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 3,
    seoTitleEn: 'Family and Matrimonial Law | CRK Law Chambers Vijayawada',
    seoTitleTe: 'కుటుంబ మరియు వైవాహిక చట్టం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Matrimonial proceedings, maintenance, child custody, guardianship, and succession matters before Family Courts.',
    seoDescTe: 'కుటుంబ మరియు వైవాహిక న్యాయ వ్యవహారాలు.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'pa-5',
    slug: 'property-and-real-estate-law',
    code: '05',
    titleEn: 'Property and Real Estate Law',
    titleTe: 'ఆస్తి మరియు రియల్ ఎస్టేట్ చట్టం',
    summaryEn:
      'Title scrutiny, registration compliance, tenancy disputes, and land litigation across Vijayawada and Andhra Pradesh.',
    summaryTe:
      'విజయవాడ మరియు ఆంధ్రప్రదేశ్ అంతటా ఆస్తి హక్కు పరిశీలన, రిజిస్ట్రేషన్ మరియు భూ వివాదాలు.',
    descriptionEn:
      'Examination of title deeds, encumbrance records, statutory registration requirements, partition and possession disputes, and proceedings under the Transfer of Property Act, 1882 and Andhra Pradesh land statutes.',
    descriptionTe:
      'ఆస్తి పత్రాల పరిశీలన, ఈసీ రికార్డులు, రిజిస్ట్రేషన్ నిబంధనలు, ఆస్తి స్వాధీన వివాదాలు మరియు ఆంధ్రప్రదేశ్ భూ చట్టాల ప్రకారం ప్రక్రియలు.',
    imageUrl: '/images/chamber-hero.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 5,
    seoTitleEn: 'Property and Real Estate Law | CRK Law Chambers Vijayawada',
    seoTitleTe: 'ఆస్తి మరియు రియల్ ఎస్టేట్ చట్టం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Title scrutiny, registration compliance, tenancy disputes, and land litigation across Vijayawada and Andhra Pradesh.',
    seoDescTe: 'ఆస్తి హక్కు పరిశీలన మరియు భూ వివాదాలు.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'pa-6',
    slug: 'constitutional-law',
    code: '06',
    titleEn: 'Constitutional Law',
    titleTe: 'రాజ్యాంగ చట్టం',
    summaryEn:
      'Writ jurisdiction under Article 226 before the High Court of Andhra Pradesh concerning administrative and fundamental rights.',
    summaryTe:
      'ఆంధ్రప్రదేశ్ హైకోర్టులో అధికరణం 226 ప్రకారం రిట్ పిటిషన్లు మరియు పరిపాలనా న్యాయ సమీక్ష.',
    descriptionEn:
      'Writ petitions under Article 226 of the Constitution of India before the High Court of Andhra Pradesh at Amaravati addressing administrative action, statutory compliance, and public law remedies.',
    descriptionTe:
      'అమరావతిలోని ఆంధ్రప్రదేశ్ హైకోర్టులో భారత రాజ్యాంగంలోని అధికరణం 226 కింద పరిపాలనా చర్యలు మరియు చట్టపరమైన హక్కులపై రిట్ పిటిషన్లు.',
    imageUrl: '/images/chamber-desk.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 6,
    seoTitleEn: 'Constitutional Law | CRK Law Chambers Vijayawada',
    seoTitleTe: 'రాజ్యాంగ చట్టం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Writ jurisdiction under Article 226 before the High Court of Andhra Pradesh.',
    seoDescTe: 'అధికరణం 226 రిట్ పిటిషన్లు.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'pa-11',
    slug: 'arbitration-and-dispute-resolution',
    code: '11',
    titleEn: 'Arbitration and Dispute Resolution',
    titleTe: 'మధ్యవర్తిత్వం మరియు వివాద పరిష్కారం',
    summaryEn:
      'Domestic arbitration, Section 9/11/34 petitions, and institutional or court-annexed mediation.',
    summaryTe:
      'ఆర్బిట్రేషన్ చట్టం ప్రకారం సెక్షన్ 9/11/34 పిటిషన్లు మరియు మధ్యవర్తిత్వ ప్రక్రియలు.',
    descriptionEn:
      'Representation in domestic arbitral proceedings, interim applications under Section 9, appointment petitions, and award challenge proceedings under the Arbitration and Conciliation Act, 1996, alongside mediation.',
    descriptionTe:
      'ఆర్బిట్రేషన్ మరియు కన్సిలియేషన్ చట్టం, 1996 ప్రకారం మధ్యవర్తిత్వ ప్రక్రియలు, సెక్షన్ 9 మధ్యంతర దరఖాస్తులు మరియు అభ్యంతర పిటిషన్లు.',
    imageUrl: '/images/chamber-conference.jpg',
    isVerifiedPractice: true,
    publicationStatus: 'APPROVED',
    displayOrder: 11,
    seoTitleEn:
      'Arbitration and Dispute Resolution | CRK Law Chambers Vijayawada',
    seoTitleTe: 'మధ్యవర్తిత్వం మరియు వివాద పరిష్కారం | సిఆర్‌కె లా ఛాంబర్స్ విజయవాడ',
    seoDescEn:
      'Domestic arbitration, Section 9/11/34 petitions, and mediation under Indian law.',
    seoDescTe: 'ఆర్బిట్రేషన్ మరియు మధ్యవర్తిత్వ ప్రక్రియలు.',
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
];

export const FALLBACK_ARTICLES: LegalArticle[] = [];

export const FALLBACK_RESOURCES: LegalResource[] = [
  {
    id: 'res-1',
    slug: 'supreme-court-of-india',
    category: 'COURT',
    titleEn: 'Supreme Court of India',
    titleTe: 'భారత సర్వోన్నత న్యాయస్థానం (సుప్రీం కోర్టు)',
    descriptionEn:
      'Official portal of the Supreme Court of India for cause lists, e-SCR judgments, case status, and constitutional notifications.',
    descriptionTe:
      'కేసుల జాబితాలు, ఇ-ఎస్‌సిఆర్ తీర్పులు మరియు కేసు స్థితి కోసం భారత సర్వోన్నత న్యాయస్థాన అధికారిక పోర్టల్.',
    externalUrl: 'https://www.sci.gov.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 1,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'res-2',
    slug: 'high-court-of-andhra-pradesh',
    category: 'COURT',
    titleEn: 'High Court of Andhra Pradesh',
    titleTe: 'ఆంధ్రప్రదేశ్ ఉన్నత న్యాయస్థానం',
    descriptionEn:
      'Official website of the High Court of Andhra Pradesh at Amaravati providing case status, daily cause lists, and orders.',
    descriptionTe:
      'అమరావతిలోని ఆంధ్రప్రదేశ్ ఉన్నత న్యాయస్థాన అధికారిక పోర్టల్ — కేసు స్థితి, కారణాల జాబితా మరియు ఉత్తర్వులు.',
    externalUrl: 'https://aphc.gov.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 2,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'res-3',
    slug: 'ecourts-services',
    category: 'JUDGMENT_PORTAL',
    titleEn: 'eCourts Services',
    titleTe: 'ఈ-కోర్ట్స్ సేవలు',
    descriptionEn:
      'National judicial data portal for District and Taluka Courts across India, including NTR District & Vijayawada courts.',
    descriptionTe:
      'విజయవాడ మరియు ఎన్టీఆర్ జిల్లా కోర్టులతో సహా దేశవ్యాప్తంగా జిల్లా మరియు తాలూకా కోర్టుల కేసు సమాచార పోర్టల్.',
    externalUrl: 'https://services.ecourts.gov.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 3,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'res-4',
    slug: 'india-code',
    category: 'STATUTE',
    titleEn: 'India Code',
    titleTe: 'ఇండియా కోడ్ (కేంద్ర & రాష్ట్ర చట్టాలు)',
    descriptionEn:
      'Digital repository of all Central and State Acts maintained by the Legislative Department, Ministry of Law and Justice.',
    descriptionTe:
      'భారత న్యాయ మంత్రిత్వ శాఖ ద్వారా నిర్వహించబడే అన్ని కేంద్ర మరియు రాష్ట్ర చట్టాల అధికారిక డిజిటల్ భాండాగారం.',
    externalUrl: 'https://www.indiacode.nic.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 4,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'res-5',
    slug: 'nalsa',
    category: 'LEGAL_AID',
    titleEn: 'National Legal Services Authority (NALSA)',
    titleTe: 'జాతీయ న్యాయ సేవా అధికార సంస్థ (NALSA)',
    descriptionEn:
      'Statutory body constituted under the Legal Services Authorities Act, 1987 providing free legal aid and Lok Adalat frameworks.',
    descriptionTe:
      'ఉచిత న్యాయ సహాయం మరియు లోక్ అదాలత్ సేవల కోసం ఏర్పాటైన జాతీయ న్యాయ సేవా అధికార సంస్థ.',
    externalUrl: 'https://nalsa.gov.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 5,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
  {
    id: 'res-6',
    slug: 'apslsa',
    category: 'LEGAL_AID',
    titleEn: 'Andhra Pradesh State Legal Services Authority (APSLSA)',
    titleTe: 'ఆంధ్రప్రదేశ్ రాష్ట్ర న్యాయ సేవా అధికార సంస్థ (APSLSA)',
    descriptionEn:
      'State legal aid authority facilitating Lok Adalats, legal literacy, and legal assistance across Andhra Pradesh.',
    descriptionTe:
      'ఆంధ్రప్రదేశ్ రాష్ట్రంలో లోక్ అదాలత్‌లు మరియు ఉచిత న్యాయ సహాయాన్ని అందించే రాష్ట్ర న్యాయ సేవా సంస్థ.',
    externalUrl: 'https://apslsa.ap.nic.in/',
    isExternal: true,
    publicationStatus: 'APPROVED',
    displayOrder: 6,
    approvedById: null,
    approvedAt: NOW,
    createdAt: NOW,
    updatedAt: NOW,
  },
];
