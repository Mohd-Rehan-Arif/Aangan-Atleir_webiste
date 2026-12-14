/**
 * @typedef {Object} RenovationProject
 * @property {string} id - Unique project slug
 * @property {string} tabLabel - Short label shown in the project switcher pill
 * @property {string} cityBadge - City tag shown inside the tab pill
 * @property {string} title - Editorial project title
 * @property {string} location - Location & property type
 * @property {string} scope - Scope & timeline summary
 * @property {string} area - Built-up / carpet area
 * @property {string} beforeImage - Path to the Before photo (easily swappable)
 * @property {string} afterImage - Path to the After photo (easily swappable)
 * @property {string} beforeAlt - Accessible alt text for the Before state
 * @property {string} afterAlt - Accessible alt text for the After state
 * @property {string} beforeNote - Concise summary of the pre-renovation state
 * @property {string} afterNote - Concise summary of the completed transformation
 * @property {string[]} materials - Key Indian & modern materials used
 * @property {number} [defaultSplit] - Initial divider position (0 = full After, 100 = full Before)
 */

/** @type {RenovationProject[]} */
export const RENOVATION_PROJECTS = [
  {
    id: 'living-gurugram',
    tabLabel: 'Living & Dining',
    cityBadge: 'Gurugram',
    title: 'Sunlit Teak & Terrazzo Residence',
    location: '3BHK Apartment • DLF Phase V, Gurugram',
    scope: 'Full Gut Remodel • 10 Weeks',
    area: '2,450 sq. ft.',
    beforeImage: './assets/images/living-before.jpg',
    afterImage: './assets/images/living-after.jpg',
    beforeAlt:
      'Unrenovated Gurugram apartment living room with glossy beige vitrified tiles, scuffed off-white walls, exposed switchboards, and fluorescent tube lighting.',
    afterAlt:
      'Renovated Gurugram living and dining room with fluted Burma teakwood paneling, honed cream terrazzo flooring with brass inlays, oatmeal linen sofa, and indoor fiddle-leaf fig.',
    beforeNote:
      'Builder-grade 2x2 vitrified tiles, harsh cool-white tube lighting, exposed electrical conduits, and heavy drapes blocking natural balcony light.',
    afterNote:
      'Fluted Burma teakwood wall paneling with warm cove lighting, honed terrazzo floors inlaid with brushed brass strips, and sheer linen opening to the terrace.',
    materials: ['Burma Teakwood', 'Honed Terrazzo', 'Aged Brass Inlay', 'Oatmeal Linen', 'Fiddle-Leaf Fig'],
    defaultSplit: 50
  },
  {
    id: 'bedroom-delhi',
    tabLabel: 'Bedroom Suite',
    cityBadge: 'South Delhi',
    title: 'Cane & Limewash Heritage Suite',
    location: 'Heritage Townhouse • Jor Bagh, South Delhi',
    scope: 'Suite & Dressing Restoration • 8 Weeks',
    area: '620 sq. ft.',
    beforeImage: './assets/images/bedroom-before.jpg',
    afterImage: './assets/images/bedroom-after.jpg',
    beforeAlt:
      'Dated South Delhi townhouse bedroom with faded mint-cream plaster walls, heavy dark mahogany bedframe, speckled mosaic floor, and patterned polyester curtains.',
    afterAlt:
      'Restored South Delhi primary bedroom with custom teakwood and woven cane headboard, sand limewash walls, brass sconces, handwoven dhurrie, and indoor palm.',
    beforeNote:
      'Damp-stained plaster walls, bulky 1990s laminate headboard, cold speckled mosaic flooring, and mismatched bedside lighting.',
    afterNote:
      'Breathable sand-toned limewash walls, bespoke teak-and-rattan cane headboard, brushed brass sconces, and a handwoven terracotta dhurrie.',
    materials: ['Woven Rattan Cane', 'Sand Limewash', 'Teakwood', 'Handwoven Dhurrie', 'Brushed Brass'],
    defaultSplit: 50
  },
  {
    id: 'kitchen-mumbai',
    tabLabel: 'Kitchen & Pantry',
    cityBadge: 'Mumbai',
    title: 'Sage Fluted & Statuario Kitchen',
    location: 'Sea-Facing Residence • Bandra West, Mumbai',
    scope: 'Modular & Structural Rework • 7 Weeks',
    area: '380 sq. ft.',
    beforeImage: './assets/images/kitchen-before.jpg',
    afterImage: './assets/images/kitchen-after.jpg',
    beforeAlt:
      'Unrenovated 1990s Mumbai apartment kitchen with worn cream and brown laminate cabinets, black granite counter, patterned ceramic tiles, and fluorescent tube lighting.',
    afterAlt:
      'Renovated Bandra West kitchen featuring sage-olive matte cabinetry, fluted teak accents, Italian Statuario marble waterfall island, and brass gooseneck faucet.',
    beforeNote:
      'Closed-off galley layout with dated laminate shutters, dark granite counters, and poor cross-ventilation from the utility window.',
    afterNote:
      'Opened into a social waterfall marble island with sage-olive fluted cabinetry, aged brass hardware, and warm under-cabinet task lighting.',
    materials: ['Italian Statuario', 'Fluted Teak', 'Sage Matte Lacquer', 'Aged Brass', 'Ribbed Glass'],
    defaultSplit: 50
  },
  {
    id: 'lounge-bengaluru',
    tabLabel: 'Boutique Lounge',
    cityBadge: 'Bengaluru',
    title: 'Terracotta & Greens Wellness Studio',
    location: 'Boutique Commercial • Indiranagar, Bengaluru',
    scope: 'Commercial Fit-Out • 12 Weeks',
    area: '1,850 sq. ft.',
    beforeImage: './assets/images/lounge-before.jpg',
    afterImage: './assets/images/lounge-after.jpg',
    beforeAlt:
      'Unrenovated Bengaluru commercial shell with exposed cement walls, suspended grid false ceiling with fluorescent troffers, worn grey tiles, and dusty windows.',
    afterAlt:
      'Renovated Indiranagar boutique wellness lounge with curved terracotta limewash wall, fluted teak reception counter, speckled terrazzo floor, and lush tropical indoor plants.',
    beforeNote:
      'Rigid, acoustic-heavy bare shell with flat lighting, worn flooring, and no visual connection to the courtyard greenery.',
    afterNote:
      'Curved terracotta limewash niche, fluted teak reception desk, speckled Indian terrazzo, and layered monstera & pothos framing garden light.',
    materials: ['Terracotta Limewash', 'Speckled Terrazzo', 'Fluted Teak', 'Travertine', 'Tropical Greens'],
    defaultSplit: 50
  }
];
