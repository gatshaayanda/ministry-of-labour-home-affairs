const ministryServices = [
  {
    "id": "identity-omang",
    "name": "Omang — National Identity",
    "industry": "Identity & Civil Registration",
    "price": 0,
    "description": "Guidance and assistance for national identity card applications, renewals, replacements and collection enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "omang-first",
        "label": "First-time Omang application",
        "kind": "free",
        "details": "First issue remains free.",
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-renew",
        "label": "Omang renewal",
        "kind": "fixed",
        "amount": 10,
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-particulars",
        "label": "Change of particulars",
        "kind": "fixed",
        "amount": 10,
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-duplicate-nonnegligence",
        "label": "Duplicate card — not due to negligence",
        "kind": "fixed",
        "amount": 10,
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-duplicate-negligence",
        "label": "Duplicate card — damaged or lost through negligence",
        "kind": "fixed",
        "amount": 200,
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-late-renew",
        "label": "Late renewal",
        "kind": "fixed",
        "amount": 10,
        "details": "Per month from 30 days after expiry; capped at P200.",
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-late-collection",
        "label": "Late collection",
        "kind": "fixed",
        "amount": 10,
        "details": "Per month from 180 days after issue date; capped at P200.",
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-confirmation",
        "label": "Omang confirmation",
        "kind": "fixed",
        "amount": 5,
        "effectiveFrom": "2026-07-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised Omang fees",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93289",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "omang-late-initial",
        "label": "Late first-time Omang registration penalty",
        "kind": "varies",
        "details": "Penalty is assessed for late registration; the published maximum is P500.",
        "sourceTitle": "Government of Botswana — Omang application and registration fees",
        "sourceUrl": "https://gov.bw/taxonomy/term/95?page=1",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "identity-birth",
    "name": "Birth Registration & Certificates",
    "industry": "Identity & Civil Registration",
    "price": 0,
    "description": "Guidance for registering a birth, correcting records and requesting birth certificate assistance.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "birth-on-time",
        "label": "Birth registration within 60 days",
        "kind": "free",
        "details": "First birth certificate issue is free.",
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "birth-late",
        "label": "Late birth registration",
        "kind": "fixed",
        "amount": 5,
        "details": "P5 per month of default, capped at P100; late registration is after 60 days.",
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "birth-inspection",
        "label": "Register inspection",
        "kind": "fixed",
        "amount": 20,
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "birth-certified-copy",
        "label": "Certified copy of register entry",
        "kind": "fixed",
        "amount": 20,
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "birth-name-alteration",
        "label": "Surname or forename alteration",
        "kind": "fixed",
        "amount": 10,
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "name-change-other-reasons",
        "label": "Change of name for reasons other than marriage",
        "kind": "fixed",
        "amount": 100,
        "sourceTitle": "Government of Botswana — Civil Registration, Change of Name service",
        "sourceUrl": "https://gov.bw/taxonomy/term/95?page=1",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "identity-marriage",
    "name": "Marriage Registration & Certificates",
    "industry": "Identity & Civil Registration",
    "price": 0,
    "description": "Guidance on civil marriage registration, certificates and record enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "marriage-property-instrument",
        "label": "Marriage property instrument",
        "kind": "fixed",
        "amount": 20,
        "sourceTitle": "Government of Botswana — Civil Registration, Marriage Registration and name-change fee listings",
        "sourceUrl": "https://gov.bw/taxonomy/term/95?page=0",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "marriage-after-banns",
        "label": "Marriage solemnisation after banns (normal)",
        "kind": "fixed",
        "amount": 40,
        "sourceTitle": "Government of Botswana — Civil Registration, Marriage Registration and name-change fee listings",
        "sourceUrl": "https://gov.bw/taxonomy/term/95?page=0",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "marriage-special-license",
        "label": "Special marriage licence and solemnisation",
        "kind": "fixed",
        "amount": 190,
        "details": "P150 special licence plus P40 solemnisation.",
        "sourceTitle": "Government of Botswana — Civil Registration, Marriage Registration and name-change fee listings",
        "sourceUrl": "https://gov.bw/taxonomy/term/95?page=0",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "identity-death",
    "name": "Death Registration & Certificates",
    "industry": "Identity & Civil Registration",
    "price": 0,
    "description": "Guidance for death registration, certificates and related civil record enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "death-on-time",
        "label": "Death registration within 30 days",
        "kind": "free",
        "details": "First death certificate issue is free.",
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "death-late",
        "label": "Late death registration",
        "kind": "fixed",
        "amount": 5,
        "details": "P5 per month of default, capped at P100; late registration is after 30 days.",
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "death-inspection",
        "label": "Register inspection",
        "kind": "fixed",
        "amount": 20,
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "death-certified-copy",
        "label": "Certified copy of register entry",
        "kind": "fixed",
        "amount": 20,
        "sourceTitle": "Government of Botswana — Civil Registration fee information",
        "sourceUrl": "https://www.gov.bw/taxonomy/term/95?page=2",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "imm-passport",
    "name": "Passport Services",
    "industry": "Immigration & Citizenship",
    "price": 0,
    "description": "Guidance for passport applications, renewals, replacements and collection enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "passport-adult-current",
        "label": "Ordinary passport — age 18 and above (through 31 Dec 2026)",
        "kind": "fixed",
        "amount": 260,
        "details": "Current rate up to 31 December 2026.",
        "effectiveTo": "2026-12-31",
        "sourceTitle": "Government of Botswana — Botswana Passport Application",
        "sourceUrl": "https://gov.bw/immigration/botswana-passport-application?page=1",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-child-current",
        "label": "Passport — age 0–15 (through 31 Dec 2026)",
        "kind": "fixed",
        "amount": 100,
        "details": "Current rate up to 31 December 2026.",
        "effectiveTo": "2026-12-31",
        "sourceTitle": "Government of Botswana — Botswana Passport Application",
        "sourceUrl": "https://gov.bw/immigration/botswana-passport-application?page=1",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-teen-current",
        "label": "Passport — age 16–17 (through 31 Dec 2026)",
        "kind": "fixed",
        "amount": 260,
        "details": "Current rate up to 31 December 2026.",
        "effectiveTo": "2026-12-31",
        "sourceTitle": "Government of Botswana — Botswana Passport Application",
        "sourceUrl": "https://gov.bw/immigration/botswana-passport-application?page=1",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-adult-future",
        "label": "Ordinary passport — age 16 and above (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 400,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-child-future",
        "label": "Passport — under 16 (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 200,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-official-future",
        "label": "Official passport (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 600,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-diplomatic-future",
        "label": "Diplomatic passport (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 800,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-etd-current",
        "label": "Electronic Emergency Travel Document (through 31 Dec 2026)",
        "kind": "fixed",
        "amount": 12,
        "details": "Current rate.",
        "effectiveTo": "2026-12-31",
        "sourceTitle": "Government of Botswana — Electronic Emergency Travel Document service",
        "sourceUrl": "https://gov.bw/taxonomy/term/96?page=1",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-etd-future",
        "label": "Emergency Travel Document (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 100,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-replacement-future",
        "label": "Lost, stolen or soiled e-passport replacement (from 1 Jan 2027)",
        "kind": "fixed",
        "amount": 2000,
        "details": "Revised fee. Implementation was postponed to 1 January 2027.",
        "effectiveFrom": "2027-01-01",
        "sourceTitle": "Botswana Daily News (BOPA) — revised passport fee amounts",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/93898",
        "effectiveDateSourceTitle": "Botswana Daily News (BOPA) — Ministry notice postponing revised passport fees to 1 Jan 2027",
        "effectiveDateSourceUrl": "https://dailynews.gov.bw/news-detail/93950",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "passport-lost-current",
        "label": "Lost or stolen passport replacement (through 31 Dec 2026)",
        "kind": "fixed",
        "amount": 1260,
        "details": "Existing P1,000 replacement penalty plus P260 ordinary passport issue fee, as recorded in Parliament; current through 31 December 2026.",
        "effectiveTo": "2026-12-31",
        "sourceTitle": "Botswana Parliament Hansard — existing lost-passport fee components",
        "sourceUrl": "https://www.parliament.gov.bw/documents/DAILY-HANSARD--13-NOVEMBER-2025---SONA-Meeting--1st-Meeting-of-the-13th-Parliament_03_46_25_09_12_2025.pdf",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "imm-permits",
    "name": "Work & Residence Permits",
    "industry": "Immigration & Citizenship",
    "price": 0,
    "description": "Guidance for work and residence permit categories, supporting documents and application enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "residence-employee-new",
        "label": "Residence permit — employee application",
        "kind": "fixed",
        "amount": 1500,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "residence-investor-new",
        "label": "Residence permit — investor application",
        "kind": "fixed",
        "amount": 2500,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "work-employee-new",
        "label": "Work permit — employee application",
        "kind": "fixed",
        "amount": 2000,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "work-investor-new",
        "label": "Work permit — investor application",
        "kind": "fixed",
        "amount": 3000,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "residence-employee-renew",
        "label": "Residence permit — employee renewal",
        "kind": "fixed",
        "amount": 1500,
        "details": "Non-refundable renewal fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "residence-investor-renew",
        "label": "Residence permit — investor renewal",
        "kind": "fixed",
        "amount": 2500,
        "details": "Non-refundable renewal fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "work-employee-renew",
        "label": "Work permit — employee renewal",
        "kind": "fixed",
        "amount": 3000,
        "details": "Non-refundable renewal fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "work-investor-renew",
        "label": "Work permit — investor renewal",
        "kind": "fixed",
        "amount": 3000,
        "details": "Non-refundable renewal fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "permanent-residence",
        "label": "Permanent residence permit",
        "kind": "fixed",
        "amount": 6000,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "residence-variation",
        "label": "Residence permit variation",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "permanent-variation",
        "label": "Permanent residence permit variation",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "work-variation",
        "label": "Work permit variation",
        "kind": "fixed",
        "amount": 3000,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "permit-replacement",
        "label": "Replacement of lost, destroyed, damaged or defaced permit/certificate",
        "kind": "fixed",
        "amount": 2000,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "permit-appeal",
        "label": "Appeal against refusal to issue permit",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "exemption-appeal",
        "label": "Appeal against rejection to issue exemption certificate",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "exemption-certificate-application",
        "label": "Certificate of exemption application",
        "kind": "fixed",
        "amount": 5000,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Amendment Regulations, SI 122 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/122.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "permit-late-renewal-penalty",
        "label": "Late permit renewal penalty",
        "kind": "fixed",
        "amount": 500,
        "details": "P500 fine plus P20 for each continuing day of the offence, up to six months.",
        "effectiveFrom": "2026-08-28",
        "sourceTitle": "Botswana e-Laws — Immigration Regulations, SI 122 of 2026 (consolidated)",
        "sourceUrl": "https://elaws.gov.bw/subsidiary-legislation/immigration-subsidiary-legislation/",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "labour-exemption-pr-resident",
        "label": "Labour exemption certificate for permanent residents (per applicant)",
        "kind": "fixed",
        "amount": 3000,
        "details": "Department of Labour service; distinct from the Immigration certificate of exemption application fee.",
        "sourceTitle": "Government of Botswana — Labour Exemption Certificates for Permanent Residents",
        "sourceUrl": "https://gov.bw/taxonomy/term/133?page=1",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "imm-citizenship",
    "name": "Citizenship Services",
    "industry": "Immigration & Citizenship",
    "price": 0,
    "description": "Guidance on citizenship matters, status enquiries and supporting documentation.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "citizen-settlement",
        "label": "Certificate of citizenship by settlement",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-adopted-child",
        "label": "Registration of adopted child over 3 years",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-minor-child",
        "label": "Registration of minor child of citizen",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-president-registration",
        "label": "Registration by the President",
        "kind": "fixed",
        "amount": 5000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-naturalization",
        "label": "Grant of certificate of naturalisation",
        "kind": "fixed",
        "amount": 5000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-spouse-intention",
        "label": "Declaration of intention for naturalisation as spouse of citizen",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-spouse-certificate",
        "label": "Certificate of naturalisation of foreign spouse",
        "kind": "fixed",
        "amount": 3000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-renounce",
        "label": "Renunciation of Botswana citizenship",
        "kind": "fixed",
        "amount": 10,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-record-foreign-renounce",
        "label": "Recording renunciation of foreign citizenship",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-resume",
        "label": "Resumption of Botswana citizenship",
        "kind": "fixed",
        "amount": 2000,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-duplicate",
        "label": "True copy or duplicate citizenship certificate",
        "kind": "fixed",
        "amount": 200,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "citizen-doubt",
        "label": "Certificate of citizenship in case of doubt",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-09-11",
        "sourceTitle": "Botswana e-Laws — Citizenship Amendment Regulations, SI 135 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/135.pdf",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "imm-border",
    "name": "Immigration & Border Services",
    "industry": "Immigration & Citizenship",
    "price": 0,
    "description": "Public information and referral guidance for immigration and border-control enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "visa-diplomatic",
        "label": "Diplomatic visa",
        "kind": "free",
        "details": "Gratis under Schedule 3.",
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-official",
        "label": "Official visa",
        "kind": "free",
        "details": "Gratis under Schedule 3.",
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-employment-single",
        "label": "Employment visa — single entry, up to 3 months",
        "kind": "fixed",
        "amount": 300,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-employment-multiple",
        "label": "Employment visa — multiple entry, up to 3 months",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-business-single",
        "label": "Business visa — single entry, up to 3 months",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-business-multiple3",
        "label": "Business visa — multiple entry, up to 3 months",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-business-multiple1",
        "label": "Business visa — multiple entry, 6 months to 1 year",
        "kind": "fixed",
        "amount": 2000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-investment6",
        "label": "Investment visa — multiple entry, up to 6 months",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-investment5",
        "label": "Investment visa — multiple entry, up to 5 years",
        "kind": "fixed",
        "amount": 3000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-tourist-single",
        "label": "Tourist visa — single entry, up to 1 month",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-tourist-multiple",
        "label": "Tourist visa — multiple entry, up to 3 months",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-visitor-single",
        "label": "Visitor visa — single entry, up to 3 months",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-visitor-multiple",
        "label": "Visitor visa — multiple entry, up to 3 months",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-dependent",
        "label": "Visitor visa — dependents of residents, multiple entry over 3 months up to 2 years",
        "kind": "fixed",
        "amount": 2500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-study-undergrad-single",
        "label": "Study visa — undergraduate, single entry",
        "kind": "fixed",
        "amount": 300,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-study-undergrad-multiple",
        "label": "Study visa — undergraduate, multiple entry",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-study-grad-single",
        "label": "Study visa — graduate, single entry",
        "kind": "fixed",
        "amount": 700,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-study-grad-multiple",
        "label": "Study visa — graduate, multiple entry",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-transit-single",
        "label": "Transit visa — single entry, up to 3 months",
        "kind": "fixed",
        "amount": 500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-transit-multiple",
        "label": "Transit visa — multiple entry, up to 3 months",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-transit-operators",
        "label": "Transit visa — tour operators/transporter, multiple entry up to 3 years",
        "kind": "fixed",
        "amount": 2500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "visa-emergency",
        "label": "Emergency visa",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-05-22",
        "sourceTitle": "Botswana e-Laws — Immigration (Visa) Amendment Regulations, SI 71 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/071.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "imm-consultant-registration",
        "label": "Immigration consultant certificate — registration application",
        "kind": "fixed",
        "amount": 5000,
        "details": "Non-refundable application fee.",
        "effectiveFrom": "2026-04-02",
        "sourceTitle": "Botswana e-Laws — Immigration (Consultants) Amendment Regulations, SI 47 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/047.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "imm-consultant-renewal",
        "label": "Immigration consultant certificate — renewal",
        "kind": "fixed",
        "amount": 3000,
        "details": "Application submitted three months before certificate expiry.",
        "effectiveFrom": "2026-04-02",
        "sourceTitle": "Botswana e-Laws — Immigration (Consultants) Amendment Regulations, SI 47 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/047.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "imm-consultant-late-renewal",
        "label": "Immigration consultant certificate — late renewal charge",
        "kind": "fixed",
        "amount": 4000,
        "details": "Additional fee if renewal is made within three months after expiry. After more than three months, the application is treated as a new registration (P5,000).",
        "effectiveFrom": "2026-04-02",
        "sourceTitle": "Botswana e-Laws — Immigration (Consultants) Amendment Regulations, SI 47 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/047.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "imm-consultant-appeal",
        "label": "Immigration consultant — appeal to the Minister",
        "kind": "fixed",
        "amount": 1500,
        "effectiveFrom": "2026-04-02",
        "sourceTitle": "Botswana e-Laws — Immigration (Consultants) Amendment Regulations, SI 47 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/047.pdf",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "employment-jobseekers",
    "name": "Jobseeker Services",
    "industry": "Employment Services",
    "price": 0,
    "description": "Guidance for jobseekers, employment registration, opportunities and support pathways.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "employment-employers",
    "name": "Employer Services",
    "industry": "Employment Services",
    "price": 0,
    "description": "Guidance for employers seeking workforce support, recruitment information and employment services.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "employment-opportunities",
    "name": "Jobs, Internships & Opportunities",
    "industry": "Employment Services",
    "price": 0,
    "description": "Information and guidance on job opportunities, internships and employment programmes.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-disputes",
    "name": "Labour Dispute Assistance",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Guidance on workplace disputes, complaints, conciliation pathways and where to seek assistance.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-rights",
    "name": "Workers’ Rights & Conditions",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Public guidance on workplace rights, conditions of employment and labour standards.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-inspections",
    "name": "Workplace Inspections",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Information about labour inspection processes, workplace compliance and referral enquiries.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "labour-inspection-no-fee",
        "label": "Routine or spot labour inspection",
        "kind": "free",
        "details": "Government of Botswana service listing specifies no cost.",
        "sourceTitle": "Government of Botswana — Labour Inspection service",
        "sourceUrl": "https://gov.bw/taxonomy/term/133?page=1",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "labour-safety",
    "name": "Occupational Health & Safety",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Guidance on occupational health and safety concerns, workplace hazards and reporting pathways.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-productivity",
    "name": "Productivity & Workplace Development",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Information and referrals relating to productivity, workplace development and good employment practices.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-compensation",
    "name": "Workers’ Compensation",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Guidance on workers’ compensation matters, workplace injury enquiries and the appropriate assistance pathway.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "labour-organisations",
    "name": "Trade Unions & Employers’ Organisations",
    "industry": "Labour & Workplace",
    "price": 0,
    "description": "Information and referral guidance for trade unions, employers’ organisations and related labour administration matters.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "union-registration",
        "label": "Registration of trade union, federation or employers’ organisation",
        "kind": "fixed",
        "amount": 1000,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "union-change-name",
        "label": "Change of name",
        "kind": "free",
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "union-change-constitution",
        "label": "Change of constitution and rules",
        "kind": "fixed",
        "amount": 10,
        "details": "Per word.",
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "union-amended-constitution",
        "label": "Registration of amended constitution",
        "kind": "fixed",
        "amount": 10,
        "details": "Per word.",
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "union-change-officers",
        "label": "Notice of change in officers",
        "kind": "free",
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-license-a",
        "label": "Recruiter licence — Type A",
        "kind": "fixed",
        "amount": 10000,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-license-b",
        "label": "Recruiter licence — Type B",
        "kind": "fixed",
        "amount": 15000,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-license-a-renew",
        "label": "Renewal of recruiter licence — Type A",
        "kind": "fixed",
        "amount": 10000,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-license-b-renew",
        "label": "Renewal of recruiter licence — Type B",
        "kind": "fixed",
        "amount": 15000,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-permit-a",
        "label": "Recruiter permit — Type A",
        "kind": "fixed",
        "amount": 200,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-permit-b",
        "label": "Recruiter permit — Type B",
        "kind": "fixed",
        "amount": 350,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-permit-a-renew",
        "label": "Renewal of recruiter permit — Type A",
        "kind": "fixed",
        "amount": 200,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "recruiter-permit-b-renew",
        "label": "Renewal of recruiter permit — Type B",
        "kind": "fixed",
        "amount": 350,
        "effectiveFrom": "2026-09-01",
        "sourceTitle": "Botswana e-Laws — Employment and Labour Relations Regulations, SI 129 of 2026",
        "sourceUrl": "https://elaws.gov.bw/PDF/Bulletin/2026subsidiarypdf/129.pdf",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "societies-registration",
    "name": "Society & Association Registration",
    "industry": "Societies & Organisations",
    "price": 0,
    "description": "Guidance for registering a society or association and understanding related compliance responsibilities.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "society-association-church",
        "label": "Society registration — associations and churches",
        "kind": "fixed",
        "amount": 500,
        "details": "Non-refundable fee.",
        "sourceTitle": "Government of Botswana — Societies Registration service",
        "sourceUrl": "https://gov.bw/taxonomy/term/133?page=1",
        "verifiedAt": "2026-12-28"
      },
      {
        "id": "society-other",
        "label": "Society registration — all other societies",
        "kind": "fixed",
        "amount": 250,
        "details": "Non-refundable fee.",
        "sourceTitle": "Government of Botswana — Societies Registration service",
        "sourceUrl": "https://gov.bw/taxonomy/term/133?page=1",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "societies-compliance",
    "name": "Society Compliance & Records",
    "industry": "Societies & Organisations",
    "price": 0,
    "description": "Guidance for registered societies and community organisations seeking information about records, updates and compliance.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "libraries",
    "name": "Public Library Services",
    "industry": "Libraries & Archives",
    "price": 0,
    "description": "Information about public library services, access to resources and where to find library assistance.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "public-library-access",
        "label": "Public library services",
        "kind": "free",
        "details": "Public library services are provided free.",
        "sourceTitle": "Botswana Daily News (BOPA) — public libraries provide free services",
        "sourceUrl": "https://dailynews.gov.bw/news-detail/72730",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "archives",
    "name": "National Archives & Records",
    "industry": "Libraries & Archives",
    "price": 0,
    "description": "Information about archival collections, historical records and national documentary services.",
    "media": "",
    "mediaType": "image",
    "active": true,
    "feeSchedule": [
      {
        "id": "archives-searchroom",
        "label": "National Archives searchroom access",
        "kind": "free",
        "details": "Searchroom access is free of charge.",
        "sourceTitle": "Government of Botswana — National Archives Searchroom services",
        "sourceUrl": "https://gov.bw/sites/default/files/2020-03/ARCHIVES%20SEARCHROOM-ENQUIRY-Form.pdf",
        "verifiedAt": "2026-12-28"
      }
    ]
  },
  {
    "id": "public-assistance",
    "name": "General Ministry Assistance",
    "industry": "Public Information & Assistance",
    "price": 0,
    "description": "Get help finding the right service, department or next step. Requests are routed for staff review.",
    "media": "",
    "mediaType": "image",
    "active": true
  },
  {
    "id": "public-information",
    "name": "Ministry Information & Public Notices",
    "industry": "Public Information & Assistance",
    "price": 0,
    "description": "Official information, service guidance and published Ministry announcements.",
    "media": "",
    "mediaType": "image",
    "active": true
  }
];

const MINISTRY_PRESET = {
  id: "ministry-labour-home-affairs-bw",
  businessName: "Ministry of Labour and Home Affairs",
  currency: "BWP",
  brandColors: ["#2458e8", "#202b3c"],
  data: {
    services: ministryServices,
    availability: "limited",
    announcement: "Official public services for Civil Registration (Omang, Passports, Birth/Marriage/Death Records), Immigration & Border Control (Work & Residence Permits), and Labour & Employment",
    announcementActive: true,
    announcementImage: "",
    discountAmount: 5,
    rewardTitle: "Race for a discount.",
    rewardDescription: "Drive for eight seconds. Keep it clean to unlock the published discount on your next request.",
    rewardActive: true,
  },
};

export default MINISTRY_PRESET;
