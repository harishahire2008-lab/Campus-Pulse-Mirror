import nmietAcademicBuilding from '../assets/nmiet-academic-building.jpg';
import nmietCampusCourtyard from '../assets/nmiet-campus-courtyard.jpg';
import nmietCorridorShowcase from '../assets/nmiet-corridor-showcase.jpg';
import nmietBoysHostel from '../assets/nmiet-boys-hostel.jpg';
import nmietGirlsHostel from '../assets/nmiet-girls-hostel.jpg';
import nmietHostelGate from '../assets/nmiet-hostel-facility.jpg';
import nmietHostelMessBlock from '../assets/nmiet-hostel-mess-block.jpg';
import nmietHostelRoomOld from '../assets/nmiet-hostel2.jpg';
import nmietHostelRoomNew from '../assets/nmiet-hostel-mess2.jpg';
import nmietHostelCorridor from '../assets/nmiet-hostel-interior.jpg';
import nmietLabPl1 from '../assets/nmiet-lab-pl1.jpg';
import nmietProjectLab from '../assets/nmiet-project-lab.jpg';
import nmietSmartClass from '../assets/nmiet-smart-class.jpg';
import nmietLibrary1 from '../assets/nmiet-library1.jpg';
import nmietLibrary3 from '../assets/nmiet-library3.jpg';
import nmietPlacementDrive from '../assets/nmiet-placement-drive.jpg';
import nmietPlacementTraining from '../assets/nmiet-placement-training.jpg';
import nmietPlacementStats from '../assets/nmiet-placement-stats.jpg';
import nmietGym from '../assets/nmiet-gym.jpg';
import nmietSports from '../assets/nmiet-sports.jpg';

export const WEEKLY_MESS_MENU = [
  {
    day: 'Monday',
    short: 'Mon',
    breakfast: ['Poha', 'Sample', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Palak Lasooni', 'Rajma Masala', 'Dal Tadka', 'Jeera Rice', 'Chapati', 'Veg Raita', 'Gulab Jamun (Sweet)', 'Roasted Papad', 'Mango Pickle'],
    snacks: ['Bhel', 'Tea'],
    dinner: ['Veg Kofta Curry', 'Dal Banjara', 'Steamed Rice', 'Chapati', 'Salad', 'Bobby', 'Pickle'],
  },
  {
    day: 'Tuesday',
    short: 'Tue',
    breakfast: ['Veg Upma', 'Chutney', 'Boiled Eggs', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Kanda Pithala', 'Baigan Masala', 'Varan', 'Steamed Rice', 'Chapati', 'Green Salad', 'Papad', 'Chilli Pickle'],
    snacks: ['Biscuits', 'Tea'],
    dinner: ['Aloo Mutter Masala', 'Dal Hydrabadi', 'Veg Pulao', 'Chapati', 'Salad', 'Pickle'],
  },
  {
    day: 'Wednesday',
    short: 'Wed',
    breakfast: ['Idli', 'Sambhar', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Jeera Aloo', 'Methi Mutter', 'Dal Fry', 'Tadka Rice', 'Chapati', 'Salad', 'Papad', 'Thecha'],
    snacks: ['Tadka Idli', 'Tea'],
    dinner: ['Sev Bhaji', 'Eggs Curry (Special)', 'Dal Banarasi', 'Plain Rice', 'Chapati', 'Onion / Lemon', 'Roasted Papad', 'Pickle'],
  },
  {
    day: 'Thursday',
    short: 'Thu',
    breakfast: ['Wada Pav', 'Green Chilli', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Cabbage Foogath', 'Matki Rassa', 'Dal Makhani', 'Plain Rice', 'Chapati', 'Curd', 'Salad', 'Banana (Sweet)', 'Papad', 'Pickle'],
    snacks: ['Cream Roll', 'Tea'],
    dinner: ['Mushroom Mutter', 'Kadhi', 'Moong Dal Khichadi', 'Chapati', 'Salad', 'Pickle'],
  },
  {
    day: 'Friday',
    short: 'Fri',
    breakfast: ['Dhokla', 'Imly Chutney', 'Boiled Eggs', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Tomato Chutney', 'Akha Masoor', 'Dal Adraki', 'Steamed Rice', 'Chapati', 'Salad', 'Papad', 'Pickle'],
    snacks: ['Wada Pav', 'Tea'],
    dinner: ['Chole Punjabi', 'Masala Bhat', 'Puri', 'Koshimbir', 'Bobby', 'Pickle'],
  },
  {
    day: 'Saturday',
    short: 'Sat',
    breakfast: ['Sago Khichadi', 'Peanut Amti', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Dudhi Chana', 'Black Chana Masala', 'Dal Palak', 'Steamed Rice', 'Chapati', 'Sevai Kheer (Sweet)', 'Salad', 'Papad', 'Pickle'],
    snacks: ['Toast', 'Tea'],
    dinner: ['Tawa Veg Fry', 'Dal Tadka', 'Jeera Rice', 'Chapati', 'Salad', 'Thecha'],
  },
  {
    day: 'Sunday',
    short: 'Sun',
    breakfast: ['Aloo Paratha', 'Curd', 'Tea & Milk', 'Bread Jam'],
    lunch: ['Pav Bhaji', 'Tawa Pulao', 'Roasted Pav', 'Onion / Lemon', 'Papad'],
    snacks: ['Doughnut', 'Tea'],
    dinner: ['Chicken Curry (Non-Veg)', 'Paneer Mutter (Veg)', 'Dal Bukhara', 'Plain Rice', 'Chapati', 'Onion / Lemon', 'Papad'],
  },
];

export const HOSTEL_ROOM_INVENTORY = [
  {
    category: 'Lights, Fans & Power',
    items: [
      'Bright LED tube lights & ceiling fan in every 3-sharing room',
      'Individual 3-pin power socket near each bed and study desk for laptops & phone charging',
      'Corridor emergency inverter/backup lighting during outages',
    ],
  },
  {
    category: 'Beds & Study Furniture',
    items: [
      '3 steel-frame single beds with individual mattresses',
      '3 laminate study desks with drawers for books & laptops',
      '3 ergonomic chairs (one per student)',
    ],
  },
  {
    category: 'Cupboards & Personal Storage',
    items: [
      '3 separate lockable steel cupboards/wardrobes (one per student)',
      'Dedicated overhead/under-bed luggage storage space',
      'Individual study shelf & cloth-hanging hooks',
    ],
  },
  {
    category: 'Toilets, Bathrooms & Hygiene',
    items: [
      'Clean tiled common washroom blocks per floor (both Western & Indian toilet cubicles)',
      'Daily floor & bathroom housekeeping sanitization',
      '24x7 water supply + solar/electric hot water geysers (6:00 AM – 9:30 AM) + floor RO water purifiers',
    ],
  },
];

export const BUS_TIMINGS_SCHEDULE = [
  {
    route: 'NMIET College Bus — Route 1 (Pune / Wakad / Hinjewadi)',
    stops: 'Kothrud / Warje → Wakad Bridge → Ravet → Somatane Phata → NMIET Campus',
    morning: '07:05 AM pickup → 08:20 AM arrival',
    evening: '04:25 PM departure from campus',
    frequency: 'College working days (Confirm stop with +91 74230 80910)',
  },
  {
    route: 'NMIET College Bus — Route 2 (PCMC / Nigdi / Akurdi)',
    stops: 'Pimpri → Chinchwad → Akurdi → Nigdi Bhakti Shakti → Dehu Road → NMIET',
    morning: '07:30 AM pickup → 08:25 AM arrival',
    evening: '04:25 PM departure from campus',
    frequency: 'College working days (Transport Office: 02114-231666)',
  },
  {
    route: 'PMPML Public Bus — Route 305 (Direct)',
    stops: 'Nigdi (Bhakti Shakti) ↔ Dehu Road ↔ Somatane Phata ↔ Talegaon ST Stand ↔ Vadgaon Phata',
    morning: 'Starts 05:25 AM onwards',
    evening: 'Last buses ~09:30 PM',
    frequency: 'Every 15–20 mins throughout the day',
  },
  {
    route: 'Pune–Lonavala Suburban Local Train',
    stops: 'Pune Jn / Shivajinagar → Pimpri → Chinchwad → Akurdi → Talegaon Rly Station',
    morning: '06:30 AM / 07:12 AM / 07:55 AM (Reaches Talegaon ~07:45–08:25 AM)',
    evening: '04:38 PM / 05:18 PM / 06:05 PM towards Pune',
    frequency: 'Hourly / Peak suburban locals + 10 min shared auto to Vishnupuri',
  },
];

export const CAMPUS_PROFILE = {
  collegeName: "PCET's Nutan Maharashtra Institute of Engineering & Technology (NMIET)",
  shortName: 'NMIET Talegaon, Pune',
  dteCode: 'DTE Code: 6310',
  campusLocation: '“Samarth Vidya Sankul”, Vishnupuri, Talegaon Dabhade, Pune – 410507',
  accreditation: 'Autonomous • SPPU Affiliated • AICTE Approved • NAAC B++ (2.76) • NBA Accredited',
  admissionCycle: 'Admissions 2026–27 (CAP & ACAP)',
  helpline: '02114-231666 / +91 92702 52277',
  secondaryContact: '+91 95032 53340 (Prof. Ugale S. D.)',
  email: 'admission.enquiry@nmiet.edu.in',
  officialWebsite: 'https://www.nmiet.edu.in/',
  antiRaggingHelpline: '1800-180-5522 (24/7)',
  parentPortalUpdated: 'Verified via nmiet.edu.in',
  transparencyScore: 93,
  totalStudentReviews: 142,
};

export const ARTIFACTS = [
  {
    id: 'hostel-management',
    channel: 'a/NMIET_HostelManagement',
    title: 'NMIET Hostel & Mess Management: Boys/Girls Hostel Buildings, Room Photos & Annual Fees',
    subtitle:
      'Original photos of NMIET Boys Hostel, Girls Hostel, NMVPM Hostel Gate, 3-sharing rooms & Hosteller Mess at Talegaon Dabhade with official annual fee breakdown.',
    category: 'Hostel & Living',
    verifiedBadge: 'Official nmiet.edu.in + Hosteler Reviews',
    postedBy: 'u/NMIET_Hostel_Office',
    postedTime: 'Verified from nmiet.edu.in',
    upvotes: 518,
    transparencyRating: 4.3,
    realityCheck: {
      official:
        'Separate Boys & Girls hostels inside NMVPM Samarth Vidya Sankul with 3-sharing rooms, beds, study tables, Wi-Fi, hot water, water purifiers, CCTV & compulsory mess (3 meals/day).',
      studentConsensus:
        'Full academic-year commitment is mandatory (no 1-semester split). New Hostel (₹71k) has noticeably fresher rooms than Old Hostel (₹59k); Talegaon stays cool 9 months a year so fans suffice.',
    },
    quickHighlights: [
      { label: 'Old Hostel + Mess', value: '₹1,14,000 / yr' },
      { label: 'New Hostel + Mess', value: '₹1,26,000 / yr' },
      { label: 'Room Sharing', value: '3 Students / Room' },
      { label: 'Mess Policy', value: 'Compulsory (₹55,000/yr)' },
    ],
    photos: [
      {
        url: nmietHostelGate,
        title: 'NMVPM Hostel Main Gate & Security Booth',
        tag: 'Hostel Entrance',
        caption:
          'Official entrance archway of Nutan Maharashtra Vidya Prasarak Mandal (NMVPM) Hostel compound at Vishnupuri, Talegaon Dabhade with 24x7 security cabin.',
      },
      {
        url: nmietBoysHostel,
        title: 'NMIET Boys Hostel Building',
        tag: 'Boys Hostel',
        caption:
          'Multi-storey Boys Hostel block inside the Talegaon campus with fenced perimeter and resident warden supervision.',
      },
      {
        url: nmietGirlsHostel,
        title: 'NMIET Girls Hostel Building & Canteen Wing',
        tag: 'Girls Hostel',
        caption:
          'Dedicated Girls Hostel block with separate fenced compound, lady wardens, CCTV monitoring, and adjacent campus canteen access.',
      },
      {
        url: nmietHostelMessBlock,
        title: 'New Hostel Wing & Hosteller’s Mess Entrance',
        tag: 'Mess & New Block',
        caption:
          '4-storey hostel wing with dedicated Hosteller’s Mess entrance visible on the ground floor left.',
      },
      {
        url: nmietHostelRoomNew,
        title: 'New Hostel 3-Sharing Room Interior',
        tag: 'Room Interior',
        caption:
          'Furnished 3-sharing room featuring steel-frame beds with mattresses, individual study tables, chairs, wall power sockets, and window curtains.',
      },
      {
        url: nmietHostelRoomOld,
        title: 'Standard 3-Sharing Hostel Room View',
        tag: 'Study & Beds',
        caption:
          'Bright cross-ventilated 3-bed room with tiled flooring, study desks, and dual large windows.',
      },
      {
        url: nmietHostelCorridor,
        title: 'Hostel Floor Corridor',
        tag: 'Common Area',
        caption:
          'Clean tiled residential corridor with RO water purifiers and solar hot-water supply.',
      },
    ],
    feeStructureTitle: 'NMIET Official Hostel & Mess Annual Fee Structure',
    feeNote:
      'Source: nmiet.edu.in/campus-life-hostel/. Mess & breakfast are compulsory with hostel admission. Allotment is strictly for the full academic year (not per semester).',
    feeColumns: ['Hostel Block Type', 'Hostel Accommodation / Yr', 'Compulsory Mess / Yr', 'Room Configuration', 'Total Annual Cost'],
    feeRows: [
      ['Old Boys / Girls Hostel', '₹59,000', '₹55,000', '3-Sharing (Bed, Table, Fan, Wi-Fi)', '₹1,14,000'],
      ['New Boys / Girls Hostel', '₹71,000', '₹55,000', '3-Sharing (Upgraded Wing + Wi-Fi)', '₹1,26,000'],
      ['Mess Coverage (Included Above)', '—', '₹55,000 (Compulsory)', 'Breakfast + Lunch + Dinner', 'Included in Total'],
    ],
    weeklyMessMenu: WEEKLY_MESS_MENU,
    hostelInventory: HOSTEL_ROOM_INVENTORY,
    structuredSections: [
      {
        heading: 'Official Hostel Amenities & Rules (nmiet.edu.in)',
        items: [
          '3 students per room equipped with individual beds, study tables, chairs, wardrobes, and ceiling fans.',
          'High-speed campus Wi-Fi, RO drinking water purifiers, and hot water supply available on floors.',
          'Admissions are valid for the complete academic year only; mess cannot be opted out separately.',
        ],
      },
      {
        heading: 'Safety & Talegaon Campus Environment',
        items: [
          '24/7 security guards at NMVPM Hostel Gate cabin + CCTV coverage across corridors and entry points.',
          'Dedicated resident wardens in both Boys Hostel and Girls Hostel buildings.',
          'Talegaon Dabhade hill-station climate keeps nights pleasant most of the year without needing AC.',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-hr-1',
        author: 'u/Pratik_Comp26_NMIET',
        flair: "Computer Engg '26 • New Boys Hostel",
        role: 'student',
        timestamp: '4 hours ago',
        upvotes: 148,
        honestyScore: 4.3,
        pros: ['Walkable 2 mins to classrooms', 'Zero traffic headache', 'Pleasant Talegaon weather'],
        cons: ['Mess is compulsory (₹55k)', 'Full-year lock-in only'],
        body: "Parents visiting from outside Pune often ask whether to pick Old Hostel (₹59k) or New Hostel (₹71k). Spend the extra ₹12k for the New Hostel if seats are open—rooms and flooring are fresher and closer to the mess entrance. In Talegaon, weather is cool for 8–9 months so you don't miss AC at all; just keep a mosquito net for monsoon evenings. Having classrooms 2 minutes away saves 2 hours daily compared to PCMC commute.",
        replies: [
          {
            id: 'nmiet-hr-1-1',
            author: 'u/Sunita_Kulkarni_Parent',
            flair: 'Parent • Satara (CAP Round 1)',
            role: 'parent',
            timestamp: '2 hours ago',
            upvotes: 36,
            body: 'Thank you beta! Is the ₹55,000 mess fee paid together with hostel fee at admission, and is the food suitable for Maharashtrian students?',
            replies: [
              {
                id: 'nmiet-hr-1-1-1',
                author: 'u/Pratik_Comp26_NMIET',
                flair: "Computer Engg '26 • New Boys Hostel",
                role: 'student',
                timestamp: '1 hour ago',
                upvotes: 28,
                body: 'Yes ma’am, hostel + mess is allotted as one annual package. Food is simple home-style Maharashtrian/North Indian veg (poha/upma breakfast, chapati-bhaji-dal-rice lunch & dinner). Clean and hygienic.',
                replies: [],
              },
            ],
          },
        ],
      },
      {
        id: 'nmiet-hr-2',
        author: 'u/Sneha_IT27_NMIET',
        flair: "IT Engg '27 • Girls Hostel",
        role: 'student',
        timestamp: '1 day ago',
        upvotes: 104,
        honestyScore: 4.4,
        pros: ['Very safe fenced compound', 'Strict female warden', 'Canteen right outside'],
        cons: ['9:30 PM entry cutoff is strict', 'Wi-Fi slows down during exam evenings'],
        body: 'For parents worried about safety in Talegaon: the Girls Hostel is inside a fenced zone with security at the main NMVPM gate and a strict lady warden. In-time is enforced properly and parents get informed if anyone goes home on weekends. Hot water works properly in winter mornings (which actually gets quite chilly in Talegaon!).',
        replies: [],
      },
    ],
  },

  {
    id: 'academic-training',
    channel: 'a/NMIET_AcademicsAndLabs',
    title: 'NMIET Academic Buildings, Computer Labs, Smart Classrooms & Central Library',
    subtitle:
      'Original photos of NMIET Main Academic Building, PL-I Lab 321, Project Lab 325, Smart Classroom 317, and Central Library + official FRA tuition structure.',
    category: 'Academics & Labs',
    verifiedBadge: 'Autonomous • NAAC B++ • SPPU',
    postedBy: 'u/NMIET_Academics',
    postedTime: 'Verified from nmiet.edu.in',
    upvotes: 412,
    transparencyRating: 4.4,
    realityCheck: {
      official:
        'Autonomous curriculum affiliated to SPPU, NAAC B++ (CGPA 2.76), NBA accredited programs, air-conditioned labs (PL-I 321, Project Lab 325), Smart Classrooms & Central Digital Library.',
      studentConsensus:
        'PCET management + autonomous status improved syllabus speed and lab upkeep in 2025–26. Uniform dress code and 75% attendance are taken seriously; First Year top scorers regularly hit 9.5–10 SGPA.',
    },
    quickHighlights: [
      { label: 'OPEN Fee (FRA)', value: '₹1,37,000 / yr' },
      { label: 'OBC / EBC / EWS Boys', value: '₹77,435 / yr' },
      { label: 'Girls EBC / TFWS / SC', value: '₹17,870 / yr' },
      { label: 'Status', value: 'Autonomous (SPPU)' },
    ],
    photos: [
      {
        url: nmietAcademicBuilding,
        title: 'NMIET Main Academic Building Exterior',
        tag: 'Main Building',
        caption:
          'Main NMIET multi-storey academic complex housing Computer, IT, CSE(AI), AI&DS, E&TC, and Mechanical departments along with administrative offices.',
      },
      {
        url: nmietLabPl1,
        title: 'Programming Laboratory I (PL-I Lab 321)',
        tag: 'Computer Lab',
        caption:
          'Dedicated Computer Engineering programming laboratory with partitioned desktop workstations, LAN/Wi-Fi connectivity, and smart teaching wall.',
      },
      {
        url: nmietProjectLab,
        title: 'Department Project Laboratory (Lab 325)',
        tag: 'Project Lab',
        caption:
          'Spacious project & capstone laboratory at Vishnupuri campus supporting mini-projects, IoT/AI builds, and final-year engineering prototypes.',
      },
      {
        url: nmietSmartClass,
        title: 'Interactive Smart Classroom (Room 317)',
        tag: 'Smart Class',
        caption:
          'Interactive digital flat-panel classroom equipped for multimedia engineering lectures, seminars, and project presentations.',
      },
      {
        url: nmietLibrary1,
        title: 'NMIET Central Library & Digital Terminals',
        tag: 'Digital Library',
        caption:
          'Air-conditioned digital reading section inside NMIET Central Library providing IEEE/DELNET e-journals and exam prep workstations.',
      },
      {
        url: nmietLibrary3,
        title: 'Central Library Book Stacks & Reading Zone',
        tag: 'Central Library',
        caption:
          'Well-stocked reference & textbook library serving UG/PG engineering, BCA, MCA, and MBA students.',
      },
    ],
    feeStructureTitle: 'Official NMIET First Year B.Tech / Engineering Fee Structure (FRA Approved)',
    feeNote:
      'Source: nmiet.edu.in/fra-fees/. SPPU exam & eligibility fees (~₹1,005–₹1,500) apply separately. Category concessions require valid Maharashtra Domicile & MahaDBT verification.',
    feeColumns: ['Admission Category', 'Tuition Fee / Yr', 'Development Fee', 'College Total / Yr', 'Notes'],
    feeRows: [
      ['OPEN / General / OMS', '₹1,19,130', '₹17,870', '₹1,37,000', '+ ~₹1,005 SPPU Univ Fee'],
      ['OBC / EBC / EWS / SEBC (Boys)', '₹59,565', '₹17,870', '₹77,435', '50% Tuition via MahaDBT'],
      ['Girls (OBC / EWS / SEBC / EBC)', '₹0', '₹17,870', '₹17,870', '100% Tuition Waiver Scheme'],
      ['SC / ST / VJ / NT / SBC / TFWS', '₹0', '₹17,870', '₹17,870', 'Zero Tuition (Valid Docs)'],
    ],
    structuredSections: [
      {
        heading: 'UG & PG Programs Offered at NMIET (DTE 6310)',
        items: [
          'B.Tech Computer Engineering, Computer Science & Engg (CSE), CSE (Artificial Intelligence), and AI & Data Science',
          'B.Tech Information Technology (IT), Electronics & Telecommunication (E&TC), Electronics & Computer Engg, and Mechanical Engg',
          'Additional Programs: BCA, MCA, MBA, and B.Voc (Graphics & Multimedia)',
        ],
      },
      {
        heading: 'Academic Culture & PCET Autonomy Advantage',
        items: [
          'Autonomous status lets NMIET update syllabi faster with industry labs (Intel Unnati / T-Hub incubation tie-ups).',
          'Strict 75% attendance tracking and college uniform policy on campus.',
          'Active technical clubs including SAE / Quad Torc FOMBI Motorsport & IEI student chapters.',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-ar-1',
        author: 'u/Om_Dhamale_CSE27',
        flair: "Computer Engg '27 • 9.4 SGPA",
        role: 'student',
        timestamp: '6 hours ago',
        upvotes: 121,
        honestyScore: 4.5,
        pros: ['PCET autonomy updated syllabus', 'Supportive FE faculty', 'Clean smart classrooms'],
        cons: ['Strict college uniform & attendance', 'Talegaon location is quiet/rural'],
        body: 'Since NMIET became autonomous under PCET administration, lab maintenance and coding focus jumped noticeably. Lab 321 & Project Lab 325 have proper working PCs and smart boards. Parents should know there is a dress code/uniform and strict 75% attendance monitoring—great if you want a disciplined study atmosphere.',
        replies: [
          {
            id: 'nmiet-ar-1-1',
            author: 'u/Vivek_Parent_Nashik',
            flair: 'Parent • MHT-CET 90.4%ile',
            role: 'parent',
            timestamp: '3 hours ago',
            upvotes: 29,
            body: 'Does NMIET also provide extra coding/DSA training for students aiming at IT placements from Year 2?',
            replies: [
              {
                id: 'nmiet-ar-1-1-1',
                author: 'u/Om_Dhamale_CSE27',
                flair: "Computer Engg '27 • 9.4 SGPA",
                role: 'student',
                timestamp: '2 hours ago',
                upvotes: 24,
                body: 'Yes sir! PCET runs centralized aptitude + coding + soft-skills training starting from 2nd/3rd year, and students can also sit in joint PCET placement drives.',
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'training-placement',
    channel: 'a/NMIET_Placements',
    title: 'NMIET Training & Placement Cell: Official Branch Stats, PCET Joint Drives & Recruiters',
    subtitle:
      'Verified branch-wise placement chart from nmiet.edu.in (2022–25), PCET centralized placement training photos, average CTC range, and honest senior insights.',
    category: 'Careers & ROI',
    verifiedBadge: 'PCET Joint T&P + Official Stats',
    postedBy: 'u/NMIET_TnP_Cell',
    postedTime: 'Verified from nmiet.edu.in',
    upvotes: 594,
    transparencyRating: 4.4,
    realityCheck: {
      official:
        'Centralized PCET + Nutan Training & Placement Cell, pre-placement aptitude & technical grooming, top recruiters like Amazon, TCS, Infosys, Capgemini, Accenture, Wipro, HSBC, Samsung R&D, KPIT & KSB Pumps.',
      studentConsensus:
        'Realistic average package is ₹4.0–₹5.5 LPA (strong ROI vs. ₹17k–₹1.37L fee!). Top coders get ₹8–15+ LPA via PCET central drives; maintaining 7.5+ CGPA and zero live backlogs is crucial.',
    },
    quickHighlights: [
      { label: 'Average CTC Range', value: '₹4.5 – ₹5.5 LPA' },
      { label: '2024–25 Comp Placed', value: '83 Students (Comp)' },
      { label: 'T&P Ecosystem', value: 'Joint PCET Drives' },
      { label: 'Extra T&P Fee', value: '₹0 (Included)' },
    ],
    photos: [
      {
        url: nmietPlacementStats,
        title: 'Official NMIET Placement Comparison (2022–23 to 2024–25)',
        tag: 'Official Stats',
        caption:
          'Official nmiet.edu.in chart comparing placements across Computer Engg (83 in 2024-25), IT (35), E&TC (21), and Mechanical Engg (20).',
      },
      {
        url: nmietPlacementTraining,
        title: 'Campus Pre-Placement Aptitude & Tech Training Session',
        tag: 'T&P Training',
        caption:
          'Structured classroom training covering quantitative aptitude, DSA, verbal communication, and corporate interview readiness.',
      },
      {
        url: nmietPlacementDrive,
        title: 'On-Campus Recruitment Technical Interview',
        tag: 'Placement Drive',
        caption:
          '1-on-1 corporate hiring interview conducted during NMIET campus placement drive.',
      },
      {
        url: nmietCorridorShowcase,
        title: 'Student Project & Prototype Review with Industry Experts',
        tag: 'Project Showcase',
        caption:
          'NMIET engineering students presenting live software & hardware projects to senior leadership and industry evaluators.',
      },
    ],
    placementChart: [
      { year: '2022-23', comp: 58, it: 17, entc: 43, mech: 58 },
      { year: '2023-24', comp: 74, it: 44, entc: 37, mech: 39 },
      { year: '2024-25', comp: 83, it: 35, entc: 21, mech: 20 },
    ],
    feeStructureTitle: 'Placement Preparation & Corporate Training Breakdown',
    feeNote:
      'All centralized PCET T&P aptitude, mock interviews, and campus drive registrations are included in regular annual tuition with zero separate placement fees.',
    feeColumns: ['Training Module', 'Year / Sem', 'Conducted By', 'Student Fee', 'Outcome Focus'],
    feeRows: [
      ['Aptitude, Quant & Soft Skills', 'SY & TY (Sem 3–6)', 'PCET-NMIET T&P Trainers', '₹0 (Included)', 'AMCAT / Cocubes / Mass Drives'],
      ['Core Coding, DSA & SQL Prep', 'Sem 4 – Sem 7', 'Dept Mentors & Alumni', '₹0 (Included)', 'Product & Service Tech Rounds'],
      ['Mock Technical + HR Interviews', 'Sem 7', 'Industry & Alumni Panel', '₹0 (Included)', 'PCET Central Campus Drives'],
    ],
    structuredSections: [
      {
        heading: 'Key Recruiters Visiting PCET-NMIET Drives',
        items: [
          'IT & Product: TCS, Infosys, Wipro, Capgemini, Accenture, Cognizant, Tech Mahindra, e-Zest, Directi, Amazon, Adobe, Samsung R&D',
          'FinTech & Consulting: HSBC, Barclays, Persistent Systems, KPIT Technologies',
          'Core Mechanical & E&TC: KSB Pumps, GKN Sinter Metals, Elestar Crane Systems, Tata/Bosch ecosystem',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-pr-1',
        author: 'u/Atharva_Comp25_Placed',
        flair: "Computer Engg '25 • Placed @ Capgemini",
        role: 'student',
        timestamp: '5 hours ago',
        upvotes: 186,
        honestyScore: 4.5,
        pros: ['PCET central drives bring big recruiters', 'Strong ROI for low fees', 'Good aptitude prep'],
        cons: ['Core Mech/E&TC offers pay less than IT', 'Backlogs block central drive eligibility'],
        body: "Be realistic and look at the ROI: if you're paying ₹17k–₹77k (or even ₹1.37L OPEN) and getting access to PCET's centralized placement drives with Capgemini, Accenture, KPIT, TCS, and Infosys, NMIET delivers solid value. Computer & IT placements are strongest (83 Comp + 35 IT in 2024–25 per the official chart). Make sure you keep 0 backlogs and 7.5+ CGPA by Sem 6.",
        replies: [
          {
            id: 'nmiet-pr-1-1',
            author: 'u/Sanjay_Parent_Pune',
            flair: 'Parent • Comparing Pune CET Colleges',
            role: 'parent',
            timestamp: '3 hours ago',
            upvotes: 41,
            body: 'Do NMIET students actually sit for the same companies as PCCOE/PCET central drives?',
            replies: [
              {
                id: 'nmiet-pr-1-1-1',
                author: 'u/Atharva_Comp25_Placed',
                flair: "Computer Engg '25 • Placed @ Capgemini",
                role: 'student',
                timestamp: '2 hours ago',
                upvotes: 47,
                body: 'Yes sir, for a huge number of pool/centralized PCET drives, NMIET students participate alongside PCCOE/PCCOE&R subject to each company’s 10th/12th/CGPA criteria.',
                replies: [],
              },
            ],
          },
        ],
      },
    ],
  },

  {
    id: 'scholarships-fees',
    channel: 'a/NMIET_FRA_FeesAndAid',
    title: 'NMIET Category-Wise FRA Fees, MahaDBT Scholarships & Girls Free Tuition Scheme',
    subtitle:
      'Official Maharashtra FRA approved tuition & development fees across OPEN, OBC/EBC/EWS, Girls 100% Tuition Waiver, TFWS, and SC/ST/VJNT categories.',
    category: 'Fees & Aid',
    verifiedBadge: 'FRA Maharashtra Regulated',
    postedBy: 'u/NMIET_Accounts_Desk',
    postedTime: 'Verified 2026–27 Guide',
    upvotes: 342,
    transparencyRating: 4.7,
    realityCheck: {
      official:
        'Fees strictly regulated by Maharashtra Fees Regulating Authority (FRA). Eligible Girls (OBC/EWS/SEBC/EBC) & TFWS/SC/ST/VJNT students pay ₹0 tuition (only ₹17,870 development fee).',
      studentConsensus:
        'Zero capitation or hidden donation in CAP admissions. Keep Income Certificate, Non-Creamy Layer, and Aadhaar-seeded bank account ready before CAP reporting so MahaDBT scholarship approves cleanly.',
    },
    quickHighlights: [
      { label: 'OPEN Total Fee', value: '₹1,37,000 / yr' },
      { label: 'OBC/EBC/EWS Boys', value: '₹77,435 / yr' },
      { label: 'Girls Waiver / TFWS', value: '₹17,870 / yr' },
      { label: 'Portal', value: 'MahaDBT Verified' },
    ],
    photos: [
      {
        url: nmietAcademicBuilding,
        title: 'NMIET Administrative & Accounts Block',
        tag: 'Accounts Desk',
        caption:
          'Student section & MahaDBT scholarship verification counter inside NMIET Main Building, Vishnupuri.',
      },
      {
        url: nmietCorridorShowcase,
        title: 'Merit & Autonomous Academic Cohort',
        tag: 'Scholars',
        caption:
          'NMIET students participating in technical symposiums and funded innovation showcases.',
      },
    ],
    feeStructureTitle: '4-Year College Fee Summary by Maharashtra Category (Excluding Hostel)',
    feeNote:
      'SPPU examination, eligibility, and enrollment charges (~₹1,005 in Year 1) are extra. Girls with family income ≤ ₹8 LPA under EBC/OBC/SEBC/EWS qualify for 100% tuition fee waiver.',
    feeColumns: ['Student Category', 'Annual College Fee', '4-Yr College Total', 'Scholarship Source', 'Key Requirement'],
    feeRows: [
      ['OPEN / OMS (No Waiver)', '₹1,37,000', '₹5,48,000', 'None', 'Standard CAP / ACAP'],
      ['OBC / EBC / EWS / SEBC (Boys)', '₹77,435', '₹3,09,740', 'MahaDBT 50% Tuition', 'Income < ₹8 LPA + Domicile'],
      ['Girls (EBC / OBC / EWS / SEBC)', '₹17,870', '₹71,480', 'Govt 100% Girls Tuition Waiver', 'Income ≤ ₹8 LPA + MahaDBT'],
      ['TFWS / SC / ST / VJ / NT / SBC', '₹17,870', '₹71,480', '100% Tuition Waiver', 'CAP TFWS Seat / Caste Validity'],
    ],
    structuredSections: [
      {
        heading: 'MahaDBT & Education Loan Checklist for Parents',
        items: [
          'Ensure student’s Aadhaar is linked & NPCI-seeded to their active bank account for MahaDBT DBT.',
          'Obtain valid Tehsildar Income Certificate (< ₹8 LPA) & Non-Creamy Layer (for OBC/VJNT/SBC) before CAP Round 1.',
          'Bonafide certificate for bank education loans (SBI Vidya Lakshmi / Bank of Maharashtra) is issued within 2 days of fee receipt.',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-sf-1',
        author: 'u/Vaishnavi_EBC_Girl26',
        flair: "IT '26 • Girls 100% Tuition Waiver",
        role: 'student',
        timestamp: '1 day ago',
        upvotes: 132,
        honestyScore: 4.8,
        pros: ['Paid only ₹17,870/yr college fee', 'Student section helps with MahaDBT'],
        cons: ['Long queue at student counter in Sept–Oct for MahaDBT submission'],
        body: 'Because of the Maharashtra Government Girls tuition fee waiver (family income under ₹8 LPA), my entire annual college fee was just ₹17,870 + ₹1,005 university fee! Parents, please keep your Income Certificate, Ration Card, and Domicile ready in July itself so you don’t get stuck paying full OPEN fee temporarily.',
        replies: [],
      },
    ],
  },

  {
    id: 'campus-safety-life',
    channel: 'a/NMIET_CampusBuildingsAndLife',
    title: 'NMIET All Campus Buildings, Central Courtyard, Sports Grounds & Gymkhana',
    subtitle:
      'Explore all NMIET Talegaon campus buildings: Central Courtyard, Main Academic Block, Sports Courts, Indoor Gymkhana, and anti-ragging campus safety.',
    category: 'Buildings & Life',
    verifiedBadge: 'Original Campus Photos + Safety',
    postedBy: 'u/NMIET_Student_Council',
    postedTime: 'Verified from nmiet.edu.in',
    upvotes: 318,
    transparencyRating: 4.5,
    realityCheck: {
      official:
        'Samarth Vidya Sankul gated campus in Vishnupuri with academic wings, central courtyard, outdoor badminton/volleyball/cricket grounds, indoor gymnasium, Wi-Fi campus & anti-ragging squad.',
      studentConsensus:
        'Safe, distraction-free campus away from city chaos. Active motorsport/Quad Torc club & annual cultural/tech events; canteen food is affordable and clean.',
    },
    quickHighlights: [
      { label: 'Campus Area', value: 'Samarth Vidya Sankul' },
      { label: 'Sports', value: 'Badminton, Cricket, Gym' },
      { label: 'Anti-Ragging', value: 'Zero-Tolerance Cell' },
      { label: 'Wi-Fi', value: 'Campus-Wide Enabled' },
    ],
    photos: [
      {
        url: nmietCampusCourtyard,
        title: 'NMIET Central Campus Courtyard & Surrounding Academic Wings',
        tag: 'Campus Courtyard',
        caption:
          'Inner landscaped quadrangle surrounded by multi-storey NMIET classroom & laboratory wings during student tech gathering.',
      },
      {
        url: nmietAcademicBuilding,
        title: 'NMIET Main Academic Building & Ground Frontage',
        tag: 'Main Building',
        caption:
          'Front elevation of the primary NMIET engineering building facing the campus sports ground.',
      },
      {
        url: nmietSports,
        title: 'Outdoor Badminton Courts & Campus Playground',
        tag: 'Sports Ground',
        caption:
          'Students playing badminton on the outdoor sports complex with hostel/academic buildings in the backdrop.',
      },
      {
        url: nmietGym,
        title: 'NMIET Indoor Gymnasium & Carrom / Sports Room',
        tag: 'Gymkhana',
        caption:
          'On-campus multi-gym equipment, weight benches, dumbbells, exercise cycle, and indoor carrom/table games.',
      },
    ],
    feeStructureTitle: 'Campus Wellness, Sports & Student Activity Coverage',
    feeNote:
      'Gymkhana, library access, campus Wi-Fi, and sports grounds are included within the annual Development Fee (₹17,870).',
    feeColumns: ['Campus Facility', 'Location', 'Timings', 'Extra Fee', 'Access'],
    feeRows: [
      ['Indoor Gymkhana & Carrom/TT', 'Gymkhana Wing', 'Morning & Evening Slots', '₹0 (Included)', 'All NMIET Students'],
      ['Outdoor Badminton & Playground', 'Front Campus Ground', '6:30 AM – 6:30 PM', '₹0 (Included)', 'Tournaments + Daily Practice'],
      ['Central & Digital Library', 'Main Academic Block', '8:30 AM – 6:00 PM (Extended Exams)', '₹0 (Included)', 'ID Card Borrow + IEEE'],
      ['Campus Wi-Fi Network', 'Academic + Hostel Blocks', '24/7 Access', '₹0 (Included)', 'Student Login ID'],
    ],
    structuredSections: [
      {
        heading: 'Student Clubs, Sports & Safety',
        items: [
          'NMIET Motorsports (Quad Torc FOMBI Runner-Up team), Coding Club, IEEE/IEI Chapters, and Cultural Fest.',
          'Strict Anti-Ragging Squad & Women’s Grievance / Internal Complaints Committee.',
          'Nearest multi-specialty hospitals in Talegaon Dabhade (MIMER / Pawana Hospital) within 10–12 mins.',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-cs-1',
        author: 'u/Rutuja_Mech26_NMIET',
        flair: "Mechanical '26 • Motorsport Team",
        role: 'student',
        timestamp: '2 days ago',
        upvotes: 95,
        honestyScore: 4.5,
        pros: ['Active Quad Torc & project clubs', 'Safe peaceful Talegaon campus', 'Zero ragging'],
        cons: ['Not inside central Pune nightlife', 'Need local auto/bus to go to Talegaon market'],
        body: 'If you want your child in a safe, focused engineering environment without Pune city traffic and distractions, Vishnupuri Talegaon is great. Seniors are genuinely helpful—especially in Mechanical/CSE clubs where we built actual off-road buggies and won national runner-up trophies!',
        replies: [],
      },
    ],
  },

  {
    id: 'transport-city',
    channel: 'a/NMIET_TransportAndTalegaon',
    title: 'NMIET Connectivity, College Bus, Talegaon Local Train & Visiting Parent Stay Guide',
    subtitle:
      'How students commute from Pune, PCMC (Nigdi/Akurdi/Chinchwad), and Lonavala to Vishnupuri Talegaon Dabhade, plus nearby parent stay options.',
    category: 'Transit & City',
    verifiedBadge: 'Location & Transit Guide',
    postedBy: 'u/NMIET_Transport_Desk',
    postedTime: 'Verified Route Info',
    upvotes: 229,
    transparencyRating: 4.2,
    realityCheck: {
      official:
        'Located at Samarth Vidya Sankul, Vishnupuri, Talegaon Dabhade (near Vadgaon Phata / Old Mumbai-Pune Highway NH-48) with college bus facility and easy Talegaon Railway Station access.',
      studentConsensus:
        'Pune–Lonavala local suburban trains stop at Talegaon Station (~10 mins by auto/bus from campus), making daily PCMC commute very affordable for day scholars.',
    },
    quickHighlights: [
      { label: 'Talegaon Rly Stn', value: '~3.5 km (10 mins)' },
      { label: 'PCMC (Akurdi/Nigdi)', value: '25–35 mins Train/Bus' },
      { label: 'Highway Access', value: 'NH-48 / Expressway' },
      { label: 'Pune Airport', value: '~42 km (1 hr 15m)' },
    ],
    photos: [
      {
        url: nmietHostelGate,
        title: 'Samarth Vidya Sankul Campus Entry Road (Vishnupuri)',
        tag: 'Campus Access',
        caption:
          'Main entry road to the NMVPM / NMIET Vishnupuri campus off Vadgaon Phata / Talegaon Highway.',
      },
      {
        url: nmietAcademicBuilding,
        title: 'NMIET Academic Campus Grounds',
        tag: 'Campus Parking',
        caption:
          'Open campus frontage with student two-wheeler/bus access and visitor parking during admission week.',
      },
    ],
    feeStructureTitle: 'Commute & Visiting Parent Stay Reference',
    feeNote:
      'Day scholars coming from Pimpri-Chinchwad, Wakad, or Pune can compare NMIET bus facility vs. Pune–Talegaon local train pass.',
    feeColumns: ['Commute / Stay Option', 'Route / Distance', 'Estimated Time', 'Approx. Cost', 'Best For'],
    feeRows: [
      ['College Bus Facility', 'PCMC / Pune Major Corridors', '35 – 60 mins', '~₹20,000 – ₹26,000 / yr', 'Doorstep Pickup Comfort'],
      ['Pune–Lonavala Local Train + Auto', 'Shivajinagar/Pimpri → Talegaon', '25 – 45 mins', '~₹3,500 – ₹5,000 / yr', 'Most Economical Day Scholars'],
      ['Talegaon Local Lodges (Parent Stay)', 'Vadgaon Phata / Station Rd (2–4 km)', '5 – 10 mins', '₹1,200 – ₹2,500 / night', 'CAP Reporting Day Parents'],
    ],
    busSchedule: BUS_TIMINGS_SCHEDULE,
    structuredSections: [
      {
        heading: 'Directions for Visiting Parents (CAP Reporting)',
        items: [
          'Address: Samarth Vidya Sankul, Vishnupuri, Talegaon Dabhade, Tal. Maval, Dist. Pune – 410507.',
          'By Train: Alight at Talegaon Railway Station (Pune–Lonavala line); shared autos/buses reach Vishnupuri in ~10 minutes.',
          'By Road: Take Vadgaon Phata / Talegaon exit on Old Mumbai–Pune Highway (NH-48).',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-tc-1',
        author: 'u/Kunal_Akurdi_DayScholar',
        flair: "E&TC '26 • PCMC Commuter",
        role: 'student',
        timestamp: '3 days ago',
        upvotes: 68,
        honestyScore: 4.3,
        pros: ['Pune local train is super cheap & punctual', 'College bus covers PCMC routes'],
        cons: ['Last 3 km from station needs auto/bus', 'Morning 8 AM trains get busy'],
        body: 'If you live anywhere from Shivajinagar, Khadki, Pimpri, Chinchwad, Akurdi, or Nigdi, taking the Pune–Lonavala local train to Talegaon + 10 min shared auto is dirt cheap and never gets stuck in Hinjewadi/highway traffic. Students from Wakad/Baner usually prefer the college bus or NMIET hostel.',
        replies: [],
      },
    ],
  },

  {
    id: 'admission-process',
    channel: 'a/NMIET_Admissions2026',
    title: 'NMIET 2026–27 Admission Guide (DTE 6310): CAP Rounds, ACAP/ILA & Reporting Documents',
    subtitle:
      'Step-by-step guide for First Year (FE), Direct Second Year (DSE), BCA/MCA/MBA admissions at NMIET Talegaon, helpline numbers, and document checklist.',
    category: 'Admissions 2026',
    verifiedBadge: 'DTE Code 6310 Official',
    postedBy: 'u/NMIET_Admission_Cell',
    postedTime: 'Updated for 2026–27',
    upvotes: 465,
    transparencyRating: 4.8,
    realityCheck: {
      official:
        'Admissions strictly through Maharashtra State CET Cell CAP Rounds (MHT-CET / JEE Main) + Institute-Level / ACAP seats under DTE Code 6310. Enquiries: 02114-231666 / +91 92702 52277.',
      studentConsensus:
        'CAP verification at NMIET is smooth and staff are helpful; bring 3 photocopy sets of every certificate + original MahaDBT caste/income docs to lock fee concession on the spot.',
    },
    quickHighlights: [
      { label: 'DTE Institute Code', value: '6310' },
      { label: 'Entrance Exams', value: 'MHT-CET / JEE Main' },
      { label: 'Admission Desk', value: '+91 92702 52277' },
      { label: 'Email', value: 'admission.enquiry@nmiet.edu.in' },
    ],
    photos: [
      {
        url: nmietAcademicBuilding,
        title: 'NMIET Admission & Counseling Complex',
        tag: 'Reporting Block',
        caption:
          'Main NMIET building where CAP physical reporting, document verification, and hostel allotment take place.',
      },
      {
        url: nmietSmartClass,
        title: 'Department Counseling & Orientation Room',
        tag: 'Orientation',
        caption:
          'Interactive smart room used for parent orientation briefings and branch counseling.',
      },
    ],
    feeStructureTitle: 'Admission & Reporting Fee Verification Checklist',
    feeNote:
      'Never pay any unauthorized third party. All fees are paid officially at the NMIET Accounts Counter / Official Portal against a printed institute receipt.',
    feeColumns: ['Admission Stream', 'Governing Body', 'Fee Basis', 'Where to Confirm', 'Contact'],
    feeRows: [
      ['First Year B.Tech (FE)', 'State CET Cell CAP / ACAP', 'FRA Category Fee (₹17.8k – ₹1.37L)', 'Block-A Student Section', '02114-231666'],
      ['Direct Second Year (DSE)', 'State CET Cell CAP', 'Diploma Marks + FRA Category', 'Block-A Student Section', '+91 92702 52277'],
      ['BCA / MCA / MBA', 'CET Cell / Institute Portal', 'Program FRA / Approved Tariff', 'PG / Mgmt Admission Cell', 'admission.enquiry@nmiet.edu.in'],
    ],
    structuredSections: [
      {
        heading: 'Mandatory Original Documents + 3 Photocopy Sets',
        items: [
          'CAP Allotment Letter & Seat Acceptance Receipt + MHT-CET / JEE Main Scorecard',
          '10th & 12th (HSC) Marksheets + College Leaving / Transfer Certificate (LC/TC) + Migration (if OMS/CBSE/ISC)',
          'Maharashtra Domicile / Nationality Certificate + Aadhaar Card + 4 Passport Photos',
          'For Fee Concession: Caste Certificate, Caste Validity, Non-Creamy Layer (OBC/VJNT/SBC), EWS/Income Certificate (< ₹8L)',
        ],
      },
    ],
    reviews: [
      {
        id: 'nmiet-adm-1',
        author: 'u/Rajendra_Parent_Solapur',
        flair: 'Parent • Completed CAP Reporting',
        role: 'parent',
        timestamp: '12 hours ago',
        upvotes: 174,
        honestyScore: 4.8,
        pros: ['Helpful admission faculty', 'Clear FRA fee receipt', 'Instant hostel allotment counter'],
        cons: ['New Hostel rooms fill fast after CAP Round 2'],
        body: 'We traveled from Solapur for CAP Round 1 reporting at NMIET Talegaon (DTE 6310). Prof. Ugale & the student section staff guided us smoothly through MahaDBT EBC verification and hostel allotment in under 2 hours. Advice to new parents: check the New Hostel room right after completing your CAP admission receipt so you get preferred allocation!',
        replies: [],
      },
    ],
  },
];
