/** Approved VantagePoint OS SaaS Master Terms. Wording is verbatim; do not edit copy. */

export type Inline = { t: string; b?: true };

/** Lines inside a table cell. A cell may contain several lines separated in the source by a break. */
export type Cell = Inline[][];

export type ParagraphBlock = { type: "p"; parts: Inline[] };
export type HeadingBlock =
  | { type: "h2"; id: string; parts: Inline[] }
  | { type: "h3"; id: string; parts: Inline[] };
export type TableBlock = { type: "table"; headers: Cell[]; rows: Cell[][] };
export type Block = ParagraphBlock | HeadingBlock | TableBlock;

export type MasterTerms = {
  company: string;
  title: string;
  updated: string;
  blocks: Block[];
};

export const MASTER_TERMS: MasterTerms = {
  "company": "VantagePoint OS, LLC",
  "title": "Software as a Service Master Terms and Conditions",
  "updated": "Last Updated: December 9, 2026",
  "blocks": [
    {
      "type": "p",
      "parts": [
        {
          "t": "These Software as a Service Master Terms and Conditions (the \""
        },
        {
          "t": "Terms",
          "b": true
        },
        {
          "t": "\") govern certain relationships between VantagePoint OS, LLC, a Kansas limited liability company (\""
        },
        {
          "t": "Provider",
          "b": true
        },
        {
          "t": "\"), and the customer named in each order form that references these Terms and is signed by such customer and Provider (each, an “Order Form,” and such customer, the \"Customer\"). These Terms and all Order Forms associated with Customer are collectively the “"
        },
        {
          "t": "Agreement",
          "b": true
        },
        {
          "t": "”."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "WHEREAS, Provider provides access to VantagePoint OS, an AI-powered business operating system for outpatient physical therapy practices, and related software-as-a-service offerings, including those which leverage artificial intelligence (“"
        },
        {
          "t": "AI",
          "b": true
        },
        {
          "t": "”);"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "WHEREAS, Customer desires to access certain software-as-a-service offerings described herein or in one (1) or more Order Forms, and Provider desires to provide Customer access to such offerings, subject to the terms and conditions set forth in this Agreement."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "NOW, THEREFORE, in consideration of the mutual covenants, terms, and conditions set forth herein, and for other good and valuable consideration, the receipt and sufficiency of which are hereby acknowledged, the parties agree as follows:"
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-1",
      "parts": [
        {
          "t": "1. Definitions; Rules of Construction."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "The following definitions shall apply to this Agreement. The Terms and each Order Form shall be read to give independent effect to each."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) “"
        },
        {
          "t": "Additional Services",
          "b": true
        },
        {
          "t": "” means training, maintenance, support, or other services provided to Customer by Provider or a representative thereof that are not the Services. Customer understands that Additional Services may incur additional costs and fees outside of this Agreement."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) \""
        },
        {
          "t": "Aggregated Statistics",
          "b": true
        },
        {
          "t": "\" means data and information related to Customer's use of the Services that is used by Provider in an aggregate and de-identified manner (and, with respect to any PHI, de-identified in accordance with 45 C.F.R. § 164.514), including to compile statistical and performance information related to the provision and operation of the Services."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) \""
        },
        {
          "t": "AI Customer Input",
          "b": true
        },
        {
          "t": "\" means information, data, materials, text, prompts, images, or other content that is (a) input, entered, posted, uploaded, submitted, transferred, transmitted, or otherwise provided or made available by or on behalf of Customer or any Authorized User for processing by or through an AI Feature, or (b) collected, downloaded, or otherwise received by an AI Feature for or on behalf of Customer or any Authorized User, including in the case of (a) and (b) for purposes of fine-tuning, grounding, or otherwise modifying, refining, adapting, or customizing an AI Feature by, for, or on behalf of Customer."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) \""
        },
        {
          "t": "AI Customer Output",
          "b": true
        },
        {
          "t": "\" means information, data, materials, text, images, code, works, expressions, or other content generated or otherwise output from an AI Feature in response to AI Customer Input or from use of an AI Feature by or on behalf of Customer or its Authorized Users."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(e) \""
        },
        {
          "t": "AI Feature",
          "b": true
        },
        {
          "t": "\" means any feature, functionality, or component of the Services that incorporates, uses, depends on, or employs any AI Technology."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(f) \""
        },
        {
          "t": "AI Technology",
          "b": true
        },
        {
          "t": "\" or “"
        },
        {
          "t": "AI",
          "b": true
        },
        {
          "t": "” means any and all machine learning, deep learning, and other artificial intelligence technologies, including statistical learning algorithms, models (including large language models), neural networks, and other artificial intelligence tools or methodologies, all software implementations of any of the foregoing, and related hardware or equipment capable of generating various types of content (including text, images, video, audio, or computer code) based on user-supplied prompts."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(g) \""
        },
        {
          "t": "API",
          "b": true
        },
        {
          "t": "\" means any application programming interface made available by Provider in connection with the Services, or otherwise necessary to use, integrate, or interoperate with the Services."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(h) \""
        },
        {
          "t": "Authorized User",
          "b": true
        },
        {
          "t": "\" means Customer's employees, consultants, contractors, and agents (i) who are authorized by Customer to access and use the Services under the rights granted to Customer pursuant to this Agreement and (ii) for whom access to the Services has been purchased hereunder."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(i) \""
        },
        {
          "t": "BAA",
          "b": true
        },
        {
          "t": "\" means the Business Associate Agreement between Provider and Customer, as amended from time to time, which is incorporated into this Agreement by reference."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(j) \""
        },
        {
          "t": "Customer Data",
          "b": true
        },
        {
          "t": "\" means any and all information, data, materials, works, expressions, or other content that is (a) uploaded, input, or entered into the Services by or on behalf of Customer or any Authorized User, including for processing, or, (b) provided, transferred, or made available to Provider or its Subcontractors or representatives by or on behalf of Customer or any Authorized User, including for processing by or through the Services or for developing or creating Deliverables. For the avoidance of doubt, Customer Data includes all AI Customer Inputs insofar as such AI Customer Inputs are protectable under intellectual property laws."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(k) \""
        },
        {
          "t": "Documentation",
          "b": true
        },
        {
          "t": "\" means any of Provider's applicable user manuals, handbooks, Privacy Notice(s), Terms of Use, use policy(ies), guides relating to the Services provided by Provider to Customer either electronically or in hard copy form/end user documentation relating to the Services available at Provider’s website or upon request. Customer agrees to abide at all times by the policies, rules, instructions, and other specifications entailed in the Documentation and hereby agrees to the same."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(l) \""
        },
        {
          "t": "HIPAA",
          "b": true
        },
        {
          "t": "\" means the Health Insurance Portability and Accountability Act of 1996, the Health Information Technology for Economic and Clinical Health Act, and their implementing regulations at 45 C.F.R. Parts 160 and 164, each as amended. \""
        },
        {
          "t": "PHI",
          "b": true
        },
        {
          "t": "\" means protected health information as defined in 45 C.F.R. § 160.103 that Provider creates, receives, maintains, or transmits on behalf of Customer."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(m) \""
        },
        {
          "t": "Provider IP",
          "b": true
        },
        {
          "t": "\" means the Services, the Documentation, and any and all intellectual property provided to Customer or any Authorized User in connection with the foregoing. For the avoidance of doubt, Provider IP includes Aggregated Statistics and any information, data, or other content derived from Provider's monitoring of Customer's access to or use of the Services, but does not include Customer Data. For the avoidance of doubt, Customer Data includes all AI Customer Outputs."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(n) \""
        },
        {
          "t": "Services",
          "b": true
        },
        {
          "t": "\" means the VantagePoint OS platform, including the VantagePulse, VantageScale, and VantageLead modules and any related features, as described in the applicable Order Form and throughout this Agreement."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(o) \""
        },
        {
          "t": "Third-Party Products",
          "b": true
        },
        {
          "t": "\" means any third-party products provided with or incorporated into the Services, including without limitation foundational AI models not owned by Provider, email delivery, print-and-mail, and payment processing services, and Third-Party Platforms."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(p) \""
        },
        {
          "t": "Third-Party Platforms",
          "b": true
        },
        {
          "t": "\" means third-party platforms and accounts that Customer elects to connect to or use with the Services, including Meta (Facebook and Instagram), Google (including Google Business Profile and Google Analytics), and Customer's electronic medical record (\"EMR\") system."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(q) \""
        },
        {
          "t": "Training Content",
          "b": true
        },
        {
          "t": "\" means the VantageLead onboarding, compliance, and leadership training modules, videos, scripts, on-screen materials, and related resources made available through the Services, including any AI-generated avatars, synthetic voices, or likenesses used in such materials."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-2",
      "parts": [
        {
          "t": "2. Access and Use."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Provision of Access. Subject to and conditioned on Customer's payment of Fees and compliance with all other terms and conditions of this Agreement, Provider hereby grants Customer a non-exclusive, non-transferable (except in compliance with Section 12(g)) right to access and use the Services during the Term, solely for use by Authorized Users in accordance with the terms and conditions herein, including for submitting AI Customer Input to and receiving AI Customer Output from the AI Features and otherwise processing Customer Data. Such use is limited to Customer's internal use for conducting its business. Provider shall provide to Customer the necessary passwords and network links or connections to allow Customer to access the Services. The total number of Authorized Users will not exceed the number set forth in the Order Form, except as expressly agreed to in writing by the Parties and subject to any appropriate adjustment of the Fees payable hereunder."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Documentation License. Subject to the terms and conditions contained in this Agreement, Provider hereby grants to Customer a non-exclusive, non-sublicensable, non-transferable (except in compliance with Section 12(g)) license to use the Documentation during the Term solely for Customer's internal business purposes in connection with its use of the Services."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Use Restrictions. Customer shall not use the Services for any purposes beyond the scope of the access granted in this Agreement. Customer shall not at any time, directly or indirectly, and shall not permit any Authorized Users to: (i) copy, modify, or create derivative works of the Services or Documentation including customizations, in whole or in part; (ii) rent, lease, lend, sell, license, sublicense, assign, distribute, publish, transfer, or otherwise make available the Services or Documentation; (iii) reverse engineer, disassemble, decompile, decode, adapt, or otherwise attempt to derive or gain access to any software component of the Services, in whole or in part; (iv) remove any proprietary notices from the Services or Documentation; or (v) use the Services or Documentation in any manner or for any purpose that infringes, misappropriates, or otherwise violates any intellectual property right or other right of any person, or that violates any applicable law."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) Reservation of Rights. Provider reserves all rights not expressly granted to Customer in this Agreement. Except for the limited rights and licenses expressly granted under this Agreement, nothing in this Agreement grants, by implication, waiver, estoppel, or otherwise, to Customer or any third party any intellectual property rights or other right, title, or interest in or to the Provider IP."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(e) Suspension. Notwithstanding anything to the contrary in this Agreement, Provider may temporarily suspend Customer's and any Authorized User's access to any portion or all of the Services if: (i) Provider reasonably determines that (A) there is a threat or attack on any of the Provider IP or other property; (B) Customer's or any Authorized User's use of the Provider IP disrupts or poses a security risk to the Provider IP or to any other customer or vendor of Provider; (C) Customer, or any Authorized User, is using the Provider IP for fraudulent or illegal activities; (D) subject to applicable law, Customer has ceased to continue its business in the ordinary course, made an assignment for the benefit of creditors or similar disposition of its assets, or become the subject of any bankruptcy, reorganization, liquidation, dissolution, or similar proceeding; or (E) Provider's provision of the Services to Customer or any Authorized User is prohibited by applicable law or either party becomes subject to any regulatory or other government inquiry; (ii) any vendor of Provider has suspended or terminated Provider's access to or use of any third-party services or products required to enable Customer to access the Services; or (iii) for nonpayment, as provided in the applicable Order Form (any such suspension described in subclause (i), (ii), or (iii), a “"
        },
        {
          "t": "Service Suspension",
          "b": true
        },
        {
          "t": "”). Provider shall use commercially reasonable efforts to provide written notice of any Service Suspension to Customer and to provide updates regarding resumption of access to the Services following any Service Suspension. Provider shall use commercially reasonable efforts to resume providing access to the Services as soon as reasonably possible after the event giving rise to the Service Suspension is cured. Provider will have no liability for any damage, liabilities, losses (including any loss of data or profits), or any other consequences that Customer or any Authorized User may incur as a result of a Service Suspension."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(f) Aggregated Statistics. Notwithstanding anything to the contrary in this Agreement, Provider may monitor Customer's use of the Services and collect and compile Aggregated Statistics in compliance with applicable law. As between Provider and Customer, all right, title, and interest in Aggregated Statistics, and all intellectual property rights therein, belong to and are retained solely by Provider. Customer acknowledges that Provider may compile Aggregated Statistics based on Customer Data input into the Services. Customer agrees that Provider may (i) use or disclose Aggregated Statistics in compliance with applicable law, and (ii) use Aggregated Statistics to the extent and in the manner permitted under applicable law.  Notwithstanding the foregoing, Provider shall not use or disclose PHI to create Aggregated Statistics except as permitted by the BAA, and Aggregated Statistics shall not identify Customer, any patient, or any individual."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-3",
      "parts": [
        {
          "t": "3. Customer Responsibilities."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) General. Customer is responsible and liable for all uses of the Services and Documentation resulting from access provided by Customer, directly or indirectly, whether such access or use is permitted by or in violation of this Agreement. Without limiting the generality of the foregoing, Customer is responsible for all acts and omissions of Authorized Users, and any act or omission by an Authorized User that would constitute a breach of this Agreement if taken by Customer will be deemed a breach of this Agreement by Customer. Customer shall use reasonable efforts to make all Authorized Users aware of this Agreement's provisions as applicable to such Authorized User's use of the Services and shall cause Authorized Users to comply with such provisions. Customer warrants that it will in all instances obtain any consents, authorizations (including any HIPAA authorizations), or other permissions needed or appropriate for the Customer Data, AI Customer Inputs, or other information provided to Provider under this Agreement. Customer acknowledges and agrees that it remains solely responsible for patient care and all clinical decisions, the operation of its practice, compliance actions, communications with patients, prospective patients, employees, payors, vendors, and regulatory bodies, and any decisions or actions taken in response to the Services. Provider disclaims any responsibility for Customer’s failure to act upon notifications or documentation, or for any claims, damages, or losses resulting from such actions or failures. Customer will not, directly or indirectly: reverse engineer, decompile, disassemble or otherwise attempt to discover the source code, object code or underlying structure, ideas, know-how or algorithms relevant to the Services or any software, documentation or data related to the Services (“Software”); modify, translate, or create derivative works based on the Services or any Software (except to the extent expressly permitted by Provider or authorized within the Services); use the Services or any Software for timesharing or service bureau purposes or otherwise for the benefit of a third party ; or remove any proprietary notices or labels."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Third-Party Products. Provider may from time to time make Third-Party Products available to Customer or incorporate Third Party Products into the Services. For purposes of this Agreement, such Third-Party Products are subject to their own terms and conditions. If Customer does not agree to abide by the applicable terms for any such Third-Party Products, then Customer should not install or use such Third-Party Products. Customer agrees to all terms associated with Third-Party Products, including any foundational AI models underlying the Service. Customer's use of Third-Party Platforms is subject to the terms and policies of those platforms (including Meta's advertising, lead ads, and health-data policies), and Provider is not responsible for any account suspension, ad rejection, content removal, or change in functionality imposed by a Third-Party Platform."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) HIPAA; Business Associate Agreement. To the extent Customer is a covered entity under HIPAA and Provider creates, receives, maintains, or transmits PHI on Customer's behalf, the parties shall enter into, and Provider's handling of PHI shall be governed by, the BAA. Customer shall (i) upload or make available only the minimum PHI necessary for its use of the Services; (ii) not enter PHI into any feature, field, landing page, lead form, Third-Party Platform, or AI Feature that the Documentation does not designate for PHI; (iii) configure Authorized User roles and permissions so that each Authorized User has access only to the PHI needed for his or her job function; and (iv) maintain its own HIPAA policies, workforce training, Notice of Privacy Practices, and privacy and security officer designations. Customer acknowledges that Provider does not certify, and no software can certify, any person or entity as \"HIPAA compliant.\""
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) Patient Records, User Roles, and Audit Logs. Provider will make available role-based access controls and will maintain audit logs of access to PHI within the Services as described in the Documentation. Customer is responsible for assigning roles, promptly removing access for departing workforce members, reviewing audit logs as part of its own compliance program, and investigating and sanctioning any inappropriate access by its Authorized Users."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(e) Marketing Communications. Customer is the sender and initiator of all emails, newsletters, print mailings, campaigns, funnels, and (when available) text messages and calls that Customer creates, approves, schedules, or sends through the Services (\"Customer Communications\"). Customer is solely responsible for ensuring that Customer Communications and its recipient lists comply with applicable law, including the CAN-SPAM Act, the Telephone Consumer Protection Act and carrier 10DLC registration requirements, HIPAA (including the requirement to obtain a valid written authorization before using or disclosing PHI for marketing as defined at 45 C.F.R. § 164.501), and state email, telemarketing, and privacy laws. Customer shall obtain and maintain records of all consents and authorizations required for Customer Communications, honor all unsubscribe and do-not-contact requests, and maintain accurate sender identification and a valid physical postal address. Provider may apply suppression lists and do-not-contact filters and may decline to send any Customer Communication that Provider reasonably believes violates law or this Agreement. Text messaging and calling features are not currently available and, if made available, may be subject to additional terms."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(f) Advertising, Health Claims, and Endorsements. Customer is solely responsible for the content of all advertising, social media posts, landing pages, and other materials it publishes using the Services, including ensuring that health and outcome claims are truthful, not misleading, and substantiated, that testimonials and endorsements comply with the FTC Guides Concerning the Use of Endorsements and Testimonials in Advertising and 16 C.F.R. Part 465, and that its advertising complies with the physical therapy practice act and advertising rules of each state in which Customer practices (including Kansas), and with Third-Party Platform advertising policies."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(g) Landing Pages, Lead Forms, and Tracking Technologies. Customer is responsible for the content, privacy notices, and consent language on any landing page, lead form, or funnel that it publishes using the Services, and for any tracking technology (including the Meta Pixel or similar tools) that it enables on such pages. Customer acknowledges that Meta and certain other Third-Party Platforms will not enter into business associate agreements, and Customer shall not configure any tracking technology, Meta lead form, or other Third-Party Platform integration to collect or transmit PHI or other health information in a manner that would violate HIPAA, Section 5 of the FTC Act, the FTC Health Breach Notification Rule (16 C.F.R. Part 318), or applicable state consumer health data laws. Information that Customer collects from prospective patients through Third-Party Platforms is collected by Customer as the responsible party, and Provider processes such information on Customer's behalf."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(h) EMR Imports. Customer may upload data exported from its EMR system (for example, by CSV file) and, when made available, may connect its EMR system through an API integration (such as Raintree). Customer represents that it has the right under its agreements with its EMR vendor and under applicable law to export, upload, and permit Provider to process such data, and Customer shall comply with any terms imposed by its EMR vendor in connection with any integration."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(i) Workforce Performance and Compensation Data. The VantagePulse features (including clinician performance metrics, bonus progress, and payroll or compensation inputs) are management tools only. Provider is not Customer's employer, payroll provider, or human resources advisor. Customer is solely responsible for all employment, compensation, bonus-plan, wage-and-hour, and payroll decisions and calculations, for the terms of any bonus or incentive plan, and for providing any notices to, and obtaining any consents from, its employees and contractors that are required for the collection and use of their information in the Services."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(j) VantageLead Training Content. Training Content is general educational material and is not legal, clinical, compliance, emergency-response, or human resources advice. Training Content does not replace Customer's own HIPAA training program, policies and procedures, privacy officer, or emergency plans, and Customer is responsible for confirming that its workforce receives any training required by federal and state law (including any state rules stricter than HIPAA). Training Content may include AI-generated avatars, synthetic or cloned voices, and the likeness of Provider's personnel, which are licensed to Provider; Customer may use Training Content solely for the internal training of its Authorized Users and shall not copy, extract, modify, or reuse any such likeness, voice, music, or other Training Content for any other purpose."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(k) AI Features. AI Features are provided using Third-Party Products, which may include foundation models provided by Anthropic, PBC or other AI vendors. AI Customer Outputs (including drafted campaigns, email copy, posts, and AI coaching suggestions) are drafts that may be inaccurate or incomplete; Customer shall review, edit, and approve all AI Customer Outputs before publishing, sending, or relying on them, and is responsible for any AI-use disclosures required by applicable law. AI Features do not provide medical, clinical, legal, or financial advice. Provider will not submit PHI to an AI vendor unless that vendor has entered into a business associate agreement (or subcontractor business associate agreement) with Provider."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(l) Provider Support Access. Provider personnel will access Customer's account or Customer Data only (i) at Customer's request or with Customer's authorization, for support or troubleshooting; (ii) as necessary to maintain, secure, and operate the Services; or (iii) as required by law. Any such access will be limited to the minimum necessary for the purpose, logged, and subject to the BAA."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-4",
      "parts": [
        {
          "t": "4. Service Levels and Support."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Service Levels. Subject to the terms and conditions of this Agreement, Provider shall use commercially reasonable efforts to make the Services available in accordance with the service levels set out in the Exhibits hereto."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Support. The access rights granted hereunder entitle Customer to the support services described from time to time on Provider's website or under this Agreement (“Support”) following the Effective Date under this Agreement and thereafter. Customer understands and acknowledges that Support and Additional Services may require payment of additional fees and costs."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-5",
      "parts": [
        {
          "t": "5. Fees and Payment."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Fees, Expenses, & Invoicing. Customer shall pay Provider the fees (\""
        },
        {
          "t": "Fees",
          "b": true
        },
        {
          "t": "\") and other amounts as set forth in the applicable Order Form. Provider reserves the right to change the Fees or applicable charges and to institute new charges and Fees at the end of the Initial Term or then current Renewal Term. If Customer believes that Provider has billed Customer incorrectly, Customer must contact Provider no later than 60 days after the closing date on the first billing statement in which the error or problem appeared, in order to receive an adjustment or credit. Inquiries should be directed to Provider’s customer support department. Provider may charge Fees to Customer's bank account or other payment information on file through Provider's third-party payment processor (currently Stripe), and Customer authorizes Provider and such processor to initiate recurring charges and ACH debits for all Fees when due until Customer revokes such authorization in writing at least five (5) business days before the applicable charge date (provided that revocation does not relieve Customer of its obligation to pay Fees). Alternatively, Provider may choose to bill through an invoice, in which case, full payment of each invoice must be received by Provider within thirty (30) days after the invoice date, unless otherwise set forth in the applicable Order Form. Unpaid amounts are subject to a finance charge of 1.5% per month on any outstanding balance, or the maximum permitted by law, whichever is lower, plus all expenses of collection, and nonpayment may result in suspension or termination of the Services as provided in Sections 2(e) and 11(b). Customer shall be responsible for all taxes associated with Services other than U.S. taxes based on Provider’s net income."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Taxes. All Fees and other amounts payable by Customer under this Agreement are exclusive of taxes and similar assessments. Customer is responsible for all sales, use, and excise taxes, and any other similar taxes, duties, and charges of any kind imposed by any federal, state, or local governmental or regulatory authority on any amounts payable by Customer hereunder, other than any taxes imposed on Provider's income."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-6",
      "parts": [
        {
          "t": "6. Confidential Information."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "From time to time during the Term, either Party may disclose or make available to the other Party information about its business affairs, products, confidential intellectual property, trade secrets, third-party confidential information, and other sensitive or proprietary information, whether orally or in written, electronic, or other form or media, whether or not marked, designated, or otherwise identified as \"confidential\" (collectively, \""
        },
        {
          "t": "Confidential Information",
          "b": true
        },
        {
          "t": "\"). Confidential Information does not include information that, at the time of disclosure is: (a) in the public domain; (b) known to the receiving Party at the time of disclosure; (c) rightfully obtained by the receiving Party on a non-confidential basis from a third party; or (d) independently developed by the receiving Party. The receiving Party shall not disclose the disclosing Party's Confidential Information to any person or entity, except to the receiving Party's employees who have a need to know the Confidential Information for the receiving Party to exercise its rights or perform its obligations hereunder. Notwithstanding the foregoing, each Party may disclose Confidential Information to the limited extent required (i) in order to comply with the order of a court or other governmental body, or as otherwise necessary to comply with applicable law, provided that the Party making the disclosure pursuant to the order shall first have given written notice to the other Party and made a reasonable effort to obtain a protective order; or (ii) to establish a Party's rights under this Agreement, including to make required court filings. On the expiration or termination of the Agreement, the receiving Party shall promptly return to the disclosing Party all copies, whether in written, electronic, or other form or media, of the disclosing Party's Confidential Information, or destroy all such copies and certify in writing to the disclosing Party that such Confidential Information has been destroyed. Each Party's obligations of non-disclosure with regard to Confidential Information are effective as of the Effective Date and will expire five years from the date first disclosed to the receiving Party; provided, however, with respect to any Confidential Information that constitutes a trade secret (as determined under applicable law), such obligations of non-disclosure will survive the termination or expiration of this Agreement for as long as such Confidential Information remains subject to trade secret protection under applicable law.  Customer retains ownership of its Customer Data. Provider may collect, analyze, and use de-identified, aggregated data derived from the Services for service improvement, analytics, and model training purposes, provided that any such data derived from PHI is de-identified in accordance with 45 C.F.R. § 164.514 and used only as permitted by the BAA. PHI is Customer's Confidential Information and is also governed by the BAA; in the event of a conflict between this Section 6 and the BAA with respect to PHI, the BAA controls. No rights or licenses are granted except as expressly set forth herein."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-7",
      "parts": [
        {
          "t": "7. Intellectual Property Ownership; Feedback."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Provider IP. Customer acknowledges that, as between Customer and Provider, Provider owns all right, title, and interest, including all intellectual property rights, in and to the Provider IP and, with respect to Third-Party Products, the applicable third-party providers own all right, title, and interest, including all intellectual property rights, in and to the Third-Party Products."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Customer Data. Provider acknowledges that, as between Provider and Customer, Customer owns all right, title, and interest, including all intellectual property rights, in and to the Customer Data, and warrants that at all times and in all instances Customer will hold sufficient license or other right to the AI Customer Input(s) sufficient to allow Provider to process such AI Customer Input(s) as described under this Agreement. Customer hereby grants to Provider a limited license to use the Customer Data and perform all acts with respect to the same as may be necessary for Provider to provide the Services to Customer and, solely with respect to Customer Data that does not contain PHI or that has been de-identified in accordance with 45 C.F.R. § 164.514, to train, retrain, tune, validate, modify, update, or otherwise improve the AI Features, any AI Technology, the Services, or any other product or service, or as prompts for any AI Technology(ies), and a non-exclusive license to reproduce, distribute, modify, and otherwise use and display Customer Data incorporated within the Aggregated Statistics or elsewhere on a deidentified basis. Provider will not permit any third-party AI vendor to use Customer Data to train such vendor's general-purpose models."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Feedback. If Customer or any of its employees, contractors, or representatives sends or transmits any communications or materials to Provider by mail, email, telephone, or otherwise, suggesting or recommending changes to the Provider IP, including without limitation, new features or functionality relating thereto, or any comments, questions, suggestions, or the like (\""
        },
        {
          "t": "Feedback",
          "b": true
        },
        {
          "t": "\"), Provider is free to use such Feedback irrespective of any other obligation or limitation between the Parties governing such Feedback. Customer hereby assigns to Provider on Customer's behalf, and to the greatest extent allowable under applicable law on behalf of its employees, contractors, and/or agents, all right, title, and interest in such Feedback. Provider is free to use, without any attribution or compensation to any party, any ideas, know-how, concepts, techniques, or other intellectual property rights contained in the Feedback, for any purpose whatsoever, although Provider is not required to use any Feedback. Provider will not identify Customer by name or logo, or publish any testimonial, quote, case study, or results attributed to Customer or its personnel, without Customer's prior written consent (including a signed publicity release where applicable), and any such publication will comply with applicable FTC endorsement rules."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-8",
      "parts": [
        {
          "t": "8. Limited Warranty and Warranty Disclaimer."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Provider warrants that the Services excluding the AI Customer Outputs will conform in all material respects to the service levels set forth in the Exhibits hereto when accessed and used in accordance with the Documentation. Provider does not make any representations or guarantees regarding uptime or availability of the Services unless specifically identified in the Exhibits hereto. The remedies set forth in the Exhibits hereto are Customer's sole remedies and Provider's sole liability under the limited warranty set forth in this Section 8(a)."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) EXCEPT FOR THE LIMITED WARRANTY SET FORTH IN SECTION 8(a) OR WHERE OTHERWISE REQUIRED BY APPLICABLE LAW, THE PROVIDER IP IS PROVIDED \"AS IS\" AND PROVIDER HEREBY DISCLAIMS ALL WARRANTIES, WHETHER EXPRESS, IMPLIED, STATUTORY, OR OTHERWISE. PROVIDER SPECIFICALLY DISCLAIMS ALL IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE, AND NON-INFRINGEMENT, AND ALL WARRANTIES ARISING FROM COURSE OF DEALING, USAGE, OR TRADE PRACTICE. EXCEPT FOR THE LIMITED WARRANTY SET FORTH IN SECTION 8(a), PROVIDER MAKES NO WARRANTY OF ANY KIND THAT THE PROVIDER IP, AI CUSTOMER INPUTS, AI CUSTOMER OUTPUTS, OR ANY PRODUCTS OR RESULTS OF THE USE THEREOF, WILL MEET CUSTOMER'S OR ANY OTHER PERSON'S REQUIREMENTS, OPERATE WITHOUT INTERRUPTION, ACHIEVE ANY INTENDED RESULT, BE COMPATIBLE OR WORK WITH ANY SOFTWARE, SYSTEM, OR OTHER SERVICES, OR BE SECURE, ACCURATE, COMPLETE, FREE OF HARMFUL CODE, OR ERROR FREE. CUSTOMER ACKNOWLEDGES THAT ARTIFICIAL INTELLIGENCE MAY YIELD INACCURATE, INCOMPLETE, OR OTHERWISE ERRONEOUS RESULTS. "
        },
        {
          "t": "THE SERVICES ARE NOT AN ELECTRONIC MEDICAL RECORD, BILLING SYSTEM, OR SYSTEM OF RECORD, AND ARE NOT INTENDED TO DIAGNOSE, TREAT, OR GUIDE THE CARE OF ANY PATIENT. BENCHMARKS, TARGETS, AND COACHING SUGGESTIONS PROVIDED THROUGH THE SERVICES ARE ILLUSTRATIVE ONLY AND ARE NOT FINANCIAL, TAX, LEGAL, OR EMPLOYMENT ADVICE",
          "b": true
        },
        {
          "t": "."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-9",
      "parts": [
        {
          "t": "9. Indemnification."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Provider Indemnification."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(i) Provider shall indemnify, defend, and hold harmless Customer from and against any and all losses, damages, liabilities, costs (including reasonable attorneys' fees) (\""
        },
        {
          "t": "Losses",
          "b": true
        },
        {
          "t": "\") incurred by Customer resulting from any third-party claim, suit, action, or proceeding (\""
        },
        {
          "t": "Third-Party Claim",
          "b": true
        },
        {
          "t": "\") that the Services, or any use of the Services in accordance with this Agreement, infringes or misappropriates such third party's US intellectual property rights/US patents, copyrights, or trade secrets, provided that Customer promptly notifies Provider in writing of such Third-Party Claim, cooperates with Provider, and allows Provider sole authority to control the defense and settlement of such Third-Party Claim."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(ii) If a Third Party-Claim is made or appears possible, Customer agrees to permit Provider, at Provider's sole discretion, to (A) modify or replace the Services, or component or part thereof, to make it non-infringing, or (B) obtain the right for Customer to continue use. If Provider determines that neither alternative is reasonably available, Provider may terminate this Agreement, in its entirety or with respect to the affected component or part, effective immediately on written notice to Customer."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(iii) This Section 9(a) will not apply to the extent that the alleged infringement arises from: (A) use of the Services in combination with data, software, hardware, equipment, or technology not provided by Provider or authorized by Provider in writing; (B) modifications to the Services not made by Provider; (C) Customer Data or AI Customer Inputs; or (D) Third-Party Products."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Customer Indemnification. Customer shall indemnify, hold harmless, and, at Provider's option, defend Provider from and against any Losses resulting from any Third-Party Claim that the Customer Data, AI Customer Inputs, or any use thereof in accordance with this Agreement, infringes or misappropriates such third party's intellectual property or other rights and any Third-Party Claims based on Customer's or any Authorized User's (i) negligence or other misconduct; (ii) use of the Services in a manner not authorized by this Agreement; (iii) use of the Services in combination with data, software, hardware, equipment, or technology not provided by Provider or authorized by Provider in writing; (iv) use of Customer Data, AI Customer Inputs, or AI Customer Outputs; or, (v) modifications to the Services not made by Provider; (vi) Customer Communications, including any claim under the CAN-SPAM Act, the Telephone Consumer Protection Act, or state email or telemarketing laws; (vii) Customer's failure to obtain any consent or authorization required by HIPAA or other applicable law; (viii) advertising, health claims, testimonials, or other content that Customer publishes using the Services; (ix) Customer's use of Third-Party Platforms or tracking technologies; or (x) Customer's employment, compensation, or bonus decisions, provided that Customer may not settle any Third-Party Claim against Provider unless Provider consents to such settlement, and further provided that Provider will have the right, at its option, to defend itself against any such Third-Party Claim or to participate in the defense thereof by counsel of its own choice."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Sole Remedy. THIS SECTION 9 SETS FORTH CUSTOMER'S SOLE REMEDIES AND PROVIDER'S SOLE LIABILITY AND OBLIGATION FOR ANY ACTUAL, THREATENED, OR ALLEGED CLAIMS THAT THE SERVICES INFRINGE, MISAPPROPRIATE, OR OTHERWISE VIOLATE ANY INTELLECTUAL PROPERTY RIGHTS OF ANY THIRD PARTY UNLESS REQUIRED OTHERWISE BY APPLICABLE LAW. IN NO EVENT WILL PROVIDER'S LIABILITY UNDER THIS SECTION 9 EXCEED THE LESSER OF (1) FEES PAID IN THE SIX MONTHS PREDATING THE ISSUE GIVING RISE TO LIABILITY, OR (2) $10,000 UNLESS A GREATER AMOUNT IS REQUIRED BY APPLICABLE LAW."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-10",
      "parts": [
        {
          "t": "10. Limitations of Liability."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "IN NO EVENT WILL PROVIDER BE LIABLE UNDER OR IN CONNECTION WITH THIS AGREEMENT UNDER ANY LEGAL OR EQUITABLE THEORY, INCLUDING BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, AND OTHERWISE, FOR ANY: (a) CONSEQUENTIAL, INCIDENTAL, INDIRECT, EXEMPLARY, SPECIAL, ENHANCED, OR PUNITIVE DAMAGES; (b) INCREASED COSTS, DIMINUTION IN VALUE OR LOST BUSINESS, PRODUCTION, REVENUES, OR PROFITS; (c) LOSS OF GOODWILL OR REPUTATION; (d) USE, INABILITY TO USE, LOSS, INTERRUPTION, DELAY, OR RECOVERY OF ANY DATA, OR BREACH OF DATA OR SYSTEM SECURITY; OR (e) COST OF REPLACEMENT GOODS OR SERVICES, IN EACH CASE REGARDLESS OF WHETHER PROVIDER WAS ADVISED OF THE POSSIBILITY OF SUCH LOSSES OR DAMAGES OR SUCH LOSSES OR DAMAGES WERE OTHERWISE FORESEEABLE. IN NO EVENT WILL PROVIDER'S AGGREGATE LIABILITY ARISING OUT OF OR RELATED TO THIS AGREEMENT UNDER ANY LEGAL OR EQUITABLE THEORY, INCLUDING BREACH OF CONTRACT, TORT (INCLUDING NEGLIGENCE), STRICT LIABILITY, AND OTHERWISE EXCEED THE TOTAL AMOUNTS PAID TO PROVIDER UNDER THIS AGREEMENT IN THE SIX MONTH PERIOD PRECEDING THE EVENT GIVING RISE TO THE CLAIM OR $10,000, WHICHEVER IS LESS, UNLESS A GREATER AMOUNT IS OTHERWISE REQUIRED BY APPLICABLE LAW. CUSTOMER ACKNOWLEDGES AND AGREES THAT IT IS SOLELY AND EXCLUSIVELY RESPONSIBLE FOR PATIENT CARE AND CLINICAL DECISIONS, COMPLIANCE WITH APPLICABLE LAW AND REGULATION, COMMUNICATIONS WITH PATIENTS, EMPLOYEES, PAYORS, AND REGULATORY BODIES, AND ANY OTHER DECISIONS MADE WHILE USING THE SERVICES."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-11",
      "parts": [
        {
          "t": "11. Term and Termination."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Term. These Terms shall apply to a Customer for so long as any Order Form remains in effect with Customer."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Termination. In addition to any other express termination right set forth in these Terms or an Order Form:"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(i) Provider may terminate an Order Form, effective on written notice to Customer, if Customer: (A) fails to pay any amount within thirty (30) days after its due date, and such failure continues more than 10 days after Provider's delivery of written notice thereof; (B) breaches any of its obligations under Section 2(c) or Section 6; or (C) for convenience upon sixty (60) days’ notice;"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(ii) either Party may terminate an Order Form, effective on written notice to the other Party, if the other Party materially breaches this Agreement, and such breach: (A) is incapable of cure; or (B) being capable of cure, remains uncured 30 days after the non-breaching Party provides the breaching Party with written notice of such breach; or,"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(iii) either Party may terminate all Order Forms with a Customer, effective immediately upon written notice to the Customer, if such Customer: (A) becomes insolvent or is generally unable to pay, or fails to pay, its debts as they become due; (B) files or has filed against it a petition for voluntary or involuntary bankruptcy or otherwise becomes subject, voluntarily or involuntarily, to any proceeding under any domestic or foreign bankruptcy or insolvency law; (C) makes or seeks to make a general assignment for the benefit of its creditors; or (D) applies for or has appointed a receiver, trustee, custodian, or similar agent appointed by order of any court of competent jurisdiction to take charge of or sell any material portion of its property or business."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Effect of Expiration or Termination. Upon expiration or earlier termination of an Order Form, Customer shall immediately discontinue use of the Provider IP associated with such Order Form and, without limiting Customer's obligations under Section 6, Customer shall delete, destroy, or return all copies of the Provider IP and certify in writing to the Provider that the Provider IP has been deleted, returned, or destroyed. No expiration or termination will affect Customer's obligation to pay all Fees otherwise due at or before termination or for the time contemplated in the Order Form(s). For thirty (30) days after expiration or termination of the final Order Form, Customer may export Customer Data using the export tools available in the Services or by written request. Thereafter, Provider will delete or de-identify Customer Data, and will return or destroy PHI in accordance with the BAA, except that copies in routine backups will be overwritten in the ordinary course within ninety (90) days and remain subject to this Agreement and the BAA until destroyed."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) Automatic Renewal. This Agreement is for the Initial Term as specified in the Order Form and shall automatically renew unless either party provides thirty (30) days' notice prior to the end of the term."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(e) Survival. This Section 11(e) and Sections 1, 5, 6, 7, 8(b), 9, 10, and 12 survive any termination or expiration of this Agreement. No other provisions of this Agreement survive the expiration or earlier termination of this Agreement."
        }
      ]
    },
    {
      "type": "h2",
      "id": "section-12",
      "parts": [
        {
          "t": "12. Miscellaneous."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Entire Agreement. This Agreement, together with the BAA, the End User License Agreement, any other documents incorporated herein by reference, and all related Exhibits, Order Forms, policies, and schedules, constitute the sole and entire agreement of the Parties with respect to the subject matter of this Agreement and supersede all prior and contemporaneous understandings, agreements, and representations and warranties, both written and oral, with respect to such subject matter. In the event of any inconsistency between the statements made in the body of this Agreement, the related Exhibits, and any other documents incorporated herein by reference, the following order of precedence governs except where expressly designated otherwise in the applicable document: (i) first, with respect to PHI, the BAA; (ii) second, the Order Form(s) operative between Provider and Customer; (iii) third, this Agreement, excluding its Exhibits; (iv) fourth, the Exhibits to this Agreement as of the Effective Date; and (v) fifth, any other documents incorporated herein by reference."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Notices. All notices, requests, consents, claims, demands, waivers, and other communications hereunder (each, a \""
        },
        {
          "t": "Notice",
          "b": true
        },
        {
          "t": "\") must be in writing and addressed to the Parties at the addresses set forth on the first page of this Agreement (or to such other address that may be designated by the Party giving Notice from time to time in accordance with this Section). All Notices must be delivered by personal delivery, nationally recognized overnight courier (with all fees pre-paid), facsimile or email (with confirmation of transmission), or certified or registered mail (in each case, return receipt requested, postage pre-paid). Except as otherwise provided in this Agreement, a Notice is effective only: (i) upon receipt by the receiving Party; and (ii) if the Party giving the Notice has complied with the requirements of this Section."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Force Majeure. In no event shall either Party be liable to the other Party, or be deemed to have breached this Agreement, for any failure or delay in performing its obligations under this Agreement (except for any obligations to make payments), if and to the extent such failure or delay is caused by any circumstances beyond such Party's reasonable control, including but not limited to acts of God, flood, fire, earthquake, epidemic, pandemic, explosion, war, terrorism, invasion, riot or other civil unrest, strikes, labor stoppages or slowdowns or other industrial disturbances, or passage of law or any action taken by a governmental or public authority, including imposing an embargo."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) Amendment and Modification; Waiver. No amendment to or modification of an Order Form is effective unless it is in writing and signed by an authorized representative of each Party. Provider may amend these Terms at its discretion, provided that no such amendment shall be retroactive, and Provider shall make reasonable efforts to notify Customer of such change. It remains Customer’s obligation to review these Terms periodically for any changes. No waiver by any Party of any of the provisions hereof will be effective unless explicitly set forth in writing and signed by the Party so waiving. Except as otherwise set forth in this Agreement, (i) no failure to exercise, or delay in exercising, any rights, remedy, power, or privilege arising from this Agreement will operate or be construed as a waiver thereof, and (ii) no single or partial exercise of any right, remedy, power, or privilege hereunder will preclude any other or further exercise thereof or the exercise of any other right, remedy, power, or privilege."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(e) Severability. If any provision of this Agreement is invalid, illegal, or unenforceable in any jurisdiction, such invalidity, illegality, or unenforceability will not affect any other term or provision of this Agreement or invalidate or render unenforceable such term or provision in any other jurisdiction. Upon such determination that any term or other provision is invalid, illegal, or unenforceable, the Parties shall negotiate in good faith to modify this Agreement so as to effect their original intent as closely as possible in a mutually acceptable manner in order that the transactions contemplated hereby be consummated as originally contemplated to the greatest extent possible."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(f) Governing Law; Submission to Jurisdiction. This Agreement is governed by and construed in accordance with the internal laws of the State of Kansas without giving effect to any choice or conflict of law provision or rule that would require or permit the application of the laws of any jurisdiction other than those of the State of Kansas. Any legal suit, action, or proceeding arising out of or related to this Agreement or the licenses granted hereunder will be instituted in the federal courts of the United States or the courts of the State of Kansas in each case located in Sedgwick County, Kansas, and each Party irrevocably submits to the exclusive jurisdiction of such courts in any such suit, action, or proceeding."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(g) Assignment. Customer may not assign any of its rights or delegate any of its obligations hereunder (including any right or obligation in any operative Order Form(s)), in each case whether voluntarily, involuntarily, by operation of law or otherwise, without the prior written consent of Provider. Any purported assignment or delegation in violation of this Section will be null and void. No assignment or delegation will relieve the assigning or delegating Party of any of its obligations hereunder. This Agreement is binding upon and inures to the benefit of the Parties and their respective permitted successors and assigns."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(h) Compliance & Export Regulation. Customer shall comply with all applicable federal laws, regulations, and rules, and complete all required undertakings (including obtaining any necessary export license or other governmental approval), that prohibit or restrict the export or re-export of the Services or any Customer Data outside the US. The Parties will comply with all applicable laws regulations, and rules in their performance hereunder."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(i) US Government Rights. Each of the Documentation and the software components that constitute the Services is a \"commercial product\" as that term is defined at 48 C.F.R. § 2.101, consisting of \"commercial computer software\" and \"commercial computer software documentation\" as such terms are used in 48 C.F.R. § 12.212. Accordingly, if Customer is an agency of the US Government or any contractor therefor, Customer only receives those rights with respect to the Services and Documentation as are granted to all other end users, in accordance with (a) 48 C.F.R. § 227.7201 through 48 C.F.R. § 227.7204, with respect to the Department of Defense and their contractors, or (b) 48 C.F.R. § 12.212, with respect to all other US Government users and their contractors."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(j) Equitable Relief. Each Party acknowledges and agrees that a breach or threatened breach by such Party of any of its obligations under Section 6 or, in the case of Customer, Section 2(c), would cause the other Party irreparable harm for which monetary damages would not be an adequate remedy and agrees that, in the event of such breach or threatened breach, the other Party will be entitled to equitable relief, including a restraining order, an injunction, specific performance, and any other relief that may be available from any court, without any requirement to post a bond or other security, or to prove actual damages or that monetary damages are not an adequate remedy. Such remedies are not exclusive and are in addition to all other remedies that may be available at law, in equity, or otherwise."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(k) Counterparts. This Agreement may be executed in counterparts, each of which is deemed an original, but all of which together are deemed to be one and the same agreement."
        }
      ]
    },
    {
      "type": "h2",
      "id": "exhibit-a",
      "parts": [
        {
          "t": "EXHIBIT A",
          "b": true
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-a-service-levels",
      "parts": [
        {
          "t": "SERVICE LEVELS; MAINTENANCE AND SUPPORT",
          "b": true
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-1",
      "parts": [
        {
          "t": "1. Service Levels and Credits."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-1-1",
      "parts": [
        {
          "t": "1.1 Availability Requirement."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall make the Services Available at least 99% of the time as measured over the course of each calendar month during the Term (each such calendar month, a \""
        },
        {
          "t": "Service Period",
          "b": true
        },
        {
          "t": "\"), excluding only the time the Services are not Available solely as a result of one or more Exceptions (the \""
        },
        {
          "t": "Availability Requirement",
          "b": true
        },
        {
          "t": "\"). \""
        },
        {
          "t": "Available",
          "b": true
        },
        {
          "t": "\" means the Services are available and operable for access and use by the Customer and its Authorized Users. \""
        },
        {
          "t": "Availability",
          "b": true
        },
        {
          "t": "\" has a correlative meaning. The Services are not considered Available in the event of a material performance degradation or inoperability of the Services, in whole or in part."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-1-2",
      "parts": [
        {
          "t": "1.2 Exceptions."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "For purposes of calculating the Availability Requirement, the following are \""
        },
        {
          "t": "Exceptions",
          "b": true
        },
        {
          "t": "\" to the Availability Requirement, and the Services will not be considered un-Available to the extent any downtime, degradation, or impaired ability of Customer or its Authorized Users to access or use the Services is due to: (a) Customer's or any of its Authorized Users' misuse of the Services in violation of this Agreement; (b) failure of Customer's or its Authorized User's Internet connectivity or other equipment; (c) failure, interruption, outage, or other problem with any software, hardware, system, network, or facility not supplied, owned, controlled, or required to be provided by Provider; (d) failures, interruptions, or degradation of the public Internet, or of third-party hosting, cloud infrastructure, or other service providers used by Provider, except to the extent caused by Provider’s failure to use commercially reasonable efforts to select, configure, and monitor such providers; (e) events or circumstances beyond Provider’s reasonable control, including force majeure events as described in Section 12(c) of the Agreement; or (f) Scheduled Downtime."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-1-3",
      "parts": [
        {
          "t": "1.3 Scheduled Downtime."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall use reasonable efforts to notify Customer at least twelve (12) hours in advance of all scheduled outages of the Services in whole or in part (\""
        },
        {
          "t": "Scheduled Downtime",
          "b": true
        },
        {
          "t": "\"). Provider shall strive to schedule Scheduled Downtimes at times outside of Customer’s normal business hours."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-1-4",
      "parts": [
        {
          "t": "1.4 Remedies for Service Availability Failures."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) If the actual Availability of the Services is less than the Availability Requirement for any Service Period, Provider shall issue to Customer, subject to the Credit Requests, Calculation, and Limits section of this Exhibit A, the corresponding service credits (\""
        },
        {
          "t": "Service Availability Credits",
          "b": true
        },
        {
          "t": "\") in accordance with the table below. \""
        },
        {
          "t": "Availability Percentage",
          "b": true
        },
        {
          "t": "\" is calculated as follows: (number of minutes the Service was Available during the Service Period ÷ number of minutes in the Service Period, in each case excluding minutes attributable to Exceptions) x 100."
        }
      ]
    },
    {
      "type": "table",
      "headers": [
        [
          [
            {
              "t": "Availability Percentage",
              "b": true
            }
          ]
        ],
        [
          [
            {
              "t": "Service Availability Credit",
              "b": true
            }
          ],
          [
            {
              "t": "(% of Fees payable for the Services for the Service Period)",
              "b": true
            }
          ]
        ]
      ],
      "rows": [
        [
          [
            [
              {
                "t": "At least 98.0% but less than 99.0%"
              }
            ]
          ],
          [
            [
              {
                "t": "1%"
              }
            ]
          ]
        ],
        [
          [
            [
              {
                "t": "At least 97.0% but less than 98.0%"
              }
            ]
          ],
          [
            [
              {
                "t": "2%"
              }
            ]
          ]
        ],
        [
          [
            [
              {
                "t": "At least 96.0% but less than 97.0%"
              }
            ]
          ],
          [
            [
              {
                "t": "4%"
              }
            ]
          ]
        ],
        [
          [
            [
              {
                "t": "Below 96.0%"
              }
            ]
          ],
          [
            [
              {
                "t": "5%"
              }
            ]
          ]
        ]
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-2",
      "parts": [
        {
          "t": "2. Maintenance and Support."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall provide the following maintenance and support services for the Services (collectively, \""
        },
        {
          "t": "Maintenance and Support",
          "b": true
        },
        {
          "t": "\")."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-2-1",
      "parts": [
        {
          "t": "2.1 Service Monitoring and Management."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall reasonably monitor all Service functions, servers, firewall or other technical safeguards, and other components of Service security. If such monitoring identifies, or Provider otherwise becomes aware of, any circumstances that are reasonably likely to threaten the Availability of the Services that are the fault of Provider, Provider shall take reasonable remedial measures to promptly eliminate such threat and ensure full Availability. If Provider becomes aware that the Services or any Service function or component is not Available (including by notice from Customer), Provider shall, without undue delay, take steps to confirm such un-Availability and work all problems until they are Resolved in accordance with the response times and target Resolution times and conditions set forth in this Exhibit and this Agreement. Provider's confirmation of such un-Availability shall be deemed a Support Request for purposes of the table set forth below."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-2-2",
      "parts": [
        {
          "t": "2.2 Service Maintenance."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall strive to maintain the Services to optimize Availability that meets or exceeds the Availability Requirement, including by providing to Customer and its Authorized Users:"
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Reasonable updates, bug fixes, error corrections, enhancements, new releases, new versions, and other improvements to the Services."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Online access to technical support bulletins and other user support information and forums, to the extent Provider makes such resources available to its other customers."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) All such other services and repairs required to maintain the Services so that the Services operate properly in accordance with this Agreement and the Documentation."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-2-3",
      "parts": [
        {
          "t": "2.3 Support; Support Service Level Requirements."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Provider shall correct material Service issues (each, a “"
        },
        {
          "t": "Service Issue",
          "b": true
        },
        {
          "t": "”) in Provider’s discretion in accordance with the required response times, target Resolution times, and other terms and conditions set forth in this Agreement and Exhibits (the \""
        },
        {
          "t": "Support Service Level Requirements",
          "b": true
        },
        {
          "t": "\")."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) Support Requests. Customer shall classify its requests for Service Issue corrections in accordance with the descriptions set forth in the chart below (each a \""
        },
        {
          "t": "Support Request",
          "b": true
        },
        {
          "t": "\"). Customer shall notify Provider of Support Requests by email to support@vantagepointos.com. For security-related Support Requests, Customer shall notify Provider by email to security@vantagepointos.com. Provider may, acting reasonably, reclassify the severity level of a Support Request. If Provider does so, Provider will promptly notify Customer of the new severity level and the reason for the reclassification, and the response times and target Resolution times for the new severity level will apply from the time of such notice."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(b) Supported Hours. Provider will respond to Support Requests via email on weekdays during the hours of 9:00 AM through 5:00 PM Central time, with the exclusion of Federal Holidays (the “"
        },
        {
          "t": "Support Hours",
          "b": true
        },
        {
          "t": "”). Provider will use commercially reasonable efforts to respond to all Helpdesk tickets within one (1) business day. “"
        },
        {
          "t": "Business Day",
          "b": true
        },
        {
          "t": "” means any weekday other than a federal holiday."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(c) Support Response Time Service Levels and Target Resolution Times. Response times will be measured from the time Provider receives a Support Request until the respective times Provider has (i) responded to, in the case of response time and (ii) Resolved such Support Request, in the case of Resolution time. \""
        },
        {
          "t": "Resolve",
          "b": true
        },
        {
          "t": "\" (including \""
        },
        {
          "t": "Resolved",
          "b": true
        },
        {
          "t": ",\" \""
        },
        {
          "t": "Resolution",
          "b": true
        },
        {
          "t": ",\" and correlative capitalized terms) means that, as to any Service Issue, Provider has provided Customer a corresponding Service Issue correction in Provider’s discretion. Resolution times set forth in the table below are good-faith targets and not guarantees. Provider’s failure to meet a target Resolution time is not a Service Level Failure and does not entitle Customer to any Service Level Credit."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(d) Escalation. With respect to any Severity Level 1 Error, until such Support Request is Resolved, Provider shall escalate that Support Request within twenty-four hours of the receipt of such Support Request to the appropriate Provider support personnel, including, as applicable, Provider's service manager and Provider's management or engineering personnel, as appropriate."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-2-4",
      "parts": [
        {
          "t": "2.4 Support Service Level Credits."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Failure to achieve any required response time set forth in the following table will constitute a Service Level Failure for which Provider shall issue to Customer, subject to the Credit Requests, Calculation, and Limits section of this Exhibit A, the corresponding service credits set forth in the following table (\""
        },
        {
          "t": "Service Level Credits",
          "b": true
        },
        {
          "t": "\")."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "Support Requests; Support Service Level Requirements and Credits",
          "b": true
        }
      ]
    },
    {
      "type": "table",
      "headers": [
        [
          [
            {
              "t": "Support Request Classification",
              "b": true
            }
          ]
        ],
        [
          [
            {
              "t": "Description:",
              "b": true
            }
          ],
          [
            {
              "t": "Any Service Issue Comprising or Causing Any of the Following Events or Effects",
              "b": true
            }
          ]
        ],
        [
          [
            {
              "t": "Required Service Level Response and Response Time",
              "b": true
            }
          ]
        ],
        [
          [
            {
              "t": "Target Resolution Time",
              "b": true
            }
          ]
        ],
        [
          [
            {
              "t": "Service Level Credits",
              "b": true
            }
          ],
          [
            {
              "t": "(For Response Time Service Level Failures)",
              "b": true
            }
          ],
          [
            {
              "t": "(% of Fees Payable for the Services for the Service Period)",
              "b": true
            }
          ]
        ]
      ],
      "rows": [
        [
          [
            [
              {
                "t": "Severity Level 1 Error",
                "b": true
              }
            ]
          ],
          [
            [
              {
                "t": "Business Critical Failures:  A Service Issue that:"
              }
            ],
            [
              {
                "t": "(a) materially affects the operations of the Customer's business or marketability of its service or product;"
              }
            ],
            [
              {
                "t": "(b) prevents necessary work from being done;"
              }
            ],
            [
              {
                "t": "(c) presents material risk to data privacy and security; or"
              }
            ],
            [
              {
                "t": "(d) disables or materially impairs (i) any major function of the Service or (ii) Customer's use of any major function of the Service."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response:"
              }
            ],
            [
              {
                "t": "Provider shall acknowledge receipt of a Support Request within 24 hours."
              }
            ],
            [
              {
                "t": "Level 2 Response:"
              }
            ],
            [
              {
                "t": "Provider shall work on the problem continuously and:"
              }
            ],
            [
              {
                "t": "(a) restore the Service to a state that allows the Customer to continue to use all functions of the Service in all material respects within 24 hours after the Level 1 Response time has elapsed; and"
              }
            ],
            [
              {
                "t": "(b) exercise commercially reasonable efforts to Resolve the Service Issue until full restoration of function is provided."
              }
            ]
          ],
          [
            [
              {
                "t": "Provider will use reasonable efforts to Resolve the Support Request within 24 hours after acknowledging the Support Request."
              }
            ],
            [
              {
                "t": "If the Provider Resolves the Support Request by way of a work-around, the severity level assessment will be reduced to a Severity Level 2 Error."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response Failure:"
              }
            ],
            [
              {
                "t": "2%"
              }
            ],
            [
              {
                "t": "Level 2 Response Failure:"
              }
            ],
            [
              {
                "t": "2%"
              }
            ]
          ]
        ],
        [
          [
            [
              {
                "t": "Severity Level 2 Error",
                "b": true
              }
            ]
          ],
          [
            [
              {
                "t": "System Defect with Work-Around:"
              }
            ],
            [
              {
                "t": "(a) a Severity Level 1 Error for which Customer has received, within the Resolution time for Severity Level 1 Errors, a work-around that Customer has accepted in writing; or"
              }
            ],
            [
              {
                "t": "(b) a Service Issue, other than a Severity Level 1 Error, that affects operations of the Customer's business or marketability of its service or product."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response:"
              }
            ],
            [
              {
                "t": "Provider shall acknowledge receipt of a Support Request or, where applicable, Customer's written acceptance of a Severity Level 1 Error work-around, within 24 hours."
              }
            ],
            [
              {
                "t": "Level 2 Response:"
              }
            ],
            [
              {
                "t": "Provider shall, within 3 Business Days after the Level 1 Response time has elapsed, provide:"
              }
            ],
            [
              {
                "t": "(a) an emergency Service fix or work-around; or"
              }
            ],
            [
              {
                "t": "(b) temporary Service release or update release that allows the Customer to continue to use all functions of the Service in all material respects."
              }
            ]
          ],
          [
            [
              {
                "t": "Provider will use reasonable efforts to Resolve the Support Request within 3 Business Days after acknowledging the Support Request or, where applicable, Customer's written acceptance of a Severity Level 1 Error work-around."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response Failure:"
              }
            ],
            [
              {
                "t": "1%"
              }
            ],
            [
              {
                "t": "Level 2 Response Failure:"
              }
            ],
            [
              {
                "t": "1%"
              }
            ]
          ]
        ],
        [
          [
            [
              {
                "t": "Severity Level 3 Error",
                "b": true
              }
            ]
          ],
          [
            [
              {
                "t": "Minor Error:"
              }
            ],
            [
              {
                "t": "An isolated or minor Service Issue that meets each of the following requirements:"
              }
            ],
            [
              {
                "t": "(a) does not significantly affect Service functionality;"
              }
            ],
            [
              {
                "t": "(b) can or does impair or disable only certain non-essential Service functions;"
              }
            ],
            [
              {
                "t": "(c) does not materially affect Customer's use of the Service; and"
              }
            ],
            [
              {
                "t": "(d) has no or no more than a minuscule effect on the operations of Customer's business or marketability of its service or product."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response:"
              }
            ],
            [
              {
                "t": "Provider shall acknowledge receipt of the Support Request within 48 hours."
              }
            ]
          ],
          [
            [
              {
                "t": "Provider will use reasonable efforts to Resolve the Support Request within 5 Business Days after acknowledging the Support Request."
              }
            ]
          ],
          [
            [
              {
                "t": "Level 1 Response Failure:"
              }
            ],
            [
              {
                "t": "0.5%"
              }
            ],
            [
              {
                "t": "Level 2 Response Failure:"
              }
            ],
            [
              {
                "t": "0.5%"
              }
            ]
          ]
        ]
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-3",
      "parts": [
        {
          "t": "3. Compensatory Purpose."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "The Parties intend that the Service Availability Credits and Service Level Credits constitute compensation to Customer, and not a penalty. The Parties acknowledge and agree that Customer's harm caused by a Service Level Failure would be impossible or very difficult to accurately estimate as of the Effective Date, and that the Service Availability Credits and Service Level Credits are reasonable estimates of the anticipated or actual harm that might arise from a Service Level Failure. Provider's payment of the Service Availability Credits or Service Level Credits is Provider's sole liability and entire obligation and Customer's exclusive remedy for any Service Level Failure."
        }
      ]
    },
    {
      "type": "h3",
      "id": "exhibit-4",
      "parts": [
        {
          "t": "4. Credit Requests, Calculation, and Limits."
        }
      ]
    },
    {
      "type": "p",
      "parts": [
        {
          "t": "(a) To receive any Service Availability Credit or Service Level Credit, Customer must request it in writing (email to support@vantagepointos.com is sufficient) within thirty (30) days after the end of the Service Period in which the Service Level Failure occurred, describing the failure in reasonable detail. Any credit not timely requested is waived. (b) Credits are calculated as a percentage of the monthly Fees actually paid or payable by Customer for the affected Service Period, after applying any Legacy Pricing, discount, or negotiated rate, and excluding Implementation Fees, expenses, and taxes. (c) The total of all Service Availability Credits and Service Level Credits for any Service Period shall not exceed five percent (5%) of such Fees for that Service Period. (d) Credits will be applied only against future invoices for Fees, have no cash value, and are not refundable or transferable. Any unapplied credits expire upon expiration or termination of the applicable Order Form."
        }
      ]
    }
  ]
};
