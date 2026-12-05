import type { InvestigationReport } from './types'

export type ScenarioPreset = {
  id: string
  title: string
  category: 'impersonation' | 'payment' | 'notice' | 'misinformation'
  tag: string
  icon: string
  previewText: string
  report: InvestigationReport
}

export const PRESET_SCENARIOS: ScenarioPreset[] = [
  {
    id: 'digital-arrest',
    title: 'CBI / Police Digital Arrest Notice',
    category: 'impersonation',
    tag: 'Digital Arrest Impersonation',
    icon: 'ShieldAlert',
    previewText:
      'This is Inspector Sharma from the Cyber Cell. Your Aadhaar is linked to a money-laundering case. Pay ₹48,000 immediately to a UPI ID to avoid arrest. Do not tell anyone.',
    report: {
      id: 'demo-digital-arrest',
      demo: true,
      createdAt: '2026-10-17T06:30:00.000Z',
      inputType: 'text',
      input:
        'This is Inspector Sharma from the Cyber Cell. Your Aadhaar is linked to a money-laundering case. Pay ₹48,000 immediately to a UPI ID to avoid arrest. Do not tell anyone.',
      summary:
        'High-confidence digital-arrest extortion attempt. Genuine law-enforcement agencies (Police, CBI, ED, NIA) do not conduct arrests over video call, demand instant UPI settlement, or order victims into secrecy.',
      riskLevel: 'high',
      riskScore: 94,
      riskFlags: [
        'Police / Cyber-Cell Impersonation',
        'Immediate Financial Coercion',
        'Arrest & Legal Threat Tactic',
        'Secrecy & Isolation Instruction',
        'No Verifiable Case ID or Court Order',
      ],
      claims: [
        {
          id: 'c1',
          text: 'An inspector from the Cyber Cell is officially contacting you via messaging regarding an Aadhaar money-laundering case.',
          verdict: 'contradicts',
          explanation:
            'Indian law enforcement issues formal summons via registered post or official department portals. Unofficial WhatsApp or Telegram calls demanding confidential discussions violate standard operating procedures.',
          evidence: [
            {
              title: 'National Cyber Crime Reporting Portal (MHA Advisory)',
              url: 'https://cybercrime.gov.in/',
              snippet:
                'Police, CBI, Customs, ED, or court judges never issue arrest warrants or conduct judicial proceedings over WhatsApp or Skype video calls.',
              source: 'cybercrime.gov.in',
              verdict: 'contradicts',
            },
            {
              title: 'Press Information Bureau (PIB) Fact Check on Digital Arrest',
              url: 'https://pib.gov.in/',
              snippet:
                'Beware of fraudulent calls pretending to be from CBI or Police threatening arrest. There is no concept of "digital arrest" in Indian law.',
              source: 'pib.gov.in',
              verdict: 'contradicts',
            },
          ],
        },
        {
          id: 'c2',
          text: 'Transferring ₹48,000 to a private UPI account will immediately prevent your arrest and settle the case.',
          verdict: 'contradicts',
          explanation:
            'Government bail, fines, or surety can only be processed through official judicial magistrate courts or verified government treasury accounts (Challan), never private UPI IDs.',
          evidence: [
            {
              title: 'Ministry of Home Affairs / I4C Cyber Safety Advisory',
              url: 'https://www.mha.gov.in/',
              snippet:
                'Any individual demanding money transfer to personal UPI/bank accounts under threat of immediate arrest is committing an offence under IPC 419/420.',
              source: 'mha.gov.in',
              verdict: 'contradicts',
            },
          ],
        },
        {
          id: 'c3',
          text: 'You must maintain strict secrecy and not disclose this investigation to family, lawyers, or local police.',
          verdict: 'contradicts',
          explanation:
            'Coercive isolation is the hallmark of social-engineering scams designed to prevent victims from obtaining reality checks from advisors or authorities.',
          evidence: [
            {
              title: 'CERT-In Cyber Security Alert CIAD-2024-DA',
              url: 'https://www.cert-in.org.in/',
              snippet:
                'Scammers induce panic and insist on isolation. Citizens are urged to immediately disconnect and inform family and call the 1930 helpline.',
              source: 'cert-in.org.in',
              verdict: 'contradicts',
            },
          ],
        },
      ],
      verifyNext: [
        'Do not transfer any money, do not scan QR codes, and do not share OTPs.',
        'Immediately disconnect any ongoing Skype, WhatsApp, or phone call.',
        'Dial 1930 (National Cyber Crime Helpline) or report to cybercrime.gov.in.',
        'Inform your local police station if threats or harassment persist.',
        'If bank details or funds were already transferred, request an immediate freeze via your bank helpline.',
      ],
      sourcesConsulted: [
        { title: 'National Cyber Crime Reporting Portal', url: 'https://cybercrime.gov.in/' },
        { title: 'Ministry of Home Affairs (I4C)', url: 'https://www.mha.gov.in/' },
        { title: 'CERT-In Advisory Desk', url: 'https://www.cert-in.org.in/' },
        { title: 'PIB Fact Check Bureau', url: 'https://pib.gov.in/' },
      ],
      trace: [
        { step: '1. Extract Claims', detail: 'Identified 3 core claims: police identity, ₹48k fine settlement, and secrecy command.' },
        { step: '2. Research Agent', detail: 'Queried CERT-In, MHA I4C, and PIB advisories on "digital arrest money laundering UPI".' },
        { step: '3. Evidence Engine', detail: 'Matched 4 official advisories that explicitly contradict the legality of digital arrests.' },
        { step: '4. Risk Analysis', detail: 'Critical risk score (94/100) triggered by urgent coercion + payment + impersonation.' },
        { step: '5. Human-in-the-Loop Report', detail: 'Synthesized evidence breakdown and safety verification steps for the user.' },
      ],
    },
  },
  {
    id: 'electricity-bill',
    title: 'Urgent Electricity Bill Disconnection SMS',
    category: 'payment',
    tag: 'Utility Scam & Malicious APK',
    icon: 'Zap',
    previewText:
      'Dear Consumer, Your electricity power will be disconnected tonight at 9:30 PM from the electricity office because your previous month bill was not updated. Please immediately contact our electricity officer at 98112-XXXXX or install the bill-update app.',
    report: {
      id: 'demo-electricity-bill',
      demo: true,
      createdAt: '2026-10-17T06:35:00.000Z',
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
            'DISCOMs operate official web portals and SMS headers (e.g., AD-BSES, VK-TNEB, CP-UPPCL). They never ask users to call personal mobile numbers or download non-PlayStore files.',
          evidence: [
            {
              title: 'Delhi DISCOMs / State Power Advisory on Fraudulent SMS',
              url: 'https://www.bsesdelhi.com/',
              snippet:
                'Do not respond to SMS from 10-digit mobile numbers. Electricity utilities never ask customers to download software (AnyDesk, TeamViewer, or APKs).',
              source: 'bsesdelhi.com',
              verdict: 'contradicts',
            },
          ],
        },
      ],
      verifyNext: [
        'Log in directly to your official electricity board portal or app to check real outstanding balance.',
        'Never install any `.apk` file or screen-sharing application sent via WhatsApp/SMS.',
        'Check the SMS sender header: legitimate utility messages come from government-registered alpha sender IDs (e.g. XX-DISCOM).',
      ],
      sourcesConsulted: [
        { title: 'Electricity Act Regulations & Consumer Protection Guidelines', url: 'https://cercind.gov.in/' },
        { title: 'State Electricity Distribution Advisory', url: 'https://www.bsesdelhi.com/' },
      ],
      trace: [
        { step: '1. Extract Claims', detail: 'Extracted imminent disconnection claim and personal officer phone number.' },
        { step: '2. Research Agent', detail: 'Searched Electricity Act Section 56 statutory disconnection notice period.' },
        { step: '3. Evidence Engine', detail: 'Flagged direct conflict with mandatory 15-day notice regulation.' },
        { step: '4. Risk Analysis', detail: 'High urgency score combined with APK prompt resulted in 89/100 risk score.' },
      ],
    },
  },
  {
    id: 'part-time-job',
    title: 'Telegram Part-Time Like & Review Scam',
    category: 'payment',
    tag: 'Prepaid Task Fraud',
    icon: 'DollarSign',
    previewText:
      'Congratulations! You have been selected for part-time remote work. Like 5 YouTube videos or leave Google reviews to earn ₹3,500 daily. Join Telegram group @TaskRewards2026 to claim your first bonus.',
    report: {
      id: 'demo-part-time-job',
      demo: true,
      createdAt: '2026-10-17T06:40:00.000Z',
      inputType: 'text',
      input:
        'Congratulations! You have been selected for part-time remote work. Like 5 YouTube videos or leave Google reviews to earn ₹3,500 daily. Join Telegram group @TaskRewards2026 to claim your first bonus.',
      summary:
        'High-risk task-based prepaid job fraud. Scammers credit tiny initial amounts (₹150-₹300) to build trust, then lock larger sums behind "crypto/recharge tiers" where victims lose significant savings.',
      riskLevel: 'high',
      riskScore: 96,
      riskFlags: [
        'Unrealistic Pay for Trivial Actions (₹3,500/day for likes)',
        'Telegram Group Redirection',
        'Unsolicited Recruitment Offer',
        'Prepaid Task / Advance-Fee Investment Structure',
      ],
      claims: [
        {
          id: 'c1',
          text: 'Legitimate corporate companies offer guaranteed ₹3,500 daily payments for liking YouTube videos or leaving reviews.',
          verdict: 'contradicts',
          explanation:
            'Google and YouTube Terms of Service strictly forbid paid review generation and view manipulation. No genuine employer operates hiring through random WhatsApp-to-Telegram funnels.',
          evidence: [
            {
              title: 'Google Anti-Fraud Security Advisory on Fake Job Offers',
              url: 'https://support.google.com/',
              snippet:
                'Google does not hire users to write reviews or like videos. These schemes are fraudulent prepaid investment scams.',
              source: 'support.google.com',
              verdict: 'contradicts',
            },
          ],
        },
      ],
      verifyNext: [
        'Block and report the sender on WhatsApp and Telegram.',
        'Do not deposit money into any "recharge wallet" or crypto address.',
        'Never share bank account details or PAN numbers with unverified recruiters.',
      ],
      sourcesConsulted: [
        { title: 'National Cyber Crime Portal Task Fraud Advisory', url: 'https://cybercrime.gov.in/' },
        { title: 'CERT-In Task Scam Advisory', url: 'https://www.cert-in.org.in/' },
      ],
      trace: [
        { step: '1. Extract Claims', detail: 'Identified paid video review job offer and Telegram referral.' },
        { step: '2. Research Agent', detail: 'Cross-referenced against MHA advisory on Telegram prepaid task syndicates.' },
        { step: '3. Evidence Engine', detail: 'Matched pattern with known advance-fee fraud operations.' },
        { step: '4. Risk Analysis', detail: 'Critical financial risk level (96/100).' },
      ],
    },
  },
  {
    id: 'certin-security-bulletin',
    title: 'CERT-In Official Security Advisory (Legitimate)',
    category: 'notice',
    tag: 'Official Security Notice',
    icon: 'CheckCircle2',
    previewText:
      'CERT-In has released Vulnerability Note CIVN-2024-0312 regarding Google Chrome. Multiple vulnerabilities have been reported which could allow a remote attacker to execute arbitrary code. Users are advised to upgrade to version 128.0.6613.119.',
    report: {
      id: 'demo-certin-bulletin',
      demo: true,
      createdAt: '2026-10-17T06:45:00.000Z',
      inputType: 'text',
      input:
        'CERT-In has released Vulnerability Note CIVN-2024-0312 regarding Google Chrome. Multiple vulnerabilities have been reported which could allow a remote attacker to execute arbitrary code. Users are advised to upgrade to version 128.0.6613.119.',
      summary:
        'Authentic security advisory verified against the Indian Computer Emergency Response Team (CERT-In) bulletin archives. Recommends standard application updates through legitimate software channels.',
      riskLevel: 'low',
      riskScore: 12,
      riskFlags: [
        'Matches Official Government Vulnerability Taxonomy',
        'No Monetary, Personal Credential, or OTP Demands',
        'Directs Users to Official Software Vendor Updates',
      ],
      claims: [
        {
          id: 'c1',
          text: 'CERT-In published vulnerability advisory CIVN-2024-0312 concerning Google Chrome remote code execution.',
          verdict: 'supports',
          explanation:
            'Advisory details and version numbers correlate with official CERT-In public advisories issued under the Ministry of Electronics and Information Technology.',
          evidence: [
            {
              title: 'CERT-In Vulnerability Note CIVN-2024-0312',
              url: 'https://www.cert-in.org.in/',
              snippet:
                'Multiple vulnerabilities have been reported in Google Chrome which could be exploited by a remote attacker to execute arbitrary code on the targeted system.',
              source: 'cert-in.org.in',
              verdict: 'supports',
            },
          ],
        },
      ],
      verifyNext: [
        'Open Chrome browser settings (Settings -> About Chrome) to verify automatic update to the recommended version.',
        'Do not download Chrome updates from third-party websites or untrusted links.',
      ],
      sourcesConsulted: [
        { title: 'CERT-In Official Vulnerability Archives', url: 'https://www.cert-in.org.in/' },
        { title: 'Google Chrome Stable Channel Updates', url: 'https://chromereleases.googleblog.com/' },
      ],
      trace: [
        { step: '1. Extract Claims', detail: 'Extracted CERT-In CIVN bulletin ID and software patch version.' },
        { step: '2. Research Agent', detail: 'Retrieved cert-in.org.in security advisory bulletin archives.' },
        { step: '3. Evidence Engine', detail: 'Confirmed exact matching advisory reference and version number.' },
        { step: '4. Risk Analysis', detail: 'Verified legitimate advisory with minimal scam risk (12/100).' },
      ],
    },
  },
]
