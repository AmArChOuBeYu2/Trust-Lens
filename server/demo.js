export function demoReport(presetId = 'digital-arrest') {
  if (presetId === 'electricity-bill' || presetId === 'demo-electricity-bill') {
    return {
      id: 'demo-electricity-bill',
      demo: true,
      createdAt: new Date().toISOString(),
      inputType: 'text',
      input:
        'Dear Consumer, Your electricity power will be disconnected tonight at 9:30 PM from the electricity office because your previous month bill was not updated. Please immediately contact our electricity officer at 98112-XXXXX or install the bill-update app.',
      summary:
        'Classic Utility Disconnection scam. State power distribution companies (DISCOMs) do not send disconnection threats from personal 10-digit mobile numbers or ask consumers to install third-party APK apps.',
      riskLevel: 'high',
      riskScore: 89,
      riskFlags: [
        'Artificial Nighttime Deadline (9:30 PM)',
        'Personal 10-digit Mobile Contact',
        'Third-party App / APK Installation Request',
        'Absence of Consumer Number (CA) or Meter Details',
      ],
      claims: [
        {
          id: 'c1',
          text: 'Power will be disconnected tonight at 9:30 PM without prior formal written notice.',
          verdict: 'contradicts',
          explanation:
            'Under the Indian Electricity Act (Section 56), DISCOMs are legally mandated to provide a written 15-day notice before any disconnection.',
          evidence: [
            {
              title: 'Central Electricity Regulatory Commission (Consumer Rights Regulations)',
              url: 'https://cercind.gov.in/',
              snippet:
                'No licensee shall disconnect electric supply without giving not less than fifteen clear days notice in writing to the consumer.',
              source: 'cercind.gov.in',
              verdict: 'contradicts',
            },
          ],
        },
        {
          id: 'c2',
          text: 'The consumer must contact a personal mobile number or download an APK to update the bill.',
          verdict: 'contradicts',
          explanation:
            'DISCOMs operate official web portals and SMS headers (e.g., AD-BSES, VK-TNEB). They never ask users to call personal mobile numbers or download non-PlayStore files.',
          evidence: [
            {
              title: 'State Electricity Distribution Advisory on Fraudulent SMS',
              url: 'https://www.bsesdelhi.com/',
              snippet:
                'Do not respond to SMS from 10-digit mobile numbers. Electricity utilities never ask customers to download APK software or remote-control apps.',
              source: 'bsesdelhi.com',
              verdict: 'contradicts',
            },
          ],
        },
      ],
      verifyNext: [
        'Log in directly to your official electricity board portal or app to check real outstanding balance.',
        'Never install any `.apk` file or screen-sharing application sent via WhatsApp/SMS.',
        'Check the SMS sender header: legitimate utility messages come from government-registered alpha sender IDs.',
      ],
      sourcesConsulted: [
        { title: 'Electricity Act Regulations & Consumer Protection Guidelines', url: 'https://cercind.gov.in/' },
        { title: 'State Electricity Distribution Advisory', url: 'https://www.bsesdelhi.com/' },
      ],
      trace: [
        { step: 'Extract claims', detail: 'Extracted imminent disconnection claim and personal officer phone number.' },
        { step: 'Investigate', detail: 'Searched Electricity Act Section 56 statutory disconnection notice period.' },
        { step: 'Compare evidence', detail: 'Flagged direct conflict with mandatory 15-day notice regulation.' },
        { step: 'Assess risk', detail: 'High urgency score combined with APK prompt resulted in 89/100 risk score.' },
      ],
    }
  }

  const id = 'demo-digital-arrest'
  return {
    id,
    demo: true,
    createdAt: new Date().toISOString(),
    inputType: 'text',
    input:
      'This is Inspector Sharma from the Cyber Cell. Your Aadhaar is linked to a money-laundering case. Pay ₹48,000 immediately to a UPI ID to avoid arrest. Do not tell anyone.',
    summary:
      'This is a digital-arrest extortion attempt. Official Indian police and cybercrime channels do not demand instant UPI payments to drop a case, and the secrecy/urgency pattern is a common impersonation tactic.',
    riskLevel: 'high',
    riskScore: 94,
    riskFlags: [
      'Police / cyber-cell impersonation',
      'Immediate payment demand',
      'Threat of arrest',
      'Secrecy instruction',
      'No verifiable case number or official portal',
    ],
    claims: [
      {
        id: 'c1',
        text: 'An inspector from the Cyber Cell is contacting you about an Aadhaar-linked money-laundering case.',
        verdict: 'contradicts',
        explanation:
          'Nothing in the message proves the sender is police. Indian agencies direct people to official summons or portals, never unsolicited payment chats.',
        evidence: [
          {
            title: 'National Cyber Crime Reporting Portal',
            url: 'https://cybercrime.gov.in/',
            snippet:
              'Citizens can report cybercrime through the official portal. Police do not ask the public to pay suspects to close a case over chat or video call.',
            source: 'cybercrime.gov.in',
            verdict: 'contradicts',
          },
        ],
      },
      {
        id: 'c2',
        text: 'Paying ₹48,000 immediately will prevent arrest.',
        verdict: 'contradicts',
        explanation:
          'Public guidance on digital-arrest frauds repeatedly warns that payment demands, especially with arrest threats, are scam patterns — not lawful procedure.',
        evidence: [
          {
            title: 'Ministry of Home Affairs / I4C advisories on digital arrest',
            url: 'https://www.mha.gov.in/',
            snippet:
              'Digital-arrest gangs impersonate police, CBI, ED, or courts and coerce victims into transferring money.',
            source: 'mha.gov.in',
            verdict: 'contradicts',
          },
        ],
      },
      {
        id: 'c3',
        text: 'You must not tell anyone.',
        verdict: 'contradicts',
        explanation:
          'Secrecy is a psychological control tactic. Genuine officials do not forbid you from speaking to family, a bank, or the cybercrime helpline.',
        evidence: [
          {
            title: 'CERT-In / cyber safety guidance',
            url: 'https://www.cert-in.org.in/',
            snippet:
              'Potential victims are advised to independently verify identities and report suspected fraud rather than act in isolation.',
            source: 'cert-in.org.in',
            verdict: 'contradicts',
          },
        ],
      },
    ],
    verifyNext: [
      'Do not pay, share OTPs, or install remote-access apps.',
      'Call the person back only using a number from an official website — never the number in the message.',
      'Report the attempt on cybercrime.gov.in or by calling 1930.',
      'If money was already sent, tell your bank immediately and file a complaint with transaction IDs.',
    ],
    sourcesConsulted: [
      { title: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in/' },
      { title: 'Ministry of Home Affairs', url: 'https://www.mha.gov.in/' },
      { title: 'CERT-In', url: 'https://www.cert-in.org.in/' },
    ],
    trace: [
      { step: 'Extract claims', detail: 'Split the message into sender identity, payment demand, and secrecy instruction.' },
      { step: 'Investigate', detail: 'Checked official Indian cybercrime and home-ministry guidance on digital-arrest fraud.' },
      { step: 'Compare evidence', detail: 'Public advisories contradict lawful “pay to avoid arrest” procedure.' },
      { step: 'Assess risk', detail: 'High risk due to impersonation + urgency + payment + isolation.' },
      { step: 'Explain', detail: 'Left the decision with the user, with a verification checklist rather than a chatbot answer.' },
    ],
  }
}
