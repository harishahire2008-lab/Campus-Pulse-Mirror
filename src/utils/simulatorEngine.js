import { PROGRAMS, LIVING_OPTIONS, calculateFourYearCost, evaluateAdmissionEligibility, formatINR } from './calculatorUtils.js';

export const HOME_CITIES = [
  { id: 'talegaon', label: 'Talegaon / Maval / Dehu Road', distanceKm: 5, travelCostPerVisit: 300, visitsYr: 0 },
  { id: 'pcmc', label: 'Pimpri-Chinchwad (Nigdi / Akurdi / Wakad)', distanceKm: 22, travelCostPerVisit: 600, visitsYr: 2 },
  { id: 'pune', label: 'Pune City (Kothrud / Shivajinagar / Hadapsar)', distanceKm: 42, travelCostPerVisit: 1100, visitsYr: 3 },
  { id: 'outside', label: 'Outside Pune (Satara / Solapur / Nashik / Vidarbha)', distanceKm: 240, travelCostPerVisit: 3800, visitsYr: 4 },
];

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function computeAllotmentProb(cetPercentile, cutoff) {
  const delta = cetPercentile - cutoff;
  // Smooth sigmoid-like probability estimate calibrated around historical cutoff
  const raw = 50 + delta * 9.5;
  return Math.round(clamp(raw, 6, 98));
}

function getBranchPlacementProfile(branchId, riskTolerance) {
  const base = {
    comp: { prob: 88, lowLpa: 4.5, highLpa: 9.5, medianLpa: 5.5 },
    it: { prob: 84, lowLpa: 4.2, highLpa: 8.5, medianLpa: 5.0 },
    entc: { prob: 74, lowLpa: 3.6, highLpa: 6.8, medianLpa: 4.4 },
    mech: { prob: 68, lowLpa: 3.4, highLpa: 6.0, medianLpa: 4.1 },
  }[branchId] || { prob: 75, lowLpa: 4.0, highLpa: 7.0, medianLpa: 4.8 };

  const boost = riskTolerance === 'placement-first' ? 4 : -2;
  return {
    prob: clamp(base.prob + boost, 35, 96),
    lowLpa: base.lowLpa,
    highLpa: riskTolerance === 'placement-first' ? Number((base.highLpa + 1.5).toFixed(1)) : base.highLpa,
    medianLpa: base.medianLpa,
  };
}

export function simulateParentTimeline({
  cetPercentile = 89.5,
  twelfthPct = 82,
  familyIncomeLpa = 6,
  category = 'obc-ebc-ews',
  isFemale = false,
  branches = ['comp', 'it', 'entc'],
  homeCityId = 'outside',
  livingId = 'new-hostel',
  budgetSensitivity = 'balanced', // 'strict' | 'balanced' | 'flexible'
  riskTolerance = 'placement-first', // 'placement-first' | 'academic-comfort'
}) {
  const cet = Number(cetPercentile) || 0;
  const city = HOME_CITIES.find((c) => c.id === homeCityId) || HOME_CITIES[3];
  const primaryBranchId = branches[0] || 'comp';
  const secondaryBranchId = branches[1] || 'it';

  const elig = evaluateAdmissionEligibility({
    mhtCetPercentile: cet,
    twelfthPct,
    familyIncomeLpa,
    category,
    isFemale,
  });

  const feePlan = calculateFourYearCost({
    programId: primaryBranchId,
    livingId,
    scholarshipId: elig.bestScholarship.id,
  });

  // Realistic annual extras: books, project components, exam/travel, hostel misc
  const isHostel = livingId === 'old-hostel' || livingId === 'new-hostel';
  const miscPerYear = isHostel ? 18000 : 12000;
  const familyTravelYr = city.visitsYr * city.travelCostPerVisit;

  const branchOdds = branches.slice(0, 3).map((bId) => {
    const prog = PROGRAMS.find((p) => p.id === bId) || PROGRAMS[0];
    return {
      ...prog,
      allotmentProb: computeAllotmentProb(cet, prog.cutoffMhtCet),
    };
  });

  const primaryOdds = branchOdds[0]?.allotmentProb || 70;
  const placementProfile = getBranchPlacementProfile(primaryBranchId, riskTolerance);

  // Parent Mental Load Score (0 = Calm, 100 = High Stress)
  const capStress = primaryOdds < 45 ? 28 : primaryOdds < 75 ? 16 : 8;
  const distanceStress = city.id === 'outside' ? 24 : city.id === 'pune' ? 14 : 6;
  const hostelOrCommuteStress = isHostel ? (isFemale ? 14 : 10) : city.id === 'outside' ? 25 : 12;
  const budgetStress =
    budgetSensitivity === 'strict' && feePlan.year1Total > 180000
      ? 24
      : budgetSensitivity === 'strict' && feePlan.year1Total > 120000
      ? 14
      : 6;

  const baseStress = clamp(capStress + distanceStress + hostelOrCommuteStress + budgetStress, 15, 92);

  // Build 5-stage timeline (Year 1 to Year 4 + Post-Grad +1 Yr)
  const yr1Outflow = feePlan.year1Total + miscPerYear + familyTravelYr;
  const yr2Outflow = feePlan.recurringAnnual + miscPerYear + Math.round(familyTravelYr * 0.7);
  const yr3Outflow = feePlan.recurringAnnual + miscPerYear + 6000 + Math.round(familyTravelYr * 0.6); // project + training kits
  const yr4Outflow = feePlan.recurringAnnual + miscPerYear + 8000 + Math.round(familyTravelYr * 0.5); // capstone + interviews

  const yr1Cum = yr1Outflow;
  const yr2Cum = yr1Cum + yr2Outflow;
  const yr3Cum = yr2Cum + yr3Outflow;
  const yr4Cum = yr3Cum + yr4Outflow;

  const estStartingLpa = placementProfile.medianLpa;
  const estYr5NetSavings = Math.round(estStartingLpa * 100000 * 0.48); // ~48% annual savings/payback in Year 1 of job

  const timeline = [
    {
      stage: 'Year 1',
      subtitle: 'CAP Reporting & Foundation',
      annualOutflow: yr1Outflow,
      cumulativeOutflow: yr1Cum,
      branchProbText: `${primaryOdds}% chance for ${branchOdds[0]?.id.toUpperCase()}`,
      placementProb: 0,
      ctcRange: 'Bridge & Sem 1–2',
      stressScore: baseStress,
      visitsNeeded: city.id === 'outside' ? 3 : 1,
      focus:
        elig.bestScholarship.tuitionWaiverPct > 0
          ? 'Lock MahaDBT / EBC docs during CAP Round 1 & secure New Hostel allocation early.'
          : 'Complete CAP verification smoothly; build ≥8.0 SGPA base in Sem 1–2.',
    },
    {
      stage: 'Year 2',
      subtitle: 'Core Labs & MahaDBT Renewal',
      annualOutflow: yr2Outflow,
      cumulativeOutflow: yr2Cum,
      branchProbText: 'Core Dept Labs (PL-I / Project Lab)',
      placementProb: 15,
      ctcRange: 'DSA + Skill Building',
      stressScore: clamp(baseStress - 14, 12, 85),
      visitsNeeded: city.id === 'outside' ? 2 : 0,
      focus: 'Student settles into hostel/train rhythm; begin DSA, Git, and PCET aptitude foundations.',
    },
    {
      stage: 'Year 3',
      subtitle: 'PCET T&P Bootcamps & Internships',
      annualOutflow: yr3Outflow,
      cumulativeOutflow: yr3Cum,
      branchProbText: 'Summer Internship Window',
      placementProb: 42,
      ctcRange: '₹12k–₹25k/mo Internships',
      stressScore: clamp(baseStress - 10, 14, 85),
      visitsNeeded: 1,
      focus: 'Maintain zero backlogs & 7.5+ CGPA to unlock all centralized PCET company drives.',
    },
    {
      stage: 'Year 4',
      subtitle: 'Campus Placement Season (by March)',
      annualOutflow: yr4Outflow,
      cumulativeOutflow: yr4Cum,
      branchProbText: 'Final Year Capstone & Drives',
      placementProb: placementProfile.prob,
      ctcRange: `₹${placementProfile.lowLpa} – ₹${placementProfile.highLpa} LPA`,
      stressScore: clamp(baseStress - 4, 15, 85),
      visitsNeeded: 1,
      focus: `Projected ${placementProfile.prob}% placement probability by March; refundable deposit ${formatINR(
        feePlan.refundableDeposits
      )} returns at graduation.`,
    },
    {
      stage: 'Year +1',
      subtitle: 'Post-Graduation Career & Payback',
      annualOutflow: -estYr5NetSavings, // Net positive cashflow!
      cumulativeOutflow: yr4Cum - estYr5NetSavings,
      branchProbText: 'First Full-Time Engineering Year',
      placementProb: clamp(placementProfile.prob + 8, 50, 99),
      ctcRange: `Est. ₹${estStartingLpa} – ₹${placementProfile.highLpa} LPA`,
      stressScore: clamp(baseStress - 28, 10, 60),
      visitsNeeded: 0,
      focus: `Net annual take-home savings (~${formatINR(
        estYr5NetSavings
      )}) begins recovering 4-year college investment.`,
    },
  ];

  // Build 3 Parallel Universes Comparison
  const secondaryFeePlan = calculateFourYearCost({
    programId: secondaryBranchId,
    livingId,
    scholarshipId: elig.bestScholarship.id,
  });
  const secondaryOdds = branchOdds[1]?.allotmentProb || 85;
  const secondaryPlace = getBranchPlacementProfile(secondaryBranchId, riskTolerance);

  // Life C: Higher-fee Pune Private College comparison (approx ₹2.15L/yr tuition + ₹1.45L Pune PG)
  const altPuneCollegeYr = 215000 + (isHostel ? 145000 : 28000);
  const altPuneFourYr = altPuneCollegeYr * 4 + 25000;

  const parallelUniverses = [
    {
      id: 'life-a',
      badge: 'Universe A • Primary Choice',
      title: `NMIET ${branchOdds[0]?.id.toUpperCase()} (${isHostel ? 'Hostel' : 'Day Scholar'})`,
      allotmentProb: primaryOdds,
      fourYearOutlay: yr4Cum,
      placementProb: placementProfile.prob,
      ctcRange: `₹${placementProfile.lowLpa}–₹${placementProfile.highLpa} LPA`,
      stressScore: baseStress,
      verdict:
        primaryOdds >= 65
          ? 'Strong ROI + realistic CAP admission odds.'
          : 'Higher CAP stretch — keep Universe B as parallel safety.',
    },
    {
      id: 'life-b',
      badge: 'Universe B • Smart Safety Net',
      title: `NMIET ${branchOdds[1]?.id.toUpperCase()} (${isHostel ? 'Old Hostel' : 'Train/Bus'})`,
      allotmentProb: secondaryOdds,
      fourYearOutlay:
        secondaryFeePlan.fourYearNet + (miscPerYear + familyTravelYr) * 4 - (livingId === 'new-hostel' ? 48000 : 0),
      placementProb: secondaryPlace.prob,
      ctcRange: `₹${secondaryPlace.lowLpa}–₹${secondaryPlace.highLpa} LPA`,
      stressScore: clamp(baseStress - 10, 12, 85),
      verdict:
        'Same centralized PCET placement drives with higher CAP certainty and lower stress.',
    },
    {
      id: 'life-c',
      badge: 'Universe C • Private Pune Alternative',
      title: `Private Pune City College (${isHostel ? 'Private PG' : 'Long Commute'})`,
      allotmentProb: clamp(primaryOdds + 18, 40, 96),
      fourYearOutlay: altPuneFourYr,
      placementProb: clamp(placementProfile.prob + 3, 50, 95),
      ctcRange: `₹${(placementProfile.lowLpa + 0.3).toFixed(1)}–₹${(placementProfile.highLpa + 1.0).toFixed(1)} LPA`,
      stressScore: clamp(baseStress + 16, 25, 95),
      verdict: `Costs ~${formatINR(Math.max(0, altPuneFourYr - yr4Cum))} more over 4 years for marginal CTC delta.`,
    },
  ];

  // Dynamic Parent Anxiety Index & Targeted Reassurance
  const anxietyDrivers = [];
  if (primaryOdds < 60) anxietyDrivers.push({ key: 'cap', label: 'CAP Cutoff Tightness', artifactId: 'admission-process' });
  if (isHostel) anxietyDrivers.push({ key: 'hostel', label: isFemale ? 'Girls Hostel Safety & Warden Support' : 'Hostel Adjustment & Mess Quality', artifactId: 'hostel-management' });
  if (budgetSensitivity === 'strict') anxietyDrivers.push({ key: 'fees', label: 'MahaDBT / FRA Fee Waiver Paperwork', artifactId: 'scholarships-fees' });
  if (riskTolerance === 'placement-first') anxietyDrivers.push({ key: 'place', label: 'PCET Placement Readiness', artifactId: 'training-placement' });
  if (anxietyDrivers.length === 0) {
    anxietyDrivers.push({ key: 'general', label: 'First-Year Campus Transition', artifactId: 'campus-safety-life' });
  }

  return {
    eligibility: elig,
    feePlan,
    branchOdds,
    timeline,
    parallelUniverses,
    parentAnxietyIndex: baseStress,
    anxietyDrivers,
    totalFourYearRealistic: yr4Cum,
    city,
  };
}
