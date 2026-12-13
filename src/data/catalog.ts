import { Booking, GearCategory, GearItem } from '../types';

export const HERO_IMAGE_URL =
  'https://lh3.googleusercontent.com/aida/ALJJyrBv_7C-U5oeA85SD2rf6HkI9zgD8E0luJS5JtlOpO-d_zJ-ouz-ThQTmO5A6ewmtTAd2Naz_nnC81GK5QBRwmUzp04gwAA3QMIu_Yf_wTDz78DS45ZYUUKZe8pdTl25tO_ZtxOcRTpVsly3DAtTDa45jR2q4fmfuBiL0lXXC7fLPb67lhrhp_9bq_p-0fmLCIqQTSX2qJc_CLAumK4RhSr8ebGVFjwVs14GCREJwx0WqXcsFS0gyn84fOog';

export const CATEGORIES: GearCategory[] = [
  'Creator Gear',
  'Gaming & Tech',
  'Tools & DIY',
  'Adventure',
  'Events & Parties',
  'Sports & Fitness',
];

function formatRelativeDate(offsetDays: number): string {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

export const INITIAL_ITEMS: GearItem[] = [
  {
    id: 'canon-eos-1500d',
    title: 'Canon EOS 1500D',
    category: 'Creator Gear',
    dailyRate: 450,
    retailPrice: 42000,
    trustScore: 98,
    co2Kg: 18,
    description: '24.1MP DSLR with 18-55mm kit lens, strap, and spare battery.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAfsZU9VYVVrrrR9plGnfvZVdVP1MT3vDMFC06TtT7IzNux4rzmGefZAlk_g9F_Q4XFgbdrkh1OZehBqpABbw5tm-P-HvNhrhYVHI2zHtX7xTS8vWCruj3DU_atskc5oOMA5TiE68zqgVWqrDZz2BitU6iWfRYexYHahJrurEU7RFhC0-XzlukNMekgA3WLhObZ3_88vAy0geFoWWggMZr3O7eD14XUBIeSYtkUI6AgqneuAh_JDlk1X2E',
    imageAlt: 'Canon EOS 1500D DSLR camera',
    neighborhood: 'Indiranagar · 0.6 km away',
    ownerName: 'Aarav M.',
    accessories: ['18-55mm EF-S Kit Lens', '2× LP-E10 Batteries', '64GB SD Card', 'Padded Sling Bag'],
    bookedDates: [formatRelativeDate(4), formatRelativeDate(5)],
  },
  {
    id: 'dji-mini-drone',
    title: 'DJI Mini Drone',
    category: 'Creator Gear',
    dailyRate: 800,
    retailPrice: 54000,
    trustScore: 97,
    co2Kg: 14,
    description: 'Sub-249g 4K stabilized drone with 2 flight batteries and controller.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrChNjZNMXxm8WWdPeS2CkR42G8JEf8TQhgeDKYoECShH67YvKJD6trxFYIAud2ZxzLoUXww7Ksu3WWgIo7RT08e4vu2RJRq2Y6DQCFGHBEZCzhdsgipFkUxejhGoqhJVtc6CnVkpMMjC2ISOMJStPK4fAaydkSVdET7kxZKTPOk3vwZzJrWgr9J4Cjr0hDV-GhUbar6u7MZm4FcjJxURg_kdQngQEHgCqG8TzGKLnpl9nyRYTKFzqbBpQ',
    imageAlt: 'DJI Mini folding camera drone',
    neighborhood: 'Koramangala · 1.2 km away',
    ownerName: 'Meera K.',
    accessories: ['RC-N1 Controller', '2× Intelligent Flight Batteries', 'USB-C Hub', 'Hard Travel Case'],
    bookedDates: [formatRelativeDate(2)],
  },
  {
    id: 'portable-projector',
    title: 'Portable Projector',
    category: 'Events & Parties',
    dailyRate: 350,
    retailPrice: 18000,
    trustScore: 95,
    co2Kg: 12,
    description: '1080p LED projector with HDMI cable and compact tabletop tripod.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrC43Wu5P0xsCkyt48gfVmoB68frD-IPqVDQ1t3O7Ho1gBCIKjWSZiWqryywz8EYNcYf84KwfUFY1zFok32wq1GEsqDxaxVYTsSioSew4d3Oc2YEIgkpGTKOCI0hdUXaq6PS9yoDMpUP2U4nGjPvc47onDanroULV8PF9rTVay0FyhDAH_McLTNxmM9uBRwiSyxMKO-0FAp2wKK4vIkjg_W3mBMlxoQ_SSuPg7_nTwFO5FskBCStxI-qJDknWFc',
    imageAlt: 'Compact portable home cinema projector',
    neighborhood: 'HSR Layout · 1.5 km away',
    ownerName: 'Rohan S.',
    accessories: ['1.5m HDMI Cable', 'Mini Aluminum Tripod', 'IR Remote', 'Power Adapter'],
    bookedDates: [formatRelativeDate(6), formatRelativeDate(7)],
  },
  {
    id: 'ps5-console',
    title: 'PS5 Console',
    category: 'Gaming & Tech',
    dailyRate: 500,
    retailPrice: 50000,
    trustScore: 99,
    co2Kg: 22,
    description: 'Disc edition console with two wireless controllers and HDMI 2.1 cable.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBP79tanK9W8-yPkbea_QTiY-6e-haIS2M7ngOjNuXZpog9C2kK-fAPm3RPb9obh6oBGqAl0bqOr7xwJMPzPAlS400qw6FD3BrI3Ow-3we2UXgAs-wcCmw7WCoI9dJMJv6vm23O--TQTfeReSbNT1Xacs2K7V87iCkLNhxBz_218AgrIRFilu0kB_fGIrIWfEktJ-pzg7ls0x0hhsH8XbeNKZGgqpGELFuaNTMzHsGdPbR_xN0',
    imageAlt: 'PlayStation 5 console with DualSense controller',
    neighborhood: 'Jayanagar · 0.9 km away',
    ownerName: 'Vikram D.',
    accessories: ['2× DualSense Controllers', 'HDMI 2.1 Cable', 'Dual Charging Dock', 'Vertical Stand'],
    bookedDates: [formatRelativeDate(3), formatRelativeDate(4)],
  },
  {
    id: 'camping-tent',
    title: 'Camping Tent',
    category: 'Adventure',
    dailyRate: 250,
    retailPrice: 9500,
    trustScore: 96,
    co2Kg: 11,
    description: '2-person waterproof dome tent with rainfly, poles, and carry bag.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrB91jNtHQu3tWALy4DzN11JtHjW9iP35sqF5ln1iFKXuDqyMkSIBf4G7mqzSAgv40l3hQkvSYAbDnIllKObay3df88anyGF-99Zl4iOPCPej4J3zN5GTG10jK6dGJB7iH0BfcMLOXpgXHwynVuR0XzO6MqtCVnCwUeNAqLXEI7W0W2atoXltSn8xPITI_xVD90IyIr5bqAdXFrHpHiBPb0KW__sEVwcmXHXYWpUa-hFgXe_2e3JsA',
    imageAlt: '2-person waterproof dome camping tent',
    neighborhood: 'Indiranagar · 1.1 km away',
    ownerName: 'Ananya P.',
    accessories: ['Waterproof Rainfly', 'Fiberglass Pole Set', '8× Aluminum Stakes', 'Compression Bag'],
    bookedDates: [],
  },
  {
    id: 'cordless-drill',
    title: 'Cordless Drill',
    category: 'Tools & DIY',
    dailyRate: 150,
    retailPrice: 6500,
    trustScore: 97,
    co2Kg: 8,
    description: '18V brushless drill with masonry bit set, charger, and hard case.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCrRDByY64K1YxjS-MxrCvGeZwH_LtaLcsj3GSleEpriWyrrsOY0bIjeTEEFE-ExqqiZAzot2yB-HH_6zyY4ITEWfGVr0ZJqJ03_Px2L98Zhj41XnXq1Yee8DKAnDFv_jGjmVCXKBfdhfgvKSJsrnr7m5IY3ox7naYEIGScPeaPmt5K22CHHMkMEvw6zspREIabUAqfI4qmbzd-NVv7WwDlen1YBDxXQlMpSPZY7c4fRJNPpOb6NwRwbA',
    imageAlt: '18V cordless drill driver kit',
    neighborhood: 'Ulsoor · 0.8 km away',
    ownerName: 'Karthik R.',
    accessories: ['2× 18V Li-Ion Packs', 'Fast Charger', '24-Piece Masonry & Wood Bit Kit', 'Hard Case'],
    bookedDates: [],
  },
  {
    id: 'urban-bicycle',
    title: 'Urban Bicycle',
    category: 'Sports & Fitness',
    dailyRate: 200,
    retailPrice: 22000,
    trustScore: 94,
    co2Kg: 16,
    description: 'Lightweight 8-speed city frame with U-lock and rechargeable front light.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCBkcmU0zK-pWdPueYqZXOCBYAivIGj1MD0mQsdrYiwMePKK8M70F44iMRNDuwdFaS-HXDVxg9W_mmwTE9aewGUHFU9-t8ofYCsUxilTfYCI3DuCmObhvoAIpH99JKRBqDwbcuPqZRuWITriMNuUO_esdXVGId0zOHx3T9me4ud7OVGP3eqTMo-ojgFWKX1p0IqcJhyeiYjqfM7mmS-MxxjwJZdCqjqb9tNnaU8y7KIXAW9lPWwtg',
    imageAlt: 'Matte charcoal urban commuter bicycle',
    neighborhood: 'Domlur · 1.4 km away',
    ownerName: 'Siddharth N.',
    accessories: ['Heavy-Duty U-Lock', 'USB Front & Tail Light', 'Frame Tire Pump'],
    bookedDates: [formatRelativeDate(5)],
  },
  {
    id: 'wireless-microphone',
    title: 'Wireless Microphone',
    category: 'Creator Gear',
    dailyRate: 250,
    retailPrice: 14500,
    trustScore: 98,
    co2Kg: 6,
    description: 'Dual-channel clip-on wireless mic with USB-C, Lightning, and TRS cables.',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrAyz4HrqD4l89xb8qdS0MgfFKtE7s8PoG6bE-Pj60yBmIBaw7uC9sRyD1HqWWQH7dJiasW4FToSg78FI0hZ0FNFCIkZ3DIHyWz8s75nvmQWzQYGgMvRep9ouQ4Lbos9A1k40ebz1jruvrR5OmR3_JK41NMfHouSCgMIb6EnQwQDsOhQv7qBe35Sf7FzSo9zbo0JWwwZPTiaRn0_8LnJhZeQKSoRoeAvzj_MRuWzjkLvDwNUWC1L',
    imageAlt: 'Dual wireless lavalier microphone kit',
    neighborhood: 'Indiranagar · 0.5 km away',
    ownerName: 'Priya V.',
    accessories: ['2× Clip-on Transmitters', 'Charging Case', 'USB-C & Lightning Adapters', '2× Windshields'],
    bookedDates: [],
  },
];

export const INITIAL_BOOKINGS: Booking[] = [
  {
    id: 'demo-bk-101',
    itemId: 'cordless-drill',
    itemTitle: 'Cordless Drill',
    itemCategory: 'Tools & DIY',
    itemImageUrl: INITIAL_ITEMS[5].imageUrl,
    dailyRate: 150,
    retailPrice: 6500,
    co2Kg: 8,
    startDate: formatRelativeDate(1),
    endDate: formatRelativeDate(2),
    days: 2,
    totalCost: 300,
    savings: 6200,
    depositAmount: 650,
    pickupNote: 'Evening pickup around 6:30 PM near Ulsoor Metro.',
    status: 'Active',
    handover: {
      verifiedId: true,
      timestampedPhotos: true,
      accessoryCount: false,
      digitalSignOff: false,
    },
    createdAt: new Date().toISOString(),
  },
];
