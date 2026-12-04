/**
 * ASPIRE1 — OFFICIAL TNPSC STATUTORY OTR, PSTM & 200-POINT COMMUNAL ROSTER DEFINITIONS
 *
 * Grounded in:
 * - Tamil Nadu Government Servants (Conditions of Service) Act, 2016 (Act 14 of 2016)
 * - Persons Studied in Tamil Medium Act, 2010 amended by TN Act 30 of 2020 & G.O. Ms. No. 82 P&AR
 * - TNPSC Instructions to Applicants 2024–2026
 * - Tamil Nadu 69% Communal Reservation Roster (Schedule III & IV)
 */

export type CommunalCategory = 'OC' | 'BC' | 'BCM' | 'MBC_DNC' | 'SC' | 'SCA' | 'ST';

export interface PostEligibilityRule {
  id: string;
  exam: 'Group 1' | 'Group 2/2A' | 'Group 4 & VAO';
  postNameEn: string;
  postNameTa: string;
  serviceCategory: string;
  minimumEducation: '10th_SSLC' | '12th_HSC' | 'Any_Degree' | 'Specific_Degree';
  minimumEducationDescriptionEn: string;
  minimumEducationDescriptionTa: string;
  baseMaxAgeOC: number;
  maxAgeBC_MBC: number | 'NO_MAX_AGE_LIMIT';
  maxAgeSC_ST: number | 'NO_MAX_AGE_LIMIT';
  pstmEligible: boolean;
  specialTechnicalRequired?: string;
  statutoryRuleCitation: string;
}

export const TNPSC_FLAGSHIP_POSTS: PostEligibilityRule[] = [
  // GROUP 1
  {
    id: 'g1-deputy-collector',
    exam: 'Group 1',
    postNameEn: 'Deputy Collector (Civil Service Executive)',
    postNameTa: 'துணை ஆட்சியர் (தமிழ்நாடு குடிமைப் பணி)',
    serviceCategory: 'Tamil Nadu Civil Service (Executive Branch)',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Any recognized Bachelor’s Degree (10+2+3 pattern)',
    minimumEducationDescriptionTa: 'அங்கீகரிக்கப்பட்ட ஏதேனும் ஒரு பட்டப்படிப்பு (10+2+3 வடிவம்)',
    baseMaxAgeOC: 34, // Post-COVID 2-year concession
    maxAgeBC_MBC: 39,
    maxAgeSC_ST: 39,
    pstmEligible: true,
    statutoryRuleCitation: 'Special Rules for TN Civil Service & Section 20(4) of TN Act 14/2016',
  },
  {
    id: 'g1-dsp',
    exam: 'Group 1',
    postNameEn: 'Deputy Superintendent of Police (DSP Cat-I)',
    postNameTa: 'காவல் துணை கண்காணிப்பாளர் (DSP)',
    serviceCategory: 'Tamil Nadu Police Service',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Any Bachelor’s Degree. Men: Height >= 165cm, Chest >= 86cm; Women: Height >= 155cm',
    minimumEducationDescriptionTa: 'ஏதேனும் ஒரு பட்டப்படிப்பு. ஆண்கள்: உயரம் >= 165 செ.மீ; பெண்கள்: உயரம் >= 155 செ.மீ',
    baseMaxAgeOC: 34,
    maxAgeBC_MBC: 39,
    maxAgeSC_ST: 39,
    pstmEligible: true,
    specialTechnicalRequired: 'Physical measurements check at Certificate Verification',
    statutoryRuleCitation: 'Special Rules for TN Police Service (Category-I)',
  },
  {
    id: 'g1-ac-ct',
    exam: 'Group 1',
    postNameEn: 'Assistant Commissioner (Commercial Taxes)',
    postNameTa: 'உதவி ஆணையர் (வணிக வரிகள்)',
    serviceCategory: 'Tamil Nadu Commercial Taxes Service',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Degree with preference given to Commerce (B.Com) or Law (B.L.)',
    minimumEducationDescriptionTa: 'ஏதேனும் ஒரு பட்டப்படிப்பு (வணிகவியல் B.Com அல்லது சட்டம் B.L. படித்தோருக்கு முன்னுரிமை)',
    baseMaxAgeOC: 34,
    maxAgeBC_MBC: 39,
    maxAgeSC_ST: 39,
    pstmEligible: true,
    statutoryRuleCitation: 'Special Rules for TN Commercial Taxes Service',
  },

  // GROUP 2 / 2A
  {
    id: 'g2-sub-registrar',
    exam: 'Group 2/2A',
    postNameEn: 'Sub-Registrar Grade-II',
    postNameTa: 'சார்-பதிவாளர் நிலை-2',
    serviceCategory: 'Tamil Nadu Registration Subordinate Service',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Bachelor’s Degree in any discipline with preference to Law graduates',
    minimumEducationDescriptionTa: 'ஏதேனும் ஒரு பட்டப்படிப்பு (சட்டப் பட்டதாரிகளுக்கு முன்னுரிமை)',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 'NO_MAX_AGE_LIMIT', // Under Rule 12(d), candidates with higher qualifications have no upper age limit for non-police Group 2 posts!
    maxAgeSC_ST: 'NO_MAX_AGE_LIMIT',
    pstmEligible: true,
    statutoryRuleCitation: 'Rule 12(d) of TN State & Subordinate Services Rules / Section 20(8) Act 14/2016',
  },
  {
    id: 'g2-municipal-commissioner',
    exam: 'Group 2/2A',
    postNameEn: 'Municipal Commissioner Grade-II',
    postNameTa: 'நகராட்சி ஆணையர் நிலை-2',
    serviceCategory: 'Tamil Nadu Municipal Commissioner Subordinate Service',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Bachelor’s Degree from any University recognized by UGC',
    minimumEducationDescriptionTa: 'UGC அங்கீகாரம் பெற்ற பல்கலைக்கழகத்தில் பட்டப்படிப்பு',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 'NO_MAX_AGE_LIMIT',
    maxAgeSC_ST: 'NO_MAX_AGE_LIMIT',
    pstmEligible: true,
    statutoryRuleCitation: 'Rule 12(d) of General Rules / G.O. Ms. No. 91 P&AR Dept',
  },
  {
    id: 'g2a-revenue-assistant',
    exam: 'Group 2/2A',
    postNameEn: 'Revenue Assistant (in Revenue Administration)',
    postNameTa: 'வருவாய் உதவியாளர் (வருவாய்த் துறை)',
    serviceCategory: 'Tamil Nadu Ministerial Service (Revenue Branch)',
    minimumEducation: 'Any_Degree',
    minimumEducationDescriptionEn: 'Any Degree; directly leads to Deputy Tahsildar promotion within 5-7 years',
    minimumEducationDescriptionTa: 'ஏதேனும் ஒரு பட்டம்; 5-7 ஆண்டுகளில் துணை வட்டாட்சியர் பதவி உயர்வு',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 'NO_MAX_AGE_LIMIT',
    maxAgeSC_ST: 'NO_MAX_AGE_LIMIT',
    pstmEligible: true,
    statutoryRuleCitation: 'TN Ministerial Service Rules Section 12(d)',
  },

  // GROUP 4 & VAO
  {
    id: 'g4-vao',
    exam: 'Group 4 & VAO',
    postNameEn: 'Village Administrative Officer (VAO)',
    postNameTa: 'கிராம நிர்வாக அலுவலர் (VAO)',
    serviceCategory: 'Tamil Nadu Ministerial Service (Revenue Admin)',
    minimumEducation: '10th_SSLC',
    minimumEducationDescriptionEn: 'Must have passed S.S.L.C. (10th Std) Public Examination with Tamil as a subject',
    minimumEducationDescriptionTa: '10-ஆம் வகுப்பு (SSLC) தேர்ச்சி பெற்றிருக்க வேண்டும்',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 34,
    maxAgeSC_ST: 37,
    pstmEligible: true,
    statutoryRuleCitation: 'Special Rules for Village Administrative Officers (1980 amendment)',
  },
  {
    id: 'g4-junior-assistant',
    exam: 'Group 4 & VAO',
    postNameEn: 'Junior Assistant (Non-Security & Security)',
    postNameTa: 'இளநிலை உதவியாளர் (அனைத்து அரசுத் துறைகள்)',
    serviceCategory: 'Tamil Nadu Ministerial Service & Secretariat Service',
    minimumEducation: '10th_SSLC',
    minimumEducationDescriptionEn: 'Passed SSLC. If candidate studied higher (HSC / Degree), higher age limits apply',
    minimumEducationDescriptionTa: '10-ஆம் வகுப்பு தேர்ச்சி (உயர் கல்வி படித்திருந்தால் கூடுதல் வயது சலுகை)',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 34,
    maxAgeSC_ST: 37,
    pstmEligible: true,
    statutoryRuleCitation: 'Tamil Nadu Ministerial Service Rules',
  },
  {
    id: 'g4-typist',
    exam: 'Group 4 & VAO',
    postNameEn: 'Typist / Steno-Typist Grade-III',
    postNameTa: 'தட்டச்சர் / சுருக்கெழுத்து தட்டச்சர் நிலை-3',
    serviceCategory: 'Tamil Nadu Ministerial Service (Technical Wing)',
    minimumEducation: '10th_SSLC',
    minimumEducationDescriptionEn: 'Passed SSLC + Passed Government Technical Examination in Typewriting (Tamil & English Higher/Lower)',
    minimumEducationDescriptionTa: '10-ஆம் வகுப்பு தேர்ச்சி + அரசு தொழில்நுட்ப தட்டச்சுத் தேர்வு (தமிழ் மற்றும் ஆங்கிலம் முதுநிலை/இளநிலை)',
    baseMaxAgeOC: 32,
    maxAgeBC_MBC: 34,
    maxAgeSC_ST: 37,
    pstmEligible: true,
    specialTechnicalRequired: 'Typewriting English & Tamil (Higher in both, or Higher in one + Lower in other)',
    statutoryRuleCitation: 'TN Technical Examination Board & Ministerial Service Rules',
  },
];

export const COMMUNAL_ROSTER_PERCENTAGES: Record<CommunalCategory, { labelEn: string; labelTa: string; pct: number }> = {
  OC: { labelEn: 'Open Competition (General Turn)', labelTa: 'பொதுப் போட்டி (Open Competition)', pct: 31.0 },
  BC: { labelEn: 'Backward Classes (Other than BC Muslims)', labelTa: 'பிற்படுத்தப்பட்ட வகுப்பினர் (BC)', pct: 26.5 },
  BCM: { labelEn: 'Backward Classes Muslims', labelTa: 'பிற்படுத்தப்பட்ட முஸ்லிம்கள் (BCM)', pct: 3.5 },
  MBC_DNC: { labelEn: 'Most Backward Classes & Denotified Communities', labelTa: 'மிகவும் பிற்படுத்தப்பட்டோர் / சீர்மரபினர் (MBC/DNC)', pct: 20.0 },
  SC: { labelEn: 'Scheduled Castes', labelTa: 'ஆதிதிராவிடர் (SC)', pct: 15.0 },
  SCA: { labelEn: 'Scheduled Castes Arunthathiyar', labelTa: 'அருந்ததியர் (SCA - Internal Reservation)', pct: 3.0 },
  ST: { labelEn: 'Scheduled Tribes', labelTa: 'பழங்குடியினர் (ST)', pct: 1.0 },
};
