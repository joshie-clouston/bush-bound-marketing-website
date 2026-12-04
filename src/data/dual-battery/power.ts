/**
 * Inverter and battery education pages (groups 'Inverters' and 'Batteries').
 * Follows docs/superpowers/specs/2026-12-04-12v-education-pages-brief.md.
 * No invented specs, ratings, run times, cable sizes or test results.
 */
import type { EduPage } from './types';

const victronExternal = { label: 'victronenergy.com', href: 'https://www.victronenergy.com/' };

export const pages: EduPage[] = [
  // Inverters
  {
    slug: 'pure-sine-wave-inverter',
    group: 'Inverters',
    navLabel: 'Pure sine wave inverters',
    summary: 'Why the quality of your 240V power matters, and why a pure sine wave inverter is the one to fit.',
    title: 'Pure Sine Wave Inverter Guide for 4WD Touring | Bush Bound',
    description:
      'A pure sine wave inverter gives clean 240V power for fridges, chargers and tools in your 4WD. Learn why it matters and how it fits a dual battery system.',
    h1: 'Pure sine wave inverters for 4WD and touring',
    intro: [
      "A pure sine wave inverter turns the 12V power stored in your house battery into 240V power that's as clean and smooth as the powerpoint at home. If you want to charge a laptop, run a coffee machine or top up camera batteries on the road, it's the type of inverter we fit in our dual battery systems.",
      'Plenty of people shopping for an inverter for car use see two prices side by side and wonder why one is so much cheaper. This page explains the difference, what goes wrong with the cheap option, and how a pure sine wave inverter fits into a properly designed system.',
    ],
    sections: [
      {
        heading: 'What is a pure sine wave inverter?',
        paragraphs: [
          'Mains power in Australia is alternating current (AC). The voltage swings smoothly up and down in a wave shape called a sine wave, and the appliances you use at home are designed to run on it.',
          'Your vehicle stores power as direct current (DC) at 12V. An inverter switches that DC back and forth to create AC, then steps the voltage up to 240V. A pure sine wave inverter does this carefully enough that its output closely matches the smooth wave from the grid.',
          "A modified sine wave inverter takes a shortcut. Instead of a smooth curve, it produces a stepped, blocky approximation of the wave. It's cheaper to build, and some simple loads will put up with it. Plenty of others won't.",
        ],
      },
      {
        heading: 'Why sine wave quality matters for fridges, chargers and tools',
        paragraphs: [
          'Anything with a motor, compressor, transformer or sensitive electronics is built around that smooth wave. Feed it something rougher and it has to work harder to do the same job.',
        ],
        bullets: [
          'Fridges and compressors: motors can run hotter and noisier, and may struggle to start.',
          'Laptop, phone and camera chargers: some will buzz, run warm or refuse to charge.',
          'Power tools and tool battery chargers: variable speed tools and smart chargers can misbehave.',
          'Coffee machines, induction cooktops and microwaves: their electronic controls are designed for mains quality power.',
          "CPAP machines and other medical devices: check the manufacturer's advice on running them from an inverter.",
        ],
      },
      {
        heading: 'What happens if you use a modified sine wave unit?',
        paragraphs: [
          'Sometimes nothing obvious. A basic light or a simple heater may work fine. The trouble is the gear that seems to work but is quietly copping it: chargers running hot, motors humming, electronics wearing out faster than they should. You might not find out until something fails on a trip, a long way from a replacement.',
          "Heat is the real risk. A device running warmer than it was designed to, tucked into a cabinet or behind a seat in a hot vehicle, is not something you want to leave unattended.",
          "That's why we come at this from a buy once, cry once angle. A modified sine wave inverter can look like a saving on the shelf, but if it cooks a laptop charger or a fridge compressor, it isn't one. Spend the money once on clean power and stop worrying about what you plug in.",
        ],
      },
      {
        heading: 'Choosing an inverter for car and 4WD use',
        paragraphs: ['Pure sine wave is the first box to tick, not the only one. Before you buy, check:'],
        bullets: [
          'Continuous rating: what it can supply all day, not just the peak figure in big print. Check it against your biggest load. Our 2000w inverter page covers sizing in detail.',
          'Surge capability: motors and compressors draw a burst of extra power as they start.',
          'Standby draw: every inverter uses some power just being switched on, so check the no-load figure on the datasheet.',
          'Protection: low battery, overload and over temperature shutdown, so a fault switches the inverter off instead of damaging anything.',
          'Charging: whether you want a standalone inverter, or an inverter charger that also charges your battery from shore power.',
        ],
      },
      {
        heading: 'How a pure sine wave inverter fits a dual battery system',
        paragraphs: [
          'In a dual battery system, the inverter draws from the house battery, never the starting battery. That way you can run 240V gear at camp and still start the vehicle in the morning.',
          'The inverter is only as good as the system behind it. A big inverter pulls a lot of current from the 12V side, so the battery, cable, fuse and connections all have to be sized for it. A LiFePO4 house battery suits inverter loads well because it holds its voltage under load better than lead acid batteries do.',
          "Then there's the 240V side. Hardwired 240V outlets in a vehicle must be signed off by a licensed electrician in Queensland. Every 240V circuit we install is, and we hold our 12V work to the same standard.",
          "That's the difference between buying an inverter and having a system designed. We size the inverter to what you run, match the battery and charging to it, install it with the right cable and protection, and test it before it leaves the workshop. Request a quote and we'll talk it through.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I really need a pure sine wave inverter?',
        a: "If you're running anything beyond the most basic loads, yes. Chargers, fridges, tools and anything with electronics are designed for the smooth wave a pure sine wave inverter produces. It's the safer choice and the type we fit.",
      },
      {
        q: 'Is a pure sine wave inverter the same as an inverter for car use?',
        a: 'An inverter for car use can be either type. The phrase covers everything from small plug-in units to large hardwired inverters. Check that it says pure sine wave, and check the continuous rating suits what you want to run.',
      },
      {
        q: 'Should I run my fridge through a pure sine wave inverter?',
        a: "Most touring fridges run directly on 12V, which wastes less power than converting to 240V and back. Keep the inverter for gear that only runs on 240V, and make sure it's a pure sine wave unit.",
      },
      {
        q: 'Will a pure sine wave inverter flatten my battery?',
        a: 'Any inverter uses power, including a small amount when it is idle. In a dual battery system it runs from the house battery, so your starting battery is protected, and a battery monitor shows exactly what it is using. Switch it off when you are not using it.',
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron inverters',
      text: 'Victron inverters and inverter chargers produce pure sine wave power, and they are the inverter gear at the heart of our dual battery systems. A MultiPlus adds a built-in charger for shore power, while a Phoenix is the inverter-only option.',
    },
    related: ['2000w-inverter', '12-volt-to-240-volt-inverter', 'victron-multiplus', 'lifepo4-battery'],
    external: victronExternal,
  },
  {
    slug: '2000w-inverter',
    group: 'Inverters',
    navLabel: '2000w inverters and sizing',
    summary: 'How to size an inverter to what you actually run, from 1000w up to 3000w.',
    title: '2000W Inverter: How to Choose the Right Size | Bush Bound',
    description:
      'Thinking about a 2000w inverter? Learn what it can run, when 1000w, 1500w or 3000w makes more sense, and what battery and cable it needs in your 4WD.',
    h1: '2000w inverters, and how to choose the right size',
    intro: [
      "A 2000w inverter is one of the most common sizes people look at for a 4WD or touring setup. It's a good middle ground, but it's not the right answer for everyone. Go too small and it shuts down when you need it. Go too big and you're paying for, and powering, capacity you never use.",
      "This page is about sizing, not selling one particular unit. We'll cover what a 2000w unit can run, when a 1000w inverter, 1500w inverter or 3000w inverter makes more sense, and what the rest of the system needs to keep up.",
    ],
    sections: [
      {
        heading: 'What can a 2000w inverter run?',
        paragraphs: [
          "The number on an inverter is the power it can supply, in watts. To know what it can run, you need to know what your appliances draw. Every 240V appliance has a rating on its compliance plate or label, usually on the back or underneath. That's your starting point.",
          'Add up everything you want to run at the same time, not everything you own. Charging a laptop while the coffee machine heats up counts together. Boiling the kettle, then making toast, does not.',
          'Heating appliances are the hungry ones. Kettles, toasters, hair dryers, induction cooktops, coffee machines and air fryers all turn electricity into heat, and some draw more than a mid-sized inverter can supply. Chargers, lights, fans and small electronics are light by comparison.',
          "So a 2000w inverter can run plenty of gear, but whether it runs your gear comes down to those labels. Bring us the list and we'll check it.",
        ],
      },
      {
        heading: 'Continuous vs peak: the number that matters',
        paragraphs: [
          'Inverters usually list two figures. The continuous rating is what the inverter can supply steadily, for as long as you need it. The peak or surge rating is a short burst it can handle for a moment, usually when something with a motor or compressor starts up.',
          'Size to the continuous rating. If your biggest load sits right at the continuous limit, the inverter will run hot, and many inverters reduce their output or shut down as they heat up. Leave some headroom.',
          'Be wary of any inverter that leads with its peak figure. A unit sold on a big wattage might only manage it for a moment. Check the datasheet for the continuous figure and the temperature it is rated at, because the inside of a vehicle in a Queensland summer is not a lab.',
        ],
      },
      {
        heading: 'When do you need a 1000w, 1500w or 3000w inverter?',
        paragraphs: ["There's no best size, only the right size for what you run. Here's how we think about it:"],
        bullets: [
          '1000w inverter: suits setups that mainly charge laptops, cameras, drones and phones and run small electronics, without heating appliances.',
          '1500w inverter: a step up for more headroom or the occasional bigger load, without the extra current and cost of a larger unit.',
          '2000w inverter: a common middle ground for touring setups running a mix of chargers and some kitchen or tool loads. Check each heating appliance against the continuous rating.',
          '3000w inverter: for setups that need larger heating appliances, or several loads at once. This size puts real demands on the battery, cabling and charging, so it has to be designed as part of the whole system.',
        ],
      },
      {
        heading: 'Victron inverter 2000w or 3000w?',
        paragraphs: [
          "If you've been looking at a Victron inverter 2000w or a Victron inverter 3000w, the same logic applies. Victron makes inverters and inverter chargers across a range of sizes, and we pick the size from your load list, not the other way round. Our Victron MultiPlus page explains when an inverter charger makes more sense than a standalone inverter.",
        ],
      },
      {
        heading: 'What battery and cable does a 2000w unit need?',
        paragraphs: [
          'This is where cheap setups come unstuck. Your appliance runs at 240V, but the inverter draws from a 12V battery. Because the battery voltage is so much lower, the current on the 12V side is many times higher than at the powerpoint, and the inverter loses some energy as heat along the way. That high current needs:',
        ],
        bullets: [
          "A battery that can deliver it. A lithium battery's battery management system (BMS) has a maximum continuous discharge rating. If the inverter pulls more than the BMS allows, the battery shuts off. Check that figure against the inverter's full load.",
          "Cable sized for the current and the length of the run, kept as short as practical. Undersized cable gets hot and drops voltage, which can trip the inverter's low voltage cutout even when the battery is full.",
          'A fuse or circuit breaker rated to protect that cable, mounted close to the battery.',
          'Solid, correctly crimped terminals. A loose or poorly crimped lug on a high current cable is a genuine fire risk.',
        ],
      },
      {
        heading: 'Can a dual battery system support a 2000w inverter?',
        paragraphs: [
          "Yes, if it's designed for it. The inverter, battery, cabling and charging all have to be sized together. A big inverter on a small battery will empty it quickly, and a big battery with weak charging won't refill in time for the next day.",
          "Start with the battery capacity you need for your whole system, then check the battery can supply the inverter's current, then make sure your DC-DC charging and solar can put back what you use. Our 100ah lithium battery page explains capacity in more detail. We don't publish a one-size cable chart, because the right size depends on the inverter, the cable length and how it's routed through your vehicle.",
          "That's what we do on every build: size the inverter to what you run, design the battery and charging around it, install it properly and test it. Request a quote and tell us what you want to power.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a 2000w inverter big enough to run a kettle?',
        a: "It depends on the kettle. Check the wattage on its label against the inverter's continuous rating, not its peak. Some household kettles draw more than a mid-sized inverter can supply, so a lower wattage travel kettle is often the easier fix.",
      },
      {
        q: 'Is a bigger inverter always better?',
        a: 'No. A bigger inverter costs more, draws more power while idle, and needs a heavier battery, cable and fuse setup to match. Size it to what you run, with sensible headroom.',
      },
      {
        q: 'What is the difference between continuous and peak power?',
        a: 'Continuous is what the inverter can supply steadily. Peak, or surge, is a brief burst for starting motors and compressors. Always size to the continuous rating.',
      },
      {
        q: 'Can I run a 2000w inverter off my starting battery?',
        a: "We don't recommend it. A large inverter can flatten a starting battery quickly and leave you stuck. In a dual battery system it runs from the house battery, so the starting battery stays ready to start the vehicle.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron inverters',
      text: 'Victron makes pure sine wave inverters and inverter chargers in a range of sizes, so we can match the unit to your loads. They are the inverter gear at the heart of our dual battery systems.',
    },
    related: [
      'pure-sine-wave-inverter',
      '12-volt-to-240-volt-inverter',
      'victron-multiplus',
      '100ah-lithium-battery',
      'lifepo4-battery',
    ],
    external: victronExternal,
  },
  {
    slug: '12-volt-to-240-volt-inverter',
    group: 'Inverters',
    navLabel: '12 volt to 240 volt inverters',
    summary: 'How to get a 240V powerpoint in your car or 4WD, and how to do it safely.',
    title: '12 Volt to 240 Volt Inverter for Cars and 4WD | Bush Bound',
    description:
      "A 12 volt to 240 volt inverter puts a powerpoint in your car or 4WD. Learn how it works, what you can plug in and how it's wired into a dual battery system.",
    h1: '12 volt to 240 volt inverters for cars and 4WD',
    intro: [
      "A 12 volt to 240 volt inverter is how you get a normal powerpoint in your car, van or 4WD. It takes power from your vehicle's 12V battery system and turns it into 240V, so you can plug in the same gear you use at home.",
      "It's one of the most common questions we get: how do I get a powerpoint in the car? The short answer is an inverter. The longer answer, the one that keeps your gear and your vehicle safe, is below.",
    ],
    sections: [
      {
        heading: 'How a 12 volt to 240 volt inverter works',
        paragraphs: [
          'Your vehicle runs on 12V direct current (DC). Household appliances run on 240V alternating current (AC). An inverter does two jobs: it switches the DC back and forth to create AC, and it steps the voltage up from 12V to 240V.',
          "That conversion isn't free. Some energy is lost as heat, and because the battery voltage is so much lower than mains, the inverter pulls a much higher current from the battery than the appliance draws at the powerpoint. That's why the battery, cable and fusing behind an inverter matter as much as the inverter itself.",
          "You'll also see it called an inverter 12v to 240v, a power inverter or a car inverter. They're all the same idea.",
        ],
      },
      {
        heading: 'What can you plug in?',
        paragraphs: [
          'Anything the inverter can supply, as long as you stay within its continuous rating. Common ones on a touring setup:',
        ],
        bullets: [
          'Laptop, phone, tablet and camera chargers',
          'Drone and power tool battery chargers',
          'Coffee machines, blenders and air fryers, if the inverter is sized for them',
          'Hair dryers, straighteners and electric toothbrushes',
          "CPAP machines and other devices that need mains power, following the manufacturer's advice",
        ],
      },
      {
        heading: 'Do you need a pure sine wave unit?',
        paragraphs: [
          'For almost everything worth plugging in, yes. A pure sine wave inverter produces the same smooth power as the grid. Cheaper modified sine wave units produce a rougher, stepped version that chargers, motors and electronics do not like. They can run hot, buzz or fail early.',
          'Check the wattage on each appliance label against the continuous rating of the inverter, and leave some headroom. Our 2000w inverter page walks through sizing, and our pure sine wave inverter page explains the difference in more detail.',
          "Your 12V fridge, lights, fans and USB chargers don't need the inverter at all. Run them straight off 12V, which wastes less power. If you're spending money on 240V, spend it once on clean power.",
        ],
      },
      {
        heading: 'How a 12 volt inverter is wired into a dual battery system',
        paragraphs: [
          'A plug-in inverter in the cigarette lighter socket is limited to light jobs, because that socket and its wiring are only meant for small loads. For anything more, the inverter is wired directly to the house battery in your dual battery system.',
        ],
        bullets: [
          'It draws from the house battery, so your starting battery stays protected.',
          'It is mounted close to the battery, somewhere with airflow, to keep the high current cable short and the inverter cool.',
          "The cable is sized for the inverter's full current draw, with a fuse or breaker close to the battery.",
          "The house battery is charged by a DC-DC charger while you drive, by solar at camp, and by 240V charging when you're on a powered site or at home.",
          'Some setups use an Anderson plug for portable 12V gear. A large inverter needs a connection rated for its current, so the plug and cable have to be chosen for the load. Our Anderson plug page covers sizing.',
        ],
      },
      {
        heading: 'Powerpoints in the vehicle: do it safely',
        paragraphs: [
          'There is a big difference between plugging a lead into the outlet on the front of an inverter and having 240V outlets hardwired into your fit-out. Hardwired 240V in a vehicle has to be installed to the relevant standard (AS/NZS 3001) and, in Queensland, signed off by a licensed electrician.',
          "Every 240V circuit we install is signed off by a licensed electrician, and our dual-qualified electrical engineer designs and checks all our wiring, 12V included. It's not about ticking a box. A poor connection can start a fire, often metres from where you sleep, and insurers can decline claims linked to non-compliant electrical work.",
          "If you want powerpoints in your 4WD, van or touring vehicle, we'll design the system around what you want to run, install it properly and test it. Request a quote and we'll talk through your setup.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Can I plug a 12 volt to 240 volt inverter into my cigarette lighter?',
        a: "Only a small one, for light jobs like charging a phone or laptop. The socket and its wiring aren't built for bigger loads. Anything larger should be wired to the battery with the right cable and fuse.",
      },
      {
        q: 'Do I need an electrician to install a 240V powerpoint in my car?',
        a: 'In Queensland, hardwired 240V in a vehicle has to be signed off by a licensed electrician. Every 240V circuit we install is.',
      },
      {
        q: 'Will an inverter drain my car battery?',
        a: 'It can if it is connected to the starting battery. In a dual battery system the inverter runs from the house battery, so you can use it at camp and still start the vehicle. Inverters also draw a little power when idle, so switch it off when you are not using it.',
      },
      {
        q: 'What size 12 volt to 240 volt inverter do I need?',
        a: "Add up the wattage of everything you'll run at the same time, then choose an inverter with a continuous rating comfortably above that. We do this for every build from your list of gear.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron inverters',
      text: 'Victron inverters and inverter chargers produce pure sine wave power, and they are the inverter gear at the heart of our dual battery systems. A MultiPlus also charges your battery from shore power, while a Phoenix is the inverter-only option.',
    },
    related: ['pure-sine-wave-inverter', '2000w-inverter', 'victron-multiplus', 'anderson-plug'],
    external: victronExternal,
  },

  // Batteries
  {
    slug: 'lifepo4-battery',
    group: 'Batteries',
    navLabel: 'LiFePO4 batteries',
    summary: 'What a LiFePO4 battery is, how it compares with AGM, and how to charge one properly.',
    title: 'LiFePO4 Battery Guide for Dual Battery Systems | Bush Bound',
    description:
      'What is a LiFePO4 battery, how does it compare with AGM, and how do you charge one with a DC-DC charger and solar? A plain guide for 4WD dual battery systems.',
    h1: 'LiFePO4 batteries for dual battery systems',
    intro: [
      "A LiFePO4 battery is the lithium deep cycle battery most touring setups are built around now. LiFePO4 stands for lithium iron phosphate, the chemistry inside the cells. It's lighter than the lead acid batteries it replaces, it lets you use more of its capacity, and it's the house battery chemistry we build our dual battery systems around.",
      "If you're comparing a lithium battery 12v option with the AGM in your current setup, this page covers what's different, what size you need, and how to charge it properly so it lasts.",
    ],
    sections: [
      {
        heading: 'What is a LiFePO4 battery?',
        paragraphs: [
          "LiFePO4 is one of several lithium battery chemistries. It's the usual choice for 12V house batteries because it's more thermally stable than many other lithium chemistries, and it lasts a long time when it's looked after.",
          'A 12V LiFePO4 battery is a set of individual cells connected together, plus a battery management system (BMS). The BMS is the brains. It protects the cells from overcharging, over discharging, excessive current and charging at temperatures that could damage them, and it balances the cells so they age evenly.',
          "The cells and the BMS are what you're really paying for, and you can't see either from the outside. Two batteries with the same label can be very different inside. That's why we'd rather spend once on a battery from a supplier that stands behind it than gamble on a cheap one.",
        ],
      },
      {
        heading: 'LiFePO4 vs AGM: what is different?',
        paragraphs: [
          'AGM is a type of sealed lead acid battery, and it was the standard house battery for years. LiFePO4 has taken over in most touring builds because of:',
        ],
        bullets: [
          "More usable capacity: AGM batteries don't like being drained deeply on a regular basis, so you only use part of their rated capacity. A LiFePO4 battery lets you use much more of its rated capacity. Check the manufacturer's recommended depth of discharge.",
          "Less weight for the energy you get, which matters when you're watching your vehicle's payload.",
          'Steadier voltage: LiFePO4 holds its voltage much more evenly as it discharges, so fridges and inverters keep running happily until it is close to empty.',
          'Faster charging: it can generally accept charge faster, so you get more back from a drive or a day of sun.',
          "Longer life: with the right charging, LiFePO4 generally lasts many more charge cycles than AGM. Check the manufacturer's rated cycle life.",
        ],
      },
      {
        heading: 'What size LiFePO4 battery do you need?',
        paragraphs: ["Size comes from what you run, not what's on special. Here's the method:"],
        bullets: [
          'List everything that runs from the house battery: fridge, lights, fans, chargers, water pump and any inverter loads.',
          "Work out how much each one uses per day, from the manufacturer's figures or, better still, measured on a battery monitor.",
          'Add it up, then allow for how many days you want to go without charging, and for cloudy days when solar puts back less.',
          'Check the battery can also supply your biggest single load, such as an inverter, at the current it needs.',
        ],
      },
      {
        heading: 'How to charge a LiFePO4 battery with a DC-DC charger and solar',
        paragraphs: [
          'Lithium needs the right charge profile: the voltages and stages the battery manufacturer specifies. Get it wrong and the battery may never fully charge, or it may be pushed harder than it should be.',
          'A DC-DC charger charges the house battery from the alternator while you drive, turning whatever the vehicle supplies into a proper lithium charge profile. That matters on modern vehicles with smart or variable voltage alternators, which may not supply enough voltage on their own. A simple isolator or voltage sensitive relay just connects the batteries together, so it cannot do this.',
          'At camp, solar panels charge the battery through an MPPT solar controller, which also applies the correct lithium profile. With 240V charging built into our systems, you can top up at home or on a powered site too.',
          "A battery monitor ties it together. Because LiFePO4 voltage is so flat, you can't tell how full the battery is just by reading the voltage. A shunt based monitor counts the current going in and out, and shows an accurate state of charge.",
        ],
      },
      {
        heading: 'Why we use LiFePO4 in our dual battery systems',
        paragraphs: [
          'It suits the way people actually tour: a fridge running around the clock, lights and chargers at night, and sometimes an inverter for 240V gear. It gives you more usable power for its size and weight, holds up under load, and lasts when it is charged properly.',
          "Capacity is measured in amp hours (Ah), and many setups start at 100ah and go up from there. Our 100ah lithium battery page explains how to work out whether that's enough for you.",
          "A good battery in a bad system is still a bad system. We match the battery to your loads, pair it with the right DC-DC charging, solar and monitoring, fuse and cable it correctly, and test it before handover. If you've been looking at Victron lithium batteries or any other brand, talk to us about what suits your build. Request a quote and we'll design it with you.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a LiFePO4 battery the same as a lithium battery?',
        a: 'LiFePO4 is one type of lithium battery: lithium iron phosphate. Other lithium chemistries exist, such as those in phones and power tools, but LiFePO4 is the usual choice for 12V touring house batteries.',
      },
      {
        q: 'Can I swap my AGM for a LiFePO4 battery without changing anything else?',
        a: 'Usually not. Your charging needs to suit lithium, including your DC-DC charger, solar controller and any mains charger, and older chargers may not have a lithium profile. We check the whole system when upgrading.',
      },
      {
        q: 'Can I charge a LiFePO4 battery straight from the alternator?',
        a: "We don't recommend it. A DC-DC charger gives the battery the correct charge profile and controls how much it draws from the alternator. It's especially important on vehicles with smart alternators.",
      },
      {
        q: 'How long does a LiFePO4 battery last?',
        a: "It depends on how deeply it's discharged, how it's charged and how hot it gets. Check the manufacturer's rated cycle life and warranty. Correct charging and a cool, ventilated spot make a real difference.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron charging and monitoring',
      text: 'We pair LiFePO4 house batteries with Victron DC-DC charging, solar controllers and battery monitoring, the gear at the heart of our dual battery systems. You can monitor and adjust it all from your phone over Bluetooth.',
    },
    related: ['100ah-lithium-battery', 'victron-dc-dc-charger', 'victron-mppt', 'victron-smart-shunt', '12v-fridge'],
    external: victronExternal,
  },
  {
    slug: '100ah-lithium-battery',
    group: 'Batteries',
    navLabel: '100ah lithium batteries',
    summary: 'What a 100ah lithium battery will run, and how to tell if you need more.',
    title: '100Ah Lithium Battery: How to Size Your Setup | Bush Bound',
    description:
      'What will a 100ah lithium battery run, and for how long? Learn how to size a house battery for your 12v fridge and gear, and when you need more than 100ah.',
    h1: '100ah lithium batteries, and how to size a house battery',
    intro: [
      "A 100ah lithium battery is the size most people start with when they plan a dual battery system. It's a sensible starting point, but it's not the right size for everyone. Whether it's enough comes down to what you run, how long you stay put and how you charge.",
      "Here's how we think about sizing a house battery, so you can work out whether 100ah suits you or whether you need more.",
    ],
    sections: [
      {
        heading: '100ah vs 100 amp: what the number means',
        paragraphs: [
          'You will see people search for a 100 amp lithium battery. What they mean is 100 amp hours (Ah). Amps measure current, how fast power is flowing. Amp hours measure capacity, how much the battery can store.',
          'To compare batteries with appliances rated in watts, convert amp hours to watt hours by multiplying by the battery voltage.',
          "Then check usable capacity. LiFePO4 batteries let you use much more of their rated capacity than AGM, but the manufacturer will state a recommended depth of discharge. Size to the usable figure, not just the label. The battery's BMS also sets a maximum continuous discharge current, which limits how big an inverter or load it can run, whatever its capacity.",
        ],
      },
      {
        heading: 'What will a 100ah lithium battery run?',
        paragraphs: [
          'Think of capacity as a fuel tank. A 100ah lithium battery can run anything that runs on 12V. The real question is for how long, and that depends on how much each load uses. Typical loads on a touring house battery:',
        ],
        bullets: [
          '12v fridge or freezer',
          'LED camp lights and fans',
          'Phone, laptop and camera charging',
          'Water pump',
          'An inverter for 240V gear',
        ],
      },
      {
        heading: 'How long will a 100ah lithium battery run a 12v fridge?',
        paragraphs: [
          "We're not going to give you a magic number, because there isn't one. Small loads like lights and phone chargers use little, but the fridge runs day and night, so it's usually the biggest steady draw. How much it uses changes a lot with:",
        ],
        bullets: [
          'How hot it is outside, and where the fridge sits in the vehicle',
          'The temperature you set, and whether it is running as a fridge or a freezer',
          'How often you open it, and how full it is',
          'How well it is insulated and ventilated',
          'The fridge itself, since size, type and efficiency vary between models',
        ],
      },
      {
        heading: 'Working out run time for your setup',
        paragraphs: [
          "Here's the method. Find the fridge's daily energy use, ideally measured over a real day on a battery monitor, or from the manufacturer's figures for similar conditions. Divide your usable battery capacity by that daily figure to get days without charging. Then factor in what your solar and driving put back each day. If charging replaces what you use, you can stay out much longer.",
          "A battery monitor makes this real. Once it's fitted, you'll see exactly what your fridge uses on your trips, not a brochure number. An inverter running heating appliances can use a big chunk of capacity quickly, so include it if you have one.",
        ],
      },
      {
        heading: 'When do you need more than 100ah?',
        paragraphs: [
          'You can add capacity with a larger single battery, or by connecting matched batteries in parallel where the manufacturer supports it. Think about going bigger if:',
        ],
        bullets: [
          'You run a fridge and a freezer, or a large upright fridge',
          'You want to stay put for several days without driving',
          'You often camp in shade, or travel when there is less sun',
          'You run an inverter for kitchen appliances, tools or a coffee machine',
          'You work from the vehicle, charging laptops and devices every day',
        ],
      },
      {
        heading: 'How to charge a 100ah lithium battery',
        paragraphs: [
          'Size the charging to the battery. More battery means more weight, more cost and more charging to fill it, and a big battery with weak charging spends most of its life half full. The goal is enough capacity, with charging that keeps up.',
          'Charging comes from three sources, ideally working together. A DC-DC charger charges from the alternator while you drive, with the correct lithium profile. Solar panels feed an MPPT solar controller to charge at camp. And every 12V setup we build comes with 240V charging, so you can top up at home or on a powered site.',
          "That's the job: work out what you run, size the battery and charging to suit, install it with the right cabling and protection, and test it before you head off. Request a quote and tell us how you travel.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a 100ah lithium battery the same as a 100 amp lithium battery?',
        a: 'In everyday use, yes. People say 100 amp, but the rating is 100 amp hours, which is capacity. Amps on their own measure current.',
      },
      {
        q: 'Can I add a second 100ah lithium battery later?',
        a: "Often, yes, but the batteries should be matched and the manufacturer should support connecting them in parallel. Your cabling, fusing and charging also need to suit the bigger bank, so it's easier to plan for it from the start.",
      },
      {
        q: 'How do I know how much charge is left?',
        a: "Fit a shunt based battery monitor. LiFePO4 voltage stays very flat, so a voltmeter won't tell you much. A monitor counts current in and out and shows an accurate state of charge.",
      },
      {
        q: 'Will a 100ah lithium battery run a 2000w inverter?',
        a: "Capacity isn't the only question. The battery's BMS must be able to supply the inverter's full current, and the cable and fuse must suit it. Even then, heavy inverter loads use capacity fast. Check the BMS discharge rating and talk to us about your loads.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick: Victron battery monitoring',
      text: 'We fit Victron battery monitoring so you can see exactly what goes in and out of your house battery, right on your phone over Bluetooth. Paired with Victron DC-DC charging, it is the gear at the heart of our dual battery systems.',
    },
    related: ['lifepo4-battery', '12v-fridge', 'victron-smart-shunt', 'victron-dc-dc-charger', '2000w-inverter'],
    external: victronExternal,
  },
];
