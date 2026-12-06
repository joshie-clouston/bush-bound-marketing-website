import type { EduPage } from './types';

/**
 * Part pages: 12v fridge, portable solar, solar blanket, Anderson plug, battery isolator switch.
 * Follows docs/superpowers/specs/2026-12-04-12v-education-pages-brief.md. No invented specs,
 * ratings, run times, prices or test results.
 */
export const pages: EduPage[] = [
  {
    slug: '12v-fridge',
    group: 'Fridges',
    navLabel: '12v fridges',
    summary: "How 12v fridges work, which type suits your vehicle, and what it takes to run one properly off a dual battery system.",
    title: '12v Fridge Guide: Car, Camping and 4WD Fridges | Bush Bound',
    description:
      'A 12v fridge is the heart of most touring setups. Car vs camping vs 4WD fridges, drawer vs upright vs chest, and how to run one on a dual battery system.',
    h1: '12v fridges for cars, camping and 4WD',
    intro: [
      "A 12v fridge is usually the first thing people want to run off a dual battery system, and the thing that matters most when it stops working. Warm food and flat batteries end a trip fast. This guide covers what a 12v fridge actually is, the different types, how much power one uses, and what your battery and charging need to look like to keep it running day after day.",
      "We design and install dual battery systems and fridge fit outs at our Gold Coast workshop, so we see what works on the road and what doesn't. The short version: the fridge and the power system have to be planned together.",
    ],
    sections: [
      {
        heading: 'What is a 12v fridge?',
        paragraphs: [
          "A 12v fridge runs straight off your vehicle's 12 volt DC power instead of a household powerpoint. The touring fridges you see in 4WDs, vans and camper trailers use a compressor, the same basic technology as the fridge at home, so they can hold a set temperature in the heat and many can run as a freezer. That's why you'll see them sold as a fridge freezer 12v unit or a 12v freezer as well as a fridge.",
          "Many also have a 240 volt option for pre-cooling at home or running on a powered site. Check what the model you're looking at supports.",
          "A compressor fridge doesn't run flat out all the time. It cycles on and off to hold temperature, so how much power it uses over a day comes down to how hard it has to work.",
        ],
      },
      {
        heading: 'Car fridge vs camping fridge vs 4WD fridge',
        paragraphs: ['People search all three, and they overlap a lot. The real difference is what the fridge is built to cope with.'],
        bullets: [
          "Car fridge: a broad term. It covers proper compressor fridges, but also small plug-in coolers and mini fridges for the back seat. Many of the cheap ones are thermoelectric coolers that can only cool to a certain point below the outside temperature, so they struggle on a hot Queensland day.",
          "Camping fridge: usually a portable compressor fridge you can lift out and run at camp. Great for weekends, but it still needs a secure spot and a decent power supply while you drive.",
          "4WD fridge: a fridge mounted to handle corrugations, dust and heat, typically secured on a slide, in a drawer system or in a canopy, and wired permanently into a dual battery system.",
        ],
      },
      {
        heading: 'Drawer vs upright vs chest: which 12v fridge type suits you?',
        paragraphs: ["The shape of the fridge decides how you live with it every day, so choose it around your vehicle and how you travel."],
        bullets: [
          "Chest fridge: the classic top-opening portable. Simple and versatile, but you're lifting a lid and digging down to find things, and it needs headroom above it.",
          "Upright fridge: a 12v upright fridge opens from the front like the fridge at home, so you can see and grab what you need. They suit canopies, troopies and vans where you've got height to work with.",
          "Drawer fridge: a drawer fridge 12v unit slides out like a drawer, so it fits into a drawer system or under a bench and you get into it from above without unloading anything.",
        ],
      },
      {
        heading: 'Drawer fridges and 4WD drawer systems',
        paragraphs: [
          "If you've got, or are planning, a drawer system in the back of your 4WD, a drawer fridge can sit right alongside it in a matching cabinet. Everything stays at the same height, nothing has to be lifted out, and the fridge is secured as part of the fit out rather than strapped down on its own.",
          "Every DIY drawer kit and fridge cabinet we design is built around Bushman fridges, so the fridge, the cabinetry and the wiring are planned together. Have a look at our 4WD drawers page for how that works, or the Bushman drawer fridge page for more on the fridges themselves.",
          "Whatever you choose, give the fridge room to breathe. A compressor needs airflow to get rid of heat, and a fridge boxed into a tight space with no ventilation works harder and uses more power.",
        ],
      },
      {
        heading: 'How much power does a 12v fridge use?',
        paragraphs: ["There's no honest single number. How much power a 12v fridge uses each day depends on:"],
        bullets: [
          'The fridge itself: its size, insulation and compressor efficiency',
          'The temperature outside the fridge and inside the vehicle',
          'How cold you set it, and whether part of it is running as a freezer',
          "How often the lid or door is opened, and how much warm food and drink goes in",
          'Ventilation around the compressor',
          "The voltage at the fridge: undersized cable drops voltage and can trigger the fridge's low battery cut-out early",
        ],
      },
      {
        heading: 'What size battery and solar do you need to run a 12v fridge?',
        paragraphs: [
          "The trap is buying the fridge first and working out the power later. A great fridge on an undersized battery, thin cable or no solar will still let you down. Buy once, cry once: plan the fridge, battery, charging and wiring as one system, have it installed and tested properly, and it'll just work.",
          "The manufacturer's figures are a starting point, but a hot day with the door opening all afternoon is a different story. When we design a system we start from what you actually run and how you travel, not a brochure figure. Your battery has to carry the fridge overnight and through any days you're parked up, and your charging has to put back at least what the fridge and everything else uses. That means sizing three things together:",
        ],
        bullets: [
          "House battery capacity: most touring setups now use a LiFePO4 (lithium iron phosphate) house battery, because it holds its voltage well under load and you can use more of its rated capacity than an AGM. Our 100ah lithium battery page covers sizing.",
          'Charging while driving: a DC-DC charger tops up the house battery from the alternator.',
          'Charging while parked: solar, either a fixed roof panel or a portable solar panel or blanket, keeps you going when you stay put.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I run a 12v fridge off my starter battery?',
        a: "You can, but it's a risk. A fridge running overnight can drain the starter battery to the point the vehicle won't start, especially in the heat. Many fridges have a low battery cut-out to help, but the proper fix is a separate house battery in a dual battery system: the fridge runs off the house battery and your starter battery is kept for starting.",
      },
      {
        q: 'What is the best 12v fridge?',
        a: "People compare plenty of brands, and there are good fridges out there. The best 12v fridge for you is the type that fits your space, holds enough for how long you're away and runs reliably on your power system. We build our drawer kits and fridge cabinets around Bushman fridges.",
      },
      {
        q: 'How long will a 12v fridge run on a battery?',
        a: "It depends on the fridge, the battery, the weather and how you use it, so any single figure would be a guess. We size the battery and charging around your fridge and how you travel, so it keeps running between drives and solar top-ups.",
      },
      {
        q: 'Do you install 12v fridges?',
        a: "We design and install the whole setup: the dual battery system that powers the fridge, the wiring, and the drawer systems and fridge cabinets built around Bushman fridges. Every system is tested before it goes home with you.",
      },
    ],
    pick: {
      brand: 'bushman',
      heading: 'Our pick: Bushman fridges',
      text: "Every DIY drawer kit and fridge cabinet we design is built around Bushman fridges, and their front-opening uprights let you grab what you need like the fridge at home. They're also backed by a 7-year manufacturer warranty.",
    },
    related: [
      'lifepo4-battery',
      '100ah-lithium-battery',
      'portable-solar-panel',
      'bushman-fridge',
      'bushman-upright-fridge',
      'bushman-drawer-fridge',
      '/4wd-drawers',
    ],
    external: { label: 'bushman.com.au', href: 'https://bushman.com.au/' },
  },
  {
    slug: 'portable-solar-panel',
    group: 'Solar',
    navLabel: 'Portable solar panels',
    summary: 'How to choose and connect a portable solar panel so it actually charges your house battery at camp.',
    title: 'Portable Solar Panels for Camping and 4WD | Bush Bound',
    description:
      'Choosing a portable solar panel for camping or 4WD? Learn sizing, folding vs rigid, why MPPT regulators matter and how solar charges a LiFePO4 house battery.',
    h1: 'Portable solar panels for camping and 4WD',
    intro: [
      "A portable solar panel lets you park in the shade and put the panel in the sun, which is exactly what you want at camp. Paired with a good solar regulator and a LiFePO4 house battery, it keeps your fridge and lights running when you stay put for a few days instead of driving every day.",
      "This guide covers sizing, folding vs rigid panels, what an MPPT regulator does, and how portable solar fits alongside a DC-DC charger in a dual battery system. Our job is the system behind the panel: the regulator, wiring, fusing and battery that turn sunlight into reliable charging, installed and tested as one.",
    ],
    sections: [
      {
        heading: 'What size portable solar panel do you need?',
        paragraphs: [
          "Whether you call it a 4WD solar panel or camping solar panels, start with how much power you use in a day, not the number printed on the panel. Your fridge is usually the biggest steady load, then lights, phone and laptop charging, pumps, a diesel heater and anything running through an inverter. Then think about:",
        ],
        bullets: [
          'How many days you want to stay parked without driving',
          "When and where you travel: winter sun and cloudy coastal days give you less than a clear summer day out west",
          'How much battery capacity you have to carry you through the night and a poor day',
          'What other charging you have, like a DC-DC charger while driving or a fixed roof panel',
        ],
      },
      {
        heading: 'Real output vs the number on the panel',
        paragraphs: [
          "A panel's rated wattage is measured under ideal test conditions. Heat, the angle to the sun, dust, cloud and shade all cut what you get in the real world, and even partial shade across a panel can drop its output a lot. Build in some headroom.",
          "Undersize the solar and the battery drains a little more each day until you're packing up early. That's the false economy we try to steer people away from: buy once, cry once.",
        ],
      },
      {
        heading: 'Folding solar panel vs rigid panel',
        paragraphs: [
          "There are three ways to carry solar on a touring vehicle, and plenty of setups combine a fixed roof panel with a portable one: the roof panel ticks away all the time, and the portable panel does the heavy lifting at camp. Whatever you choose, build quality counts. Thin leads, flimsy hinges and poor connectors are a common reason solar underdelivers.",
        ],
        bullets: [
          'Folding solar panel: two or more panels hinged together in a frame with legs, so you can aim it at the sun and move it as the shade shifts. Easy to set up, but bulky and heavy to store.',
          'Solar blanket: a lighter, flexible option that folds up small. Handy where storage is tight. See our solar blanket page.',
          "Fixed roof panel: mounted on the roof rack or canopy and always connected, so it charges while you drive and whenever you're parked in the sun. You can't aim it, and it does little when you park in the shade.",
        ],
      },
      {
        heading: 'What is a solar regulator, and why MPPT?',
        paragraphs: [
          "A solar regulator, also called a solar charge controller, sits between the panel and the battery. It controls the charge going in so the battery is charged properly and not overcharged. There are two main types:",
        ],
        bullets: [
          "PWM: a simpler regulator that effectively connects the panel to the battery and switches it on and off. It pulls the panel down to battery voltage, so some of the panel's potential output is lost.",
          "MPPT (maximum power point tracking): constantly finds the point where the panel produces the most power, then converts it to suit the battery. It generally gets more energy out of the same panel, particularly when the panel's voltage is well above the battery's.",
        ],
      },
      {
        heading: 'How portable solar charges a LiFePO4 house battery',
        paragraphs: [
          "A LiFePO4 (lithium iron phosphate) battery needs charging at the right voltages for its chemistry. A quality MPPT lets you select or set a lithium charge profile, so the battery is charged fully without being pushed past where it should be. A regulator set up for a different battery type can undercharge or overcharge it, which shortens its life and wastes the money you spent on a premium battery.",
          'Two practical points catch a lot of people out:',
        ],
        bullets: [
          "Built-in regulators: many portable panels come with a regulator fitted to the back. If your vehicle already has an MPPT, you generally don't want two regulators in a row, so check how the panel is wired and whether its regulator can be bypassed.",
          'Cables and connectors: long, thin extension leads lose energy as voltage drop and heat. The connector, often an Anderson plug, has to suit the current too.',
        ],
      },
      {
        heading: 'How portable solar works with a DC-DC charger',
        paragraphs: [
          "In a dual battery system the DC-DC charger and the solar regulator do different jobs. The DC-DC charger charges the house battery from the alternator while you drive. The solar regulator charges it from the sun when you're parked, and on the move too if you have a roof panel.",
          "The two have to be designed to work together: correct fusing, cable sized for the current and the length of the run, and the right charge settings on both units. A portable panel then typically plugs into a solar input on the vehicle that feeds the MPPT, so setting up at camp is unfold, aim and plug in.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I plug a portable solar panel straight into my battery?',
        a: "Not without a regulator, which stops the battery being overcharged. Some panels have one built in, others rely on one in the vehicle. In a designed system, the panel plugs into the vehicle and the MPPT regulator handles the charging.",
      },
      {
        q: 'Is an MPPT regulator worth it over PWM?',
        a: 'For a touring system, yes. MPPT generally harvests more energy from the same panel and gives you proper control of the charge profile, which matters with a LiFePO4 battery.',
      },
      {
        q: 'Will a portable solar panel charge my battery while I drive?',
        a: "Not usually, because it's packed away. That's the DC-DC charger's job. A fixed roof panel can charge while you drive, and the portable panel takes over at camp.",
      },
      {
        q: 'Can you add portable solar to my existing dual battery system?',
        a: "Often, yes, but it depends on what's already fitted. We check the existing battery, charging and wiring first, then design the solar input to suit. Get in touch with details of your setup.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron MPPT solar controllers',
      text: "We use Victron MPPT solar controllers in our dual battery systems. You can monitor and adjust them from your phone over Bluetooth, and they're backed by a 5-year manufacturer warranty.",
    },
    related: ['solar-blanket', 'victron-mppt', 'lifepo4-battery', '12v-fridge'],
    external: { label: 'victronenergy.com', href: 'https://www.victronenergy.com/' },
  },
  {
    slug: 'solar-blanket',
    group: 'Solar',
    navLabel: 'Solar blankets',
    summary: 'What a folding solar blanket is, how it compares with a folding panel, and how to connect one to your house battery.',
    title: 'Folding Solar Blanket Guide for Camping and 4WD | Bush Bound',
    description:
      'A folding solar blanket for camping and 4WD, not a pool cover. Learn wattage, how to connect one with Anderson plugs, and charging LiFePO4 through an MPPT.',
    h1: 'Portable solar blankets for camping and 4WD',
    intro: [
      "This page is about the folding solar blanket you take camping or touring in your 4WD: a portable solar blanket that unfolds to charge your 12v house battery. It's not about swimming pool covers, which also get called solar blankets. If you want to keep the fridge running at camp without carrying a bulky panel, read on.",
      "We cover what a solar blanket for camping is, how it differs from a folding solar panel, how to think about wattage, how to connect one (including Anderson plugs), and how it charges a LiFePO4 battery through an MPPT.",
    ],
    sections: [
      {
        heading: 'What is a solar blanket for camping and 4WD?',
        paragraphs: [
          "A solar blanket is a set of solar cells on a flexible fabric backing that folds down like a map. Unfolded, you lay it out, hang it off the roof rack or bullbar, or prop it against the vehicle facing the sun. Folded, it packs into a bag small enough to slide behind a seat or into a drawer.",
          "Like any portable solar, the big win is that you can park in the shade and still put the blanket in the sun. A 12v solar blanket does the same job as a portable panel: it feeds a regulator, and the regulator charges your house battery.",
        ],
      },
      {
        heading: 'Folding solar blanket vs folding solar panel',
        paragraphs: [
          "Neither is better for everyone. A blanket suits people short on space, and a folding panel suits people who want something that stands up on its own. Here's how they compare, and our portable solar panel page covers the panel side in more detail.",
        ],
        bullets: [
          'Weight and storage: a blanket is generally lighter and packs much smaller than a framed folding panel. That matters when space and payload are tight.',
          "Setup: a folding panel has legs and stands on its own. A blanket needs somewhere to hang or lie, and you'll want to secure it against the wind.",
          "Durability: a rigid panel's glass and frame protect the cells. A blanket relies on its fabric and coating, so build quality makes a big difference. Weak stitching, thin leads and poor connectors don't last with regular folding.",
          "Heat: solar cells produce less when they're hot. Laying a blanket flat on a hot bonnet or the ground traps heat, so give it some airflow where you can.",
        ],
      },
      {
        heading: 'What wattage solar blanket do you need?',
        paragraphs: [
          "People often search for a 200w or 300w solar blanket, but the right size comes from your power use, not a round number. Work it out from:",
        ],
        bullets: [
          'What you run each day, especially the fridge',
          'How long you stay in one spot between drives',
          'How much sun you realistically get where and when you travel',
          'Your battery capacity and any other charging, like a DC-DC charger or a roof panel',
        ],
      },
      {
        heading: 'Rated watts vs real-world output',
        paragraphs: [
          "The wattage printed on a solar blanket is its rating under ideal test conditions. Real output is lower once heat, angle, cloud and shade come into it, so build in headroom. A blanket that's too small leaves the battery a little lower each day, and a big number on a cheap blanket doesn't help if the cells and leads underdeliver.",
          'When we design a system, we size the solar input and the MPPT together around how you actually travel.',
        ],
      },
      {
        heading: 'How do you connect a solar blanket?',
        paragraphs: [
          'Most solar blankets come with a lead ending in a connector, commonly an Anderson plug. A typical setup looks like this:',
        ],
        bullets: [
          'An extension lead from the blanket to a solar input on the vehicle, often an Anderson plug on the bumper, canopy or drawer system',
          'That input wired, fused and protected back to the solar regulator',
          'The regulator connected to the house battery',
          "If the blanket has its own regulator and your vehicle already has an MPPT, check whether the blanket's regulator can be bypassed. You generally don't want two regulators in a row.",
          'The Anderson plug and extension lead must suit the current, polarity must be consistent, and a long, thin lead wastes energy as voltage drop. Our Anderson plug page covers choosing the right SB size.',
        ],
      },
      {
        heading: 'Will a solar blanket charge a LiFePO4 battery through an MPPT?',
        paragraphs: [
          "Yes, and it's the setup we recommend. A LiFePO4 (lithium iron phosphate) battery needs the right charge voltages for its chemistry, and a quality MPPT regulator lets you set a lithium charge profile so the battery is fully charged without being overcharged.",
          "MPPT stands for maximum power point tracking. It constantly adjusts to pull the most power the blanket can give in the conditions, then converts it to suit the battery. A basic regulator that isn't set up for lithium can leave a premium battery undercharged or shorten its life.",
          'The blanket is only one part. The regulator, wiring, fusing and battery have to work together, and that whole system is what we design, install and test.',
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a camping solar blanket the same as a pool solar blanket?',
        a: 'No. A pool solar blanket is a floating cover that helps warm the water and hold heat in. A camping solar blanket is a folding set of solar cells that produces electricity to charge a 12v battery.',
      },
      {
        q: 'Do I need an MPPT if my solar blanket has a regulator built in?',
        a: "Not always, but a quality MPPT in the vehicle gives you better control of the charge, especially with lithium. If you use the vehicle's MPPT, check whether the blanket's own regulator can be bypassed so you're not running two in a row.",
      },
      {
        q: 'Can I use a solar blanket and a roof panel together?',
        a: "Yes, it's a common setup. The roof panel charges whenever it's in the sun, and the blanket adds more at camp. How they connect depends on the regulators in your system, so it needs to be designed so each input is regulated properly.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron MPPT solar controllers',
      text: "Whatever blanket you use, we put a Victron MPPT solar controller behind it. You can monitor and adjust it from your phone over Bluetooth, and it's backed by a 5-year manufacturer warranty.",
    },
    related: ['portable-solar-panel', 'victron-mppt', 'anderson-plug', 'lifepo4-battery'],
    external: { label: 'victronenergy.com', href: 'https://www.victronenergy.com/' },
  },
  {
    slug: 'anderson-plug',
    group: 'Accessories',
    navLabel: 'Anderson plugs',
    summary: 'What Anderson plugs are, where they fit in a 12V system, and how to choose the right SB size safely.',
    title: 'Anderson Plug Sizes and How to Choose One | Bush Bound',
    description:
      'What an Anderson plug is, when to use one, the SB50, SB120, SB175 and SB350 sizes, and the safety rule: rate the plug above the fuse so the fuse blows first.',
    h1: 'Anderson plugs: when to use them, and how to choose the size',
    intro: [
      "An Anderson plug is the chunky, often grey, two-pin connector you'll see on just about every 4WD, camper trailer and touring setup. It's a quick, solid way to connect and disconnect 12V power: solar panels and blankets, fridges, camper trailers and feeds into a dual battery system.",
      "They're an accessory, but an important one. Anderson plugs come in different sizes with different current ratings, and the plug has to suit the job. Get it wrong and a connector can overheat and catch fire. This guide covers when to use one, the SB sizes, and the one rule you need to understand before you wire one in.",
    ],
    sections: [
      {
        heading: 'What is an Anderson plug?',
        paragraphs: [
          "'Anderson plug' is the everyday name for the SB series of connectors made by Anderson Power Products. A few things make them popular in the 12V world:",
        ],
        bullets: [
          'Genderless design: both halves are identical, so any two matching connectors plug into each other',
          'Colour-coded housings: different colours are keyed so they will not mate, which helps keep different circuits apart',
          'Contacts sized to the cable: the contacts come in different sizes and are crimped onto the cable, so the contact has to match the cable you are using',
          'A firm connection that still pulls apart by hand when you need it to',
        ],
      },
      {
        heading: 'When should you use an Anderson plug in a 12V system?',
        paragraphs: ['Use one anywhere you need to connect and disconnect power regularly and safely. Common examples:'],
        bullets: [
          'Solar inputs, so a portable solar panel or solar blanket plugs into the vehicle',
          'Feeding a camper trailer or caravan from the tow vehicle',
          'Removable fridges and accessories',
          'Connecting a feed such as the alternator charging circuit into a dual battery system, or making part of the system easy to disconnect for servicing',
        ],
      },
      {
        heading: 'Polarity, switching and permanent connections',
        paragraphs: [
          "Because both halves are the same, polarity is up to whoever wires them. Wire every lead and socket the same way and check it before plugging anything in. A reversed lead can damage gear.",
          "Where something never needs to be disconnected, a properly terminated permanent connection is often the better choice. A plug is another joint in the circuit, and every joint is a place where resistance and heat can build up if it isn't done properly.",
          "And an Anderson plug isn't a switch. Pulling it apart under heavy load can arc and damage the contacts over time. If you need to cut power, use a proper isolator (see our battery isolator switch page).",
        ],
      },
      {
        heading: 'Anderson plug sizes: SB50, SB120, SB175 and SB350',
        paragraphs: [
          "People search for a 50 amp Anderson plug or a 175 amp Anderson plug, but the official names are the SB series sizes.",
          "The number in the name isn't the same as every published rating. Anderson publishes different current figures depending on the standard tested to, the cable size and the operating conditions. Before you choose, check the current datasheet at andersonpower.com for the exact connector and contact you're using, and match it to your cable and load. As a rough guide to how each size is typically used:",
        ],
        table: {
          caption: 'Anderson SB connector sizes. Ratings depend on the cable and conditions, so always check the current Anderson datasheet.',
          head: ['SB size', 'Typically used for', 'Note'],
          rows: [
            ['SB50', 'Solar panels and blankets, fridges, camper trailers and lighter accessory connections', 'The size you will see most in 4WD and touring setups'],
            ['SB120', 'Heavier feeds, such as higher current charging circuits', 'Larger housing and contacts to suit heavier cable'],
            ['SB175', 'Heavy loads, such as winches, large inverters and jump-start leads', 'Needs heavy cable and proper crimping'],
            ['SB350', 'Very high current industrial and battery applications', 'Rarely needed in a typical 4WD dual battery system'],
          ],
        },
      },
      {
        heading: 'The rule: the plug must be rated higher than the fuse',
        paragraphs: [
          "This is the bit that matters most. When you connect something like the alternator feed into your dual battery system, the circuit is protected by a fuse or circuit breaker. That fuse is there to blow before anything in the circuit overheats.",
          "So the Anderson plug must be rated higher than the fuse, at a minimum, and suit the cable it's fitted to. The cable needs to be rated above the fuse too. That way, if something goes wrong, the fuse blows first and the plug and cable stay safe.",
          "Get it the other way around, with a plug rated below the fuse, and the plug becomes the weakest link. It can overheat well before the fuse ever blows, melt the housing and start a fire in your vehicle. So understand it, and do it properly:",
        ],
        bullets: [
          'Work out the current the circuit will carry',
          'Choose cable to suit that current and the length of the run',
          'Choose a fuse that protects the cable',
          'Choose an SB size and contact rated above the fuse and suited to the cable',
          'Crimp it with the right tool, then check it',
        ],
      },
      {
        heading: 'Why cable size matters as much as the plug',
        paragraphs: [
          "An Anderson plug is only as good as the cable and crimp behind it. A big connector on thin cable doesn't make the circuit any stronger: the cable still heats up and the voltage still drops. And good cable in a poorly crimped contact creates a hot spot right at the plug.",
          "Cable size depends on the current, the length of the run and how much voltage drop the circuit can tolerate. Long runs, like a feed from the engine bay to the back of the vehicle or out to a camper trailer, need heavier cable than short ones, and the contact inside the Anderson housing has to match that cable.",
          "Ratings are easy to look up: auto electrician resources and forums cover them in detail, and the manufacturer's datasheet is the final word. This is a small part carrying a lot of current, so quality connectors are worth it. Every Bush Bound dual battery system has the fuse, cable and connectors sized together, then installed and tested before it goes home.",
        ],
      },
    ],
    faqs: [
      {
        q: 'What size Anderson plug do I need?',
        a: "It depends on the current the circuit carries, the fuse protecting it and the cable size. Choose an SB size and contact rated higher than the fuse and suited to the cable, and confirm it against the current Anderson datasheet.",
      },
      {
        q: 'What are the Anderson plug sizes?',
        a: "The official Anderson SB series sizes are SB50, SB120, SB175 and SB350. Their published ratings vary with cable size and conditions, so check the datasheet rather than relying on the name.",
      },
      {
        q: 'Why do Anderson plugs melt?',
        a: "Usually because the connector is overloaded, the fuse is rated higher than the plug, the crimp is poor or the cable is undersized. Each of those creates heat at the connection. Rate the plug above the fuse, match the contact to the cable and crimp it properly.",
      },
      {
        q: 'Can I use an Anderson plug as an on/off switch?',
        a: "It isn't designed as one. Disconnecting under heavy load can arc and wear the contacts. Use a proper battery isolator switch for switching.",
      },
    ],
    related: ['solar-blanket', 'portable-solar-panel', '12-volt-to-240-volt-inverter', 'battery-isolator-switch', 'victron'],
  },
  {
    slug: 'battery-isolator-switch',
    group: 'Accessories',
    navLabel: 'Battery isolator switches',
    summary: 'What battery isolator switches and dual battery isolators do, and how they differ from a DC-DC charger.',
    title: 'Battery Isolator Switch for Dual Batteries | Bush Bound',
    description:
      'What a battery isolator switch does, why it is the same as a battery isolation switch, and how a dual battery isolator differs from a DC-DC charger.',
    h1: 'Battery isolator switches for dual battery systems',
    intro: [
      "A battery isolator switch lets you disconnect a battery from the rest of the system. The word 'isolator' also gets used for the devices that keep a starter battery and a house battery apart. Both matter in a dual battery system, and they get mixed up a lot.",
      "This guide explains what a battery isolator switch is, whether it's the same as a battery isolation switch, how a dual battery isolator differs from a DC-DC charger, and when you still want a manual isolator in your setup.",
    ],
    sections: [
      {
        heading: 'What is a battery isolator switch?',
        paragraphs: [
          "A battery isolator switch is a heavy duty switch, often a rotary knob or removable key, fitted in a main battery cable. Turn it off and the battery is physically disconnected from everything on the other side of the switch. In a 4WD or touring setup you'd use one to:",
        ],
        bullets: [
          "Disconnect the house battery for storage, so small background loads don't drain it while the vehicle sits",
          'Make the system safe before working on it',
          'Cut power quickly if something goes wrong',
          'Separate parts of the system, such as a camper trailer battery',
        ],
      },
      {
        heading: 'Battery isolator switch vs battery isolation switch: the same thing?',
        paragraphs: [
          "Yes. Battery isolator switch and battery isolation switch are two names for the same thing: a switch that isolates, or disconnects, a battery. You'll also see it called a battery disconnect switch.",
          "Where it gets confusing is 'battery isolator' on its own. That often means a dual battery isolator, a device that manages charging between two batteries, not a manual switch. Same word, different job.",
          "Either way, a 12v battery isolator switch has to be rated for the current it will carry and installed with suitable cable and fusing. An undersized switch can heat up at its terminals, which is the opposite of what a safety device should do.",
        ],
      },
      {
        heading: 'What is a dual battery isolator?',
        paragraphs: [
          "A dual battery isolator connects the starter battery and the house battery when the engine is running, so the alternator charges both, then separates them when the engine is off, so running the fridge overnight doesn't flatten your starter battery. The common types are:",
        ],
        bullets: [
          'Voltage sensitive relay (VSR): links the batteries when it senses charging voltage and separates them when the voltage drops',
          'Solenoid: a heavy duty relay that links the batteries when it is triggered, often by the ignition',
          'Diode or electronic isolators: let charge flow to each battery while blocking flow back between them',
        ],
      },
      {
        heading: 'Battery isolator vs DC-DC charger',
        paragraphs: [
          "Isolators were the standard way to build a dual battery system for years. They're simple, but they only link the batteries together. They don't control how the house battery is charged.",
          "A DC-DC charger also keeps the batteries separate, but it does a lot more. It takes power from the starter battery and alternator side, then charges the house battery with a proper charge profile for its chemistry. That matters with modern vehicles and modern batteries:",
        ],
        bullets: [
          "Smart alternators: many newer vehicles vary alternator voltage to save fuel, and it can sit too low to charge a house battery properly through a simple isolator. A DC-DC charger boosts and regulates it.",
          'LiFePO4 batteries: a LiFePO4 (lithium iron phosphate) house battery needs charging at the right voltages, and linked straight to the alternator it can draw heavily and work the alternator hard. A DC-DC charger controls and limits the charge.',
          "Mixed battery types: if your starter and house batteries are different chemistries, a simple link can't charge both correctly.",
          'Long cable runs: a DC-DC charger near the house battery helps deliver the right charging voltage at the back of the vehicle.',
        ],
      },
      {
        heading: 'When do you still need a manual battery isolation switch?',
        paragraphs: [
          "A DC-DC charger handles charging, but it isn't a disconnect. A well designed system still includes a manual battery isolation switch on the house battery, so you can:",
        ],
        bullets: [
          'Shut the system down completely when the vehicle is stored or parked up for a long time',
          'Isolate the battery safely for servicing or if a fault develops',
          'Stop background loads, like monitoring and standby draw, from slowly draining the battery',
        ],
      },
      {
        heading: 'Where the isolator fits in a designed system',
        paragraphs: [
          "Placement matters. The switch should be easy to reach, protected from water, dust and damage, at the right point in the circuit, and paired with correct fusing. An isolator doesn't replace fuses: fuses protect the cable from overcurrent, and the isolator lets you turn things off.",
          "In our dual battery systems the isolator, fusing, DC-DC charger and battery monitoring are designed together, then installed and tested as one system, not bolted on as an afterthought. Cheap, undersized switches and guesswork wiring are how small jobs turn into melted terminals.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a battery isolator switch if I have a DC-DC charger?',
        a: "The DC-DC charger handles charging and keeps the batteries separate, but it doesn't give you a way to fully disconnect the house battery. A manual battery isolator switch is still worth having for storage, servicing and safety.",
      },
      {
        q: 'Is a VSR the same as a battery isolator?',
        a: "A VSR (voltage sensitive relay) is one type of dual battery isolator. It links the batteries when it sees charging voltage and separates them when it doesn't. It doesn't regulate the charge the way a DC-DC charger does.",
      },
      {
        q: 'Can I use a VSR with a lithium battery?',
        a: "A VSR links the batteries directly, so a LiFePO4 house battery isn't charged with its own profile and can draw heavily on the alternator. For lithium, a DC-DC charger is usually the better choice.",
      },
      {
        q: 'Where should a battery isolator switch be mounted?',
        a: "Somewhere you can reach easily, protected from water, dust and damage, and wired in with correct fusing. In a custom fit out we plan its position as part of the design, so you can get to it without unpacking the vehicle.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron Orion DC-DC chargers',
      text: "For charging the house battery from the alternator we use Victron's Orion DC-DC chargers, part of the Victron charging gear at the heart of our dual battery systems. They're backed by a 5-year manufacturer warranty.",
    },
    related: ['victron-dc-dc-charger', 'victron-smart-shunt', 'anderson-plug', 'lifepo4-battery'],
    external: { label: 'victronenergy.com', href: 'https://www.victronenergy.com/' },
  },
];
