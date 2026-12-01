// American Express® Classic Green Card (formerly American Express® Green Card) data
(function() {
  const terms = {
    "$219 CLEAR Plus Credit": `CLEAR® Plus Credit: Get up to $219 in statement credits per calendar year when you pay for your CLEAR® Plus membership (subject to auto-renewal) with the Card.

CLEAR® Plus uses face verification to move you through airport security faster at 55+ U.S. airports. The credit covers the CLEAR Plus membership fee and exceeds the card's $150 annual fee on its own.`,

    "3X Points on Travel": `3X Membership Rewards® Points on Travel: Earn 3X Membership Rewards® points on eligible travel purchases including airfare, hotels, cruises, tours, car rentals, campgrounds, vacation rentals, travel purchases on third party travel websites, and travel purchases on amextravel.com.

Unlike most travel cards, the bonus rate applies whether you book directly with the provider or through a third-party site, not only through the issuer's portal.`,

    "3X Points on Transit": `3X Membership Rewards® Points on Transit: Earn 3X Membership Rewards® points on eligible transit purchases including trains, taxicabs, rideshare services, ferries, tolls, parking, buses, and subways.`,

    "3X Points at Restaurants": `3X Membership Rewards® Points at Restaurants: Earn 3X Membership Rewards® points at restaurants worldwide, including takeout and delivery in the U.S.`,

    "1X Points on Other Purchases": `1X Membership Rewards® Points: Earn 1 Membership Rewards® point for each dollar of eligible purchases on all other eligible purchases.`,

    "No Foreign Transaction Fees": `No Foreign Transaction Fees: No additional fees on purchases made abroad. The standard ~3% foreign transaction fee charged by many cards is waived.`,

    "Trip Delay Insurance": `Trip Delay Insurance: If a round-trip is paid for entirely with your Eligible Card and a covered reason delays your trip more than 12 hours, Trip Delay Insurance can help reimburse certain additional expenses purchased on the same Eligible Card, up to $300 per trip, maximum 2 claims per eligible account per 12 consecutive month period.

Covered expenses include meals, lodging, toiletries, medication, and other personal use items. The card does not include trip cancellation/interruption insurance. Terms, conditions, and limitations apply.`,

    "Car Rental Loss and Damage Insurance": `Car Rental Loss and Damage Insurance: When you use your Eligible Card to reserve and pay for the Entire Rental and decline the collision damage waiver (CDW) at the Rental Company counter, you can be covered up to $50,000 for Damage to or Theft of a Rental Vehicle in a Covered Territory. This product provides secondary coverage and does not include liability coverage. Not all vehicle types or rentals are covered. Coverage is not available for vehicles rented in Australia, Italy, and New Zealand.`,

    "Baggage Insurance Plan": `Baggage Insurance Plan: Coverage for lost, damaged, or stolen baggage when you purchase the entire fare on an Eligible Card. Coverage can be provided for up to $1,250 for carry-on baggage and up to $500 for checked baggage, in excess of coverage provided by the Common Carrier. There is no delayed-baggage coverage.`,

    "Extended Warranty": `Extended Warranty: When you use your Eligible Card to make a Covered Purchase, you can get up to one extra year added to the Original Manufacturer's Warranty. Applies to warranties of 5 years or less on Covered Purchases in the United States or its territories or possessions.`,

    "Purchase Protection": `Purchase Protection: When you use your Eligible Card for Covered Purchases, your Membership can help protect them for up to 90 days from the Covered Purchase date for theft, accidental damage, or loss. Up to $1,000 per Covered Purchase, up to $50,000 per Eligible Card per calendar year.

The card does not include cell phone protection or return protection.`,

    "Global Assist Hotline": `Global Assist® Hotline: 24/7 assistance when you're more than 100 miles from home, including medical, legal, and financial referrals and coordination. You are responsible for the cost of any third-party services arranged.`,
  };

  const benefits = [
    // Annual Credits
    { section: "Annual Credits", name: "$219 CLEAR Plus Credit", desc: "Up to $219/calendar year in statement credits for a CLEAR Plus membership", min: 0, max: 219, default: 0 },

    // Earning Potential
    { section: "Earning Potential (annual estimate)", name: "3X Points on Travel", desc: "3X MR on airfare, hotels, cruises, car rentals, vacation rentals, booked anywhere", min: 0, max: 1500, default: 0 },
    { name: "3X Points on Transit", desc: "3X MR on trains, taxis, rideshare, ferries, tolls, parking, buses, subways", min: 0, max: 1000, default: 0 },
    { name: "3X Points at Restaurants", desc: "3X MR at restaurants worldwide + U.S. takeout/delivery", min: 0, max: 1500, default: 0 },
    { name: "1X Points on Other Purchases", desc: "1X MR on all other eligible purchases", min: 0, max: 1000, default: 0 },

    // Other Benefits
    { section: "Other Benefits", name: "No Foreign Transaction Fees", desc: "No foreign transaction fee on international purchases", min: 0, max: 300, default: 0 },
    { name: "Global Assist Hotline", desc: "24/7 medical, legal, and travel referrals when 100+ miles from home", min: 0, max: 50, default: 0 },

    // Travel & Purchase Protections
    { section: "Travel & Purchase Protections", name: "Trip Delay Insurance", desc: "Up to $300/trip for 12+ hour delays on round-trips paid with the card (2 claims/yr)", min: 0, max: 100, default: 0 },
    { name: "Car Rental Loss and Damage Insurance", desc: "Secondary coverage up to $50k for damage/theft of rental vehicles paid with the card", min: 0, max: 100, default: 0 },
    { name: "Baggage Insurance Plan", desc: "Up to $1,250 carry-on, $500 checked when fare paid with the card", min: 0, max: 50, default: 0 },
    { name: "Extended Warranty", desc: "+1 year on manufacturer warranties of ≤5 years for purchases made with the card", min: 0, max: 50, default: 0 },
    { name: "Purchase Protection", desc: "90-day coverage for damage/theft/loss. Up to $1k/purchase, $50k/year.", min: 0, max: 100, default: 0 },
  ];

  const card = {
    id: 'amex-green',
    detailUrl: 'amex-green.html',
    name: 'American Express® Classic Green Card',
    issuer: 'American Express',
    network: 'American Express',
    type: 'Personal',
    categories: ['Travel', 'Dining', 'Membership Rewards'],
    annualFee: 150,
    signOnBonusLabel: 'None (closed to new applicants)',
    benefits: benefits,
    terms: terms,
  };

  window.CARDS = window.CARDS || [];
  window.CARDS.push(card);
})();
