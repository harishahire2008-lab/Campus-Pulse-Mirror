import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateFourYearCost,
  evaluateAdmissionEligibility,
  formatINR,
} from '../src/utils/calculatorUtils.js';
import {
  countAllComments,
  addReplyToTree,
} from '../src/utils/reviewUtils.js';
import {
  safeReadStorage,
  safeWriteStorage,
  buildExportSnapshot,
  parseImportSnapshot,
} from '../src/utils/storage.js';
import { getT, getLocalizedArtifact } from '../src/utils/i18n.js';
import { simulateParentTimeline } from '../src/utils/simulatorEngine.js';
import { analyzeFeeReceiptText, SAMPLE_RECEIPTS } from '../src/utils/truthEngine.js';

test('calculateFourYearCost computes NMIET FRA fees and hostel totals accurately', () => {
  // OPEN category + New Hostel (₹1,26,000) + SPPU ₹1,005 + Deposit ₹5,000
  const openRes = calculateFourYearCost({
    programId: 'comp',
    livingId: 'new-hostel',
    scholarshipId: 'open',
  });
  assert.equal(openRes.collegeAnnualFee, 137000);
  assert.equal(openRes.recurringAnnual, 137000 + 1005 + 126000);
  assert.equal(openRes.year1Total, openRes.recurringAnnual + 5000);
  assert.equal(openRes.fourYearSavings, 0);

  // Girls EBC 100% tuition waiver + Old Hostel (₹1,14,000)
  const girlsRes = calculateFourYearCost({
    programId: 'comp',
    livingId: 'old-hostel',
    scholarshipId: 'girls-ebc',
  });
  assert.equal(girlsRes.collegeAnnualFee, 17870);
  assert.equal(girlsRes.fourYearSavings, 119130 * 4);
  assert.equal(formatINR(girlsRes.fourYearSavings), '₹4,76,520');
});

test('evaluateAdmissionEligibility matches NMIET CAP branch cutoffs and Girls/OBC waivers', () => {
  const girlsCheck = evaluateAdmissionEligibility({
    mhtCetPercentile: 90.0,
    twelfthPct: 82,
    familyIncomeLpa: 5.5,
    category: 'obc-ebc-ews',
    isFemale: true,
  });
  assert.equal(girlsCheck.bestScholarship.id, 'girls-ebc');
  assert.equal(girlsCheck.branchStatus.find((b) => b.id === 'comp').status, 'Target');
  assert.equal(girlsCheck.branchStatus.find((b) => b.id === 'entc').status, 'Safe');

  const openCheck = evaluateAdmissionEligibility({
    mhtCetPercentile: 75.0,
    twelfthPct: 78,
    familyIncomeLpa: 12,
    category: 'open',
    isFemale: false,
  });
  assert.equal(openCheck.bestScholarship.id, 'open');
  assert.equal(openCheck.branchStatus.find((b) => b.id === 'comp').status, 'Stretch');
  assert.equal(openCheck.branchStatus.find((b) => b.id === 'mech').status, 'Safe');

  const blankIncomeGirl = evaluateAdmissionEligibility({
    mhtCetPercentile: 85.0,
    twelfthPct: 80,
    familyIncomeLpa: '',
    category: 'open',
    isFemale: true,
  });
  assert.equal(blankIncomeGirl.bestScholarship.id, 'open');
});

test('countAllComments and addReplyToTree handle nested replies immutably', () => {
  const sample = [
    {
      id: 'r1',
      body: 'Top review',
      replies: [
        { id: 'r1-1', body: 'Child reply', replies: [] },
      ],
    },
  ];
  assert.equal(countAllComments(sample), 2);

  const updated = addReplyToTree(sample, 'r1-1', {
    id: 'r1-1-1',
    body: 'Grandchild reply',
    replies: [],
  });

  assert.equal(countAllComments(updated), 3);
  assert.equal(countAllComments(sample), 2);
});

test('storage helpers fall back safely in non-browser environment and validate backups', () => {
  safeWriteStorage('test_key', { hello: 'world' });
  assert.deepEqual(safeReadStorage('test_key', null), { hello: 'world' });

  const snap = buildExportSnapshot({ savedIds: ['hostel-management'] });
  const parsed = parseImportSnapshot(JSON.stringify(snap));
  assert.deepEqual(parsed.savedIds, ['hostel-management']);

  assert.throws(() => parseImportSnapshot('{"foo": 1}'), /Invalid CampusPulse backup file/);
});

test('i18n supports English, Marathi, and Hindi translations for UI and NMIET artifacts', () => {
  assert.equal(getT('en').nav3D, '3D Campus');
  assert.equal(getT('mr').nav3D, '3D कॅम्पस');
  assert.equal(getT('hi').nav3D, '3D कैंपस');

  const sampleArtifact = {
    id: 'hostel-management',
    title: 'Original Title',
    subtitle: 'Original Sub',
    category: 'Hostel',
    realityCheck: { official: 'Official EN', studentConsensus: 'Student EN' },
  };
  const mrArt = getLocalizedArtifact(sampleArtifact, 'mr');
  const hiArt = getLocalizedArtifact(sampleArtifact, 'hi');
  assert.match(mrArt.title, /वसतिगृह/);
  assert.match(hiArt.title, /हॉस्टल/);
  assert.ok(mrArt.realityCheck.official.length > 10);
  assert.ok(hiArt.realityCheck.studentConsensus.length > 10);
});

test('simulateParentTimeline generates 5-stage timeline, 3 parallel universes, and anxiety index', () => {
  const sim = simulateParentTimeline({
    cetPercentile: 92.0,
    branches: ['comp', 'it', 'entc'],
    homeCityId: 'outside',
    category: 'obc-ebc-ews',
    isFemale: true,
    livingId: 'new-hostel',
    budgetSensitivity: 'balanced',
    riskTolerance: 'placement-first',
  });

  assert.equal(sim.timeline.length, 5);
  assert.equal(sim.parallelUniverses.length, 3);
  assert.ok(sim.totalFourYearRealistic > 500000);
  assert.ok(sim.parentAnxietyIndex >= 15 && sim.parentAnxietyIndex <= 95);
  assert.ok(sim.timeline[4].annualOutflow < 0); // Post-grad Year +1 positive net savings
});

test('analyzeFeeReceiptText flags unauthorized placement/counseling charges and estimates realistic outlay', () => {
  const audit = analyzeFeeReceiptText(SAMPLE_RECEIPTS.agentInflated);
  assert.equal(audit.redFlagCount, 2);
  assert.ok(audit.realisticFourYearOutlay > audit.verifiedAnnualSum * 4);

  const girlsAudit = analyzeFeeReceiptText(SAMPLE_RECEIPTS.girlsWaiver);
  assert.equal(girlsAudit.redFlagCount, 0);
});
