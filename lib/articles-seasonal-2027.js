// lib/articles-seasonal-2027.js
// ─────────────────────────────────────────────────────────────────────────────
// Seasonal articles for early 2027, added 11 December 2026 and spread into
// ARTICLES in lib/articles.js: Valentine's Day, Ramadan and Eid al-Fitr, Easter.
//
// Dates are worked from the confirmed schedule (air every Friday 12pm from
// Heathrow, lands Lagos the following Friday; sea cut-off every Friday, sails
// the following Thursday, 4 to 6 weeks) and allow time for clearance and
// delivery. 2027 Fridays: Jan 8, 15, 22, 29; Feb 5, 12, 19, 26; Mar 5, 12, 19.
// Ramadan and Eid depend on the moon sighting, so they are stated as expected.
// The year helper only bumps "2026", so the 2027 dates here are never changed.
// Every article also needs app/blog/<slug>/page.jsx.
// ─────────────────────────────────────────────────────────────────────────────

const IMG = (id, w) => `https://images.unsplash.com/photo-${id}?w=${w}&q=80&auto=format&fit=crop`;
const URL = (slug) => `https://r-zoneenterprises.com/blog/${slug}`;

const PUBLISHED = "2026-12-11";
const DATE = "11 December 2026";

const CALL = "Call **+44 (0) 800 772 0864** or WhatsApp **+44 7915 647119**, or [get a quote](/quote).";

export const SEASONAL_2027_ARTICLES = [
 // ═══════════════════════════════════════════════════════════════════════════
 // 59 · Valentine's Day 2027
 // ═══════════════════════════════════════════════════════════════════════════
 {
 id: 59,
 slug: "valentines-day-gifts-to-nigeria-from-uk",
 category: "tips",
 featured: true,
 priority: 0.85,
 wordCount: 1150,
 lastReviewed: PUBLISHED,
 metaTitle: "Send Valentine's Gifts to Nigeria from the UK (2027)",
 metaDesc: "Send Valentine's Day gifts from the UK to Nigeria in time for 14 February 2027: gift ideas that travel well, what to avoid, the last flight and costs.",
 keywords: [
 "send Valentine's gift to Nigeria",
 "Valentine's Day gifts Nigeria from UK",
 "send gift to girlfriend in Nigeria",
 "send gift to wife in Nigeria",
 "Valentine's delivery Lagos",
 "Valentine's 2027 Nigeria",
 ],
 ogImage: IMG("1512389142860-9c449e58a543", 1200),
 canonicalUrl: URL("valentines-day-gifts-to-nigeria-from-uk"),
 datePublished: PUBLISHED,
 dateModified: PUBLISHED,
 title: "Sending Valentine's Day Gifts to Nigeria from the UK: Ideas, Dates and Costs",
 excerpt: "Valentine's Day 2027 is Sunday 14 February. Here are gifts that travel well and mean something, what not to send, and the last Friday flight that gets your gift to Nigeria in time.",
 author: "R-Zone Cargo Team",
 date: DATE,
 readTime: "6 min read",
 img: IMG("1512389142860-9c449e58a543", 1400),
 imgAlt: "A wrapped Valentine's Day gift ready to be sent from the UK to Nigeria",
 tags: ["Valentine's Day", "Gifts", "Seasonal", "Air Freight"],
 relatedSlugs: ["christmas-gift-ideas-to-send-to-nigeria", "black-friday-uk-deals-ship-to-nigeria", "shipping-hair-and-beauty-products-to-nigeria"],
 quickAnswer: "To get a Valentine's gift to Nigeria for Sunday 14 February 2027, send it by air: R-Zone flies from Heathrow every Friday, and the last safe flight is 12pm on Friday 29 January (22 January gives more margin). Choose light gifts that travel well, such as watches, jewellery in reasonable value, clothing, skincare sets and chocolates, and leave out perfume, which cannot fly.",
 keyFacts: [
 { label: "Valentine's Day", value: "Sunday 14 February 2027" },
 { label: "Last safe flight", value: "12pm Fri 29 January" },
 { label: "Safer flight", value: "12pm Fri 22 January" },
 { label: "Not by air", value: "Perfume, aerosols" },
 ],
 faqSchema: [
 { question: "When should I send a Valentine's gift to Nigeria?", answer: "By air, by 12pm on Friday 29 January 2027 for delivery before Sunday 14 February, or 22 January for extra margin. The flight lands in Lagos the following Friday, then clears customs and is delivered." },
 { question: "Can I send perfume to Nigeria for Valentine's Day?", answer: "Not by air: perfume is flammable and restricted on aircraft. It can go by sea, but sea takes 4 to 6 weeks, so for Valentine's Day choose a different gift or send perfume well in advance by sea." },
 { question: "Can I send flowers or a cake?", answer: "No. Fresh flowers and fresh cakes are perishable and are not suitable for cargo. Order those locally in Nigeria and send a lasting gift from the UK." },
 { question: "How much does it cost to send a gift to Nigeria?", answer: "Air freight starts from £5.80/kg plus a £20 handling fee per shipment, with a 10kg minimum for Lagos office collection. A small gift is cheapest sent together with other items in one box." },
 { question: "Can you deliver to the door?", answer: "Yes. Door to door delivery is available across Nigeria, from £6/kg in Lagos. Give the recipient's full address, a landmark and a phone number." },
 ],
 content: [
 { h: "Valentine's Day across the miles", body: "For couples and families split between the UK and Nigeria, a gift that arrives on time says more than a message. **Valentine's Day 2027 is Sunday 14 February**, and with one flight a week, the date you book matters more than the gift you choose.\n\nThis guide covers what to send, what to avoid and exactly when to book." },
 { h: "When to book", body: "| Book by (12pm) | Flight | Lands in Lagos | In time? |\n| --- | --- | --- | --- |\n| Friday 22 January | 22 January | 29 January | Yes, with margin |\n| Friday 29 January | 29 January | 5 February | Yes, the last safe flight |\n| Friday 5 February | 5 February | 12 February | Too tight for most addresses |\n\nAllow extra time for addresses outside Lagos. Sea freight takes 4 to 6 weeks, so for Valentine's Day send by **air**." },
 { h: "Gift ideas that travel well", body: "- **Watches and jewellery** of reasonable value, declared and insured\n- **Clothing**: a dress, shirt or matching outfits\n- **Skincare and grooming sets** (no aerosols)\n- **Chocolates and sweets**, packed in the middle of the box\n- **Handbags, wallets and shoes**\n- **A phone, tablet or headphones**\n- **A handwritten card and printed photos** inside the box\n\n> Pair a lasting gift from the UK with flowers or a cake ordered locally in Nigeria." },
 { h: "What not to send", body: "| Do not send | Why |\n| --- | --- |\n| Perfume and aftershave | Flammable, cannot fly |\n| Fresh flowers and fresh cake | Perishable |\n| Alcohol | Not accepted |\n| Cash | Send money separately |\n| Very high-value jewellery without insurance | Declare and insure it |\n\nFull list: [prohibited items](/blog/prohibited-items-shipping-to-nigeria-from-uk)." },
 { h: "Costs", body: "Air freight starts from **£5.80/kg** (Lagos office collection) plus a **£20 handling fee per shipment**, or **£6/kg** to a Lagos door. Lagos office collection has a **10kg minimum**, so a gift is cheapest sent together with other items for the family in one box. Rates for every state: [price list](/schedulesprices#pricing)." },
 { h: "Send your Valentine's gift with R-Zone", body: "Book by 12pm on Friday 29 January, drop off at our Upminster warehouse or book a collection anywhere in England, and we will deliver it to the door with [live tracking](/track). More ideas: [gifts to send to Nigeria](/blog/christmas-gift-ideas-to-send-to-nigeria).\n\n" + CALL },
 ],
 },

 // ═══════════════════════════════════════════════════════════════════════════
 // 60 · Ramadan and Eid al-Fitr 2027
 // ═══════════════════════════════════════════════════════════════════════════
 {
 id: 60,
 slug: "ramadan-and-eid-shipping-to-nigeria-2027",
 category: "tips",
 featured: true,
 priority: 0.85,
 wordCount: 1250,
 lastReviewed: PUBLISHED,
 metaTitle: "Ramadan & Eid 2027: Shipping Dates to Nigeria from UK",
 metaDesc: "Send Ramadan foodstuff and Eid gifts from the UK to Nigeria in time: expected 2027 dates, the last flights and sea cut-off, what to send and what it costs.",
 keywords: [
 "send Eid gifts to Nigeria",
 "Ramadan 2027 Nigeria",
 "Eid al-Fitr 2027 Nigeria",
 "Sallah gifts Nigeria from UK",
 "send food for Ramadan to Nigeria",
 "cargo to Kano from UK",
 ],
 ogImage: IMG("1542838132-92c53300491e", 1200),
 canonicalUrl: URL("ramadan-and-eid-shipping-to-nigeria-2027"),
 datePublished: PUBLISHED,
 dateModified: PUBLISHED,
 title: "Ramadan and Eid al-Fitr 2027: Sending Foodstuff and Sallah Gifts to Nigeria from the UK",
 excerpt: "Ramadan 2027 is expected to begin around 8 February, with Eid al-Fitr around 9 or 10 March. Here are the dates to book by, what to send for the fast and for Sallah, and how to get it to Kano, Kaduna, Abuja or Lagos in time.",
 author: "R-Zone Cargo Team",
 date: DATE,
 readTime: "7 min read",
 img: IMG("1542838132-92c53300491e", 1400),
 imgAlt: "Dates, rice and foodstuff packed for Ramadan to be sent from the UK to Nigeria",
 tags: ["Ramadan", "Eid", "Sallah", "Seasonal"],
 relatedSlugs: ["sending-food-from-uk-to-nigeria-nafdac", "cargo-to-abuja-from-uk", "christmas-gift-ideas-to-send-to-nigeria"],
 quickAnswer: "Ramadan 2027 is expected to begin around Monday 8 February and Eid al-Fitr (Sallah) around Tuesday 9 or Wednesday 10 March, subject to the moon sighting. For Ramadan, send foodstuff by air by 12pm on Friday 22 January. For Eid gifts, send by sea by Friday 8 January, or by air by 12pm on Friday 19 February (26 February at the latest for Lagos). Allow extra time for northern states.",
 keyFacts: [
 { label: "Ramadan begins", value: "About 8 February 2027" },
 { label: "Eid al-Fitr", value: "About 9 or 10 March 2027" },
 { label: "For Ramadan, air by", value: "12pm Fri 22 January" },
 { label: "For Eid, air by", value: "12pm Fri 19 February" },
 ],
 faqSchema: [
 { question: "When is Ramadan 2027 in Nigeria?", answer: "Ramadan 2027 is expected to begin around Monday 8 February, with Eid al-Fitr around Tuesday 9 or Wednesday 10 March. The exact dates depend on the sighting of the moon and are announced in Nigeria at the time." },
 { question: "When should I send Eid gifts to Nigeria?", answer: "By sea by Friday 8 January 2027, or by air by 12pm on Friday 19 February. The 26 February flight can still reach Lagos addresses before Eid, but it is tight, and northern states need more time." },
 { question: "Do you deliver to Kano, Kaduna and northern states?", answer: "Yes. We deliver to every state, including Kano, Kaduna, Sokoto, Katsina, Bauchi and the FCT. Northern deliveries take longer than Lagos, so book earlier." },
 { question: "Can I send dates and food for Ramadan?", answer: "Yes, sealed and in household quantities: dates, rice, pasta, tea, Milo, tinned food, biscuits and spices all travel well. Fresh meat and dairy are not accepted." },
 { question: "What are good Sallah gifts to send from the UK?", answer: "New clothing and shoes for the family, children's outfits, watches, prayer mats, modest fashion, skincare sets (no aerosols by air) and sweets and biscuits for visitors." },
 ],
 content: [
 { h: "Planning Ramadan and Sallah from the UK", body: "For many families, the box from the UK is part of Ramadan and Sallah: food for the fast, new clothes for Eid, and treats for visitors. **Ramadan 2027 is expected to begin around 8 February**, and **Eid al-Fitr around 9 or 10 March**. Both depend on the moon sighting, so plan a little early.\n\nThis guide gives the dates to book by, ideas for what to send, and tips for delivery to the north." },
 { h: "Dates to book by", body: "| To arrive for | Mode | Book by |\n| --- | --- | --- |\n| Start of Ramadan (about 8 Feb) | Air | **12pm Friday 22 January** |\n| Eid al-Fitr (about 9 to 10 Mar) | Sea | **Friday 8 January** |\n| Eid al-Fitr | Air | **12pm Friday 19 February** |\n| Eid al-Fitr, Lagos only, tight | Air | 12pm Friday 26 February |\n\nAir leaves Heathrow every Friday and lands in Lagos the following Friday. Sea cut-off is every Friday, sailing the following Thursday, then 4 to 6 weeks to Lagos. Deliveries to northern states take longer than Lagos." },
 { h: "What to send for Ramadan", body: "- **Dates** in sealed packs\n- **Rice, pasta and semolina**\n- **Tea, Milo, Bournvita and sugar**\n- **Tinned food and biscuits**\n- **Spices and stock cubes** (not chicken-flavoured Maggi)\n\nFood shipments have a **20kg minimum**. Heavy staples are cheapest by sea if you can book early. See [sending food to Nigeria](/blog/sending-food-from-uk-to-nigeria-nafdac)." },
 { h: "Sallah gift ideas", body: "- **New clothes and shoes** for the whole family, including children's outfits\n- **Modest fashion**: abayas, kaftans, scarves and caps\n- **Prayer mats and tasbih**\n- **Watches and accessories**\n- **Skincare and grooming sets** (no aerosols by air)\n- **Sweets and biscuits** for visitors\n\n> Perfume and oud cannot fly. Send them by sea by 8 January, or buy them locally." },
 { h: "Delivering to the north", body: "We deliver to every northern state, including **Kano, Kaduna, Sokoto, Katsina, Bauchi, Borno** and the **FCT**. Northern rates are higher than Lagos and minimum weights are higher in some states, so check the [price list](/schedulesprices#pricing). Give the full address, a landmark and a phone number, and book earlier than you would for Lagos. Sending to the capital? See [cargo to Abuja](/blog/cargo-to-abuja-from-uk)." },
 { h: "Costs", body: "| | Air | Sea |\n| --- | --- | --- |\n| Price | From £5.80/kg + £20 per shipment | From £3/kg |\n| Transit | 5 to 10 working days | 4 to 6 weeks |\n| Best for | Gifts, clothes, late bookings | Food staples, heavy gifts |\n\nAir rates rise for states further from Lagos; see the [price list](/schedulesprices#pricing)." },
 { h: "Book your Ramadan and Eid shipment", body: "Drop off at our Upminster warehouse or book a collection anywhere in England. We clear Nigerian customs and deliver to the door, with [live tracking](/track).\n\n" + CALL },
 ],
 },

 // ═══════════════════════════════════════════════════════════════════════════
 // 61 · Easter 2027
 // ═══════════════════════════════════════════════════════════════════════════
 {
 id: 61,
 slug: "easter-2027-shipping-deadlines-nigeria",
 category: "tips",
 featured: true,
 priority: 0.85,
 wordCount: 1150,
 lastReviewed: PUBLISHED,
 metaTitle: "Easter 2027 Shipping Deadlines: UK to Nigeria",
 metaDesc: "Easter 2027 is Sunday 28 March. The last sea cut-off and air flight from the UK to Nigeria, what to send for Easter, and how Nigerian holidays affect delivery.",
 keywords: [
 "Easter 2027 shipping Nigeria",
 "Easter cargo deadline Nigeria",
 "send Easter gifts to Nigeria",
 "Easter hamper Nigeria from UK",
 "shipping to Nigeria March 2027",
 "Easter stock Nigeria",
 ],
 ogImage: IMG("1607082348824-0a96f2a4b9da", 1200),
 canonicalUrl: URL("easter-2027-shipping-deadlines-nigeria"),
 datePublished: PUBLISHED,
 dateModified: PUBLISHED,
 title: "Easter 2027 Shipping Deadlines from the UK to Nigeria",
 excerpt: "Easter Sunday 2027 is 28 March, and Good Friday and Easter Monday are public holidays in Nigeria. Here are the sea and air dates that get gifts and stock there in time, and what to send.",
 author: "R-Zone Cargo Team",
 date: DATE,
 readTime: "6 min read",
 img: IMG("1607082348824-0a96f2a4b9da", 1400),
 imgAlt: "Boxes of gifts and stock packed for Easter delivery in Nigeria",
 tags: ["Easter", "Deadlines", "Seasonal", "Stock"],
 relatedSlugs: ["air-freight-vs-sea-freight-nigeria", "shipping-christmas-stock-to-nigeria-for-resale", "sending-christmas-hampers-to-nigeria-from-uk"],
 quickAnswer: "Easter Sunday 2027 is 28 March. To arrive in time, book sea freight by Friday 29 January (22 January for more margin), or air freight by 12pm on Friday 12 March (5 March for more margin). Good Friday (26 March) and Easter Monday (29 March) are public holidays in Nigeria, so nothing is cleared or delivered on those days.",
 keyFacts: [
 { label: "Easter Sunday", value: "28 March 2027" },
 { label: "Sea, last cut-off", value: "Fri 29 January" },
 { label: "Air, last flight", value: "12pm Fri 12 March" },
 { label: "Nigeria holidays", value: "Good Friday, Easter Monday" },
 ],
 faqSchema: [
 { question: "What is the last date to ship to Nigeria for Easter 2027?", answer: "By sea, Friday 29 January 2027 (22 January for more margin). By air, 12pm on Friday 12 March 2027 (5 March for more margin). Easter Sunday is 28 March." },
 { question: "Do Nigerian public holidays affect delivery at Easter?", answer: "Yes. Good Friday (26 March) and Easter Monday (29 March) are public holidays in Nigeria, so customs and deliveries pause. The 19 March flight would land on Good Friday, so it will not be delivered before Easter." },
 { question: "What can I send for Easter?", answer: "New clothes and shoes for church, children's outfits, chocolate and sweets, biscuits and treats, gifts, and stock for traders. Alcohol and fresh food are not accepted, and perfume cannot fly." },
 { question: "Should traders ship Easter stock by sea?", answer: "Yes, for volume: book by late January so it is on sale in early March. Use the weekly air flights to top up fast sellers until 12 March." },
 { question: "How much does it cost?", answer: "Air starts from £5.80/kg plus a £20 handling fee per shipment; sea starts from £3/kg. Rates vary by state; see the price list." },
 ],
 content: [
 { h: "Easter 2027 at a glance", body: "**Easter Sunday 2027 is 28 March.** Good Friday (26 March) and Easter Monday (29 March) are public holidays in Nigeria, which pauses customs clearance and delivery. Easter is a big season for new clothes, family gatherings and church events, and a busy selling time for traders, so book early." },
 { h: "Dates to book by", body: "| Mode | Recommended | Last date | Why |\n| --- | --- | --- | --- |\n| Sea | Friday 22 January | Friday 29 January | Sails the following Thursday; 4 to 6 weeks plus clearance |\n| Air | 12pm Friday 5 March | 12pm Friday 12 March | Lands 19 March, delivered before the holiday |\n\nThe 19 March flight lands on Good Friday, so it will not be delivered before Easter. Allow more time for addresses outside Lagos." },
 { h: "What to send for Easter", body: "- **New clothes and shoes** for church and family visits\n- **Children's outfits** in the next size up\n- **Chocolate and Easter treats**, packed in the middle of the box (air is best for chocolate)\n- **Biscuits, tea and treats** for visitors; see our [hamper guide](/blog/sending-christmas-hampers-to-nigeria-from-uk)\n- **Gifts** for family; see [gift ideas](/blog/christmas-gift-ideas-to-send-to-nigeria)\n\nNot accepted: alcohol and fresh food. Perfume and aerosols go by sea only." },
 { h: "Easter stock for traders", body: "Easter is one of the strongest selling seasons after December. Ship the bulk by **sea by late January** so it is on sale in early March, and top up fast sellers by **air every Friday until 12 March**. The planning approach in our [festive stock guide](/blog/shipping-christmas-stock-to-nigeria-for-resale) works for Easter too." },
 { h: "Costs", body: "| | Air | Sea |\n| --- | --- | --- |\n| Price | From £5.80/kg + £20 per shipment | From £3/kg |\n| 20kg box | About £136 to Lagos office collection | Roughly £60 to £90 |\n| Transit | 5 to 10 working days | 4 to 6 weeks |\n\nRates for every state: [price list](/schedulesprices#pricing). Not sure which to choose? See [air vs sea freight](/blog/air-freight-vs-sea-freight-nigeria)." },
 { h: "Book your Easter shipment", body: "Drop off at our Upminster warehouse or book a collection anywhere in England, and we will deliver to the door with [live tracking](/track).\n\n" + CALL },
 ],
 },
];
