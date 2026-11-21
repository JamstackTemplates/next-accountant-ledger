import type { OpeningHours } from '../lib/hours';

export interface Business {
  name: string;
  tagline: string;
  introduction: string;
  email: string;
  phone: string;
  phoneDisplay: string;
  address: {
    streetAddress: string;
    addressLocality: string;
    postalCode: string;
    addressCountry: string;
    landmark: string;
  };
  hours: OpeningHours[];
  timeZone: string;
  founded: number;
  partners: {
    name: string;
    role: string;
    focus: string;
  }[];
  teamSummary: string;
  enquiries: {
    title: string;
    introduction: string;
    usefulToInclude: string[];
    privacyNote: string;
  };
}

export const business: Business = {
  name: 'Ledger & Lamp Accounting',
  tagline: 'Fixed fees. Filed on time. No surprises in January.',
  introduction:
    "We're a York practice keeping the books, tax returns and payroll of 400-odd sole traders, landlords and small companies. You'll know your fee before we start and your deadlines before they arrive.",
  email: 'hello@next-accountant-ledger.jamstacks.net',
  phone: '01632 960418',
  phoneDisplay: '01632 960 418',
  address: {
    streetAddress: 'Second floor, 21 High Petergate',
    addressLocality: 'York',
    postalCode: 'YO1 7EN',
    addressCountry: 'GB',
    landmark: "Two minutes' walk from the west front of York Minster.",
  },
  hours: [
    { day: 'Monday', opens: '08:30', closes: '17:30' },
    { day: 'Tuesday', opens: '08:30', closes: '17:30' },
    { day: 'Wednesday', opens: '08:30', closes: '17:30' },
    { day: 'Thursday', opens: '08:30', closes: '17:30' },
    { day: 'Friday', opens: '08:30', closes: '16:00' },
    { day: 'Saturday' },
    { day: 'Sunday' },
  ],
  timeZone: 'Europe/London',
  founded: 2009,
  partners: [
    { name: 'Ruth Calloway', role: 'Partner', focus: 'Tax & Compliance' },
    { name: 'Owen Pryce', role: 'Partner', focus: 'Business Advisory & Systems' },
  ],
  teamSummary: 'Supported by a bookkeeping team of four in our High Petergate office.',
  enquiries: {
    title: 'Ask for a fixed-fee quote',
    introduction:
      "Tell us a little about your situation and we'll reply within two working days with a suggested package and fee. Nothing is agreed until you've seen our engagement letter.",
    usefulToInclude: [
      'Whether you are a sole trader, landlord or limited company',
      'Rough annual turnover or number of properties',
      'Your year end and whether you are VAT registered',
      'Number of employees on payroll (if applicable)',
      'Any deadline you are worried about',
      'A good time or preferred method for us to call or reply',
    ],
    privacyNote: 'Please do not send UTR numbers, bank details or confidential documents through this form.',
  },
};
