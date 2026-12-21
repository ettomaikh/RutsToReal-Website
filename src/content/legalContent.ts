export type LegalBlock =
  | { type: 'subheading'; text: string }
  | { type: 'paragraph'; text: string }
  | { type: 'bullets'; items: string[] };

export interface LegalSection {
  number: number;
  id: string;
  title: string;
  blocks: LegalBlock[];
}

export const LEGAL_META = {
  businessName: 'Ruts to Real',
  website: 'www.rutstoreal.com',
  effectiveDate: 'December 7, 2026',
  lastUpdated: 'December 7, 2026',
};

export const PRIVACY_POLICY_SECTIONS: LegalSection[] = [
  {
    "number": 1,
    "id": "section-1",
    "title": "INTRODUCTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Welcome to Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "At Ruts to Real, we believe that personal growth begins with self-awareness, trust, and the courage to embrace meaningful change. We are committed to helping individuals, couples, and families navigate life's challenges with greater self-awareness, confidence, clarity, and purpose."
      },
      {
        "type": "paragraph",
        "text": "We also recognise that privacy is an essential part of building trust and maintaining meaningful relationships with the people we serve."
      },
      {
        "type": "paragraph",
        "text": "This Privacy Policy explains how Ruts to Real (\"Ruts to Real\", \"we\", \"us\", or \"our\") collects, receives, uses, stores, protects, and shares personal information when you visit our website, www.rutstoreal.com, communicate with us, register for our programmes, purchase our services, participate in coaching sessions, or otherwise interact with our business."
      },
      {
        "type": "paragraph",
        "text": "This Policy is designed to promote transparency and help you understand your privacy rights and the choices available to you regarding your personal information."
      },
      {
        "type": "paragraph",
        "text": "By accessing or using our website and services, you acknowledge that you have read and understood this Privacy Policy."
      }
    ]
  },
  {
    "number": 2,
    "id": "section-2",
    "title": "OUR COMMITMENT TO YOUR PRIVACY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We understand that personal growth and life coaching may involve conversations about deeply personal experiences, relationships, family dynamics, emotional challenges, aspirations, fears, and life circumstances."
      },
      {
        "type": "paragraph",
        "text": "We therefore approach the handling of personal information with sensitivity, discretion, and respect."
      },
      {
        "type": "paragraph",
        "text": "Our privacy commitments include:"
      },
      {
        "type": "bullets",
        "items": [
          "Confidentiality: Treating personal information with care and discretion.",
          "Transparency: Being clear about the information we collect and how we use it.",
          "Purpose limitation: Collecting and using information only for legitimate and relevant business purposes.",
          "Data security: Taking reasonable measures to protect personal information against unauthorised access, loss, misuse, alteration, or disclosure.",
          "Responsible sharing: Not selling or commercially trading your personal information.",
          "Individual choice: Respecting your rights and preferences concerning your personal information."
        ]
      },
      {
        "type": "paragraph",
        "text": "Our goal is to create a trustworthy environment in which individuals, couples, and families can engage with our services confidently."
      }
    ]
  },
  {
    "number": 3,
    "id": "section-3",
    "title": "INFORMATION WE COLLECT",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Depending on how you interact with Ruts to Real, we may collect different categories of personal information."
      },
      {
        "type": "subheading",
        "text": "3.1 Personal Identification Information"
      },
      {
        "type": "paragraph",
        "text": "This may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Full name.",
          "Email address.",
          "Telephone number.",
          "Residential or mailing address, where applicable.",
          "Age or date of birth, where relevant.",
          "Gender, where voluntarily provided.",
          "Preferred method of communication."
        ]
      },
      {
        "type": "subheading",
        "text": "3.2 Account and Registration Information"
      },
      {
        "type": "paragraph",
        "text": "When you register for an account, coaching programme, workshop, event, or other service, we may collect:"
      },
      {
        "type": "bullets",
        "items": [
          "Username and account details.",
          "Registration information.",
          "Programme or service preferences.",
          "Booking and appointment details.",
          "Information relating to your participation in our programmes.",
          "Relevant communication preferences."
        ]
      },
      {
        "type": "subheading",
        "text": "3.3 Personal Growth and Coaching Information"
      },
      {
        "type": "paragraph",
        "text": "In the course of providing coaching and personal development services, you may voluntarily share information relating to:"
      },
      {
        "type": "bullets",
        "items": [
          "Personal experiences and life circumstances.",
          "Personal goals, ambitions, and aspirations.",
          "Relationship and family dynamics.",
          "Communication and interpersonal challenges.",
          "Personal values, beliefs, and perspectives.",
          "Emotional experiences and life transitions.",
          "Areas of personal development and self-improvement.",
          "Other information you consider relevant to your coaching journey."
        ]
      },
      {
        "type": "paragraph",
        "text": "We recognise that some of this information may be sensitive or particularly personal. We handle it with appropriate care and use it only for relevant purposes connected with the services you request, subject to applicable confidentiality obligations and legal requirements."
      },
      {
        "type": "paragraph",
        "text": "You are encouraged to share only information that you consider necessary and appropriate for your coaching engagement."
      },
      {
        "type": "subheading",
        "text": "3.4 Payment and Transaction Information"
      },
      {
        "type": "paragraph",
        "text": "Where you purchase our services, products, programmes, or other offerings, we may collect relevant transaction information, including:"
      },
      {
        "type": "bullets",
        "items": [
          "Services or programmes purchased.",
          "Payment status.",
          "Transaction references.",
          "Billing details.",
          "Purchase history."
        ]
      },
      {
        "type": "paragraph",
        "text": "Payments may be processed through independent third-party payment service providers. We do not necessarily collect or store complete payment card details or other sensitive financial credentials."
      },
      {
        "type": "subheading",
        "text": "3.5 Communication Information"
      },
      {
        "type": "paragraph",
        "text": "We may collect information contained in communications you send to us, including:"
      },
      {
        "type": "bullets",
        "items": [
          "Contact form submissions.",
          "Emails and messages.",
          "Enquiries and feedback.",
          "Coaching-related correspondence.",
          "Customer support requests.",
          "Responses to surveys and questionnaires."
        ]
      },
      {
        "type": "subheading",
        "text": "3.6 Technical and Website Usage Information"
      },
      {
        "type": "paragraph",
        "text": "When you visit our website, certain information may be collected automatically, including:"
      },
      {
        "type": "bullets",
        "items": [
          "Internet Protocol (IP) address.",
          "Browser type and version.",
          "Device type and operating system.",
          "General location information derived from your internet connection.",
          "Pages visited and links accessed.",
          "Date and time of website visits.",
          "Referring websites.",
          "Website navigation and interaction data."
        ]
      },
      {
        "type": "paragraph",
        "text": "This information helps us understand how visitors use our website and improve its functionality, performance, security, and user experience."
      }
    ]
  },
  {
    "number": 4,
    "id": "section-4",
    "title": "HOW WE USE YOUR INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We use the personal information we collect for legitimate business, operational, service-delivery, and communication purposes, including:"
      },
      {
        "type": "subheading",
        "text": "4.1 Providing Coaching and Personal Development Services"
      },
      {
        "type": "bullets",
        "items": [
          "Delivering individual, couples, and family coaching services.",
          "Understanding your personal development needs and objectives.",
          "Preparing relevant coaching sessions, exercises, and development plans.",
          "Monitoring progress towards agreed personal growth goals.",
          "Providing relevant educational materials, resources, and guidance.",
          "Managing appointments, registrations, and programme participation."
        ]
      },
      {
        "type": "subheading",
        "text": "4.2 Communication and Customer Support"
      },
      {
        "type": "bullets",
        "items": [
          "Responding to enquiries and requests.",
          "Confirming appointments and registrations.",
          "Providing service-related announcements and updates.",
          "Addressing complaints, concerns, and technical issues.",
          "Communicating important changes to our services or policies."
        ]
      },
      {
        "type": "subheading",
        "text": "4.3 Website Improvement and Administration"
      },
      {
        "type": "bullets",
        "items": [
          "Improving website functionality and user experience.",
          "Analysing website traffic and visitor engagement.",
          "Identifying technical issues and improving website performance.",
          "Maintaining website security and preventing fraudulent activities.",
          "Understanding visitors' interests to improve our content and services."
        ]
      },
      {
        "type": "subheading",
        "text": "4.4 Marketing and Promotional Communications"
      },
      {
        "type": "paragraph",
        "text": "Where permitted and, where required, with your consent, we may use your contact information to send:"
      },
      {
        "type": "bullets",
        "items": [
          "Personal growth insights and inspirational content.",
          "Newsletters and educational resources.",
          "Information about upcoming programmes and workshops.",
          "Announcements about new services and offerings.",
          "Special promotions and invitations to relevant events."
        ]
      },
      {
        "type": "paragraph",
        "text": "You may opt out of promotional communications at any time by using the unsubscribe link provided in our messages or contacting us directly."
      },
      {
        "type": "paragraph",
        "text": "Opting out of marketing communications will not affect essential communications relating to services you have requested or purchased."
      },
      {
        "type": "subheading",
        "text": "4.5 Legal, Administrative, and Security Purposes"
      },
      {
        "type": "paragraph",
        "text": "We may process personal information where reasonably necessary to:"
      },
      {
        "type": "bullets",
        "items": [
          "Comply with applicable legal obligations.",
          "Protect our rights, property, and legitimate interests.",
          "Enforce our agreements and policies.",
          "Prevent fraud, misuse, and unauthorised access.",
          "Resolve disputes and respond to lawful requests.",
          "Protect the safety and security of our clients, personnel, and website visitors."
        ]
      }
    ]
  },
  {
    "number": 5,
    "id": "section-5",
    "title": "LEGAL BASIS FOR PROCESSING PERSONAL INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We process personal information on appropriate and lawful grounds, depending on the nature of the information and the purpose for which it is collected."
      },
      {
        "type": "paragraph",
        "text": "These grounds may include:"
      },
      {
        "type": "paragraph",
        "text": "Consent: Where you voluntarily authorise us to collect or use your information for a specified purpose."
      },
      {
        "type": "paragraph",
        "text": "Contractual necessity: Where processing is necessary to provide services you have requested, fulfil an agreement, or take steps at your request before entering into an agreement."
      },
      {
        "type": "paragraph",
        "text": "Legitimate interests: Where processing is reasonably necessary for our legitimate business operations, provided such interests do not override your applicable privacy rights."
      },
      {
        "type": "paragraph",
        "text": "Legal obligations: Where processing is necessary to comply with applicable laws, regulations, or lawful requirements."
      },
      {
        "type": "paragraph",
        "text": "Protection of vital interests: Where processing is necessary to protect someone's life, safety, or other vital interests in appropriate circumstances."
      },
      {
        "type": "paragraph",
        "text": "Where we rely on consent, you may withdraw that consent at any time, subject to applicable legal and contractual limitations. Withdrawal does not affect the lawfulness of processing carried out before the withdrawal."
      }
    ]
  },
  {
    "number": 6,
    "id": "section-6",
    "title": "CONFIDENTIALITY OF COACHING INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We recognise that coaching relationships often involve the disclosure of personal and sensitive information."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real is committed to treating information shared during coaching engagements with respect, discretion, and appropriate confidentiality."
      },
      {
        "type": "paragraph",
        "text": "Our approach includes the following:"
      },
      {
        "type": "bullets",
        "items": [
          "Information shared during coaching sessions is treated as confidential.",
          "Personal experiences and coaching discussions are not intentionally disclosed to unrelated individuals or organisations without an appropriate basis.",
          "Client information is accessed only by individuals who reasonably require it to perform authorised responsibilities.",
          "Personal stories, experiences, and testimonials will not be published or used for promotional purposes without appropriate permission.",
          "Session recordings, where offered, will only be made with the appropriate informed consent of the relevant participants."
        ]
      },
      {
        "type": "subheading",
        "text": "6.1 Couples and Family Coaching"
      },
      {
        "type": "paragraph",
        "text": "For couples and family coaching engagements, we recognise that more than one individual may share personal information during the same engagement."
      },
      {
        "type": "paragraph",
        "text": "Each participant's privacy and confidentiality will be respected, subject to the agreed coaching arrangement, applicable confidentiality obligations, and relevant legal requirements."
      },
      {
        "type": "paragraph",
        "text": "Participation in a joint coaching session does not automatically authorise us to disclose one participant's private communications or separately shared information to another participant."
      },
      {
        "type": "paragraph",
        "text": "Where separate individual communications form part of a joint coaching engagement, the applicable confidentiality arrangements should be clarified with the participants before the engagement begins."
      },
      {
        "type": "subheading",
        "text": "6.2 Limits of Confidentiality"
      },
      {
        "type": "paragraph",
        "text": "Although we take confidentiality seriously, confidentiality is not absolute."
      },
      {
        "type": "paragraph",
        "text": "We may disclose relevant information where:"
      },
      {
        "type": "bullets",
        "items": [
          "Disclosure is required by applicable law, court order, or other lawful process.",
          "Disclosure is necessary to respond to a credible and serious threat to someone's safety or wellbeing.",
          "Disclosure is necessary to prevent or investigate fraud, unlawful conduct, or serious misconduct.",
          "You have expressly authorised the disclosure.",
          "Disclosure is otherwise permitted or required under applicable legal obligations."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where reasonably possible and legally permitted, we will seek to limit any such disclosure to the information necessary for the relevant purpose."
      }
    ]
  },
  {
    "number": 7,
    "id": "section-7",
    "title": "COOKIES AND TRACKING TECHNOLOGIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Our website may use cookies and similar technologies to enhance your browsing experience and improve website performance."
      },
      {
        "type": "paragraph",
        "text": "Cookies are small data files stored on your device when you visit a website."
      },
      {
        "type": "paragraph",
        "text": "They may be used for the following purposes:"
      },
      {
        "type": "paragraph",
        "text": "Essential Cookies: Support basic website functions, security, navigation, and accessibility."
      },
      {
        "type": "paragraph",
        "text": "Performance and Analytics Cookies: Help us understand how visitors interact with our website, including the pages they visit and how they navigate the site."
      },
      {
        "type": "paragraph",
        "text": "Functional Cookies: Remember certain preferences and settings to provide a more convenient browsing experience."
      },
      {
        "type": "paragraph",
        "text": "Marketing Cookies: Where implemented and permitted, help measure the effectiveness of promotional activities and deliver relevant advertising."
      },
      {
        "type": "paragraph",
        "text": "You may manage or disable cookies through your browser settings or any cookie-preference tools made available on our website."
      },
      {
        "type": "paragraph",
        "text": "Please note that disabling certain cookies may affect some website features or functionality."
      },
      {
        "type": "paragraph",
        "text": "Where required, we will seek your consent before placing non-essential cookies or activating similar tracking technologies."
      }
    ]
  },
  {
    "number": 8,
    "id": "section-8",
    "title": "SHARING AND DISCLOSURE OF PERSONAL INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real does not sell, rent, or commercially trade personal information."
      },
      {
        "type": "paragraph",
        "text": "However, we may share relevant information with carefully selected third parties where necessary to operate our business, deliver requested services, or fulfil legitimate obligations."
      },
      {
        "type": "paragraph",
        "text": "These third parties may include:"
      },
      {
        "type": "subheading",
        "text": "8.1 Technology and Website Service Providers"
      },
      {
        "type": "paragraph",
        "text": "Companies that provide website hosting, website maintenance, cloud storage, data management, security, and technical support."
      },
      {
        "type": "subheading",
        "text": "8.2 Payment Service Providers"
      },
      {
        "type": "paragraph",
        "text": "Third-party payment processors and financial service providers responsible for securely facilitating transactions."
      },
      {
        "type": "subheading",
        "text": "8.3 Communication and Scheduling Providers"
      },
      {
        "type": "paragraph",
        "text": "Services that help us manage emails, telephone communications, appointment bookings, virtual meetings, and client interactions."
      },
      {
        "type": "subheading",
        "text": "8.4 Analytics and Marketing Providers"
      },
      {
        "type": "paragraph",
        "text": "Where applicable, third-party platforms that help us understand website performance, measure engagement, and manage authorised marketing activities."
      },
      {
        "type": "subheading",
        "text": "8.5 Professional and Legal Advisers"
      },
      {
        "type": "paragraph",
        "text": "We may share relevant information with professional advisers, auditors, consultants, or legal representatives where reasonably necessary for legitimate business or legal purposes."
      },
      {
        "type": "subheading",
        "text": "8.6 Legal and Regulatory Authorities"
      },
      {
        "type": "paragraph",
        "text": "We may disclose information to competent authorities where required or permitted by applicable laws, regulations, legal proceedings, or other lawful obligations."
      },
      {
        "type": "subheading",
        "text": "8.7 Business Transfers"
      },
      {
        "type": "paragraph",
        "text": "In the event of a merger, restructuring, acquisition, sale, or transfer of business assets, personal information may be transferred as part of the transaction, subject to appropriate privacy protections and applicable legal requirements."
      },
      {
        "type": "paragraph",
        "text": "Where third-party service providers process personal information on our behalf, we expect them to handle such information responsibly, maintain appropriate security measures, and use it only for authorised purposes."
      }
    ]
  },
  {
    "number": 9,
    "id": "section-9",
    "title": "INTERNATIONAL DATA TRANSFERS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Some of our website infrastructure, technology providers, communication platforms, or service partners may operate in different locations."
      },
      {
        "type": "paragraph",
        "text": "Consequently, your personal information may be stored, accessed, or processed in locations outside the place where you reside or initially provided the information."
      },
      {
        "type": "paragraph",
        "text": "Where such transfers occur, we will take reasonable steps to ensure that appropriate safeguards are in place to protect your personal information and maintain an appropriate level of privacy and security, consistent with applicable data protection requirements."
      }
    ]
  },
  {
    "number": 10,
    "id": "section-10",
    "title": "DATA RETENTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We retain personal information only for as long as reasonably necessary to fulfil the purposes for which it was collected, including providing services, maintaining appropriate business records, resolving disputes, and complying with applicable legal obligations."
      },
      {
        "type": "paragraph",
        "text": "The retention period may vary depending on:"
      },
      {
        "type": "bullets",
        "items": [
          "The nature and sensitivity of the information.",
          "The purpose for which the information was collected.",
          "The duration of your relationship with Ruts to Real.",
          "Applicable legal, administrative, and record-keeping requirements.",
          "The need to establish, exercise, or defend legal claims."
        ]
      },
      {
        "type": "paragraph",
        "text": "When personal information is no longer reasonably required, we will take appropriate steps to securely delete, destroy, or anonymise it, subject to any applicable retention obligations."
      }
    ]
  },
  {
    "number": 11,
    "id": "section-11",
    "title": "DATA SECURITY AND PROTECTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We take the security of your personal information seriously."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real implements reasonable technical, administrative, and organisational safeguards designed to protect information against:"
      },
      {
        "type": "bullets",
        "items": [
          "Unauthorised access.",
          "Accidental loss or destruction.",
          "Unauthorised disclosure.",
          "Alteration or misuse.",
          "Theft or fraudulent activity.",
          "Unauthorised processing or distribution."
        ]
      },
      {
        "type": "paragraph",
        "text": "Depending on the nature of the information and the systems involved, these measures may include access controls, secure authentication, encryption where appropriate, restricted access permissions, secure storage practices, and regular reviews of our security procedures."
      },
      {
        "type": "paragraph",
        "text": "However, no method of electronic transmission, internet communication, or data storage can be guaranteed to be completely secure."
      },
      {
        "type": "paragraph",
        "text": "While we make reasonable efforts to protect your information, we cannot guarantee absolute security against every possible threat or unauthorised activity."
      },
      {
        "type": "paragraph",
        "text": "If we become aware of a personal information security incident, we will take appropriate steps to investigate, contain, and address it and provide notifications where required by applicable law."
      }
    ]
  },
  {
    "number": 12,
    "id": "section-12",
    "title": "YOUR PRIVACY RIGHTS AND CHOICES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Depending on your location and applicable data protection laws, you may have certain rights concerning your personal information."
      },
      {
        "type": "paragraph",
        "text": "These rights may include:"
      },
      {
        "type": "paragraph",
        "text": "Right to Access: You may request information about the personal data we hold about you and how we use it."
      },
      {
        "type": "paragraph",
        "text": "Right to Correction: You may request that inaccurate, incomplete, or outdated personal information be corrected."
      },
      {
        "type": "paragraph",
        "text": "Right to Deletion: You may request the deletion of personal information, subject to applicable legal and legitimate retention requirements."
      },
      {
        "type": "paragraph",
        "text": "Right to Withdraw Consent: Where processing is based on your consent, you may withdraw that consent at any time."
      },
      {
        "type": "paragraph",
        "text": "Right to Restrict Processing: You may request that we limit the processing of your personal information in certain circumstances."
      },
      {
        "type": "paragraph",
        "text": "Right to Object: You may object to certain types of processing, including processing for direct marketing purposes."
      },
      {
        "type": "paragraph",
        "text": "Right to Data Portability: Where applicable, you may request a copy of certain personal information in a commonly used and transferable electronic format."
      },
      {
        "type": "paragraph",
        "text": "Right to Lodge a Complaint: You may have the right to submit a complaint to an appropriate data protection authority or other relevant supervisory body."
      },
      {
        "type": "paragraph",
        "text": "To exercise any of these rights, please contact us using the details provided in the Contact Information section of this Policy."
      },
      {
        "type": "paragraph",
        "text": "We may need to verify your identity before processing certain requests to ensure that your information is not disclosed or altered without proper authorisation."
      },
      {
        "type": "paragraph",
        "text": "We will review and respond to legitimate requests within a reasonable period and in accordance with applicable legal requirements."
      }
    ]
  },
  {
    "number": 13,
    "id": "section-13",
    "title": "CHILDREN'S AND MINORS' PRIVACY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real recognises the importance of protecting children's personal information."
      },
      {
        "type": "paragraph",
        "text": "Our website is not intended to encourage children to independently provide personal information or register for services without appropriate parental or legal guardian involvement."
      },
      {
        "type": "paragraph",
        "text": "Where our services involve children or minors, including family coaching or related developmental programmes, we will take appropriate steps to ensure that personal information is collected and handled responsibly, with the necessary parental or legal guardian involvement and authorisation where required."
      },
      {
        "type": "paragraph",
        "text": "We do not knowingly collect personal information directly from children in circumstances where such collection is not permitted or appropriately authorised."
      },
      {
        "type": "paragraph",
        "text": "If we become aware that personal information has been collected from a child inappropriately, we will take reasonable steps to investigate and address the situation, including deleting the information where appropriate."
      },
      {
        "type": "paragraph",
        "text": "Parents and legal guardians who have concerns about information relating to a child may contact us directly."
      }
    ]
  },
  {
    "number": 14,
    "id": "section-14",
    "title": "THIRD-PARTY WEBSITES AND EXTERNAL LINKS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Our website may contain links to third-party websites, platforms, applications, or online resources that are not owned or controlled by Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "These may include social media platforms, payment gateways, scheduling services, educational resources, and other external websites."
      },
      {
        "type": "paragraph",
        "text": "We are not responsible for the privacy practices, security measures, content, or policies of independent third-party websites."
      },
      {
        "type": "paragraph",
        "text": "When you access an external website, your interactions with that website are governed by its own terms, privacy policies, and applicable practices."
      },
      {
        "type": "paragraph",
        "text": "We encourage you to review the privacy policies of external websites before submitting personal information or engaging with their services."
      },
      {
        "type": "paragraph",
        "text": "The inclusion of an external link on our website does not necessarily imply endorsement of that website or its privacy practices."
      }
    ]
  },
  {
    "number": 15,
    "id": "section-15",
    "title": "SOCIAL MEDIA AND ONLINE INTERACTIONS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real may maintain a presence on social media platforms and other online communities to share personal growth insights, educational content, announcements, and relevant resources."
      },
      {
        "type": "paragraph",
        "text": "When you interact with us through these platforms, certain information may be visible to other users depending on the privacy settings and policies of the relevant platform."
      },
      {
        "type": "paragraph",
        "text": "Please exercise discretion when sharing personal, confidential, or sensitive information in public comments, discussions, or social media messages."
      },
      {
        "type": "paragraph",
        "text": "We encourage clients to avoid sharing confidential coaching experiences or personal information publicly unless they are comfortable doing so."
      },
      {
        "type": "paragraph",
        "text": "Information shared through third-party social media platforms is also subject to those platforms' respective privacy policies and terms of service."
      }
    ]
  },
  {
    "number": 16,
    "id": "section-16",
    "title": "EMAIL AND ELECTRONIC COMMUNICATIONS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "When you communicate with Ruts to Real electronically, we may retain relevant correspondence for administrative, service delivery, customer support, and record-keeping purposes."
      },
      {
        "type": "paragraph",
        "text": "We may send you service-related emails, appointment confirmations, programme information, important announcements, and responses to your enquiries."
      },
      {
        "type": "paragraph",
        "text": "Where you have subscribed to our newsletter or opted into promotional communications, we may also send relevant updates, educational content, and marketing materials."
      },
      {
        "type": "paragraph",
        "text": "You may unsubscribe from promotional emails at any time."
      },
      {
        "type": "paragraph",
        "text": "Please be aware that ordinary email and other electronic communication channels may not always provide the same level of confidentiality or security as dedicated secure communication systems."
      },
      {
        "type": "paragraph",
        "text": "For this reason, we encourage you to exercise discretion when transmitting highly sensitive personal information through unsecured communication channels."
      }
    ]
  },
  {
    "number": 17,
    "id": "section-17",
    "title": "ARTIFICIAL INTELLIGENCE AND AUTOMATED TECHNOLOGIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real may, where appropriate, use digital tools, artificial intelligence technologies, and automated systems to support certain business activities."
      },
      {
        "type": "paragraph",
        "text": "These technologies may assist with:"
      },
      {
        "type": "bullets",
        "items": [
          "Preparing educational and personal development resources.",
          "Organising administrative information.",
          "Improving website functionality.",
          "Responding to general enquiries.",
          "Supporting content development and communication.",
          "Analysing general website usage and performance."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where personal information is processed through third-party artificial intelligence or automated technology providers, such processing will be subject to appropriate safeguards and applicable privacy requirements."
      },
      {
        "type": "paragraph",
        "text": "We will take reasonable steps to avoid unnecessarily submitting sensitive client information to external artificial intelligence platforms."
      },
      {
        "type": "paragraph",
        "text": "You should not assume that information entered into a third-party artificial intelligence tool is confidential merely because it relates to a coaching engagement."
      },
      {
        "type": "paragraph",
        "text": "Where automated systems are used in ways that materially affect individuals, we will respect applicable transparency and privacy requirements."
      }
    ]
  },
  {
    "number": 18,
    "id": "section-18",
    "title": "TESTIMONIALS, REVIEWS, AND SUCCESS STORIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We value the experiences and feedback of individuals who engage with Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "From time to time, we may wish to feature testimonials, reviews, success stories, or personal development experiences on our website, social media platforms, promotional materials, or other communication channels."
      },
      {
        "type": "paragraph",
        "text": "However, we will not intentionally publish identifiable client testimonials, photographs, personal stories, or coaching experiences without obtaining appropriate permission."
      },
      {
        "type": "paragraph",
        "text": "Where permission is granted, we will use the information only for the agreed purpose and in a manner consistent with the permission provided."
      },
      {
        "type": "paragraph",
        "text": "You may contact us if you wish to withdraw permission for future promotional use of your testimonial or personal information, subject to applicable legal and practical limitations."
      }
    ]
  },
  {
    "number": 19,
    "id": "section-19",
    "title": "CHANGES TO THIS PRIVACY POLICY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real reserves the right to review, update, amend, or modify this Privacy Policy from time to time."
      },
      {
        "type": "paragraph",
        "text": "Changes may become necessary as a result of:"
      },
      {
        "type": "bullets",
        "items": [
          "Changes in our services or business operations.",
          "The introduction of new website features or technologies.",
          "Changes in our information collection and processing practices.",
          "Changes in applicable privacy and data protection requirements.",
          "Improvements to our security and confidentiality procedures."
        ]
      },
      {
        "type": "paragraph",
        "text": "Whenever we make changes, we will update the \"Last Updated\" date displayed at the beginning of this Policy."
      },
      {
        "type": "paragraph",
        "text": "Where changes are significant, we may take additional reasonable steps to bring them to your attention."
      },
      {
        "type": "paragraph",
        "text": "We encourage you to review this Privacy Policy periodically to remain informed about how we protect your personal information."
      },
      {
        "type": "paragraph",
        "text": "Your continued use of our website following the publication of an updated Policy will be subject to the revised Policy to the extent permitted by applicable law."
      }
    ]
  },
  {
    "number": 20,
    "id": "section-20",
    "title": "CONTACT INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We value your privacy and welcome questions, concerns, requests, or feedback regarding this Privacy Policy or our handling of personal information."
      },
      {
        "type": "paragraph",
        "text": "If you wish to:"
      },
      {
        "type": "bullets",
        "items": [
          "Request access to your personal information.",
          "Correct or update your information.",
          "Request the deletion of your personal information.",
          "Withdraw a previously provided consent.",
          "Opt out of marketing communications.",
          "Raise a privacy or confidentiality concern.",
          "Obtain further clarification about our privacy practices."
        ]
      },
      {
        "type": "paragraph",
        "text": "Please contact us through the following channels:"
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real"
      },
      {
        "type": "paragraph",
        "text": "www.rutstoreal.com"
      },
      {
        "type": "paragraph",
        "text": "Email: contact@rutstoreal.com"
      },
      {
        "type": "paragraph",
        "text": "We are committed to reviewing privacy-related enquiries and addressing legitimate concerns with care, professionalism, and respect."
      }
    ]
  },
  {
    "number": 21,
    "id": "section-21",
    "title": "YOUR TRUST MATTERS TO US",
    "blocks": [
      {
        "type": "paragraph",
        "text": "At Ruts to Real, we believe that meaningful transformation requires an environment built on trust, respect, openness, and personal responsibility."
      },
      {
        "type": "paragraph",
        "text": "We understand that the journey towards personal growth can involve sharing experiences and information that are deeply personal."
      },
      {
        "type": "paragraph",
        "text": "We therefore consider the protection of your privacy more than an administrative responsibility. It is an important part of our commitment to providing a respectful, supportive, and trustworthy environment for individuals, couples, and families."
      },
      {
        "type": "paragraph",
        "text": "Whether you are beginning your personal growth journey, navigating relationship challenges, strengthening family connections, or seeking greater clarity and direction in life, we are committed to treating your personal information with the care and respect it deserves."
      },
      {
        "type": "paragraph",
        "text": "Your story matters. Your privacy matters. Your journey matters."
      },
      {
        "type": "paragraph",
        "text": "Thank you for trusting Ruts to Real."
      }
    ]
  }
];

export const TERMS_AND_CONDITIONS_SECTIONS: LegalSection[] = [
  {
    "number": 1,
    "id": "section-1",
    "title": "INTRODUCTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Welcome to Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real is a personal growth and life coaching practice committed to helping individuals, couples, and families navigate life's challenges with greater self-awareness, confidence, clarity, and purpose."
      },
      {
        "type": "paragraph",
        "text": "Through coaching engagements, personal development programmes, educational resources, workshops, and other related services, we seek to empower individuals to overcome personal limitations, develop healthier perspectives, strengthen relationships, make informed life choices, and pursue meaningful personal transformation."
      },
      {
        "type": "paragraph",
        "text": "These Terms and Conditions (\"Terms\") govern your access to and use of the Ruts to Real website, www.rutstoreal.com, and any services, resources, programmes, products, or other offerings made available through the website."
      },
      {
        "type": "paragraph",
        "text": "For the purposes of these Terms, \"Ruts to Real\", \"we\", \"us\", and \"our\" refer to the Ruts to Real business and its authorised representatives."
      },
      {
        "type": "paragraph",
        "text": "\"User\", \"you\", and \"your\" refer to any individual who visits, accesses, browses, registers on, or uses our website or services."
      },
      {
        "type": "paragraph",
        "text": "By accessing or using our website, you acknowledge that you have read, understood, and agreed to be bound by these Terms and any other policies expressly incorporated into them."
      },
      {
        "type": "paragraph",
        "text": "If you do not agree with these Terms, you should discontinue your use of the website and relevant services."
      }
    ]
  },
  {
    "number": 2,
    "id": "section-2",
    "title": "ACCEPTANCE OF TERMS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "By accessing our website or engaging with our services, you confirm that:"
      },
      {
        "type": "bullets",
        "items": [
          "You have read and understood these Terms.",
          "You agree to comply with the provisions contained herein.",
          "You will provide accurate and truthful information when interacting with us.",
          "You will use our website and services responsibly and for lawful purposes.",
          "You understand the nature, purpose, and limitations of personal growth and life coaching.",
          "You have the legal capacity or appropriate authorisation to enter into any applicable service agreement."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where a particular programme, service, event, or product is governed by additional terms, those additional terms will apply alongside these Terms."
      },
      {
        "type": "paragraph",
        "text": "In the event of any inconsistency, the specific terms governing the relevant service will prevail to the extent of the inconsistency."
      }
    ]
  },
  {
    "number": 3,
    "id": "section-3",
    "title": "NATURE AND SCOPE OF OUR SERVICES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real provides personal growth and life coaching services designed to support individuals, couples, and families in developing greater self-awareness, confidence, clarity, resilience, and purpose."
      },
      {
        "type": "paragraph",
        "text": "Our services may include, but are not limited to:"
      },
      {
        "type": "subheading",
        "text": "3.1 Individual Life Coaching"
      },
      {
        "type": "paragraph",
        "text": "One-on-one coaching designed to help individuals:"
      },
      {
        "type": "bullets",
        "items": [
          "Identify personal strengths, limitations, and growth opportunities.",
          "Establish meaningful personal and professional goals.",
          "Develop self-awareness and emotional intelligence.",
          "Overcome limiting beliefs and unproductive behavioural patterns.",
          "Improve decision-making and personal accountability.",
          "Navigate life transitions and significant personal challenges.",
          "Develop greater confidence, resilience, and direction."
        ]
      },
      {
        "type": "subheading",
        "text": "3.2 Couples Coaching"
      },
      {
        "type": "paragraph",
        "text": "Coaching services designed to help couples:"
      },
      {
        "type": "bullets",
        "items": [
          "Strengthen communication and mutual understanding.",
          "Develop healthier relationship patterns.",
          "Navigate relationship challenges and disagreements.",
          "Improve emotional connection and mutual respect.",
          "Clarify shared values, expectations, and relationship goals.",
          "Develop practical approaches to building healthier relationships."
        ]
      },
      {
        "type": "subheading",
        "text": "3.3 Family Coaching"
      },
      {
        "type": "paragraph",
        "text": "Coaching services designed to support families in:"
      },
      {
        "type": "bullets",
        "items": [
          "Improving family communication.",
          "Strengthening family relationships.",
          "Navigating family transitions and challenges.",
          "Developing healthier family interaction patterns.",
          "Encouraging mutual understanding and cooperation.",
          "Establishing shared family values and goals."
        ]
      },
      {
        "type": "subheading",
        "text": "3.4 Personal Development Programmes"
      },
      {
        "type": "paragraph",
        "text": "We may offer structured programmes, courses, workshops, seminars, webinars, group coaching sessions, and other educational initiatives intended to promote personal growth and development."
      },
      {
        "type": "subheading",
        "text": "3.5 Digital and Educational Resources"
      },
      {
        "type": "paragraph",
        "text": "Our website may provide articles, publications, guides, workbooks, videos, audio materials, downloadable resources, and other educational content."
      },
      {
        "type": "paragraph",
        "text": "The availability, format, and scope of our services may change from time to time."
      }
    ]
  },
  {
    "number": 4,
    "id": "section-4",
    "title": "IMPORTANT DISCLAIMER: COACHING IS NOT THERAPY OR MEDICAL TREATMENT",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real provides life coaching and personal development services. Our services are intended to support personal awareness, goal-setting, self-reflection, personal responsibility, relationship development, and positive behavioural change."
      },
      {
        "type": "paragraph",
        "text": "Our coaching services are not a substitute for:"
      },
      {
        "type": "bullets",
        "items": [
          "Medical diagnosis or treatment.",
          "Psychological or psychiatric assessment.",
          "Mental health therapy or counselling.",
          "Marriage or family therapy.",
          "Legal advice.",
          "Financial or investment advice.",
          "Other professional services requiring specialised qualifications or regulated expertise."
        ]
      },
      {
        "type": "paragraph",
        "text": "Although coaching conversations may involve personal experiences, emotions, relationships, and life challenges, our services are not intended to diagnose, treat, cure, or prevent any medical, psychological, or psychiatric condition."
      },
      {
        "type": "paragraph",
        "text": "If you are experiencing serious emotional distress, mental health difficulties, abuse, trauma-related concerns, or other circumstances requiring specialised professional intervention, we encourage you to seek assistance from an appropriately qualified professional."
      },
      {
        "type": "paragraph",
        "text": "Where a situation falls outside the appropriate scope of coaching, Ruts to Real reserves the right to recommend additional professional support or decline, suspend, or discontinue an engagement where reasonably necessary."
      }
    ]
  },
  {
    "number": 5,
    "id": "section-5",
    "title": "NO GUARANTEE OF RESULTS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Personal growth and life transformation are individual processes influenced by numerous factors, including personal circumstances, commitment, willingness to participate, consistency, and the actions taken outside coaching sessions."
      },
      {
        "type": "paragraph",
        "text": "While we are committed to providing thoughtful, structured, and supportive coaching experiences, Ruts to Real does not guarantee any particular personal, emotional, relational, professional, financial, or other outcome."
      },
      {
        "type": "paragraph",
        "text": "Any examples, testimonials, success stories, or illustrations appearing on our website are provided for informational purposes and should not be interpreted as guarantees that you will achieve similar results."
      },
      {
        "type": "paragraph",
        "text": "You acknowledge that:"
      },
      {
        "type": "bullets",
        "items": [
          "Your personal growth journey is unique.",
          "Progress may vary from one individual to another.",
          "Coaching outcomes depend partly on your participation and implementation.",
          "You remain responsible for your decisions and actions.",
          "Coaching does not guarantee that personal or relationship challenges will be resolved."
        ]
      },
      {
        "type": "paragraph",
        "text": "Our role is to facilitate reflection, provide guidance, encourage accountability, and support your development. The responsibility for applying insights and making life decisions remains yours."
      }
    ]
  },
  {
    "number": 6,
    "id": "section-6",
    "title": "ELIGIBILITY AND USER RESPONSIBILITIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "By using our website and services, you agree that:"
      },
      {
        "type": "bullets",
        "items": [
          "You will provide accurate, current, and complete information when requested.",
          "You will not misrepresent your identity or circumstances.",
          "You will communicate respectfully with our representatives and other participants.",
          "You will participate in coaching engagements in good faith.",
          "You will respect the confidentiality, dignity, and boundaries of other participants.",
          "You will not use our website or services for unlawful, abusive, fraudulent, or harmful purposes.",
          "You will comply with any additional instructions or requirements communicated in connection with a particular programme or service."
        ]
      },
      {
        "type": "paragraph",
        "text": "You must be legally capable of entering into an agreement to independently purchase or participate in a service."
      },
      {
        "type": "paragraph",
        "text": "Where services involve minors, appropriate parental or legal guardian involvement and authorisation must be obtained where required."
      }
    ]
  },
  {
    "number": 7,
    "id": "section-7",
    "title": "APPOINTMENTS, BOOKINGS, AND SCHEDULING",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Certain Ruts to Real services may require advance booking or scheduling."
      },
      {
        "type": "paragraph",
        "text": "Where applicable:"
      },
      {
        "type": "bullets",
        "items": [
          "1. Appointments may be requested through our website, email, telephone, or designated booking platforms.",
          "2. An appointment request does not automatically constitute a confirmed booking.",
          "3. Bookings may be confirmed through email, telephone, or another agreed communication channel.",
          "4. Clients are expected to attend appointments at the agreed date and time.",
          "5. Clients should notify us as early as reasonably possible if they need to reschedule or cancel an appointment.",
          "6. We reserve the right to reschedule appointments where unforeseen circumstances make the original arrangement impracticable."
        ]
      },
      {
        "type": "paragraph",
        "text": "Additional scheduling, cancellation, and attendance requirements may apply to specific services and will be communicated before or during the booking process."
      }
    ]
  },
  {
    "number": 8,
    "id": "section-8",
    "title": "CANCELLATIONS, RESCHEDULING, AND MISSED APPOINTMENTS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We recognise that unexpected circumstances may occasionally affect your ability to attend a scheduled coaching session."
      },
      {
        "type": "paragraph",
        "text": "Our general expectations are as follows:"
      },
      {
        "type": "subheading",
        "text": "8.1 Client-Initiated Cancellations"
      },
      {
        "type": "paragraph",
        "text": "Clients should provide reasonable advance notice when cancelling a confirmed appointment."
      },
      {
        "type": "paragraph",
        "text": "Where a particular service has a specific cancellation deadline or fee, that requirement will be communicated at the time of booking."
      },
      {
        "type": "subheading",
        "text": "8.2 Rescheduling"
      },
      {
        "type": "paragraph",
        "text": "Requests to reschedule appointments will be accommodated where reasonably possible, subject to availability."
      },
      {
        "type": "paragraph",
        "text": "Repeated rescheduling may affect the continuity of a coaching engagement."
      },
      {
        "type": "subheading",
        "text": "8.3 Late Arrivals"
      },
      {
        "type": "paragraph",
        "text": "Clients are expected to join or attend sessions promptly."
      },
      {
        "type": "paragraph",
        "text": "Where a client arrives late, the session may still conclude at the originally scheduled time unless otherwise agreed."
      },
      {
        "type": "subheading",
        "text": "8.4 Missed Appointments"
      },
      {
        "type": "paragraph",
        "text": "Failure to attend a confirmed appointment without reasonable notice may be treated as a missed appointment."
      },
      {
        "type": "paragraph",
        "text": "Depending on the applicable service agreement or booking policy, missed appointments may be forfeited or treated as non-refundable."
      },
      {
        "type": "subheading",
        "text": "8.5 Cancellation by Ruts to Real"
      },
      {
        "type": "paragraph",
        "text": "Where we need to cancel or reschedule an appointment, we will make reasonable efforts to notify the affected client and arrange an alternative appointment."
      },
      {
        "type": "paragraph",
        "text": "Where an appointment cannot reasonably be rescheduled, any applicable refund or credit will be handled in accordance with the relevant service agreement and applicable requirements."
      }
    ]
  },
  {
    "number": 9,
    "id": "section-9",
    "title": "FEES, PAYMENTS, AND REFUNDS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Certain services, programmes, workshops, and digital products offered by Ruts to Real may attract fees."
      },
      {
        "type": "subheading",
        "text": "9.1 Service Fees"
      },
      {
        "type": "paragraph",
        "text": "Applicable fees, payment requirements, and payment arrangements will be communicated before you complete a purchase or confirm a paid engagement."
      },
      {
        "type": "paragraph",
        "text": "Prices may vary depending on the nature, duration, format, and scope of the service."
      },
      {
        "type": "subheading",
        "text": "9.2 Payment Obligations"
      },
      {
        "type": "paragraph",
        "text": "Where payment is required, you agree to fulfil the payment obligations communicated at the point of purchase or service agreement."
      },
      {
        "type": "paragraph",
        "text": "Payments must be made through the designated payment channels or methods approved by Ruts to Real."
      },
      {
        "type": "subheading",
        "text": "9.3 Payment Confirmation"
      },
      {
        "type": "paragraph",
        "text": "A booking or registration requiring payment may not be considered complete until the required payment has been received or confirmed."
      },
      {
        "type": "subheading",
        "text": "9.4 Refund Policy"
      },
      {
        "type": "paragraph",
        "text": "Refund eligibility may depend on the nature of the service or product purchased, whether the service has commenced, the cancellation circumstances, and any specific refund conditions communicated at the point of purchase."
      },
      {
        "type": "paragraph",
        "text": "Unless otherwise stated in a specific service agreement:"
      },
      {
        "type": "bullets",
        "items": [
          "Completed coaching sessions are generally non-refundable.",
          "Fees for services already delivered are generally non-refundable.",
          "Refund requests for programmes or services that have not commenced will be assessed in accordance with the applicable purchase terms.",
          "Where Ruts to Real cancels a paid service and cannot provide a reasonable alternative, an appropriate refund or credit may be offered.",
          "Digital products and downloadable materials may be subject to specific refund conditions disclosed before purchase."
        ]
      },
      {
        "type": "paragraph",
        "text": "Nothing in this section is intended to exclude any refund or consumer rights that cannot lawfully be excluded."
      },
      {
        "type": "subheading",
        "text": "9.5 Payment Disputes"
      },
      {
        "type": "paragraph",
        "text": "If you believe that a payment has been processed incorrectly, please contact us promptly so that we can investigate and resolve the matter."
      }
    ]
  },
  {
    "number": 10,
    "id": "section-10",
    "title": "CLIENT CONFIDENTIALITY AND PRIVACY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We understand that personal growth and coaching engagements may involve the sharing of private experiences, personal challenges, relationship matters, and family circumstances."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real is committed to treating information shared during coaching engagements with discretion and appropriate confidentiality."
      },
      {
        "type": "paragraph",
        "text": "We will make reasonable efforts to:"
      },
      {
        "type": "bullets",
        "items": [
          "Protect personal information shared during coaching sessions.",
          "Limit access to client information to authorised persons who reasonably require it.",
          "Avoid disclosing identifiable client experiences without appropriate permission.",
          "Handle coaching records responsibly.",
          "Use personal information only for legitimate and relevant purposes."
        ]
      },
      {
        "type": "paragraph",
        "text": "However, confidentiality may be subject to legal obligations and certain safety-related exceptions."
      },
      {
        "type": "paragraph",
        "text": "We may disclose relevant information where disclosure is required or permitted by applicable law, necessary to address a serious threat to safety, or otherwise authorised by the relevant individual."
      },
      {
        "type": "paragraph",
        "text": "Our collection, use, storage, and protection of personal information are further explained in our Privacy Policy."
      },
      {
        "type": "paragraph",
        "text": "By using our website, you also acknowledge the importance of reviewing our Privacy Policy, which forms part of the overall framework governing your interaction with Ruts to Real."
      }
    ]
  },
  {
    "number": 11,
    "id": "section-11",
    "title": "COUPLES AND FAMILY COACHING AGREEMENTS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Couples and family coaching engagements may involve multiple participants with different perspectives, expectations, and personal interests."
      },
      {
        "type": "paragraph",
        "text": "Each participant is expected to:"
      },
      {
        "type": "bullets",
        "items": [
          "Participate respectfully and constructively.",
          "Allow other participants reasonable opportunities to express themselves.",
          "Respect personal boundaries and individual differences.",
          "Avoid intimidation, threats, harassment, or abusive behaviour.",
          "Refrain from disclosing another participant's private information without appropriate permission."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where individual consultations or separate communications form part of a joint coaching engagement, the confidentiality arrangements will be clarified as appropriate."
      },
      {
        "type": "paragraph",
        "text": "Participation in a joint coaching engagement does not automatically grant one participant access to every private communication or disclosure made by another participant."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real may establish additional written agreements to clarify the expectations, boundaries, confidentiality arrangements, and responsibilities of participants in couples or family coaching engagements."
      },
      {
        "type": "paragraph",
        "text": "Where serious conflict, intimidation, coercion, abuse, or safety concerns arise, we reserve the right to pause, modify, or discontinue the coaching engagement and recommend appropriate professional assistance."
      }
    ]
  },
  {
    "number": 12,
    "id": "section-12",
    "title": "INTELLECTUAL PROPERTY RIGHTS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Unless otherwise indicated, all content and materials published on the Ruts to Real website are owned by, licensed to, or otherwise lawfully used by Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "These materials may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Website text and written content.",
          "Articles and publications.",
          "Coaching frameworks and methodologies.",
          "Personal development exercises.",
          "Workbooks and downloadable resources.",
          "Videos, photographs, and audio materials.",
          "Logos, brand identities, and visual designs.",
          "Graphics, illustrations, and other creative materials.",
          "Educational and programme content."
        ]
      },
      {
        "type": "paragraph",
        "text": "These materials are protected by applicable intellectual property and copyright laws."
      },
      {
        "type": "subheading",
        "text": "12.1 Permitted Use"
      },
      {
        "type": "paragraph",
        "text": "You may access and use website content for personal, non-commercial, educational, and informational purposes, subject to these Terms."
      },
      {
        "type": "paragraph",
        "text": "You may download or print materials where a download or print option is provided, provided that such materials are not altered, misrepresented, or distributed commercially."
      },
      {
        "type": "subheading",
        "text": "12.2 Prohibited Use"
      },
      {
        "type": "paragraph",
        "text": "Without our prior written permission, you must not:"
      },
      {
        "type": "bullets",
        "items": [
          "Reproduce or republish substantial portions of our content for commercial purposes.",
          "Sell, distribute, or commercially exploit our coaching materials.",
          "Modify, adapt, or create derivative works from protected materials.",
          "Remove copyright notices, trademarks, or other proprietary identifiers.",
          "Present our original materials as your own work.",
          "Use our brand name, logo, or identity in a manner suggesting an unauthorised affiliation.",
          "Upload or distribute our proprietary materials through unauthorised websites or platforms."
        ]
      },
      {
        "type": "subheading",
        "text": "12.3 Limited Licence"
      },
      {
        "type": "paragraph",
        "text": "Where we provide downloadable or educational materials, we grant you a limited, non-exclusive, non-transferable, revocable licence to use those materials for your personal development and non-commercial purposes, subject to any additional restrictions communicated with the relevant resource."
      }
    ]
  },
  {
    "number": 13,
    "id": "section-13",
    "title": "USER-GENERATED CONTENT AND SUBMISSIONS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Our website may allow users to submit comments, feedback, testimonials, enquiries, reviews, suggestions, or other content."
      },
      {
        "type": "paragraph",
        "text": "By submitting content to Ruts to Real, you confirm that:"
      },
      {
        "type": "bullets",
        "items": [
          "You have the right to submit the content.",
          "The content is truthful and does not knowingly misrepresent facts.",
          "The content does not violate another person's rights.",
          "The content does not contain unlawful, defamatory, abusive, or harmful material.",
          "The content does not disclose another person's confidential or private information without appropriate authorisation."
        ]
      },
      {
        "type": "paragraph",
        "text": "You retain ownership of content you independently create and submit, subject to any rights you expressly grant to us."
      },
      {
        "type": "paragraph",
        "text": "Where you voluntarily provide feedback or suggestions about our services, you authorise us to use such feedback for legitimate business improvement purposes without necessarily identifying you."
      },
      {
        "type": "paragraph",
        "text": "We will not assume permission to publish identifiable personal testimonials or private coaching experiences merely because they have been submitted to us."
      },
      {
        "type": "paragraph",
        "text": "We reserve the right to remove, restrict, or decline content that violates these Terms or is otherwise inappropriate."
      }
    ]
  },
  {
    "number": 14,
    "id": "section-14",
    "title": "PROHIBITED ACTIVITIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "You agree not to use the Ruts to Real website or services to:"
      },
      {
        "type": "bullets",
        "items": [
          "1. Engage in unlawful, fraudulent, deceptive, or malicious activities.",
          "2. Attempt to gain unauthorised access to our website, systems, accounts, or databases.",
          "3. Distribute malware, viruses, harmful software, or other malicious code.",
          "4. Interfere with the security, performance, or functionality of our website.",
          "5. Harass, threaten, intimidate, or abuse other users, clients, or representatives.",
          "6. Impersonate another person or misrepresent your affiliation with any individual or organisation.",
          "7. Collect or misuse personal information belonging to other users.",
          "8. Copy, reproduce, or commercially exploit our proprietary materials without permission.",
          "9. Use automated systems to extract website content without appropriate authorisation.",
          "10. Publish or distribute unlawful, defamatory, discriminatory, or harmful material through our platforms.",
          "11. Engage in conduct that compromises the safety, dignity, or privacy of other participants.",
          "12. Use our services for purposes unrelated to their intended scope in a manner that is unlawful or harmful."
        ]
      },
      {
        "type": "paragraph",
        "text": "We reserve the right to restrict access, suspend accounts, remove content, or discontinue services where we reasonably believe these Terms have been violated."
      }
    ]
  },
  {
    "number": 15,
    "id": "section-15",
    "title": "THIRD-PARTY SERVICES AND EXTERNAL LINKS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Our website may include links to or integrations with third-party websites, applications, platforms, and service providers."
      },
      {
        "type": "paragraph",
        "text": "These may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Payment processing platforms.",
          "Online meeting and video conferencing tools.",
          "Appointment scheduling platforms.",
          "Social media platforms.",
          "Email communication services.",
          "Cloud storage and hosting services.",
          "External educational and informational resources."
        ]
      },
      {
        "type": "paragraph",
        "text": "Such services are independently operated and may have their own terms, privacy policies, security practices, and operating requirements."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real does not control all aspects of these third-party services and cannot guarantee their uninterrupted availability, security, accuracy, or suitability."
      },
      {
        "type": "paragraph",
        "text": "Your use of third-party platforms is at your own discretion and subject to their respective terms and policies."
      }
    ]
  },
  {
    "number": 16,
    "id": "section-16",
    "title": "WEBSITE AVAILABILITY AND TECHNICAL LIMITATIONS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We aim to maintain a website that is accessible, functional, secure, and reliable."
      },
      {
        "type": "paragraph",
        "text": "However, we do not guarantee that:"
      },
      {
        "type": "bullets",
        "items": [
          "The website will always be available without interruption.",
          "All website features will function continuously.",
          "The website will be free from technical errors or defects.",
          "Website content will always be available in every format or on every device.",
          "Access will be uninterrupted during maintenance, upgrades, or technical disruptions."
        ]
      },
      {
        "type": "paragraph",
        "text": "We may temporarily suspend, restrict, modify, or discontinue any part of the website to undertake maintenance, introduce improvements, address technical issues, or respond to security concerns."
      },
      {
        "type": "paragraph",
        "text": "We will make reasonable efforts to minimise disruptions where practicable."
      }
    ]
  },
  {
    "number": 17,
    "id": "section-17",
    "title": "DISCLAIMER OF WARRANTIES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "The Ruts to Real website and its general content are provided on an \"as available\" and \"as presented\" basis."
      },
      {
        "type": "paragraph",
        "text": "To the extent permitted by applicable law, we make no express or implied warranties regarding:"
      },
      {
        "type": "bullets",
        "items": [
          "The uninterrupted availability of the website.",
          "The completeness or accuracy of all website content.",
          "The suitability of general educational materials for every individual.",
          "The achievement of any particular coaching outcome.",
          "The compatibility of the website with every device or software environment.",
          "The availability or performance of third-party services."
        ]
      },
      {
        "type": "paragraph",
        "text": "We make reasonable efforts to ensure that information published on our website is relevant and useful. However, website content may contain omissions, inaccuracies, or information that becomes outdated over time."
      },
      {
        "type": "paragraph",
        "text": "You should exercise your own judgement when relying on general information published on our website."
      }
    ]
  },
  {
    "number": 18,
    "id": "section-18",
    "title": "LIMITATION OF LIABILITY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "To the extent permitted by applicable law, Ruts to Real, its representatives, affiliates, contractors, and service providers shall not be liable for indirect, incidental, special, consequential, exemplary, or punitive damages arising from or connected with your use of our website or services."
      },
      {
        "type": "paragraph",
        "text": "This includes, where legally permissible:"
      },
      {
        "type": "bullets",
        "items": [
          "Loss of income, revenue, or anticipated profits.",
          "Loss of business opportunities.",
          "Loss of data or information.",
          "Business interruption.",
          "Decisions made based on general website content.",
          "Personal or relationship outcomes arising from actions independently taken by clients.",
          "Interruptions or failures involving third-party services."
        ]
      },
      {
        "type": "paragraph",
        "text": "You acknowledge that personal growth and life coaching involve individual judgement, personal responsibility, and independent decision-making."
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real does not assume responsibility for decisions you make or actions you take outside the agreed scope of our services."
      },
      {
        "type": "paragraph",
        "text": "Nothing in these Terms shall exclude or restrict liability where such exclusion or restriction is prohibited by applicable law, including liability that cannot lawfully be limited."
      }
    ]
  },
  {
    "number": 19,
    "id": "section-19",
    "title": "INDEMNIFICATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "To the extent permitted by applicable law, you agree to indemnify and hold harmless Ruts to Real, its representatives, affiliates, contractors, and authorised service providers against reasonable claims, liabilities, losses, damages, costs, and expenses arising directly from:"
      },
      {
        "type": "bullets",
        "items": [
          "Your material violation of these Terms.",
          "Your unlawful use of our website or services.",
          "Your infringement of another person's intellectual property or other legal rights.",
          "Your fraudulent, deceptive, or intentionally harmful conduct.",
          "Your unauthorised use or distribution of our proprietary materials."
        ]
      },
      {
        "type": "paragraph",
        "text": "This provision does not apply to the extent that any loss or liability results from our own unlawful conduct, negligence, or other circumstances for which liability cannot lawfully be excluded."
      }
    ]
  },
  {
    "number": 20,
    "id": "section-20",
    "title": "SUSPENSION AND TERMINATION OF SERVICES",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real reserves the right to suspend, restrict, or terminate access to its website, programmes, accounts, or coaching services where reasonably necessary."
      },
      {
        "type": "paragraph",
        "text": "Grounds for suspension or termination may include:"
      },
      {
        "type": "bullets",
        "items": [
          "A material breach of these Terms.",
          "Fraudulent or unlawful conduct.",
          "Repeated failure to fulfil payment obligations.",
          "Harassment, intimidation, or abusive behaviour.",
          "Conduct that compromises the safety or wellbeing of others.",
          "Misuse or unauthorised distribution of proprietary materials.",
          "Circumstances in which continued coaching is inappropriate or falls outside our professional scope."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where reasonably practicable, we will communicate the relevant concerns and provide an opportunity to address them before taking action."
      },
      {
        "type": "paragraph",
        "text": "However, immediate suspension or termination may be necessary where serious safety, security, legal, or operational concerns arise."
      },
      {
        "type": "paragraph",
        "text": "You may discontinue your use of our website at any time."
      },
      {
        "type": "paragraph",
        "text": "Where you have entered into a separate service agreement, any obligations relating to outstanding payments, cancellations, refunds, confidentiality, and intellectual property will continue to apply as appropriate."
      }
    ]
  },
  {
    "number": 21,
    "id": "section-21",
    "title": "CHANGES TO OUR SERVICES AND THESE TERMS",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real may modify, update, expand, or discontinue any part of its website, services, programmes, or offerings from time to time."
      },
      {
        "type": "paragraph",
        "text": "We also reserve the right to amend these Terms to reflect changes in our business operations, service arrangements, website functionality, or applicable legal requirements."
      },
      {
        "type": "paragraph",
        "text": "Whenever these Terms are updated, the revised version will be published on our website with an updated \"Last Updated\" date."
      },
      {
        "type": "paragraph",
        "text": "Where significant changes are made, we may take reasonable steps to notify affected users."
      },
      {
        "type": "paragraph",
        "text": "Your continued use of the website following the publication of revised Terms will constitute acceptance of the updated Terms to the extent permitted by applicable law."
      },
      {
        "type": "paragraph",
        "text": "If you do not agree with any material changes, you should discontinue your use of the affected services."
      }
    ]
  },
  {
    "number": 22,
    "id": "section-22",
    "title": "PRIVACY AND DATA PROTECTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Your use of the Ruts to Real website is also governed by our Privacy Policy."
      },
      {
        "type": "paragraph",
        "text": "Our Privacy Policy explains how we collect, use, store, protect, and share personal information and describes the privacy rights and choices available to you."
      },
      {
        "type": "paragraph",
        "text": "By using our website, you acknowledge that you have had the opportunity to review our Privacy Policy."
      },
      {
        "type": "paragraph",
        "text": "Privacy Policy: www.rutstoreal.com"
      },
      {
        "type": "paragraph",
        "text": "We encourage you to review the Privacy Policy carefully before submitting personal information through our website or engaging with our services."
      }
    ]
  },
  {
    "number": 23,
    "id": "section-23",
    "title": "FORCE MAJEURE",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Ruts to Real shall not be held responsible for delays, interruptions, or failures to perform obligations where such circumstances arise from events beyond our reasonable control."
      },
      {
        "type": "paragraph",
        "text": "Such events may include:"
      },
      {
        "type": "bullets",
        "items": [
          "Natural disasters.",
          "Severe weather conditions.",
          "Public emergencies.",
          "Epidemics or pandemics.",
          "Government restrictions or regulatory actions.",
          "Civil unrest or widespread disruptions.",
          "Internet, telecommunications, or power failures.",
          "Cyberattacks or major technological disruptions.",
          "Failures of essential third-party service providers.",
          "Other unforeseen circumstances beyond our reasonable control."
        ]
      },
      {
        "type": "paragraph",
        "text": "Where such circumstances arise, we will make reasonable efforts to minimise disruption and resume affected services as soon as practicable."
      }
    ]
  },
  {
    "number": 24,
    "id": "section-24",
    "title": "GOVERNING PRINCIPLES AND DISPUTE RESOLUTION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "We encourage users and clients to raise any concerns relating to our website, services, or business practices directly with Ruts to Real."
      },
      {
        "type": "paragraph",
        "text": "We are committed to addressing legitimate concerns through respectful, constructive, and reasonable communication."
      },
      {
        "type": "paragraph",
        "text": "Where a disagreement arises, the parties should first make reasonable efforts to resolve the matter through good-faith discussions."
      },
      {
        "type": "paragraph",
        "text": "Where appropriate, the parties may consider mediation or another mutually acceptable dispute resolution process before pursuing formal legal proceedings."
      },
      {
        "type": "paragraph",
        "text": "Any formal dispute will be handled in accordance with the applicable laws and legal requirements governing the relevant relationship or transaction."
      },
      {
        "type": "paragraph",
        "text": "Nothing in this section prevents any party from exercising a legal right or seeking urgent legal relief where necessary."
      }
    ]
  },
  {
    "number": 25,
    "id": "section-25",
    "title": "SEVERABILITY",
    "blocks": [
      {
        "type": "paragraph",
        "text": "If any provision of these Terms is found to be invalid, unlawful, or unenforceable, that provision shall be interpreted or modified to the minimum extent necessary to make it enforceable, where legally permissible."
      },
      {
        "type": "paragraph",
        "text": "If modification is not possible, the affected provision shall be severed from these Terms without affecting the validity and enforceability of the remaining provisions."
      }
    ]
  },
  {
    "number": 26,
    "id": "section-26",
    "title": "NO WAIVER",
    "blocks": [
      {
        "type": "paragraph",
        "text": "Failure or delay by Ruts to Real in exercising any right, power, or remedy under these Terms shall not constitute a waiver of that right, power, or remedy."
      },
      {
        "type": "paragraph",
        "text": "Any waiver must be expressly communicated and shall apply only to the specific circumstances for which it is granted."
      }
    ]
  },
  {
    "number": 27,
    "id": "section-27",
    "title": "ENTIRE AGREEMENT",
    "blocks": [
      {
        "type": "paragraph",
        "text": "These Terms, together with our Privacy Policy and any applicable service-specific agreements, constitute the general framework governing your use of the Ruts to Real website and services."
      },
      {
        "type": "paragraph",
        "text": "They supersede previous general understandings or communications relating to the same subject matter, except where a separate written agreement expressly provides otherwise."
      },
      {
        "type": "paragraph",
        "text": "Where a specific coaching agreement, programme agreement, purchase agreement, or other written arrangement contains additional provisions, those provisions will apply to the relevant engagement."
      }
    ]
  },
  {
    "number": 28,
    "id": "section-28",
    "title": "CONTACT INFORMATION",
    "blocks": [
      {
        "type": "paragraph",
        "text": "If you have questions, concerns, requests, or complaints regarding these Terms and Conditions, our website, or any of our services, please contact us through the following channels:"
      },
      {
        "type": "paragraph",
        "text": "Ruts to Real"
      },
      {
        "type": "paragraph",
        "text": "www.rutstoreal.com"
      },
      {
        "type": "paragraph",
        "text": "Email: contact@rutstoreal.com"
      },
      {
        "type": "paragraph",
        "text": "We welcome your feedback and are committed to maintaining a professional, transparent, and respectful relationship with everyone who engages with Ruts to Real."
      }
    ]
  },
  {
    "number": 29,
    "id": "section-29",
    "title": "OUR COMMITMENT TO YOUR GROWTH",
    "blocks": [
      {
        "type": "paragraph",
        "text": "At Ruts to Real, we believe that meaningful personal transformation begins with the willingness to confront challenges, embrace self-discovery, and take intentional steps towards becoming better versions of ourselves."
      },
      {
        "type": "paragraph",
        "text": "Our commitment extends beyond providing coaching services. We seek to create an environment where individuals, couples, and families can explore possibilities, challenge limiting perspectives, strengthen relationships, and discover greater meaning and purpose in their lives."
      },
      {
        "type": "paragraph",
        "text": "We encourage every individual who engages with us to approach the personal growth journey with openness, honesty, respect, commitment, and a willingness to take responsibility for personal development."
      },
      {
        "type": "paragraph",
        "text": "By engaging with Ruts to Real, you become part of a shared commitment to growth, understanding, positive change, and purposeful living."
      },
      {
        "type": "paragraph",
        "text": "Your journey. Your growth. Your transformation."
      },
      {
        "type": "paragraph",
        "text": "Thank you for choosing Ruts to Real."
      }
    ]
  }
];
