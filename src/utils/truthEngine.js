export const TRUTH_LAYER_DATA = {
  'hostel-management': {
    truthScore: 91,
    claimTitle: 'On-Campus Hostel & Compulsory Mess (₹1.14L – ₹1.26L / yr)',
    officialNumber: '₹59,000 (Old) / ₹71,000 (New) + ₹55,000 Mess',
    studentVerifiedNumber: '₹1,14,000 – ₹1,26,000 + ~₹4,000/yr misc',
    parentVerifiedNumber: '₹1,19,000 – ₹1,31,000 incl. caution/travel',
    gapExplanation:
      'Brochure numbers are accurate for rent & 3-meal mess, but parents must know mess is compulsory (cannot opt out) and allotment is strictly annual with no 1-semester split.',
    swarmConsensus: {
      trustScore: 96,
      parentVotes: 164,
      verdict:
        'Verified parents strongly recommend paying the extra ₹12,000 for New Hostel if available during CAP Round 1, as rooms are fresher and closer to the dining wing.',
    },
  },
  'academic-training': {
    truthScore: 93,
    claimTitle: 'Autonomous SPPU Curriculum & Engineering Labs',
    officialNumber: 'NAAC B++ (2.76) • Autonomous • 75% Attendance',
    studentVerifiedNumber: 'Updated 2025–26 syllabus + strict uniform & 75% rule',
    parentVerifiedNumber: '₹1,37,000 OPEN / ₹17,870 Girls Waiver + ₹1,005 SPPU',
    gapExplanation:
      'Autonomy genuinely modernized labs (Lab 321 & Project Lab 325), though strict dress code and 75% attendance leave little room for casual bunking—which most parents actually appreciate.',
    swarmConsensus: {
      trustScore: 94,
      parentVotes: 129,
      verdict:
        'Parents report attentive First-Year (FE) faculty and disciplined classroom environment; non-coding students settle quickly.',
    },
  },
  'training-placement': {
    truthScore: 89,
    claimTitle: 'PCET Joint Training & Placement Ecosystem',
    officialNumber: '83 Comp + 35 IT + 21 E&TC + 20 Mech (2024–25)',
    studentVerifiedNumber: '₹4.5 – ₹5.5 LPA realistic average (7.5+ CGPA reqd)',
    parentVerifiedNumber: 'Strong fee-to-salary ROI (especially at ₹17.8k–₹77.4k fee)',
    gapExplanation:
      'Headline central PCET packages reach higher for top 5% coders, while realistic campus average across NMIET sits at ₹4.5–₹5.5 LPA. Live backlogs or <7.0 CGPA block dream shortlists.',
    swarmConsensus: {
      trustScore: 95,
      parentVotes: 186,
      verdict:
        'Parent consensus: Computer & IT have the strongest placement volume; Mechanical/E&TC students aiming for high CTC must actively build software/coding portfolios by Sem 5.',
    },
  },
  'scholarships-fees': {
    truthScore: 96,
    claimTitle: 'Maharashtra FRA Category Fees & Girls 100% Tuition Waiver',
    officialNumber: '₹1,37,000 OPEN | ₹77,435 OBC | ₹17,870 Girls/TFWS/SC',
    studentVerifiedNumber: 'Exact FRA receipt + ₹1,005 SPPU exam/eligibility',
    parentVerifiedNumber: 'Zero donation in CAP; MahaDBT takes 2–4 months to credit',
    gapExplanation:
      'No hidden capitation in CAP admissions. However, if Income Certificate or Non-Creamy Layer is missing on reporting day, parents may temporarily have to submit higher undertaking/fee until MahaDBT verifies.',
    swarmConsensus: {
      trustScore: 98,
      parentVotes: 214,
      verdict:
        'Keep Aadhaar NPCI bank seeding, Tehsildar Income Certificate (<₹8L), and Domicile ready in June before CAP Round 1.',
    },
  },
  'campus-safety-life': {
    truthScore: 92,
    claimTitle: 'Samarth Vidya Sankul Safety, Gymkhana & Sports',
    officialNumber: '24x7 Security Cabin, CCTV, Wardens, Anti-Ragging Squad',
    studentVerifiedNumber: 'Zero ragging incidents; peaceful non-city environment',
    parentVerifiedNumber: 'High peace of mind for outstation girls & boys',
    gapExplanation:
      'Talegaon Vishnupuri is peaceful and distraction-free, though students looking for big-city malls/nightlife must travel 30–45 mins toward PCMC/Pune.',
    swarmConsensus: {
      trustScore: 95,
      parentVotes: 118,
      verdict:
        'Outstation parents rate campus safety and warden responsiveness among the top reasons they chose NMIET Talegaon.',
    },
  },
  'transport-city': {
    truthScore: 90,
    claimTitle: 'PCMC / Pune Connectivity & Campus Bus Service',
    officialNumber: '3.5 km from Talegaon Rly Station • NH-48 Access',
    studentVerifiedNumber: '25–35 mins PCMC local train + 10 min shared auto',
    parentVerifiedNumber: 'Local train pass ~₹4k/yr vs College Bus ~₹22k/yr',
    gapExplanation:
      'While college buses offer doorstep pickup, most Akurdi/Pimpri/Chinchwad day scholars switch to the Pune–Lonavala suburban local train for massive cost savings and traffic-free punctuality.',
    swarmConsensus: {
      trustScore: 91,
      parentVotes: 94,
      verdict:
        'Parents visiting for CAP reporting recommend Talegaon Station Road lodges or staying in Nigdi/Akurdi (25 mins away).',
    },
  },
  'admission-process': {
    truthScore: 95,
    claimTitle: 'DTE 6310 CAP Reporting & Document Verification',
    officialNumber: 'State CET Cell CAP + ACAP • Helpline 02114-231666',
    studentVerifiedNumber: 'Smooth 90-min single-window check with 3 Xerox sets',
    parentVerifiedNumber: 'Zero agent fees; hostel allotment happens same day',
    gapExplanation:
      'Verification is smooth, but New Hostel rooms fill rapidly right after CAP Round 1–2; late round entrants often get Old Hostel or local Talegaon PGs.',
    swarmConsensus: {
      trustScore: 97,
      parentVotes: 174,
      verdict:
        'Arrive before 10:00 AM with 3 sets of self-attested copies + original LC/TC and immediately visit the Hostel Counter after getting your CAP fee receipt.',
    },
  },
};

export const SAMPLE_RECEIPTS = {
  openBrochure: `NMIET Talegaon - First Year B.Tech OPEN Fee Brochure
Tuition Fee: ₹1,19,130
Development Fee: ₹17,870
Total College Fee: ₹1,37,000`,
  girlsWaiver: `NMIET Talegaon - Girls EBC / OBC Scheme Quote
Tuition Fee (100% Govt Waiver): ₹0
Development Fee: ₹17,870
SPPU Exam & Eligibility Fee: ₹1,005
New Hostel + Compulsory Mess: ₹1,26,000`,
  agentInflated: `Third-Party Counselor Estimate (Check Hidden Items!)
Tuition Fee: ₹1,19,130
Development Fee: ₹17,870
Hostel Package (Estimated): ₹1,26,000
Special Placement & Training Charge: ₹15,000
Admission Processing / Counseling Charge: ₹25,000`,
};

function parseAmount(line) {
  const match = line.match(/(?:₹|rs\.?|inr)?\s*([\d,]+(?:\.\d+)?)/i);
  if (!match) return 0;
  const n = Number(match[1].replace(/,/g, ''));
  return Number.isFinite(n) ? n : 0;
}

export function analyzeFeeReceiptText(rawText = '') {
  const lines = rawText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  const items = [];
  let statedTotal = 0;
  let hasSppu = false;
  let hasHostel = false;

  lines.forEach((line, idx) => {
    const lower = line.toLowerCase();
    const amount = parseAmount(line);
    if (amount === 0 && !lower.includes('waiver') && !lower.includes('₹0')) return;

    // Skip summary total lines from double-counting
    if (lower.startsWith('total') || lower.includes('total college fee')) {
      statedTotal = amount;
      return;
    }

    let flag = 'Verified Official Item';
    let severity = 'ok'; // ok | warning | danger | saving

    if (lower.includes('placement') && amount > 0) {
      flag = 'RED FLAG: NMIET charges ₹0 extra for PCET T&P training!';
      severity = 'danger';
    } else if ((lower.includes('counseling') || lower.includes('processing') || lower.includes('donation')) && amount >= 5000) {
      flag = 'RED FLAG: Zero agent/processing capitation in CAP admissions!';
      severity = 'danger';
    } else if (lower.includes('tuition') && amount > 0) {
      flag = 'Waivable (50% for OBC/EWS Boys, 100% for Girls EBC/TFWS/SC)';
      severity = 'saving';
    } else if (lower.includes('sppu') || lower.includes('exam') || lower.includes('eligibility')) {
      hasSppu = true;
      flag = 'Annual SPPU University Fee (Recurring)';
      severity = 'ok';
    } else if (lower.includes('hostel') || lower.includes('mess')) {
      hasHostel = true;
      flag = 'Annual Full-Year Lock-In (Mess compulsory with hostel)';
      severity = 'warning';
    }

    items.push({
      id: `item-${idx}`,
      label: line.split(':')[0].trim(),
      raw: line,
      amount,
      flag,
      severity,
    });
  });

  const itemizedSum = items.reduce((acc, it) => acc + it.amount, 0);
  const missingRealities = [];
  if (!hasSppu) {
    missingRealities.push({ label: 'SPPU Exam & Eligibility Fee (unlisted)', estAnnual: 1005 });
  }
  if (!hasHostel) {
    missingRealities.push({ label: 'Commute / Train Pass or Hostel (if applicable)', estAnnual: 22000 });
  }
  missingRealities.push({ label: 'Books, Lab Coats, Project Kits & Misc', estAnnual: 14000 });

  const unlistedSum = missingRealities.reduce((acc, m) => acc + m.estAnnual, 0);
  const verifiedSum = items
    .filter((i) => i.severity !== 'danger')
    .reduce((acc, i) => acc + i.amount, 0);

  return {
    items,
    statedTotal: statedTotal || itemizedSum,
    verifiedAnnualSum: verifiedSum,
    unlistedExtrasAnnual: unlistedSum,
    realisticAnnualOutlay: verifiedSum + unlistedSum,
    realisticFourYearOutlay: (verifiedSum + unlistedSum) * 4,
    redFlagCount: items.filter((i) => i.severity === 'danger').length,
    missingRealities,
  };
}
