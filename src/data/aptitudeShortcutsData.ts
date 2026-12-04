/**
 * ASPIRE1 — APTITUDE & MENTAL ABILITY 25/25 SHORTCUTS & SPEED FORMULAS
 *
 * Official compilation of 15-second calculation shortcuts, formulas,
 * and high-yield problem templates for the 25 Aptitude questions in TNPSC Prelims.
 */

export interface AptitudeShortcutItem {
  id: string;
  topicId: string;
  topicNameEn: string;
  topicNameTa: string;
  formulaTitleEn: string;
  formulaTitleTa: string;
  formulaSyntax: string;
  shortcutExplanationEn: string;
  shortcutExplanationTa: string;
  exampleProblemEn: string;
  exampleProblemTa: string;
  stepByStepSolutionEn: string[];
  stepByStepSolutionTa: string[];
  quickCheck: {
    questionEn: string;
    questionTa: string;
    options: string[];
    correctAnswer: string;
    explanationEn: string;
    explanationTa: string;
  };
  timeToSolveSeconds: number;
  pyqFrequency: string;
  tags: string[];
}

export const APTITUDE_SHORTCUTS_VAULT: AptitudeShortcutItem[] = [
  // 1. TIME & WORK (காலம் & வேலை)
  {
    id: 'apt-tw-1',
    topicId: 'time-and-work',
    topicNameEn: 'Time & Work',
    topicNameTa: 'காலம் மற்றும் வேலை',
    formulaTitleEn: 'Two Workers Joint Time Formula',
    formulaTitleTa: 'இருவர் இணைந்து செய்யும் வேலைக்கான குறுக்குவழி',
    formulaSyntax: 'Time = (A × B) / (A + B) days',
    shortcutExplanationEn: 'If person A completes a work in A days and person B completes the same work in B days, they complete it together in (A × B) / (A + B) days.',
    shortcutExplanationTa: 'ஒரு வேலையை A என்பவர் A நாட்களிலும், B என்பவர் B நாட்களிலும் முடித்தால், இருவரும் இணைந்து அந்த வேலையை (A × B) / (A + B) நாட்களில் முடிப்பர்.',
    exampleProblemEn: 'Ravi can do a job in 12 days and Suresh can do the same job in 24 days. How many days will they take working together?',
    exampleProblemTa: 'ரவி ஒரு வேலையை 12 நாட்களிலும், சுரேஷ் அதே வேலையை 24 நாட்களிலும் முடித்தால், இருவரும் சேர்ந்து எத்தனை நாட்களில் முடிப்பார்கள்?',
    stepByStepSolutionEn: [
      'Identify A = 12, B = 24',
      'Numerator: 12 × 24 = 288',
      'Denominator: 12 + 24 = 36',
      'Result: 288 / 36 = 8 days.',
    ],
    stepByStepSolutionTa: [
      'A = 12 நாட்கள், B = 24 நாட்கள்',
      'தொகுதி: 12 × 24 = 288',
      'பகுதி: 12 + 24 = 36',
      'விடை: 288 / 36 = 8 நாட்கள்.',
    ],
    quickCheck: {
      questionEn: 'Kavitha does a work in 10 days and Priya does it in 15 days. Working together, they finish in:',
      questionTa: 'கவிதா ஒரு வேலையை 10 நாட்களிலும், பிரியா 15 நாட்களிலும் செய்கிறார்கள். இருவரும் சேர்ந்தால் எத்தனை நாட்கள்?',
      options: ['5 days', '6 days', '7.5 days', '8 days'],
      correctAnswer: '6 days',
      explanationEn: '(10 × 15) / (10 + 15) = 150 / 25 = 6 days.',
      explanationTa: '(10 × 15) / (10 + 15) = 150 / 25 = 6 நாட்கள்.',
    },
    timeToSolveSeconds: 15,
    pyqFrequency: '2024 Group 4, 2022 Group 2, 2019 Group 4',
    tags: ['Time & Work', 'Unitary Method', 'Aptitude'],
  },
  {
    id: 'apt-tw-2',
    topicId: 'time-and-work',
    topicNameEn: 'Time & Work',
    topicNameTa: 'காலம் மற்றும் வேலை',
    formulaTitleEn: 'Chain Rule (Men × Days × Hours = Work)',
    formulaTitleTa: 'சங்கிலித் தொடர்பு விதி (ஆட்கள் × நாட்கள் × மணிகள்)',
    formulaSyntax: '(M₁ × D₁ × H₁) / W₁ = (M₂ × D₂ × H₂) / W₂',
    shortcutExplanationEn: 'When the number of men, days, hours, or work changes, use the ratio invariant chain rule.',
    shortcutExplanationTa: 'ஆட்கள், நாட்கள், வேலை நேரம் மாறும் போது இந்தச் சங்கிலி விதி மூலம் நொடிகளில் விடை காணலாம்.',
    exampleProblemEn: '15 men can complete a work in 20 days working 8 hours a day. In how many days can 20 men finish it working 6 hours a day?',
    exampleProblemTa: '15 ஆட்கள் தினமும் 8 மணி நேரம் வேலை செய்து 20 நாட்களில் முடிக்கின்றனர் எனில், 20 ஆட்கள் தினமும் 6 மணி நேரம் வேலை செய்து எத்தனை நாட்களில் முடிப்பர்?',
    stepByStepSolutionEn: [
      '(15 × 20 × 8) / 1 = (20 × D₂ × 6) / 1',
      '2400 = 120 × D₂',
      'D₂ = 2400 / 120 = 20 days.',
    ],
    stepByStepSolutionTa: [
      '(15 × 20 × 8) / 1 = (20 × D₂ × 6) / 1',
      '2400 = 120 × D₂',
      'D₂ = 2400 / 120 = 20 நாட்கள்.',
    ],
    quickCheck: {
      questionEn: '12 men complete a work in 15 days. How many men are needed to finish in 10 days?',
      questionTa: '12 ஆட்கள் ஒரு வேலையை 15 நாட்களில் முடித்தால், 10 நாட்களில் முடிக்க எத்தனை ஆட்கள் தேவை?',
      options: ['16 men', '18 men', '20 men', '22 men'],
      correctAnswer: '18 men',
      explanationEn: 'M₁ × D₁ = M₂ × D₂ → 12 × 15 = M₂ × 10 → M₂ = 180 / 10 = 18 men.',
      explanationTa: 'M₁ × D₁ = M₂ × D₂ → 12 × 15 = M₂ × 10 → M₂ = 180 / 10 = 18 ஆட்கள்.',
    },
    timeToSolveSeconds: 20,
    pyqFrequency: '2024 Group 4, 2021 Group 1',
    tags: ['Chain Rule', 'Men Days', 'Aptitude'],
  },

  // 2. SIMPLE & COMPOUND INTEREST (தனிவட்டி & கூட்டுவட்டி)
  {
    id: 'apt-si-1',
    topicId: 'simple-compound-interest',
    topicNameEn: 'Simple & Compound Interest',
    topicNameTa: 'தனிவட்டி மற்றும் கூட்டுவட்டி',
    formulaTitleEn: 'Difference between CI and SI for 2 Years',
    formulaTitleTa: '2 ஆண்டுகளுக்கு கூட்டுவட்டி மற்றும் தனிவட்டி வித்தியாசம்',
    formulaSyntax: 'Difference (D) = P × (R / 100)²',
    shortcutExplanationEn: 'The difference between Compound Interest and Simple Interest for 2 years at R% per annum is strictly P × (R/100)². TNPSC repeats this exact question almost every year.',
    shortcutExplanationTa: '2 ஆண்டுகளுக்கு R% வீதத்தில் கூட்டுவட்டிக்கும் தனிவட்டிக்கும் உள்ள வித்தியாசம் D = P × (R / 100)². இது TNPSC தேர்வுகளில் ஆண்டுதோறும் கேட்கப்படும் நிலையான வினா.',
    exampleProblemEn: 'The difference between CI and SI on ₹5,000 for 2 years at 10% per annum is:',
    exampleProblemTa: '₹5,000 அசலுக்கு 10% ஆண்டு வட்டியில் 2 ஆண்டுகளுக்கு கிடைக்கும் கூட்டுவட்டி மற்றும் தனிவட்டியின் வித்தியாசம்:',
    stepByStepSolutionEn: [
      'P = 5000, R = 10, N = 2',
      'D = 5000 × (10 / 100)²',
      'D = 5000 × (1/10)² = 5000 / 100 = ₹50.',
    ],
    stepByStepSolutionTa: [
      'P = 5000, R = 10, N = 2',
      'D = 5000 × (10 / 100)²',
      'D = 5000 × (1/10)² = 5000 / 100 = ₹50.',
    ],
    quickCheck: {
      questionEn: 'Difference between CI and SI on ₹8,000 for 2 years at 5% per annum is:',
      questionTa: '₹8,000 அசலுக்கு 5% ஆண்டு வட்டியில் 2 ஆண்டுகளுக்கு கூட்டுவட்டி மற்றும் தனிவட்டி வித்தியாசம்:',
      options: ['₹15', '₹20', '₹25', '₹30'],
      correctAnswer: '₹20',
      explanationEn: 'D = 8000 × (5/100)² = 8000 × (1/400) = ₹20.',
      explanationTa: 'D = 8000 × (5/100)² = 8000 × (1/400) = ₹20.',
    },
    timeToSolveSeconds: 15,
    pyqFrequency: '2024 Group 4, 2022 Group 2, 2023 Group 3',
    tags: ['Interest', 'CI and SI', 'Aptitude High Priority'],
  },
  {
    id: 'apt-si-2',
    topicId: 'simple-compound-interest',
    topicNameEn: 'Simple & Compound Interest',
    topicNameTa: 'தனிவட்டி மற்றும் கூட்டுவட்டி',
    formulaTitleEn: 'Doubling of Sum in Simple Interest',
    formulaTitleTa: 'தனிவட்டியில் அசல் இரட்டிப்பாகும் காலம்',
    formulaSyntax: 'N × R = 100 (for 2x) or N × R = (k - 1) × 100',
    shortcutExplanationEn: 'A sum of money doubles itself in N years at R% simple interest when N × R = 100. If it becomes k times, N × R = (k - 1) × 100.',
    shortcutExplanationTa: 'தனிவட்டியில் ஒரு தொகை இரட்டிப்பாக N × R = 100; k மடங்காக N × R = (k - 1) × 100.',
    exampleProblemEn: 'In how many years will a sum of money double itself at 12.5% per annum simple interest?',
    exampleProblemTa: 'ஒரு குறிப்பிட்ட தொகையானது 12.5% தனிவட்டி வீதத்தில் எத்தனை ஆண்டுகளில் இரட்டிப்பாகும்?',
    stepByStepSolutionEn: [
      'N × R = 100',
      'N × 12.5 = 100',
      'N = 100 / 12.5 = 8 years.',
    ],
    stepByStepSolutionTa: [
      'N × R = 100',
      'N × 12.5 = 100',
      'N = 100 / 12.5 = 8 ஆண்டுகள்.',
    ],
    quickCheck: {
      questionEn: 'A sum triples itself in 10 years at simple interest. The rate of interest is:',
      questionTa: 'ஒரு தொகை தனிவட்டியில் 10 ஆண்டுகளில் 3 மடங்காகிறது எனில், வட்டி வீதம் என்ன?',
      options: ['10%', '15%', '20%', '25%'],
      correctAnswer: '20%',
      explanationEn: 'N × R = (3 - 1) × 100 → 10 × R = 200 → R = 20%.',
      explanationTa: 'N × R = (3 - 1) × 100 → 10 × R = 200 → R = 20%.',
    },
    timeToSolveSeconds: 10,
    pyqFrequency: '2022 Group 4, 2021 Group 1',
    tags: ['Simple Interest', 'Doubling Sum', 'Aptitude'],
  },

  // 3. LCM & HCF (மீ.சி.ம & மீ.பொ.வ)
  {
    id: 'apt-lcm-1',
    topicId: 'lcm-and-hcf',
    topicNameEn: 'LCM & HCF',
    topicNameTa: 'மீ.சி.ம மற்றும் மீ.பொ.வ',
    formulaTitleEn: 'Product of Two Numbers Formula',
    formulaTitleTa: 'இரு எண்களின் பெருக்கற்பலன் விதி',
    formulaSyntax: 'Number₁ × Number₂ = LCM × HCF',
    shortcutExplanationEn: 'The product of two numbers is always equal to the product of their LCM and HCF.',
    shortcutExplanationTa: 'இரு எண்களின் பெருக்கற்பலனானது அவற்றின் மீ.சி.ம மற்றும் மீ.பொ.வ-ன் பெருக்கற்பலனுக்கு சமம்.',
    exampleProblemEn: 'The HCF of two numbers is 11 and their LCM is 7700. If one number is 275, find the other.',
    exampleProblemTa: 'இரு எண்களின் மீ.பொ.வ 11 மற்றும் மீ.சி.ம 7700. ஒரு எண் 275 எனில், மற்றொரு எண் என்ன?',
    stepByStepSolutionEn: [
      '275 × x = 7700 × 11',
      'x = (7700 × 11) / 275',
      'Divide 275 by 11 = 25',
      'x = 7700 / 25 = 308.',
    ],
    stepByStepSolutionTa: [
      '275 × x = 7700 × 11',
      'x = (7700 × 11) / 275',
      '275-ஐ 11-ஆல் வகுத்தால் = 25',
      'x = 7700 / 25 = 308.',
    ],
    quickCheck: {
      questionEn: 'LCM of two numbers is 48 and HCF is 8. If one number is 24, the other is:',
      questionTa: 'இரு எண்களின் மீ.சி.ம 48 மற்றும் மீ.பொ.வ 8. ஒரு எண் 24 எனில் மற்றொரு எண்:',
      options: ['12', '16', '18', '24'],
      correctAnswer: '16',
      explanationEn: '24 × x = 48 × 8 → x = 384 / 24 = 16.',
      explanationTa: '24 × x = 48 × 8 → x = 384 / 24 = 16.',
    },
    timeToSolveSeconds: 15,
    pyqFrequency: '2024 Group 4, 2022 Group 2, 2019 Group 4',
    tags: ['LCM HCF', 'Product Rule', 'Aptitude'],
  },
  {
    id: 'apt-lcm-2',
    topicId: 'lcm-and-hcf',
    topicNameEn: 'LCM & HCF',
    topicNameTa: 'மீ.சி.ம மற்றும் மீ.பொ.வ',
    formulaTitleEn: 'LCM and HCF of Fractions',
    formulaTitleTa: 'பின்னங்களின் மீ.சி.ம மற்றும் மீ.பொ.வ',
    formulaSyntax: 'LCM of Fractions = (LCM of Numerators) / (HCF of Denominators)',
    shortcutExplanationEn: 'To find the LCM of fractions, take LCM of the tops and divide by HCF of bottoms. For HCF, take HCF of tops and divide by LCM of bottoms.',
    shortcutExplanationTa: 'பின்னங்களின் மீ.சி.ம = (தொகுதிகளின் மீ.சி.ம) / (பகுதிகளின் மீ.பொ.வ). பின்னங்களின் மீ.பொ.வ = (தொகுதிகளின் மீ.பொ.வ) / (பகுதிகளின் மீ.சி.ம).',
    exampleProblemEn: 'Find the LCM of 2/3, 8/9, 16/81 and 10/27.',
    exampleProblemTa: '2/3, 8/9, 16/81, 10/27 ஆகியவற்றின் மீ.சி.ம காண்க.',
    stepByStepSolutionEn: [
      'LCM of Numerators (2, 8, 16, 10) = 80',
      'HCF of Denominators (3, 9, 81, 27) = 3',
      'LCM of fractions = 80/3.',
    ],
    stepByStepSolutionTa: [
      'தொகுதிகளின் மீ.சி.ம (2, 8, 16, 10) = 80',
      'பகுதிகளின் மீ.பொ.வ (3, 9, 81, 27) = 3',
      'பின்னங்களின் மீ.சி.ம = 80/3.',
    ],
    quickCheck: {
      questionEn: 'HCF of 2/3 and 4/5 is:',
      questionTa: '2/3 மற்றும் 4/5 ஆகியவற்றின் மீ.பொ.வ:',
      options: ['2/15', '4/15', '2/5', '1/15'],
      correctAnswer: '2/15',
      explanationEn: 'HCF of (2, 4) / LCM of (3, 5) = 2 / 15.',
      explanationTa: 'தொகுதிகளின் மீ.பொ.வ (2, 4) / பகுதிகளின் மீ.சி.ம (3, 5) = 2 / 15.',
    },
    timeToSolveSeconds: 20,
    pyqFrequency: '2023 Group 2A, 2021 Group 1',
    tags: ['Fractions', 'LCM HCF', 'Aptitude'],
  },

  // 4. RATIO & PROPORTION (விகிதம் & விகிதாச்சாரம்)
  {
    id: 'apt-ratio-1',
    topicId: 'ratio-and-proportion',
    topicNameEn: 'Ratio & Proportion',
    topicNameTa: 'விகிதம் மற்றும் விகிதாச்சாரம்',
    formulaTitleEn: 'Combined Ratio A : B : C Shortcut',
    formulaTitleTa: 'A : B மற்றும் B : C இணைந்த A : B : C குறுக்குவழி',
    formulaSyntax: 'A:B:C = (A × B₂) : (B₁ × B₂) : (B₁ × C)',
    shortcutExplanationEn: 'Arrange A:B above B:C, then multiply down-left, down-down, down-right to find A:B:C in 5 seconds.',
    shortcutExplanationTa: 'A : B மற்றும் B : C கொடுக்கப்பட்டால் குறுக்கு பெருக்கல் மூலம் 5 நொடிகளில் A : B : C விகிதம் பெறலாம்.',
    exampleProblemEn: 'If A : B = 2 : 3 and B : C = 4 : 5, find A : B : C.',
    exampleProblemTa: 'A : B = 2 : 3 மற்றும் B : C = 4 : 5 எனில், A : B : C காண்க.',
    stepByStepSolutionEn: [
      'A = 2 × 4 = 8',
      'B = 3 × 4 = 12',
      'C = 3 × 5 = 15',
      'Ratio A : B : C = 8 : 12 : 15.',
    ],
    stepByStepSolutionTa: [
      'A = 2 × 4 = 8',
      'B = 3 × 4 = 12',
      'C = 3 × 5 = 15',
      'விகிதம் A : B : C = 8 : 12 : 15.',
    ],
    quickCheck: {
      questionEn: 'If A : B = 3 : 4 and B : C = 8 : 9, then A : C is:',
      questionTa: 'A : B = 3 : 4 மற்றும் B : C = 8 : 9 எனில், A : C விகிதம் என்ன?',
      options: ['1 : 2', '2 : 3', '3 : 2', '4 : 5'],
      correctAnswer: '2 : 3',
      explanationEn: 'A/C = (A/B) × (B/C) = (3/4) × (8/9) = 24/36 = 2/3 = 2 : 3.',
      explanationTa: 'A/C = (A/B) × (B/C) = (3/4) × (8/9) = 24/36 = 2/3 = 2 : 3.',
    },
    timeToSolveSeconds: 10,
    pyqFrequency: '2024 Group 4, 2022 Group 2, 2018 Group 4',
    tags: ['Ratio', 'Proportion', 'Aptitude Basics'],
  },

  // 5. MENSURATION (பரப்பளவு & கனஅளவு)
  {
    id: 'apt-men-1',
    topicId: 'mensuration',
    topicNameEn: 'Mensuration (Area & Volume)',
    topicNameTa: 'பரப்பளவு மற்றும் கனஅளவு',
    formulaTitleEn: 'Percentage Change in Area when Radius increases',
    formulaTitleTa: 'ஆரம் அதிகரிக்கும் போது பரப்பளவில் ஏற்படும் சதவீத மாற்றம்',
    formulaSyntax: 'Net Change % = [2x + (x² / 100)]%',
    shortcutExplanationEn: 'If the radius of a circle or side of a square increases by x%, its area increases by [2x + (x²/100)]%.',
    shortcutExplanationTa: 'வட்டத்தின் ஆரம் அல்லது சதுரத்தின் பக்கம் x% அதிகரித்தால், அதன் பரப்பளவு [2x + (x²/100)]% அதிகரிக்கும்.',
    exampleProblemEn: 'If the radius of a circle is increased by 20%, what is the percentage increase in its area?',
    exampleProblemTa: 'ஒரு வட்டத்தின் ஆரம் 20% அதிகரிக்கப்பட்டால், அதன் பரப்பளவு எத்தனை சதவீதம் அதிகரிக்கும்?',
    stepByStepSolutionEn: [
      'x = 20',
      'Net increase = 2(20) + (20² / 100)',
      'Net increase = 40 + (400 / 100) = 40 + 4 = 44%.',
    ],
    stepByStepSolutionTa: [
      'x = 20',
      'அதிகரிப்பு = 2(20) + (20² / 100)',
      'அதிகரிப்பு = 40 + (400 / 100) = 40 + 4 = 44%.',
    ],
    quickCheck: {
      questionEn: 'If the side of a square is increased by 10%, its area increases by:',
      questionTa: 'ஒரு சதுரத்தின் பக்கம் 10% அதிகரித்தால், அதன் பரப்பளவு எத்தனை சதவீதம் அதிகரிக்கும்?',
      options: ['19%', '20%', '21%', '25%'],
      correctAnswer: '21%',
      explanationEn: '2(10) + (100/100) = 20 + 1 = 21%.',
      explanationTa: '2(10) + (100/100) = 20 + 1 = 21%.',
    },
    timeToSolveSeconds: 10,
    pyqFrequency: '2022 Group 2, 2021 Group 1',
    tags: ['Mensuration', 'Percentage Change', 'Area'],
  },

  // 6. LOGICAL REASONING & CLOCKS (தர்க்க அறிவு & கடிகாரம்)
  {
    id: 'apt-clk-1',
    topicId: 'reasoning-clocks',
    topicNameEn: 'Clocks & Reasoning',
    topicNameTa: 'கடிகாரம் மற்றும் தர்க்க அறிவு',
    formulaTitleEn: 'Angle Between Clock Hands Formula',
    formulaTitleTa: 'கடிகார முட்களுக்கு இடையே உள்ள கோணம்',
    formulaSyntax: 'Angle (θ) = | 30 × H - (11 / 2) × M | degrees',
    shortcutExplanationEn: 'The angle between the hour hand and minute hand at H hours and M minutes is given by |30H - 5.5M|.',
    shortcutExplanationTa: 'H மணி M நிமிடத்தில் மணி முள்ளுக்கும் நிமிட முள்ளுக்கும் இடையே உள்ள கோணம் | 30H - 5.5M | பாகை.',
    exampleProblemEn: 'What is the angle between the hands of a clock at 4:20?',
    exampleProblemTa: '4 மணி 20 நிமிடத்தில் கடிகார முட்களுக்கு இடையே உள்ள கோணம் என்ன?',
    stepByStepSolutionEn: [
      'H = 4, M = 20',
      '30 × 4 = 120',
      '(11 / 2) × 20 = 110',
      'Angle = | 120 - 110 | = 10°.',
    ],
    stepByStepSolutionTa: [
      'H = 4, M = 20',
      '30 × 4 = 120',
      '(11 / 2) × 20 = 110',
      'கோணம் = | 120 - 110 | = 10°.',
    ],
    quickCheck: {
      questionEn: 'Angle between hands at 8:30 is:',
      questionTa: '8 மணி 30 நிமிடத்தில் கடிகார முட்களுக்கு இடையே உள்ள கோணம்:',
      options: ['60°', '75°', '80°', '90°'],
      correctAnswer: '75°',
      explanationEn: '| 30(8) - 5.5(30) | = | 240 - 165 | = 75°.',
      explanationTa: '| 30(8) - 5.5(30) | = | 240 - 165 | = 75°.',
    },
    timeToSolveSeconds: 15,
    pyqFrequency: '2024 Group 4, 2021 Group 1',
    tags: ['Clocks', 'Reasoning', 'Aptitude Angles'],
  },
];
