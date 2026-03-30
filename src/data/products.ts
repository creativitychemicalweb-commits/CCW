import { ProductData } from '@/src/types/product';

export const products: ProductData[] = [
  // 1. Food Products
  {
    id: 'food',
    shortTitle: 'Food Products',
    slug: 'food-grade-ingredients',
    hero: {
      title: 'The Science of Taste & Texture: Premium Food Ingredients',
      subtitle: 'Manufacturing High-Purity Maize Starch, Liquid Glucose, and Functional Additives.',
      description: 'Creativity Chemical Solution engineers high-performance food-grade starches, sweeteners, and functional preservatives. Manufactured in our state-of-the-art facilities in Salem and Coimbatore.',
      image: '/images/category-food.webp',
      primaryCta: 'Request Formulation Sample',
      secondaryCta: 'Download TDS'
    },
    tabs: [
      {
        title: 'Starches',
        content: [
          {
            heading: 'Native & Modified Starches',
            subheading: 'The Backbone of Modern Food Processing',
            description: 'Starch is the structural architect of food. We process locally sourced, non-GMO tubers into high-purity carbohydrates.',
            features: [
              'Maize Starch: Distinct cereal flavor, short texture, <0.3% protein.',
              'Tapioca Starch: Bland flavor, elastic texture, freeze-thaw stable.',
              'Potato Starch: High binding power for meats, low gelatinization temp.',
              'Pre-Gelatinized Starch: Cold-water soluble for instant puddings.'
            ]
          }
        ]
      },
      {
        title: 'Sweeteners',
        content: [
          {
            heading: 'Sweeteners & Bulking Agents',
            subheading: 'Balancing Sweetness, Texture, and Shelf Life',
            description: 'Beyond sweetness, these carbohydrates control water activity and crystallization.',
            features: [
              'Liquid Glucose: Prevents crystallization in candies, retains moisture.',
              'Dextrose Monohydrate: Fermentation fuel for bakery, cooling effect.',
              'Maltodextrin: Fat mimetic and carrier for flavors (DE < 20).',
              'Sorbitol: Sugar-free polyol for diabetic products and moisture retention.'
            ]
          }
        ]
      },
      {
        title: 'Additives',
        content: [
          {
            heading: 'Functional Additives',
            subheading: 'Ensuring Safety and Longevity',
            description: 'Our additives ensure your product survives the journey from factory to fork.',
            features: [
              'Kemin-Antioxidants: Prevent oxidation in fried snacks.',
              'Preservatives: Sodium Benzoate and Class II preservatives.',
              'Leavening: Ammonium Bicarbonate and Sodium Bicarbonate.',
              'Texture Modifiers: Xanthan Gum and Food Stabilizers.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Industrial Applications',
      items: [
        { title: 'Bakery', challenge: 'Staling and lack of volume.', solution: 'Maize Starch dilutes gluten for softer cakes; Dextrose fuels yeast.' },
        { title: 'Confectionery', challenge: 'Sugar bloom and graininess.', solution: 'High-DE Liquid Glucose inhibits crystallization; Tapioca Starch adds chewiness.' },
        { title: 'Sauces & Dressings', challenge: 'Water separation (Syneresis).', solution: 'Modified Starches and Xanthan Gum create robust emulsions.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Maize Starch', 'Tapioca Starch', 'Liquid Glucose'],
      rows: [
        ['Appearance', 'Fine White Powder', 'Fine White Powder', 'Clear Viscous Liquid'],
        ['Moisture', 'Max 12%', 'Max 13%', 'Max 20%'],
        ['pH', '4.5 - 7.0', '5.0 - 7.0', '4.5 - 5.5'],
        ['Protein', '< 0.3%', '< 0.1%', 'Nil']
      ]
    },
    usps: [
      { title: 'Farm-to-Factory', description: 'Traceability from Tamil Nadu farmers.', icon: 'Leaf' },
      { title: 'Integrated Mfg', description: 'Zero cross-contamination facility.', icon: 'Factory' },
      { title: 'Regulatory', description: 'FSSAI, Halal, Kosher, GMP certified.', icon: 'ShieldCheck' },
      { title: 'JIT Delivery', description: 'Warehouses in Salem & Coimbatore.', icon: 'Truck' }
    ],
    faqs: [
      { question: 'Is your Maize Starch gluten-free?', answer: 'Yes, it is naturally gluten-free and produced in a safe facility.' },
      { question: 'Difference between Dextrose Mono & Anhydrous?', answer: 'Monohydrate has ~9% water; Anhydrous is 99.5% pure glucose.' },
      { question: 'Do you offer bulk packaging?', answer: 'Yes, 25kg, 50kg, and 850kg Jumbo bags available.' }
    ]
  },
  // 2. Paper Products
  {
    id: 'paper',
    shortTitle: 'Paper Products',
    slug: 'paper-industrial-solutions',
    hero: {
      title: 'Precision Paper Engineering',
      subtitle: 'Optimizing Mill Efficiency from Pulper to Reel.',
      description: 'Creativity Chemical Solution delivers modified starches, sizing chemicals, and process aids designed to combat rising energy costs and raw material volatility.',
      image: '/images/category-paper.webp',
      primaryCta: 'Schedule Mill Trial',
      secondaryCta: 'View Specs'
    },
    tabs: [
      {
        title: 'Wet End',
        content: [
          {
            heading: 'Wet End Additives',
            subheading: 'Building Strength at the Source',
            description: 'Optimizing fiber-to-fiber bonding for higher recycling rates.',
            features: [
              'Native Starch: Improves Burst Factor (BF) and stiffness.',
              'Cationic Starch: Acts as a retention aid for fillers and fines.',
              'Spray Starch: Improves ply-bonding in multi-layer boards.'
            ]
          }
        ]
      },
      {
        title: 'Surface Sizing',
        content: [
          {
            heading: 'Surface Sizing & Coating',
            subheading: 'Perfecting Printability',
            description: 'Ensuring the paper is ready for ink, coating, and converting.',
            features: [
              'Oxidized Starch: Forms a tough film to prevent ink feathering.',
              'Sizing Chemicals: Controls water absorption (Cobb value).',
              'Optical Brighteners (OBA): Increases whiteness and brightness.'
            ]
          }
        ]
      },
      {
        title: 'Process Aids',
        content: [
          {
            heading: 'Pulping & Water Treatment',
            subheading: 'Maintaining Machine Runnability',
            description: 'Chemicals to keep water loops clean and efficient.',
            features: [
              'Biocides: Slime control to prevent sheet breaks.',
              'Defoamers: Eliminates foam in the headbox.',
              'Coagulants: Clarifies raw water and effluent.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Mill Applications',
      items: [
        { title: 'Kraft Paper', challenge: 'Low Burst Factor with recycled pulp.', solution: 'Native Tapioca Starch reinforces internal fiber network.' },
        { title: 'Writing Paper', challenge: 'Ink feathering.', solution: 'Oxidized Starch creates a sealed, hydrophobic surface.' },
        { title: 'Duplex Board', challenge: 'Ply delamination.', solution: 'Spray Starch bonds layers effectively.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Native Tapioca', 'Oxidized Starch', 'Cationic Starch'],
      rows: [
        ['Appearance', 'White Powder', 'White Powder', 'White Powder'],
        ['Viscosity', 'High', 'Low/Medium', 'Medium'],
        ['pH', '5.0 - 7.0', '5.0 - 7.0', '5.0 - 7.0'],
        ['Application', 'Wet End', 'Size Press', 'Wet End']
      ]
    },
    usps: [
      { title: 'Cost Reduction', description: 'Higher retention lowers pulp costs.', icon: 'TrendingDown' },
      { title: 'Total Management', description: 'From Pulper to ETP supply.', icon: 'Briefcase' },
      { title: 'Site Support', description: 'Technologists optimize dosage per ton.', icon: 'Users' },
      { title: 'Sustainability', description: 'Lower COD/BOD load.', icon: 'Globe' }
    ],
    faqs: [
      { question: 'Oxidized vs Native Starch?', answer: 'Oxidized has lower viscosity for surface penetration; Native is for internal strength.' },
      { question: 'Shelf life of Bleaching Powder?', answer: 'Reactive agent; use within 3-4 months.' }
    ]
  },
  // 3. Packaging Products
  {
    id: 'packaging',
    shortTitle: 'Packaging Products',
    slug: 'sustainable-packaging-solutions',
    hero: {
      title: 'The Future of Packaging',
      subtitle: 'Stronger, Greener, and Plastic-Free.',
      description: 'Complete corrugation and packaging solutions, from Corrugation Gums to Biodegradable Films. Increasing compression strength and ensuring eco-compliance.',
      image: '/images/category-packaging.webp',
      primaryCta: 'Get Corrugation Quote',
      secondaryCta: 'View Consumables'
    },
    tabs: [
      {
        title: 'Adhesives',
        content: [
          {
            heading: 'Corrugation & Pasting Gums',
            subheading: 'The Backbone of Safe Shipping',
            description: 'Engineered to maximize Box Compression Test (BCT) values.',
            features: [
              'Auto Plant Gum: High-shear stable, "Green Bond" strength.',
              'Manual Pasting Gum: Cold-water soluble, long open time.',
              'Flap Pasting Adhesive: Fiber-tear bond strength.'
            ]
          }
        ]
      },
      {
        title: 'Specialty',
        content: [
          {
            heading: 'Coatings & Inks',
            subheading: 'Finishing Performance',
            description: 'Functional performance beyond bonding.',
            features: [
              'Lamination Adhesives: Water-based, toluene-free.',
              'Paper Bag Adhesive: Rapid setting for automation.',
              'Flexo Inks: High opacity, low VOC for branding.'
            ]
          }
        ]
      },
      {
        title: 'Biopolymers',
        content: [
          {
            heading: 'Sustainable Films',
            subheading: 'The Green Revolution',
            description: 'Meeting plastic-free demands.',
            features: [
              'Biopolymer Starch: For compostable films (ASTM D6400).',
              'Rigidity Enhancer: For biodegradable cutlery.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Packaging Solutions',
      items: [
        { title: 'E-Commerce', challenge: 'Box crushing during transit.', solution: 'High-CS Corrugation Gum reinforces flute structure.' },
        { title: 'Food/Pharma', challenge: 'Odor migration.', solution: 'Odorless water-based adhesives ensure safety.' },
        { title: 'Export', challenge: 'Humidity weakening boxes.', solution: 'Moisture-resistant Pasting Powder creates hydrophobic barrier.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Corrugation Gum (Auto)', 'Pasting Gum (Cold)', 'Flap Paste'],
      rows: [
        ['Solids', '20-28%', '15-25%', '45-55%'],
        ['Viscosity', '25-45 sec', '30-60 sec', '2000-4000 cPs'],
        ['Setting', 'Instant', '2-5 min', '10-30 sec'],
        ['pH', '10-12', '9-11', '4-6']
      ]
    },
    usps: [
      { title: 'High Mileage', description: 'More board sq. meters per kg.', icon: 'Maximize' },
      { title: 'Total Ecosystem', description: 'Glue, Wire, Strap, Inks - One invoice.', icon: 'Package' },
      { title: 'Warp Control', description: 'Formulations that dry flat.', icon: 'Layers' },
      { title: 'Sustainability', description: 'Water-based and compostable options.', icon: 'Recycle' }
    ],
    faqs: [
      { question: 'Hot vs Cold Gum?', answer: 'Hot is for steam corrugators (instant); Cold is for manual pasting.' },
      { question: 'Food Safe?', answer: 'Yes, non-toxic and compliant for indirect food contact.' }
    ]
  },
  // 4. Bio Polymers
  {
    id: 'biopolymers',
    shortTitle: 'Bio Polymers',
    slug: 'bio-polymers',
    hero: {
      title: 'The Future is Bio-Based',
      subtitle: 'High-Performance Sustainable Polymers.',
      description: 'Bridging the gap between environmental responsibility and industrial performance. Our TPS and Bio-Polymer Compounds rival traditional plastics.',
      image: '/images/category-biopolymers.webp',
      primaryCta: 'Request Pilot Kit',
      secondaryCta: 'Degradation Reports'
    },
    tabs: [
      {
        title: 'Resins',
        content: [
          {
            heading: 'Bio-Based Starch Resins',
            subheading: 'Foundation of Compostable Plastics',
            description: 'Modifying natural starches to behave like thermoplastics.',
            features: [
              'Tapioca (Flexible): For films/bags. High elongation, oxygen barrier.',
              'Maize (Rigid): For cutlery/trays. High heat stability, matches LDPE.'
            ]
          }
        ]
      },
      {
        title: 'Modifiers',
        content: [
          {
            heading: 'Process Aids',
            subheading: 'Enhancing Manufacturability',
            description: 'Ensuring smooth machine operation.',
            features: [
              'White Dextrin: Flow modifier to reduce cycle time.',
              'Carboxymethyl Starch (CMS): Compatibilizer for PBAT/PLA blends.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Bioplastic Applications',
      items: [
        { title: 'Flexible Packaging', challenge: 'Strength loss in humidity.', solution: 'Hydrophobically modified Tapioca Starch retains 85% strength.' },
        { title: 'Rigid Cutlery', challenge: 'Brittleness.', solution: 'Maize Starch blend mimics LDPE strength with heat resistance.' },
        { title: '3D Printing', challenge: 'Warping.', solution: 'Refined starch compounds provide dimensional stability.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Bio-Tapioca Starch', 'Bio-Maize Starch', 'LDPE (Ref)'],
      rows: [
        ['Tensile Strength', '20-30 MPa', '25-35 MPa', '10-20 MPa'],
        ['Elongation', '> 300%', '100-200%', '> 400%'],
        ['Biodegradation', '30-90 Days', '60-120 Days', '> 400 Years'],
        ['Processing Temp', '120-160°C', '130-170°C', '180-220°C']
      ]
    },
    usps: [
      { title: 'Tunable Degradation', description: '30 to 120 day breakdown options.', icon: 'Clock' },
      { title: 'Cost Cutting', description: '20% cheaper than imported biopolymers.', icon: 'DollarSign' },
      { title: 'Seamless Integration', description: 'Works on existing LDPE extruders.', icon: 'Settings' },
      { title: 'Carbon Footprint', description: 'Up to 60% reduction.', icon: 'Leaf' }
    ],
    faqs: [
      { question: 'Need special machinery?', answer: 'No, works on standard extruders.' },
      { question: 'Food safe?', answer: 'Yes, made from food-grade starch sources.' }
    ]
  },
  // 5. Animal Nutrition
  {
    id: 'animal',
    shortTitle: 'Animal Nutrition',
    slug: 'animal-nutrition',
    hero: {
      title: 'Optimize Herd Health',
      subtitle: 'Science-Backed Nutritional Solutions.',
      description: 'High-digestibility fibers, concentrated proteins, and feed stabilizers for Poultry, Cattle, and Aqua feed. Improving FCR and Yield.',
      image: '/images/category-animal-nutrition.webp',
      primaryCta: 'Get Feed Advice',
      secondaryCta: 'Nutritional Profiles'
    },
    tabs: [
      {
        title: 'Nutrients',
        content: [
          {
            heading: 'Protein & Energy',
            subheading: 'Building Blocks of Growth',
            description: 'Concentrated sources for ration balancing.',
            features: [
              'Maize Gluten: High protein & xanthophylls for golden yolks.',
              'Tapioca Residue: Cost-effective energy, promotes rumen health.'
            ]
          }
        ]
      },
      {
        title: 'Stabilizers',
        content: [
          {
            heading: 'Stabilizers & Gut Health',
            subheading: 'Protection & Immunity',
            description: 'Protecting nutrient value and supporting microbiome.',
            features: [
              'Maize Fiber: Prebiotic support for gut motility.',
              'Antioxidant Liquid: Prevents fat oxidation and rancidity.',
              'Toxin Binders: Prevents mycotoxicosis.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Feed Applications',
      items: [
        { title: 'Dairy Cattle', challenge: 'Negative Energy Balance.', solution: 'Tapioca residue provides sustained energy; Gluten provides bypass protein.' },
        { title: 'Poultry', challenge: 'High FCR.', solution: 'Maize Gluten + Antioxidants ensure efficient conversion.' },
        { title: 'Aqua Feed', challenge: 'Water stability.', solution: 'Fine-mesh gluten acts as binder and protein source.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Maize Gluten', 'Tapioca Residue', 'Maize Fiber'],
      rows: [
        ['Protein', '20-60%', '2-4%', '8-10%'],
        ['Starch', '15-20%', '50-60%', '15-20%'],
        ['Fiber', '< 3%', '10-15%', '8-10%'],
        ['Application', 'Protein Source', 'Energy Source', 'Gut Health']
      ]
    },
    usps: [
      { title: 'Non-GMO', description: 'Export-ready options available.', icon: 'Globe' },
      { title: 'Freshness', description: 'Processed and packed immediately.', icon: 'Zap' },
      { title: 'Lab Tested', description: 'Aflatoxin free guarantee.', icon: 'Activity' },
      { title: 'Cost Optimization', description: 'Replace expensive soybean meal.', icon: 'TrendingUp' }
    ],
    faqs: [
      { question: 'Replace Soybean Meal?', answer: 'Partial replacement to reduce cost and add energy.' },
      { question: 'Safe for pregnant cows?', answer: 'Yes, excellent energy source (introduce gradually).' }
    ]
  },
  // 6. Industrial Chemicals
  {
    id: 'industrial',
    shortTitle: 'Industrial Chemicals',
    slug: 'industrial-chemicals',
    hero: {
      title: 'Essential Industrial Chemistry',
      subtitle: 'Acids, Alkalis, and Specialty Enzymes.',
      description: 'Reliable wholesaler of high-purity industrial inputs. From Textile processing to ETP chemicals, we ensure your supply chain never runs dry.',
      image: '/images/category-industrial.webp',
      primaryCta: 'Get Bulk Quote',
      secondaryCta: 'View Catalog'
    },
    tabs: [
      {
        title: 'Commodities',
        content: [
          {
            heading: 'Acids & Alkalis',
            subheading: 'Primary Reactants',
            description: 'Fundamental pH regulators.',
            features: [
              'Hydrochloric Acid (33%): Pickling and ETP pH control.',
              'Caustic Soda: Mercerization and pulping.',
              'Calcium Hydroxide: Water softening and leather liming.'
            ]
          }
        ]
      },
      {
        title: 'Oxidizers',
        content: [
          {
            heading: 'Bleaching & Disinfectants',
            subheading: 'Sanitization',
            description: 'Powerful oxidizing agents.',
            features: [
              'Hydrogen Peroxide: Eco-friendly bleaching.',
              'Potassium Permanganate: Water treatment and denim distress.',
              'Formaldehyde: Disinfectant and resin manufacture.'
            ]
          }
        ]
      },
      {
        title: 'Enzymes',
        content: [
          {
            heading: 'Industrial Enzymes',
            subheading: 'Green Chemistry',
            description: 'Bio-catalysts for sustainable processing.',
            features: [
              'Bio-Polishing: Removes fuzz from cotton.',
              'Amylase: Safe desizing without fiber damage.',
              'Catalase: Peroxide killer.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Industrial Uses',
      items: [
        { title: 'Denim Wash', challenge: 'Distressed look.', solution: 'Permanganate spray + Cellulase enzymes.' },
        { title: 'ETP', challenge: 'High pH/COD.', solution: 'HCL neutralizes pH; Coagulants precipitate metals.' },
        { title: 'Hatcheries', challenge: 'Sterile environment.', solution: 'Formaldehyde fumigation.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'HCL', 'H2O2', 'Calcium Chloride'],
      rows: [
        ['Conc', '30-33%', '50%', '77% / 94%'],
        ['Appearance', 'Clear/Yellow', 'Clear', 'White Flakes'],
        ['Packing', 'Carboys/Tanker', 'Carboys', 'Bags']
      ]
    },
    usps: [
      { title: 'Bulk Supply', description: 'Tanker load capabilities.', icon: 'Truck' },
      { title: 'Safety First', description: 'Strict handling protocols.', icon: 'ShieldAlert' },
      { title: 'Green Options', description: 'Enzymatic alternatives available.', icon: 'Leaf' },
      { title: 'Local Stock', description: 'Immediate dispatch from Salem.', icon: 'MapPin' }
    ],
    faqs: [
      { question: 'Safety for HCL?', answer: 'Corrosive; requires specialized handling.' },
      { question: 'Enzyme benefits?', answer: 'Reduces harsh chemical usage and water pollution.' }
    ]
  },
  // 7. Petroleum
  {
    id: 'petroleum',
    shortTitle: 'Petroleum & Drilling',
    slug: 'petroleum-drilling-solutions',
    hero: {
      title: 'Precision Chemistry for Deep Drilling',
      subtitle: 'Fluid Loss Control & Rheology Modifiers.',
      description: 'API-grade Drilling Starches and Biopolymers that maintain borehole integrity. From shallow onshore to HTHP offshore wells.',
      image: '/images/category-petroleum.webp',
      primaryCta: 'Request Lab Sample',
      secondaryCta: 'View API Specs'
    },
    tabs: [
      {
        title: 'Fluid Loss',
        content: [
          {
            heading: 'Fluid Loss Control',
            subheading: 'Sealing the Formation',
            description: 'Preventing formation damage and stuck pipes.',
            features: [
              'Drilling Starch (API 13A): Non-fermenting, seals boreholes.',
              'HTHP Stabilizer: Stable up to 150°C (300°F).',
              'Shale Stabilization: Inhibits swelling.'
            ]
          }
        ]
      },
      {
        title: 'Rheology',
        content: [
          {
            heading: 'Rheology & Biopolymers',
            subheading: 'Hole Cleaning',
            description: 'Carrying cuttings to surface.',
            features: [
              'Viscosity-Control Blend: Shear-thinning for hydraulics.',
              'Xanthan Blends: Suspension of weighting agents.',
              'LCM: Seals micro-fractures to stop circulation loss.'
            ]
          }
        ]
      }
    ],
    applications: {
      title: 'Drilling Scenarios',
      items: [
        { title: 'Onshore', challenge: 'Cost-effective control.', solution: 'Standard Starch meets API specs economically.' },
        { title: 'Offshore/HTHP', challenge: 'Thermal breakdown.', solution: 'HTHP Starch maintains cake at 150°C.' },
        { title: 'Sensitive Zones', challenge: 'Toxicity regulations.', solution: '100% Biodegradable, OECD 301B compliant.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Drilling Starch', 'HTHP Stabilizer', 'Viscosity Mod'],
      rows: [
        ['API Spec', 'Meets 13A Sec 11', 'Exceeds API', 'Custom'],
        ['Temp Limit', '120°C', '150°C', '120°C'],
        ['Biodegradable', 'Yes', 'Yes', 'Yes']
      ]
    },
    usps: [
      { title: 'API Compliant', description: 'Consistent rig-floor performance.', icon: 'CheckCircle' },
      { title: 'Bactericide', description: 'Treated to prevent fermentation.', icon: 'Shield' },
      { title: 'Salt Compatible', description: 'Works in saturated brine.', icon: 'Droplet' },
      { title: 'Logistics', description: 'Rapid port delivery (Chennai/Cochin).', icon: 'Truck' }
    ],
    faqs: [
      { question: 'Compatible with brine?', answer: 'Yes, cross-linked to resist calcium sensitivity.' },
      { question: 'Shelf Life?', answer: '24 months in dry storage.' }
    ]
  },
  // 8. Textile Products
  {
    id: 'textile',
    shortTitle: 'Textile Products',
    slug: 'textile-sizing-solutions',
    hero: {
      title: 'Weaving Excellence',
      subtitle: 'Advanced Sizing & Finishing Solutions.',
      description: 'From Tirupur to the world, our sizing starches and finishing agents minimize yarn breakage and maximize loom efficiency.',
      image: '/images/category-textile.webp',
      primaryCta: 'Request Sizing Trial',
      secondaryCta: 'Download TDS'
    },
    tabs: [
      {
        title: 'Sizing',
        content: [
          {
            heading: 'Warp Sizing Solutions',
            subheading: 'Protecting Yarn, Boosting Weavability',
            description: 'Our starches form a tough, flexible film around the yarn.',
            features: [
              'Thin Boiling Starch: Low viscosity for deep penetration.',
              'Textile Grade Native Starch: Cost-effective for coarse counts.',
              'PVA Blends: For synthetic (Poly/Cotton) adhesion.'
            ]
          }
        ]
      },
      {
        title: 'Finishing',
        content: [
          {
            heading: 'Finishing & Stiffening',
            subheading: 'Defining Hand-Feel',
            description: 'From crisp shirt collars to soft sarees.',
            features: [
              'Fabric Stiffeners: Provide body and stiffness.',
              'White Dextrin: Crisp finish for cotton and rayon.',
              'Laundry Starch: Restores finish in industrial laundry.'
            ]
          }
        ]
      },
      {
        title: 'Printing',
        content: [
          {
            heading: 'Textile Printing',
            subheading: 'Vibrant Colors, Sharp Definition',
            description: 'Carriers that hold dye in place.',
            features: [
              'Printing Thickeners: White Dextrin for sharp lines.',
              'Xanthan Gum: High viscosity for reactive dyes.',
              'Water-Based Inks: Eco-friendly, soft-hand feel.'
            ]
          }
        ]
      },
    ],
    applications: {
      title: 'Textile Scenarios',
      items: [
        { title: 'Air Jet Looms', challenge: 'High abrasion causes breakage.', solution: 'Thin Boiling Starch penetrates bundle to bond fibers internally.' },
        { title: 'Denim Mfg', challenge: 'Heavy yarns need wash-out sizing.', solution: 'Maize Starch + PVA blend ensures coating and easy desizing.' },
        { title: 'Printing', challenge: 'Color bleeding.', solution: 'White Dextrin thickeners provide sharp definition.' }
      ]
    },
    techSpecs: {
      columns: ['Parameter', 'Thin Boiling Starch', 'Native Maize', 'White Dextrin'],
      rows: [
        ['Fluidity', '40-90 (Custom)', 'Low', 'High'],
        ['Solubility', 'Hot Water', 'Cooking Req', 'Warm Soluble'],
        ['Film Strength', 'High', 'Medium', 'Medium'],
        ['Application', 'Warp Sizing', 'Finishing', 'Printing']
      ]
    },
    usps: [
      { title: 'Local Expertise', description: 'Built for Coimbatore/Tirupur ecosystems.', icon: 'MapPin' },
      { title: 'Breakage Reduction', description: 'Proven to reduce breaks by 30%.', icon: 'Scissors' },
      { title: 'Eco-Friendly', description: 'Biodegradable and low-salt options.', icon: 'Leaf' },
      { title: 'Custom Viscosity', description: 'Tailored fluidity for yarn counts.', icon: 'Settings' }
    ],
    faqs: [
      { question: 'Advantage of Thin Boiling Starch?', answer: 'Lower viscosity allows core penetration, not just surface coating.' },
      { question: 'Compatible with Polyester?', answer: 'Yes, when blended with our PVA adhesives.' },
      { question: 'Desizing?', answer: 'Enzymatic or oxidative desizing washes it out completely.' }
    ]
  }
];

export function getProductBySlug(slug: string): ProductData | undefined {
  return products.find(product => product.slug === slug);
}

export function getAllProductSlugs(): string[] {
  return products.map(product => product.slug);
}