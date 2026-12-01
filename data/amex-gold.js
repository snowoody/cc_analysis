// American Express® Gold Card data
(function() {
  const terms = {
    "Up to 100,000 Membership Rewards Points": `Welcome Offer: Find Out Your Offer. You may be eligible for as high as 100,000 Membership Rewards® Points after spending $8,000 in eligible purchases on your new Card in your first 6 months of Card Membership. Welcome offers vary and you may not be eligible for an offer.

Apply to know if you're approved and find out your exact welcome offer amount, all with no credit score impact. If you're approved and choose to accept the Card, your score may be impacted.

You may not be eligible to receive a welcome offer if you have or have had this Card, the Premier Rewards Gold Card, the Platinum Card®, the Platinum Card® from American Express Exclusively for Charles Schwab, the Platinum Card® from American Express Exclusively for Morgan Stanley or previous versions of these Cards. You also may not be eligible based on your history with credit card balance transfers, your history as an American Express Card Member, the number of credit cards you have opened and closed, and other factors. If you are not eligible, Amex will notify you before processing your application so you can withdraw it.

The spend requirement rose from $6,000 to $8,000 in April 2026. Membership Rewards points transfer to ~20 airline and hotel partners (e.g. Air Canada Aeroplan, Air France-KLM Flying Blue, ANA, Virgin Atlantic). Terms apply.`,

    "$120 Uber Cash": `$120 Uber Cash on Gold: Enjoy up to $120 in Uber Cash annually with your Gold Card. Just add your Card to your Uber account and you'll get $10 in Uber Cash each month to use on orders and rides in the U.S. when you select an Amex Card for your transaction.

Uber Cash is deposited monthly and does not roll over; unused Uber Cash expires at the end of each month. It is issued as Uber Cash, not a statement credit.`,

    "$120 Dining Credit": `$120 Dining Credit: Earn up to a total of $10 in statement credits monthly when you pay with the Gold Card at Grubhub (including Seamless), Buffalo Wild Wings, Five Guys, The Cheesecake Factory, and Wonder. This can be an annual savings of up to $120. Enrollment required.

The $10 monthly amount does not roll over to the next month.`,

    "$100 Resy Credit": `$100 Resy Credit: Get up to $100 in statement credits each calendar year at over 10,000 qualifying U.S. Resy restaurants after you pay for eligible purchases with the American Express® Gold Card. That's up to $50 in statement credits semi-annually (January–June and July–December). Enrollment required.

Purchases made directly on the Resy site or app also qualify. A reservation through Resy is not required; the purchase just needs to be at a participating U.S. Resy restaurant.`,

    "$84 Dunkin' Credit": `$84 Dunkin' Credit: Earn up to $7 in monthly statement credits after you pay with the American Express® Gold Card at U.S. Dunkin' locations. Enrollment required.

Up to $84 per year. The monthly amount does not roll over.`,

    "$100 Hotel Collection Credit": `The Hotel Collection: Book two nights or more with The Hotel Collection through AmexTravel.com or the Amex Travel App™ and receive a $100 credit towards eligible charges at over 1,400 upscale hotels worldwide. Eligible charges vary by property.

This is a per-stay on-property credit, not an annual statement credit. Hotel Collection rates are sometimes higher than booking elsewhere, which can offset the credit.`,

    "Hertz Five Star Status": `Complimentary Hertz Five Star® Status: Enjoy benefits like skipping the counter at select locations, adding an additional driver at no additional cost*, and vehicle upgrades**. Benefit enrollment and Hertz Gold Plus Rewards registration are required.

*Additional drivers must meet standard rental qualifications and must be a spouse or domestic partner to qualify as complimentary. Other additional drivers subject to fees.
**Benefits are subject to availability and vary by location. Additional Hertz program Terms and Conditions including age restrictions apply.`,

    "4X Points at Restaurants": `4X Membership Rewards® Points at Restaurants: Earn 4X Membership Rewards® points per dollar spent on purchases at restaurants worldwide, plus takeout and delivery in the U.S., on up to $50,000 in purchases per calendar year, then 1X points for the rest of the year.`,

    "4X Points at U.S. Supermarkets": `4X Membership Rewards® Points at U.S. Supermarkets: Earn 4X Membership Rewards® points per dollar spent at U.S. supermarkets, on up to $25,000 in purchases per calendar year, then 1X points for the rest of the year.

Superstores (e.g. Walmart, Target), warehouse clubs (e.g. Costco), convenience stores, and specialty food stores generally do not qualify as supermarkets.`,

    "5X Points on Prepaid Hotels (Amex Travel)": `5X Membership Rewards® Points: Earn 5X Membership Rewards® points on prepaid hotel stays booked through AmexTravel.com or the Amex Travel App™.

Added in the April 2026 card refresh. Non-prepaid ("pay at hotel") bookings do not earn 5X.`,

    "3X Points on Flights": `3X Membership Rewards® Points: Earn 3X Membership Rewards® points on flights booked through AmexTravel.com, the Amex Travel App™, or purchased directly from airlines.`,

    "2X Points on Prepaid Car Rentals & Cruises (Amex Travel)": `2X Membership Rewards® Points: Earn 2X Membership Rewards® points on prepaid car rentals booked through AmexTravel.com or the Amex Travel App™ and cruises booked and paid through AmexTravel.com.`,

    "1X Points on Other Purchases": `1X Membership Rewards® Points: Earn 1X Membership Rewards® point per dollar spent on all other eligible purchases.`,

    "No Foreign Transaction Fees": `No Foreign Transaction Fees: No additional fees on purchases made abroad. The standard ~3% foreign transaction fee charged by many cards is waived.`,

    "Trip Delay Insurance": `Trip Delay Insurance: If a round-trip is paid for entirely with your Eligible Card and a covered reason delays your trip more than 12 hours, Trip Delay Insurance can help reimburse certain additional expenses purchased on the same Eligible Card, up to $300 per trip, maximum 2 claims per eligible account per 12 consecutive month period.

Covered expenses include meals, lodging, toiletries, medication, and other personal use items. Terms, conditions, and limitations apply.`,

    "Car Rental Loss and Damage Insurance": `Car Rental Loss and Damage Insurance: When you use your Eligible Card to reserve and pay for the Entire Rental and decline the collision damage waiver (CDW) at the Rental Company counter, you can be covered for Damage to or Theft of a Rental Vehicle in a Covered Territory. This product provides secondary coverage and does not include liability coverage. Not all vehicle types or rentals are covered. Coverage is not available for vehicles rented in Australia, Italy, and New Zealand.`,

    "Baggage Insurance Plan": `Baggage Insurance Plan: Coverage for lost, damaged, or stolen baggage when you purchase the entire fare on an Eligible Card. Coverage can be provided for up to $1,250 for carry-on baggage and up to $500 for checked baggage, in excess of coverage provided by the Common Carrier.`,

    "Extended Warranty": `Extended Warranty: When you use your Eligible Card to make a Covered Purchase, you can get up to one extra year added to the Original Manufacturer's Warranty. Applies to warranties of 5 years or less on Covered Purchases in the United States or its territories or possessions.`,

    "Purchase Protection": `Purchase Protection: When you use your Eligible Card for Covered Purchases, your Membership can help protect them for up to 90 days from the Covered Purchase date for theft, accidental damage, or loss. Up to $10,000 per Covered Purchase, up to $50,000 per calendar year.`,
  };

  const benefits = [
    // Sign-On Bonus (first year only)
    { section: "Sign-On Bonus (First Year Only)", name: "Up to 100,000 Membership Rewards Points", desc: "Up to 100k MR points after $8k spend in 6 months. Adjust value per point.", min: 0, max: 3.0, default: 1.6, miles: 100000, firstYearOnly: true, comment: `Valued at ~1.6¢/point (same as the Business Platinum analysis); transfer partners can yield 2¢+. "As high as" offer: you see your actual amount before the hard pull. <a href="https://awardwallet.com/credit-cards/amex-membership-rewards/amex-gold-offer" target="_blank" rel="noopener">Details</a>` },

    // Annual Credits
    { section: "Annual Credits", name: "$120 Uber Cash", desc: "$10/month in Uber Cash for U.S. rides and Uber Eats", min: 0, max: 120, default: 90, comment: "Expires monthly with no rollover, so value depends on using Uber every month." },
    { name: "$120 Dining Credit", desc: "Up to $10/month at Grubhub/Seamless, Buffalo Wild Wings, Five Guys, Cheesecake Factory, Wonder. Enrollment required.", min: 0, max: 120, default: 60 },
    { name: "$100 Resy Credit", desc: "Up to $50 Jan–Jun and $50 Jul–Dec at U.S. Resy restaurants. Enrollment required.", min: 0, max: 100, default: 75 },
    { name: "$84 Dunkin' Credit", desc: "Up to $7/month at U.S. Dunkin' locations. Enrollment required.", min: 0, max: 84, default: 0 },

    // Travel Perks
    { section: "Travel Perks", name: "$100 Hotel Collection Credit", desc: "$100 on-property credit on 2+ night Hotel Collection stays booked via Amex Travel", min: 0, max: 300, default: 0 },
    { name: "Hertz Five Star Status", desc: "Skip the counter, free spouse/partner driver, upgrades when available. Enrollment required.", min: 0, max: 100, default: 0 },

    // Earning Potential
    { section: "Earning Potential (annual estimate)", name: "4X Points at Restaurants", desc: "4X MR at restaurants worldwide + U.S. takeout/delivery (up to $50k/yr, then 1X)", min: 0, max: 2000, default: 40 },
    { name: "4X Points at U.S. Supermarkets", desc: "4X MR at U.S. supermarkets (up to $25k/yr, then 1X)", min: 0, max: 2000, default: 40 },
    { name: "5X Points on Prepaid Hotels (Amex Travel)", desc: "5X MR on prepaid hotels via AmexTravel.com or the Amex Travel App", min: 0, max: 1000, default: 0 },
    { name: "3X Points on Flights", desc: "3X MR on flights booked directly with airlines or via Amex Travel", min: 0, max: 1000, default: 0 },
    { name: "2X Points on Prepaid Car Rentals & Cruises (Amex Travel)", desc: "2X MR on prepaid car rentals and cruises via Amex Travel", min: 0, max: 500, default: 0 },
    { name: "1X Points on Other Purchases", desc: "1X MR on all other eligible purchases", min: 0, max: 1000, default: 0 },

    // Other Benefits
    { section: "Other Benefits", name: "No Foreign Transaction Fees", desc: "No foreign transaction fee on international purchases", min: 0, max: 300, default: 0 },

    // Travel & Purchase Protections
    { section: "Travel & Purchase Protections", name: "Trip Delay Insurance", desc: "Up to $300/trip for 12+ hour delays on round-trips paid with the card (2 claims/yr)", min: 0, max: 100, default: 0 },
    { name: "Car Rental Loss and Damage Insurance", desc: "Secondary coverage for damage/theft of rental vehicles when paid in full with the card", min: 0, max: 100, default: 0 },
    { name: "Baggage Insurance Plan", desc: "Up to $1,250 carry-on, $500 checked when fare paid with the card", min: 0, max: 50, default: 0 },
    { name: "Extended Warranty", desc: "+1 year on manufacturer warranties of ≤5 years for purchases made with the card", min: 0, max: 50, default: 0 },
    { name: "Purchase Protection", desc: "90-day coverage for damage/theft/loss. Up to $10k/purchase, $50k/year.", min: 0, max: 100, default: 0 },
  ];

  const card = {
    id: 'amex-gold',
    detailUrl: 'amex-gold.html',
    name: 'American Express® Gold Card',
    issuer: 'American Express',
    network: 'American Express',
    type: 'Personal',
    categories: ['Travel', 'Dining', 'Membership Rewards'],
    annualFee: 325,
    signOnBonusLabel: 'Up to 100,000 MR pts',
    benefits: benefits,
    terms: terms,
  };

  window.CARDS = window.CARDS || [];
  window.CARDS.push(card);
})();
