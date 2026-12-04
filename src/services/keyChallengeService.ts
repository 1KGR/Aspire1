/**
 * ASPIRE1 — OFFICIAL TNPSC TENTATIVE KEY OBJECTION DRAFTING SERVICE
 *
 * Formats representation letters according to TNPSC's official online objection filing
 * rules and instructions.
 */

import { KeyChallengeTemplate, OFFICIAL_KEY_CHALLENGE_TEMPLATES } from '../data/keyChallengeData';

export interface ObjectionLetterPayload {
  candidateName: string;
  registerNumber: string;
  applicationNumber: string;
  template: KeyChallengeTemplate;
  candidateRemarks?: string;
}

export class KeyChallengeService {
  public static getAllTemplates(): KeyChallengeTemplate[] {
    return OFFICIAL_KEY_CHALLENGE_TEMPLATES;
  }

  public static getTemplateById(id: string): KeyChallengeTemplate | undefined {
    return OFFICIAL_KEY_CHALLENGE_TEMPLATES.find((t) => t.id === id);
  }

  /**
   * Generates a fully formatted, statutory representation draft ready for online submission or printing
   */
  public static generateObjectionLetter(payload: ObjectionLetterPayload, isTamil: boolean = false): string {
    const { candidateName, registerNumber, applicationNumber, template, candidateRemarks } = payload;
    const now = new Date().toLocaleDateString(isTamil ? 'ta-IN' : 'en-IN', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    if (isTamil) {
      return `தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம் (TNPSC)
தற்காலிக விடைக்குறிப்பு மீதான அதிகாரப்பூர்வ மறுப்பு மனு (Online Objection Submission)

அனுப்புநர்:
விண்ணப்பதாரர் பெயர்: ${candidateName || 'விண்ணப்பதாரர்'}
பதிவு எண் (Register No): ${registerNumber || '2401089204'}
விண்ணப்ப எண் (Application No): ${applicationNumber || 'TNPSC2026/09841'}

பெறுநர்:
தேர்வுக் கட்டுப்பாட்டு அலுவலர் (The Controller of Examinations),
தமிழ்நாடு அரசுப் பணியாளர் தேர்வாணையம்,
டி.என்.பி.எஸ்.சி சாலை, வ.உ.சி. நகர், பூங்கா நகர்,
சென்னை – 600 003.

நாள்: ${now}

பொருள்: ${template.examName} (${template.examYear}) தற்காலிக விடைக்குறிப்பு மீதான மறுப்பு மற்றும் அரசு பாடநூல் ஆதார ஆவணம் சமர்ப்பித்தல் - சார்பு.

ஐயா / அம்மையீர்,
வணக்கம். ${template.examName} (${template.examYear}) தேர்வுக்கான தற்காலிக விடைக்குறிப்பில் வெளியிடப்பட்டுள்ள வினா எண் ${template.questionNumber} (வினாத்தாள் வரிசை: ${template.bookletSeries}) குறித்த ஆட்சேபனைக்கான ஆதாரங்கள் கீழே உள்ளவாறு சமர்ப்பிக்கப்படுகின்றன:

1. வினா விவரங்கள்:
• வினா எண்: ${template.questionNumber} (வரிசை: ${template.bookletSeries})
• பாடப் பிரிவு: ${template.subjectTa}
• வினா வாசகம்: "${template.questionTextTa}"

2. விடைக்குறிப்பு முரண்பாடு:
• தேர்வாணைய தற்காலிக விடைக்குறிப்பு (Tentative Key): [${template.commissionTentativeKey}] - ${template.commissionKeyOptionText}
• விண்ணப்பதாரர் கோரும் சரியான விடை (Claimed Key): [${template.claimedCorrectKey}] - ${template.claimedKeyOptionText}

3. அதிகாரப்பூர்வ அரசு பாடநூல் ஆதாரம் (Primary Source Proof):
• பாடநூல் பெயர்: ${template.primaryAuthoritativeSource.bookTitle}
• வகுப்பு / தொகுதி: ${template.primaryAuthoritativeSource.standardOrVolume}
• வெளியீட்டாளர்: ${template.primaryAuthoritativeSource.publisher}
• பதிப்பு ஆண்டு: ${template.primaryAuthoritativeSource.editionYear}
• அத்தியாயம்: ${template.primaryAuthoritativeSource.chapterNumber}. ${template.primaryAuthoritativeSource.chapterTitle}
• பக்க எண்: ${template.primaryAuthoritativeSource.pageNumber}

பாடநூலில் உள்ளவாறான வரிகள்:
"${template.primaryAuthoritativeSource.verbatimExcerptTa}"

4. மறுப்பிற்கான காரணங்கள்:
${template.objectionGroundsTa}
${candidateRemarks ? `\nவிண்ணப்பதாரர் கூடுதல் குறிப்பு: ${candidateRemarks}` : ''}

எனவே, மேற்குறிப்பிட்ட அரசு பாடநூல் ஆதாரங்களின் அடிப்படையில், வினா எண் ${template.questionNumber}-க்குரிய இறுதி விடைக்குறிப்பில் [${template.claimedCorrectKey}] சரியான விடையாக ஏற்றுக்கொள்ளுமாறு பணிவுடன் வேண்டுகிறேன்.

இவண்,
உண்மையுள்ள,
(${candidateName || 'விண்ணப்பதாரர்'})
பதிவு எண்: ${registerNumber || '2401089204'}`;
    }

    return `TAMIL NADU PUBLIC SERVICE COMMISSION (TNPSC)
OFFICIAL REPRESENTATION / OBJECTION REGARDING TENTATIVE ANSWER KEYS

FROM:
Candidate Name: ${candidateName || 'Candidate'}
Register Number: ${registerNumber || '2401089204'}
Application Number: ${applicationNumber || 'TNPSC2026/09841'}

TO:
The Controller of Examinations,
Tamil Nadu Public Service Commission,
TNPSC Road, Park Town,
Chennai – 600 003.

Date: ${now}

SUBJECT: Representation against Tentative Answer Key — ${template.examName} (${template.examYear}) — Question No. ${template.questionNumber} (Series ${template.bookletSeries}) — Submission of Authoritative Textbook Citations — Regarding.

Respected Sir/Madam,
I hereby submit my formal objection regarding Question No. ${template.questionNumber} in Question Booklet Series "${template.bookletSeries}" for ${template.examName} (${template.examYear}), supported by official Government textbook citations as required under Commission guidelines.

1. QUESTION IDENTIFICATION:
• Question Number: ${template.questionNumber} (Series: ${template.bookletSeries})
• Subject: ${template.subject}
• Question Text: "${template.questionTextEn}"

2. DISPUTED ANSWER KEY:
• Commission’s Tentative Key: [${template.commissionTentativeKey}] — ${template.commissionKeyOptionText}
• Candidate’s Claimed Correct Key: [${template.claimedCorrectKey}] — ${template.claimedKeyOptionText}

3. PRIMARY AUTHORITATIVE CITATION (TNSCERT GOVERNMENT SOURCE):
• Book Title: ${template.primaryAuthoritativeSource.bookTitle}
• Standard / Volume: ${template.primaryAuthoritativeSource.standardOrVolume}
• Publisher: ${template.primaryAuthoritativeSource.publisher}
• Edition Year: ${template.primaryAuthoritativeSource.editionYear}
• Chapter: ${template.primaryAuthoritativeSource.chapterNumber}. ${template.primaryAuthoritativeSource.chapterTitle}
• Page Number: ${template.primaryAuthoritativeSource.pageNumber}

Verbatim Text in Textbook:
"${template.primaryAuthoritativeSource.verbatimExcerptEn}"

4. GROUNDS OF OBJECTION:
${template.objectionGroundsEn}
${candidateRemarks ? `\nAdditional Remarks: ${candidateRemarks}` : ''}

PRAYER:
In light of the indisputable evidence from the official Government textbook referenced above, I respectfully request the Commission's Expert Committee to revise the Final Answer Key to Option [${template.claimedCorrectKey}].

Yours faithfully,
(${candidateName || 'Candidate'})
Register Number: ${registerNumber || '2401089204'}`;
  }
}
