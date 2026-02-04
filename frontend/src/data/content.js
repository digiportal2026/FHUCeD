// Apple varieties data
export const appleCategories = {
  bittersweet: {
    description: 'High tannin, low acid. The backbone of traditional West Country cider.',
    apples: [
      { name: 'Dabinett', origin: 'Somerset, 1890s', tannin: 75, acidity: 25, sweetness: 60, chars: 'Full-bodied, Fruity, Low acid', pairing: 'Excellent with creamy kormas and butter chicken', desc: 'The workhorse of Somerset cider. Discovered by William Dabinett in Middle Lambrook.' },
      { name: 'Yarlington Mill', origin: 'Somerset, 1898', tannin: 55, acidity: 20, sweetness: 70, chars: 'Mild, Soft, Sweet', pairing: 'Pairs beautifully with mild Kashmiri dishes', desc: 'Found growing beside a watermill in Yarlington. Produces a mild, soft cider.' },
      { name: "Tremlett's Bitter", origin: 'Devon, 1800s', tannin: 85, acidity: 30, sweetness: 40, chars: 'Astringent, Deep colour, Complex', pairing: 'Stands up well to robust lamb rogan josh', desc: 'A classic Devon variety producing deeply coloured cider with assertive tannins.' },
    ]
  },
  bittersharp: {
    description: 'High tannin, high acid. Complex, vintage-quality varieties.',
    apples: [
      { name: 'Kingston Black', origin: 'Somerset, pre-1820', tannin: 70, acidity: 65, sweetness: 35, chars: 'Balanced, Complex, Vintage quality', pairing: 'The ultimate vindaloo companion', desc: 'The king of cider apples. Capable of producing single-variety vintage cider.' },
      { name: 'Stoke Red', origin: 'Somerset, 1920s', tannin: 60, acidity: 55, sweetness: 40, chars: 'Reliable, Good colour, Balanced', pairing: 'Versatile — works with both creamy and tomato-based curries', desc: 'Named after Stoke St Mary near Taunton, a favourite for quality blends.' },
    ]
  },
  sharp: {
    description: 'Low tannin, high acid. Essential for freshness and lift.',
    apples: [
      { name: "Brown's Apple", origin: 'Devon, 1800s', tannin: 15, acidity: 85, sweetness: 30, chars: 'Crisp, Fresh, High acid', pairing: 'Cuts through rich, oily dishes like saag paneer', desc: 'A true sharp variety with bracing acidity. Essential for adding freshness to blends.' },
      { name: 'Frederick', origin: 'Unknown, 1800s', tannin: 20, acidity: 75, sweetness: 45, chars: 'Fruity, Bright, Refreshing', pairing: 'Lovely with lighter prawn and fish curries', desc: 'A sharp apple with pronounced fruity character. Adds brightness to blends.' },
    ]
  },
  sweet: {
    description: 'Low tannin, low acid. Adds body and natural sweetness.',
    apples: [
      { name: 'Sweet Coppin', origin: 'Devon/Somerset, 1800s', tannin: 10, acidity: 15, sweetness: 90, chars: 'Sweet, Mild, Body', pairing: 'Tempers extremely hot dishes like phaal', desc: 'A true sweet variety with barely perceptible tannin and acid.' },
      { name: 'Court Royal', origin: 'Devon, 1800s', tannin: 15, acidity: 20, sweetness: 85, chars: 'Gentle, Approachable, Mellow', pairing: 'Excellent introduction for curry novices', desc: 'A gentle sweet apple that produces soft, approachable cider.' },
    ]
  }
};

// Cider making steps
export const ciderSteps = [
  { title: 'The Orchard', season: 'Year-round', icon: 'TreeDeciduous', desc: 'Traditional cider orchards are managed differently from commercial farms. Trees can live for a century.' },
  { title: 'Harvesting', season: 'Sept - Nov', icon: 'Apple', desc: 'Cider apples are harvested later than dessert varieties. Traditional harvesting involves shaking trees and gathering windfalls.' },
  { title: 'Tumping & Scratting', season: 'Oct - Dec', icon: 'Warehouse', desc: 'After harvest, apples are stored in heaps to soften, then milled into pulp called pomace.' },
  { title: 'Pressing', season: 'Oct - Jan', icon: 'Droplets', desc: 'The pomace is built up in layers on the press bed. Fresh juice is cloudy, sweet, and intensely apple-flavoured.' },
  { title: 'Fermentation', season: 'Nov - Spring', icon: 'Timer', desc: 'Wild yeasts on apple skins begin fermentation. Cold winter temperatures produce a slow fermentation prized for complexity.' },
  { title: 'Racking', season: 'Spring', icon: 'Wine', desc: 'Clear cider is carefully siphoned off dead yeast and solids. This may be repeated for clarity.' },
  { title: 'Maturation', season: 'Spring - Autumn', icon: 'GlassWater', desc: 'Traditional cider is matured through summer, developing character. Ready by late summer for harvest season.' },
  { title: 'Finishing', season: 'Year-round', icon: 'CheckCircle', desc: 'Final preparation depends on style — dry, medium, or sweet. Best served at cellar temperature.' },
];

// Curry regions
export const curryRegions = {
  north: {
    name: 'North India',
    desc: 'Rich, creamy, and aromatic. Dairy-based sauces, tandoor cooking, warming spices.',
    dishes: [
      { name: 'Butter Chicken', origin: 'Delhi/Punjab', spice: 2, desc: 'Tender chicken in velvety tomato and butter sauce.', ingredients: 'Tomato, Butter, Cream, Kasuri Methi', pairing: 'Medium-sweet Dabinett-based cider.' },
      { name: 'Rogan Josh', origin: 'Kashmir', spice: 3, desc: 'Slow-braised lamb in Kashmiri chilli sauce.', ingredients: 'Lamb, Kashmiri Chilli, Yoghurt, Fennel', pairing: 'Kingston Black single variety.' },
      { name: 'Dal Makhani', origin: 'Punjab', spice: 1, desc: 'Black lentils simmered overnight with butter and cream.', ingredients: 'Urad Dal, Rajma, Butter, Cream', pairing: 'Yarlington Mill based cider.' },
      { name: 'Palak Paneer', origin: 'North India', spice: 2, desc: 'Fresh cheese in vibrant spinach sauce.', ingredients: 'Spinach, Paneer, Cream, Cumin', pairing: 'Sharp cider with good acidity.' },
    ]
  },
  south: {
    name: 'South India',
    desc: 'Coconut, curry leaves, coastal influences. Lighter, tangier, often seafood.',
    dishes: [
      { name: 'Kerala Fish Curry', origin: 'Kerala', spice: 3, desc: 'Fresh fish in tangy coconut and tamarind sauce.', ingredients: 'Fish, Coconut Milk, Tamarind, Curry Leaves', pairing: "Brown's Apple blend." },
      { name: 'Chettinad Chicken', origin: 'Tamil Nadu', spice: 4, desc: 'Fiery speciality with freshly ground spices.', ingredients: 'Chicken, Black Pepper, Star Anise, Coconut', pairing: 'Robust bittersharp blend.' },
      { name: 'Sambar', origin: 'South India', spice: 2, desc: 'Tangy lentil stew with vegetables.', ingredients: 'Toor Dal, Tamarind, Sambar Powder', pairing: 'Dry, tannic farmhouse cider.' },
      { name: 'Hyderabadi Biryani', origin: 'Telangana', spice: 3, desc: 'Layered rice and meat with saffron.', ingredients: 'Basmati Rice, Meat, Saffron, Mint', pairing: 'Complex aged cider with oak.' },
    ]
  },
  east: {
    name: 'East India',
    desc: 'Subtle, sweet, mustard-laden. Bengali fish preparations and panch phoron.',
    dishes: [
      { name: 'Shorshe Ilish', origin: 'Bengal', spice: 2, desc: 'Hilsa fish in pungent mustard sauce.', ingredients: 'Hilsa Fish, Mustard Paste, Turmeric', pairing: 'Crisp, acidic cider.' },
      { name: 'Kosha Mangsho', origin: 'Bengal', spice: 3, desc: 'Slow-cooked mutton with caramelised onions.', ingredients: 'Mutton, Onions, Ginger, Cumin', pairing: "Tremlett's Bitter based cider." },
      { name: 'Chingri Malai Curry', origin: 'Bengal', spice: 1, desc: 'Prawns in delicate coconut milk sauce.', ingredients: 'Prawns, Coconut Milk, Cardamom', pairing: 'Medium-sweet cider.' },
      { name: 'Luchi with Aloor Dom', origin: 'Bengal', spice: 2, desc: 'Puffy fried bread with spiced potatoes.', ingredients: 'Flour, Potatoes, Cumin, Ghee', pairing: 'Sweet Coppin blend.' },
    ]
  },
  west: {
    name: 'West India',
    desc: 'Portuguese influences, coconut, intense heat. Goan and Maharashtrian specialities.',
    dishes: [
      { name: 'Vindaloo', origin: 'Goa', spice: 5, desc: 'Fiery Goan pork curry with vinegar tang.', ingredients: 'Pork, Vinegar, Kashmiri Chilli, Garlic', pairing: 'Kingston Black vintage cider.' },
      { name: 'Xacuti', origin: 'Goa', spice: 3, desc: 'Complex curry with roasted spices and coconut.', ingredients: 'Meat, Coconut, Poppy Seeds, Star Anise', pairing: 'Bottle-conditioned cider.' },
      { name: 'Kolhapuri Chicken', origin: 'Maharashtra', spice: 4, desc: 'Fiery red curry from Kolhapur.', ingredients: 'Chicken, Kolhapuri Masala, Onions', pairing: 'Bittersharp and bittersweet blend.' },
      { name: 'Pav Bhaji', origin: 'Maharashtra', spice: 2, desc: 'Mumbai street food vegetable mash.', ingredients: 'Mixed Vegetables, Pav Bhaji Masala, Butter', pairing: 'Session-strength cider at 4-5%.' },
    ]
  }
};

// Pairings
export const pairings = [
  { cider: 'Kingston Black Single Variety', cStyle: 'Bittersharp, Vintage, 7.2%', curry: 'Lamb Rogan Josh', cRegion: 'Kashmir, Medium', why: "Tannins mirror the lamb's richness, acidity cuts through yoghurt-based sauce.", occasion: 'Sunday lunch' },
  { cider: 'Dabinett Medium-Sweet', cStyle: 'Bittersweet, Off-dry, 5.5%', curry: 'Butter Chicken', cRegion: 'Punjab, Mild', why: "Natural sweetness complements tomato, full body matches the cream's richness.", occasion: 'Midweek comfort' },
  { cider: "Stoke Red & Brown's Apple", cStyle: 'Bittersharp/Sharp blend, 6.8%', curry: 'Kerala Fish Curry', cRegion: 'Kerala, Medium-Hot', why: "High acidity mirrors tamarind's sourness. Clean finish respects fish's delicacy.", occasion: 'Summer dinners' },
  { cider: "Tremlett's Bitter Dry", cStyle: 'Bittersweet, Tannic, 6.5%', curry: 'Vindaloo', cRegion: 'Goa, Very Hot', why: "Robust structure stands up to vindaloo's heat. Tannins moderate chilli burn.", occasion: 'Adventurous evenings' },
  { cider: 'Sweet Coppin & Yarlington Mill', cStyle: 'Bittersweet, Sweet, 4.8%', curry: 'Prawn Malai Curry', cRegion: 'Bengal, Mild', why: "Elegance meeting elegance. Sweetness echoes natural prawn sweetness.", occasion: 'Romantic dinners' },
  { cider: 'Oak-Aged Farmhouse Blend', cStyle: 'Mixed, Aged, 7.5%', curry: 'Hyderabadi Biryani', cRegion: 'Telangana, Medium', why: "Oak's vanilla complements saffron. Complexity matches dish's many layers.", occasion: 'Celebrations' },
];

// Founders
export const founders = [
  { name: 'Gerald "Gerry" Whitmore', role: 'Founding Chairman', bio: "A retired solicitor from Winchester with a passion for heritage apple varieties. His first taste of curry — a lamb bhuna in Southampton, 1973 — created a parallel obsession.", fact: 'Has visited over 200 curry houses across the UK' },
  { name: 'Priya Sharma-Collins', role: 'Vice Chair & Curry Correspondent', bio: "Born in Leeds to Gujarati parents, Priya grew up with her grandmother's cooking before marrying a Hampshire farmer.", fact: 'Can identify 47 regional curry styles blindfolded' },
  { name: 'Robert "Bob" Tanner', role: 'Orchard Liaison', bio: "A third-generation cider maker from Bishop's Waltham. His family has produced cider since 1892.", fact: 'His orchard contains 23 heritage apple varieties' },
  { name: 'Margaret Chen', role: 'Secretary & Events Coordinator', bio: "Former food writer for the Hampshire Chronicle. She joined after writing a sceptical article about FHUCeD's claims.", fact: 'Authored "The Hampshire Curry Map" guide' },
];

// Milestones
export const milestones = [
  { year: '2019', title: 'The Crown Inn Revelation', desc: 'Three friends discover cider and curry pairing magic over Sunday lunch in Wickham.' },
  { year: '2020', title: 'First Official Tasting', desc: 'FHUCeD holds its first formal tasting event — outdoors, socially distanced.' },
  { year: '2021', title: 'The Pairing Principles', desc: 'After systematic research, the Union codifies its four pairing principles.' },
  { year: '2022', title: 'Hampshire Curry Trail', desc: 'FHUCeD partners with local curry houses to create the Hampshire Curry Trail.' },
  { year: '2023', title: 'BBC Radio Solent Feature', desc: 'Media attention with a feature on local radio. Membership doubles.' },
  { year: '2024', title: 'First Annual Festival', desc: 'Inaugural FHUCeD Festival in Wickham Square. 400 attendees.' },
  { year: '2025', title: 'UK-Wide Recognition', desc: 'Membership passes 200. Regional chapters forming across the UK.' },
];
