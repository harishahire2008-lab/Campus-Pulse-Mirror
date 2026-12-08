export const PROGRAMS = [
  {
    id: 'comp',
    label: 'B.Tech Computer Engineering / CSE / AI & DS',
    annualTuition: 119130,
    developmentFee: 17870,
    sppuExamFee: 1005,
    cutoffMhtCet: 91.5,
  },
  {
    id: 'it',
    label: 'B.Tech Information Technology (IT)',
    annualTuition: 119130,
    developmentFee: 17870,
    sppuExamFee: 1005,
    cutoffMhtCet: 89.0,
  },
  {
    id: 'entc',
    label: 'B.Tech Electronics & Telecommunication (E&TC)',
    annualTuition: 119130,
    developmentFee: 17870,
    sppuExamFee: 1005,
    cutoffMhtCet: 81.5,
  },
  {
    id: 'mech',
    label: 'B.Tech Mechanical Engineering',
    annualTuition: 119130,
    developmentFee: 17870,
    sppuExamFee: 1005,
    cutoffMhtCet: 70.0,
  },
];

export const LIVING_OPTIONS = [
  {
    id: 'day',
    label: 'Day Scholar (Talegaon / Local Commute)',
    annualCost: 0,
    deposit: 0,
    roomSize: 'Home / Local PG',
    curfew: 'N/A',
    consensus: 'Ideal for students commuting from Talegaon, Dehu Road, or Vadgaon.',
  },
  {
    id: 'bus-pcmc',
    label: 'College Bus / Local Train Pass (PCMC / Pune)',
    annualCost: 22000,
    deposit: 0,
    roomSize: 'Campus Bus / Suburban Rail',
    curfew: 'Bus / Train schedule',
    consensus: 'Talegaon Railway Station is ~3.5 km away; PCMC students commute easily via local train + shuttle.',
  },
  {
    id: 'old-hostel',
    label: 'NMIET Old Boys / Girls Hostel + Compulsory Mess',
    annualCost: 114000, // ₹59,000 hostel + ₹55,000 mess
    hostelOnly: 59000,
    messFee: 55000,
    deposit: 5000,
    roomSize: '3-Sharing Room (Bed, Desk, Wardrobe)',
    curfew: '9:30 PM (Warden Monitored)',
    consensus: 'Best budget on-campus stay (₹59k hostel + ₹55k mess); safe gated NMVPM compound.',
  },
  {
    id: 'new-hostel',
    label: 'NMIET New Boys / Girls Hostel + Compulsory Mess',
    annualCost: 126000, // ₹71,000 hostel + ₹55,000 mess
    hostelOnly: 71000,
    messFee: 55000,
    deposit: 5000,
    roomSize: 'New Block 3-Sharing (Upgraded Interiors)',
    curfew: '9:30 PM (Warden Monitored)',
    consensus: 'Newer interiors, solar hot water, Wi-Fi & right next to Hosteller Mess; fills fast during CAP rounds.',
  },
];

// Official Maharashtra FRA Fee Categories at NMIET Talegaon
export const SCHOLARSHIPS = [
  { id: 'open', label: 'OPEN / OMS Category (Standard FRA Fee: ₹1,37,000/yr)', tuitionWaiverPct: 0 },
  { id: 'obc-ebc-boys', label: 'OBC / EBC / EWS / SEBC Boys (50% Tuition Waiver: ₹77,435/yr)', tuitionWaiverPct: 0.5 },
  { id: 'girls-ebc', label: 'Girls (OBC / EWS / SEBC / EBC Scheme: ₹17,870/yr)', tuitionWaiverPct: 1.0 },
  { id: 'tfws-sc-st', label: 'TFWS / SC / ST / VJ / NT / SBC (100% Tuition Waiver: ₹17,870/yr)', tuitionWaiverPct: 1.0 },
];

export function formatINR(num) {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

export function calculateFourYearCost({
  programId = 'comp',
  livingId = 'new-hostel',
  scholarshipId = 'open',
}) {
  const program = PROGRAMS.find((p) => p.id === programId) || PROGRAMS[0];
  const living = LIVING_OPTIONS.find((l) => l.id === livingId) || LIVING_OPTIONS[3];
  const scholarship = SCHOLARSHIPS.find((s) => s.id === scholarshipId) || SCHOLARSHIPS[0];

  const annualWaiver = Math.round(program.annualTuition * scholarship.tuitionWaiverPct);
  const netTuition = program.annualTuition - annualWaiver;
  const collegeAnnualFee = netTuition + program.developmentFee; // ₹1,37,000 for OPEN
  const recurringAnnual = collegeAnnualFee + program.sppuExamFee + living.annualCost;
  const oneTimeYear1 = living.deposit;
  const refundableDeposits = living.deposit;
  const year1Total = recurringAnnual + oneTimeYear1;
  const fourYearNet = recurringAnnual * 4 + oneTimeYear1;
  const fourYearSavings = annualWaiver * 4;

  return {
    program,
    living,
    scholarship,
    annualWaiver,
    netTuition,
    collegeAnnualFee,
    oneTimeYear1,
    refundableDeposits,
    recurringAnnual,
    year1Total,
    fourYearNet,
    fourYearSavings,
    monthlyEquivalent: Math.round(recurringAnnual / 12),
  };
}

export function evaluateAdmissionEligibility({
  mhtCetPercentile = 88,
  twelfthPct = 82,
  familyIncomeLpa = 6,
  category = 'open',
  isFemale = false,
}) {
  const cet = Number(mhtCetPercentile) || 0;
  const board = Number(twelfthPct) || 0;
  const hasValidIncome =
    familyIncomeLpa !== '' &&
    familyIncomeLpa !== null &&
    familyIncomeLpa !== undefined &&
    !Number.isNaN(Number(familyIncomeLpa));
  const income = hasValidIncome ? Number(familyIncomeLpa) : Number.POSITIVE_INFINITY;
  const incomeEligible = income >= 0 && income <= 8;

  let bestScholarship = SCHOLARSHIPS.find((s) => s.id === 'open');
  if (category === 'sc-st-vjnt' || category === 'tfws') {
    bestScholarship = SCHOLARSHIPS.find((s) => s.id === 'tfws-sc-st');
  } else if (isFemale && (category === 'obc-ebc-ews' || incomeEligible) && board >= 50) {
    bestScholarship = SCHOLARSHIPS.find((s) => s.id === 'girls-ebc');
  } else if (category === 'obc-ebc-ews' || incomeEligible) {
    bestScholarship = SCHOLARSHIPS.find((s) => s.id === 'obc-ebc-boys');
  }

  const branchStatus = PROGRAMS.map((branch) => {
    const diff = cet - branch.cutoffMhtCet;
    let status = 'Stretch';
    if (diff >= 1.5) status = 'Safe';
    else if (diff >= -3.0) status = 'Target';
    return {
      ...branch,
      status,
      gap: Number(diff.toFixed(1)),
    };
  });

  return {
    bestScholarship,
    branchStatus,
  };
}
