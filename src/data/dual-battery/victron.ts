import type { EduPage } from './types';

const external = { label: 'victronenergy.com', href: 'https://www.victronenergy.com/' };

export const pages: EduPage[] = [
  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron',
    group: 'Victron',
    navLabel: 'Why Victron',
    summary: "Why we specify Victron Energy gear, and where each part sits in a dual battery system.",
    title: 'Victron Energy Gear for Dual Battery Systems | Bush Bound',
    description:
      'Victron gear in our dual battery systems: Orion DC-DC chargers, SmartSolar MPPT, SmartShunt, MultiPlus and Cerbo GX, designed and installed on the Gold Coast.',
    h1: 'Victron gear we use in our dual battery systems',
    intro: [
      "Victron is the brand behind the charging, monitoring and inverter gear in our dual battery systems. When we design a 12V setup for a 4WD, van or touring rig at our Gold Coast workshop, the parts that keep your house battery charged, measured and turning 12V into 240V are almost always from Victron Energy.",
      "This page walks through each Victron product we use, what it does and where it sits in the system. Every one of them points back to the thing we actually deliver: a dual battery system that's designed, installed and tested as a whole, not a box of parts.",
    ],
    sections: [
      {
        heading: 'Why we specify Victron in a dual battery system',
        paragraphs: [
          "Victron Energy is a Dutch company that makes power electronics for boats, motorhomes, off-grid homes and vehicles. The big reason we use it is that the gear is built to work together. The DC-DC charger, solar controller, battery monitor and inverter all share data, so you see the whole system in one place instead of guessing from four different displays.",
          "It's also properly configurable. Charge settings can be matched to the battery you're running, which matters a lot with lithium. And it's backed by a 5-year manufacturer warranty, on top of our own workmanship warranty.",
          "Buy once, cry once. A cheaper charger or inverter might get you through a season. We'd rather fit gear that's still doing its job years down the track, so you're not pulling the electrical bay apart halfway round the country.",
        ],
      },
      {
        heading: 'Where each Victron product sits in the system',
        paragraphs: [
          "Here's the short version of what each part does. Each one has its own page if you want the detail.",
        ],
        bullets: [
          'Orion DC-DC charger: charges your house battery from the alternator while you drive, with a proper charge profile.',
          'SmartSolar MPPT solar controller: turns power from fixed or portable panels into a safe charge for the house battery.',
          'SmartShunt battery monitor: measures everything going in and out of the house battery and tells you the real state of charge.',
          'MultiPlus inverter charger: makes 240V from the battery on the road, and charges the battery when you plug into mains.',
          'Cerbo GX: the hub that brings it all together on one screen, in the cabin, on your phone or remotely.',
          'Lynx distributor: fused DC distribution for bigger systems with heavy loads.',
        ],
      },
      {
        heading: 'Victron Energy and the VictronConnect app',
        paragraphs: [
          "Most of the Victron Energy gear we fit has Bluetooth built in and talks to the free VictronConnect app. Stand next to the vehicle and you can see live charging, battery state and history, change settings and update firmware from your phone.",
          "Add a Cerbo GX and the whole system shows up on one screen, and with an internet connection you can check it remotely through Victron's VRM portal. We set every device up before handover and show you how to read it, so the app actually means something to you.",
        ],
      },
      {
        heading: 'Victron Lynx distributor: tidy, fused DC distribution',
        paragraphs: [
          "The Victron Lynx distributor is a DC busbar with fuse holders built in. It's part of Victron's modular Lynx system, where modules bolt together side by side to form one main positive and negative bus for the system.",
          "In a bigger build with an inverter charger and several charge sources, a Lynx keeps the heavy cabling short, fused and easy to inspect. In a smaller setup, a quality busbar and fuse block does the same job for less. Either way, every heavy cable is sized and fused to the load it carries, the same thinking that goes into choosing the right Anderson plug. We'll tell you which one your build needs.",
        ],
      },
      {
        heading: "Victron Quattro: when a MultiPlus isn't enough",
        paragraphs: [
          "The Quattro is another Victron inverter charger, a step up from the MultiPlus. The key difference is two AC inputs, so it can take both shore power and a generator and switch between them automatically.",
          "Most touring builds we do don't need one. It's for larger rigs that regularly run off a generator as well as campground or home power. If you think that's you, talk to us and we'll size it properly rather than guess.",
        ],
      },
      {
        heading: 'Designed, installed and tested as one system',
        paragraphs: [
          "Good gear is only as good as the install. Cable sizing, fusing, where the shunt goes, how each charger is set up for your battery: that's where most problems start, and it's where we spend our time.",
          "We design the system around how you travel, install it in our Gold Coast workshop, test it, and hand it over with the settings explained. 240V work is signed off by a licensed electrician. If you want Victron gear done properly, request a dual battery system quote.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is Victron worth the extra money?',
        a: "For a system you'll rely on in remote places, we think so. The gear is configurable, it works together as one system, and it's backed by a 5-year manufacturer warranty. Paying once for gear that lasts beats replacing a cheap part on the side of the road.",
      },
      {
        q: 'Can you add Victron gear to my existing setup?',
        a: "Often, yes. Victron products are modular, so a monitor, solar controller or DC-DC charger can usually be added to an existing system. We'll look at what you've got and tell you honestly what's worth keeping.",
      },
      {
        q: 'Do I need every Victron product on this page?',
        a: "No. A weekender running a fridge and lights might only need a DC-DC charger, solar controller and battery monitor. A full touring setup with 240V and a coffee machine is a different conversation. We design to what you'll actually use.",
      },
      {
        q: 'What warranty does Victron gear have?',
        a: 'Victron components are covered by a 5-year manufacturer warranty. Our 12-month workmanship warranty covers the install itself.',
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Why Victron is our pick',
      text: "Victron's chargers, monitors and inverters are the gear at the heart of our dual battery systems. You can monitor and adjust everything from your phone over Bluetooth, and it's backed by a 5-year manufacturer warranty.",
    },
    related: ['victron-smart-shunt', 'victron-multiplus', 'victron-dc-dc-charger', 'victron-mppt', 'victron-cerbo'],
    external,
  },

  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron-smart-shunt/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron-smart-shunt',
    group: 'Victron',
    navLabel: 'Victron SmartShunt',
    summary: "How the SmartShunt measures your house battery and tells you what's really left.",
    title: 'Victron Smart Shunt: Battery Monitoring Guide | Bush Bound',
    description:
      "Victron smart shunt explained: what the SmartShunt battery monitor tells you, how it's wired into a dual battery system, and how it compares with the BMV 712.",
    h1: 'Victron SmartShunt battery monitors',
    intro: [
      "If you've been looking at a Victron smart shunt, you're looking at the simplest way to know what's really going on with your house battery. The Victron SmartShunt is a battery monitor: it measures the current going into and out of the battery and turns that into a state of charge you can read on your phone.",
      "Battery voltage on its own is a poor fuel gauge, especially with lithium, which holds a fairly flat voltage across most of its charge. A shunt-based monitor counts what goes in and out instead, so you're not guessing at the campsite.",
    ],
    sections: [
      {
        heading: 'What is a Victron SmartShunt?',
        paragraphs: [
          "A shunt is a precision resistor that sits in the battery's negative cable. Every bit of current to or from the battery passes through it. The SmartShunt measures that current, keeps a running count of amp hours in and out, and works out how full the battery is.",
          "It has Bluetooth built in and reports to Victron's VictronConnect app. There's no screen on the unit itself, which is the main difference from the BMV range. When people search for a Victron shunt or a Victron battery monitor, this is usually the unit they end up with.",
        ],
      },
      {
        heading: 'What a Victron battery monitor tells you',
        bullets: [
          'State of charge, as a percentage you can actually trust',
          'Battery voltage',
          'Current right now, and whether the battery is charging or discharging',
          'Amp hours used since the battery was last full',
          'Estimated time remaining at the current draw',
          'History, such as how deeply the battery has been discharged',
        ],
        paragraphs: [
          "That's the stuff that answers the real questions. Is the solar keeping up today? Is the fridge pulling more than you thought? Do you need to drive tomorrow or can you sit tight another day? A good monitor turns those from guesses into answers.",
        ],
      },
      {
        heading: 'How a Victron smart shunt is wired in',
        paragraphs: [
          "The SmartShunt goes on the negative side, between the house battery's negative terminal and everything else. The rule is simple: the battery negative connects only to the shunt, and every load and every charger connects to the system side of it, usually through a negative busbar. If anything bypasses the shunt, the readings drift and you stop trusting them.",
          "A small fused lead to the battery positive powers the unit and lets it read voltage. Then it has to be set up for your specific battery, including its capacity and the charged voltage, so it knows when the battery is genuinely full and resets to 100% at the right time. Skip that step and even the best monitor gives you rubbish numbers.",
        ],
      },
      {
        heading: 'SmartShunt vs Victron BMV 712',
        paragraphs: [
          "The BMV 712 Smart is Victron's battery monitor with a display head that mounts in a panel or dash, plus Bluetooth. Under the hood it does the same shunt-based measurement as the SmartShunt.",
          "The SmartShunt skips the display, which makes for a cleaner install with no cut-out in your cabinetry. If you want a screen, a Cerbo GX with a Victron touchscreen shows the same battery data alongside the rest of the system. If you already have a BMV 712, there's no need to rip it out: we can design around it and bring it into the wider system.",
        ],
      },
      {
        heading: 'Why we specify the SmartShunt',
        paragraphs: [
          "It's the most accurate way to see what your house battery is doing, it lives out of sight in the electrical bay, and it talks to the rest of the Victron gear. Connect it to a Cerbo GX and its data sits right next to your solar, DC-DC and inverter numbers on one screen.",
          "Because it sits on the negative side, it counts every charge source too: the alternator through the DC-DC charger, solar through the MPPT, and mains through an inverter charger. Every dual battery system we design includes proper battery monitoring, set up and tested before it leaves the workshop.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the Victron SmartShunt have a screen?',
        a: "No. You read it in the VictronConnect app over Bluetooth. If you want a screen in the vehicle, we can add a Cerbo GX with a Victron touchscreen, or use a BMV monitor with its own display.",
      },
      {
        q: 'Does a SmartShunt work with lithium batteries?',
        a: "Yes. It works with LiFePO4 and AGM batteries alike. It just needs to be set up to match your battery's capacity and charge voltages, which we do as part of the install.",
      },
      {
        q: "Why doesn't my battery voltage match the state of charge?",
        a: "Voltage moves with load and charging, and lithium holds a fairly flat voltage for most of its charge. That's why a shunt counts amp hours in and out instead of reading voltage alone.",
      },
      {
        q: 'Can a SmartShunt monitor my starter battery too?',
        a: "It's built to monitor one battery bank properly. It also has an auxiliary input that can keep an eye on a second battery's voltage, which we set up where it's useful.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick for battery monitoring',
      text: "Victron battery monitors are part of the charging, monitoring and inverter gear at the heart of our dual battery systems. Check your battery from your phone over Bluetooth, backed by a 5-year manufacturer warranty.",
    },
    related: ['victron', 'lifepo4-battery', '100ah-lithium-battery', 'victron-cerbo', 'victron-dc-dc-charger'],
    external,
  },

  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron-multiplus/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron-multiplus',
    group: 'Victron',
    navLabel: 'Victron MultiPlus',
    summary: 'What an inverter charger does, and why the MultiPlus is the unit we use for 240V.',
    title: 'Victron MultiPlus Inverter Chargers Explained | Bush Bound',
    description:
      'Victron MultiPlus inverter chargers explained: how they make 240V from your battery, charge it from shore power, and how to size one for a dual battery system.',
    h1: 'Victron MultiPlus inverter chargers',
    intro: [
      "A Victron MultiPlus is an inverter and a battery charger in one box. On the road it turns your house battery's 12V into 240V for your laptop, camera gear or coffee machine. Plug into a powered site or your garage and it charges the battery and passes mains power straight through to your outlets.",
      "It's the unit we reach for when a build needs proper 240V, and it's where a lot of people searching for a Victron inverter end up.",
    ],
    sections: [
      {
        heading: 'What is a Victron MultiPlus?',
        paragraphs: [
          "The MultiPlus combines three jobs: a pure sine wave inverter, a mains battery charger and an automatic transfer switch. Pure sine wave output means it's safe for sensitive electronics, laptop chargers and anything with a motor.",
          "The MultiPlus-II is the newer generation of the family, so when you see people searching for a Victron MultiPlus 2 or MultiPlus II, it's the same idea. Either way, it's a Victron inverter charger, and that combination is what makes it so useful in a touring vehicle.",
        ],
      },
      {
        heading: 'Inverter charger vs standalone inverter',
        paragraphs: [
          "A standalone inverter does one thing: it makes 240V from your battery. A Victron inverter charger does that and more.",
        ],
        bullets: [
          'Plugged into shore power: your 240V outlets run from mains and the battery charges at the same time.',
          'Unplugged: it switches over to inverting from the battery automatically, with no swapping leads.',
          "On a weak supply: its PowerAssist feature can top up from the battery so you're less likely to trip the site's breaker.",
        ],
      },
      {
        heading: 'What size Victron inverter do you need?',
        paragraphs: [
          "People search for a Victron inverter 2000w or 3000w, but the right size comes from what you'll run at the same time, plus the start-up surge of anything with a motor or compressor. Then the battery and cabling have to be able to supply it. A big inverter on a small battery is money wasted.",
          "Victron usually names MultiPlus models in VA rather than watts, so check the datasheet for the continuous watt figure before you compare. We don't guess from a model name. We list your appliances, work out the real load and size the inverter, battery and cable together from the manufacturer's figures.",
        ],
      },
      {
        heading: 'How a Victron MultiPlus sits in a dual battery system',
        paragraphs: [
          "The MultiPlus connects to the house battery with heavy, fused cable, often through a busbar or Victron Lynx distributor. The SmartShunt counts every amp it draws, while the DC-DC charger and MPPT solar controller keep the battery topped up. Add a Cerbo GX and you can see AC loads and inverter status on a touchscreen, and set the shore power limit to suit the site you're on.",
          "On the 240V side, the outlets and wiring must be installed and signed off by a licensed electrician in Queensland. That's built into every Bush Bound 240V install.",
        ],
      },
      {
        heading: 'Victron Phoenix inverter: when you only need 240V out',
        paragraphs: [
          "The Phoenix is Victron's inverter-only range. It makes pure sine wave 240V from your battery, but it has no built-in mains charger or transfer switch.",
          "It suits builds where 240V is an occasional extra on the road and mains charging is handled another way. If you want shore power to run your outlets and charge the battery through one unit, the MultiPlus is the better fit. We'll talk it through based on how you camp.",
        ],
      },
      {
        heading: 'Why we use the MultiPlus',
        paragraphs: [
          "One unit does the job of three, which means fewer boxes, fewer connections and fewer things to go wrong. It's configurable, it talks to the Cerbo GX and the rest of the Victron system, and its pure sine wave output runs the gear people actually take touring.",
          "It's the right call when 240V matters to you. Get it designed, installed and tested as part of your dual battery system by requesting a quote.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is the Victron MultiPlus pure sine wave?',
        a: "Yes. That's one of the reasons we use it. Pure sine wave output is what sensitive electronics, chargers and motors want.",
      },
      {
        q: 'Can I run a coffee machine or induction cooktop off a MultiPlus?',
        a: "It depends on the size of the inverter, the battery behind it and the cabling between them. High-draw appliances need all three sized together. We work it out from your appliance list before we quote.",
      },
      {
        q: 'Do I need an electrician to install a MultiPlus?',
        a: "In Queensland, 240V circuits legally need to be signed off by a licensed electrician. Our 240V work is signed off by a licensed electrician as standard.",
      },
      {
        q: 'MultiPlus or MultiPlus-II?',
        a: "Both are Victron inverter chargers doing the same job. We specify the model that suits your build and the loads you want to run.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick for inverters',
      text: "Victron inverters are part of the charging, monitoring and inverter gear at the heart of our dual battery systems, and they're backed by a 5-year manufacturer warranty.",
    },
    related: [
      'victron',
      'pure-sine-wave-inverter',
      '2000w-inverter',
      '12-volt-to-240-volt-inverter',
      'lifepo4-battery',
      'victron-cerbo',
    ],
    external,
  },

  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron-dc-dc-charger/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron-dc-dc-charger',
    group: 'Victron',
    navLabel: 'Victron DC-DC chargers',
    summary: 'How a Victron Orion DC-DC charger keeps your house battery charged from the alternator.',
    title: 'Victron DC-DC Charger: Orion for 4WD Touring | Bush Bound',
    description:
      'Victron DC-DC charger guide: how the Orion range charges your house battery from the alternator, why it beats a basic isolator, and how it works with solar.',
    h1: 'Victron DC-DC chargers (Orion)',
    intro: [
      "A Victron DC-DC charger takes power from your vehicle's alternator and starter battery and charges your house battery properly while you drive. Victron sells them under the Orion name, which is why you'll see Orion-Tr Smart and Orion XS when you go looking.",
      "On most touring trips it's the part doing the bulk of the charging, so it's worth getting right.",
    ],
    sections: [
      {
        heading: 'What is a Victron DC-DC charger?',
        paragraphs: [
          "A Victron DC to DC charger sits between your starter battery and your house battery. Instead of simply joining the two batteries together, it takes whatever the alternator is giving it and puts out a proper multi-stage charge to suit the house battery.",
          "It also protects your starter battery. Set up correctly, it only charges when the engine is running, so you won't wake up to a flat starter battery because the fridge ran all night.",
        ],
      },
      {
        heading: 'The Victron Orion range',
        paragraphs: [
          "The Victron Orion range includes the Orion-Tr Smart and the newer Orion XS. Both are smart DC-DC battery chargers with Bluetooth built in, so they're set up and monitored through the VictronConnect app.",
          "Victron also sells plain DC-DC converters under the Orion name. Those change one voltage to another but aren't battery chargers, so check you're looking at a Smart charger model. We specify the charger to suit your battery, your vehicle and the length of the cable run to the house battery.",
        ],
      },
      {
        heading: 'Why not just use a VSR or isolator?',
        paragraphs: [
          "A voltage sensitive relay (VSR) or basic isolator connects the two batteries when the voltage rises and separates them when it drops. It's simple, but the house battery only gets whatever the alternator voltage happens to be, minus the losses down a long cable to the back of the vehicle.",
          "Many newer vehicles also have smart alternators that drop their voltage once the starter battery is full, so a VSR may barely charge the house battery at all. Lithium batteries want a specific charge profile too. A DC-DC charger handles all of that, which is why it's the heart of most modern dual battery systems. There's still a place for a manual battery isolator switch, and we cover that on its own page.",
        ],
      },
      {
        heading: 'Charging a LiFePO4 battery with an Orion',
        paragraphs: [
          "LiFePO4 (lithium iron phosphate) batteries want specific charge voltages. The Orion has selectable charge profiles, including a lithium preset, and the settings can be adjusted in the app to match your battery maker's recommendations.",
          "It can also be set to detect when the engine is running, either from the voltage it sees or from an ignition signal. On a vehicle with a smart alternator, getting that right is the difference between a charger that works and one that sits there doing nothing. We set it up to your battery's specs and test it before handover.",
        ],
      },
      {
        heading: 'How a Victron DC-DC charger works with solar',
        paragraphs: [
          "The Orion doesn't have a solar input, so we pair it with a separate SmartSolar MPPT solar controller. Both charge the house battery side by side: drive on a sunny day and they both contribute, park up and the solar carries on alone.",
          "The SmartShunt counts what each one puts in, and with a Cerbo GX you can see the whole picture on one screen. Keeping alternator and solar charging separate also means each charger is matched to its own job.",
        ],
      },
      {
        heading: 'Sizing and installing it properly',
        paragraphs: [
          "The right charger depends on your battery's capacity, what your alternator can supply and how you travel. The cable size and length matter just as much as the charger, and it needs to be fused at both ends.",
          "That's why we design the whole system rather than sell a charger in a box. Request a dual battery system quote and we'll size the DC-DC charger, cabling and battery to work together.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Do I need a DC-DC charger if I have solar?',
        a: "For most touring setups, yes. Solar is great when you're parked in the sun, but cloudy days and shady camps happen. A DC-DC charger means every drive puts charge back into the house battery.",
      },
      {
        q: 'Will a Victron Orion work with my smart alternator?',
        a: "Yes, when it's set up correctly. The Orion can detect when the engine is running from the voltage or an ignition signal, and we configure it to suit your vehicle.",
      },
      {
        q: 'Orion XS or Orion-Tr Smart?',
        a: "Both are smart Victron DC-DC chargers. Which one we specify depends on your battery, your vehicle and the rest of the system.",
      },
      {
        q: 'Can a DC-DC charger flatten my starter battery?',
        a: "Not when it's set up properly. It's configured to charge only when the engine is running, so the starter battery is left alone when you're parked.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick for DC-DC chargers',
      text: "Victron DC-DC chargers are part of the charging, monitoring and inverter gear at the heart of our dual battery systems. Monitor and adjust them from your phone over Bluetooth, backed by a 5-year manufacturer warranty.",
    },
    related: ['victron', 'battery-isolator-switch', 'lifepo4-battery', 'victron-mppt', 'victron-smart-shunt'],
    external,
  },

  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron-mppt/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron-mppt',
    group: 'Victron',
    navLabel: 'Victron MPPT',
    summary: 'How a Victron MPPT solar controller turns panel power into a proper charge for your house battery.',
    title: 'Victron MPPT Solar Controllers for 4WD Touring | Bush Bound',
    description:
      'Victron MPPT solar controllers explained: what SmartSolar does, how to read model numbers like 100/50, and matching one to a portable panel or solar blanket.',
    h1: 'Victron MPPT solar controllers',
    intro: [
      "A Victron MPPT is the solar charge controller that sits between your solar panels and your house battery. It takes whatever the panels are producing and turns it into a safe, proper charge for the battery, getting as much as it can out of the sun along the way.",
      "People search for a Victron solar controller, a Victron MPPT and SmartSolar, and they're mostly after the same thing. Here's what it does and how we fit one into a dual battery system.",
    ],
    sections: [
      {
        heading: 'What is a Victron MPPT?',
        paragraphs: [
          "MPPT stands for maximum power point tracking. A solar panel's output changes with sunlight, temperature and shade. An MPPT controller keeps finding the point where the panel produces the most power, then converts that down to the voltage your battery needs.",
          "A basic PWM regulator ties the panel to the battery's voltage, which wastes some of what the panel could give you. An MPPT makes better use of every panel you carry, and on a touring setup where roof space and pack space are limited, that counts.",
        ],
      },
      {
        heading: 'Victron solar controller ranges: SmartSolar and BlueSolar',
        paragraphs: [
          "Victron SmartSolar controllers have Bluetooth built in, so you can see live solar yield and history in the VictronConnect app and change settings from your phone. BlueSolar is the same type of controller without built-in Bluetooth.",
          "We fit SmartSolar. Being able to see what your panels are doing makes it easy to tell whether a shady camp is costing you, and it connects to a Cerbo GX so solar shows up alongside the rest of the system.",
        ],
      },
      {
        heading: 'Victron MPPT model numbers: 100/50, 100/30 and 75/15',
        paragraphs: [
          "Victron names its MPPT controllers with two numbers. The first is the maximum panel voltage the controller can take. The second is the maximum charge current it can put into the battery, in amps. So if you've searched for a Victron MPPT 100 50, that's a controller rated for up to 100 volts from the panels and up to 50 amps into the battery.",
          "Both numbers matter. Panel voltage must never go over the first figure, and it rises on cold mornings, so we leave a margin. The second figure needs to suit the panels you're running and the battery you're charging. We check both against the panel's spec label and Victron's datasheet before we pick a model.",
        ],
      },
      {
        heading: 'Sizing an MPPT to a portable panel or solar blanket',
        paragraphs: [
          "A portable solar panel or folding solar blanket is sized the same way: match the controller to the panel's open-circuit voltage and the current it produces, with some headroom.",
          "Many portable panels and blankets come with their own regulator attached. Feeding that into an MPPT means running two controllers in a row, so we look at whether to bypass it and run the panel straight to the Victron MPPT in the vehicle. Fit an Anderson plug inlet and you just plug the blanket in when you set up camp.",
        ],
      },
      {
        heading: 'How a Victron MPPT charges a LiFePO4 battery',
        paragraphs: [
          "LiFePO4 (lithium iron phosphate) batteries want specific charge voltages. SmartSolar controllers have charge profiles you select in the app, including lithium, and the settings can be adjusted to match your battery maker's recommendations.",
          "The MPPT works side by side with your DC-DC charger. Drive and they both charge, park up and the solar carries on. The SmartShunt counts what the solar puts in, so you know whether it's keeping up with the fridge.",
        ],
      },
      {
        heading: 'Why we fit Victron solar controllers',
        paragraphs: [
          "They're reliable, configurable and part of a system that talks to itself. That's why a Victron MPPT is the solar controller in our dual battery systems. Request a quote and we'll design the solar side with the rest of your system: panel, controller, cabling and battery, sized together and tested.",
        ],
      },
    ],
    faqs: [
      {
        q: 'What does 100/50 mean on a Victron MPPT?',
        a: "The first number is the maximum panel voltage the controller can handle. The second is the maximum charge current into the battery, in amps.",
      },
      {
        q: 'SmartSolar or BlueSolar?',
        a: "SmartSolar has Bluetooth built in, so you can monitor and adjust it from your phone. That's the range we fit.",
      },
      {
        q: 'Can I plug my solar blanket into a Victron MPPT?',
        a: "Yes, as long as the blanket's voltage sits within the controller's rating. We usually fit an Anderson plug inlet and check whether the blanket's own regulator should be bypassed.",
      },
      {
        q: 'Do I need an MPPT if I already have a DC-DC charger?',
        a: "If you want solar, yes. The Victron Orion DC-DC chargers we fit don't have a solar input, so a separate MPPT handles the panels.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick for solar controllers',
      text: "Victron MPPT solar controllers are part of the charging, monitoring and inverter gear at the heart of our dual battery systems. Monitor and adjust them from your phone over Bluetooth, backed by a 5-year manufacturer warranty.",
    },
    related: ['victron', 'portable-solar-panel', 'solar-blanket', 'lifepo4-battery', 'victron-cerbo'],
    external,
  },

  // ---------------------------------------------------------------------------
  // /dual-battery-system/victron-cerbo/
  // ---------------------------------------------------------------------------
  {
    slug: 'victron-cerbo',
    group: 'Victron',
    navLabel: 'Victron Cerbo GX',
    summary: 'The Cerbo GX brings your Victron chargers, battery monitor and inverter onto one screen.',
    title: 'Victron Cerbo GX: System Monitoring Explained | Bush Bound',
    description:
      'Victron Cerbo GX explained: the hub that connects your SmartShunt, MPPT and MultiPlus, with a touchscreen in the cabin and remote monitoring through VRM.',
    h1: 'Victron Cerbo GX',
    intro: [
      "The Victron Cerbo GX is the brain of a Victron dual battery system. It's a small communications hub that connects to your battery monitor, solar controller and inverter charger, pulls all their data into one place, and lets you see and control the whole system from a touchscreen in the cabin or from your phone.",
      "On their own, each Victron device talks to the app over Bluetooth, one at a time. With a Cerbo GX, they work as one system, and you stop flicking between screens to work out what's going on.",
    ],
    sections: [
      {
        heading: 'What is a Victron Cerbo GX?',
        paragraphs: [
          "GX is Victron's family of system monitoring and control devices, and the Cerbo GX is the one we fit. It doesn't have a screen of its own. It lives in the electrical bay, connects to the other Victron gear with data cables, and drives a Victron touchscreen display in the cabin.",
          "You'll see it searched as Cerbo GX or Victron Cerbo. It's the same unit, and it's what turns a collection of good parts into a system you can read at a glance.",
        ],
      },
      {
        heading: 'What the Cerbo GX connects to',
        bullets: [
          'SmartShunt or BMV battery monitor: state of charge, voltage and current',
          'SmartSolar MPPT solar controller: live solar yield and history',
          'MultiPlus or Quattro inverter charger: AC loads, inverter status and shore power',
          'A Victron touchscreen display, so you can see it all in the cabin',
          'Wi-Fi or a wired network connection, for remote monitoring through VRM',
        ],
        paragraphs: [
          "The DC-DC charger's work still shows up too, because the SmartShunt counts every amp it puts into the battery.",
        ],
      },
      {
        heading: 'Why we specify a Victron Cerbo GX in a dual battery system',
        paragraphs: [
          "One screen tells you everything: how full the battery is, what the solar is doing, what your 240V loads are pulling and whether you're on shore power. In our builds, the Cerbo GX often drives a Victron touchscreen built into the cabinetry, right where you'll look at it.",
          "Give it an internet connection and you can check the system remotely through Victron's VRM portal, which is handy when the vehicle is parked at home or you've left the fridge running at camp. Firmware updates and settings can be handled from one place too.",
        ],
      },
      {
        heading: 'How the Cerbo GX works with a SmartShunt, MultiPlus and MPPT',
        paragraphs: [
          "The SmartShunt gives the Cerbo GX the battery's true state of charge. The MPPT reports what the solar is producing. The MultiPlus reports AC loads and inverter status, and the Cerbo GX lets you switch it on or off and set the shore power limit to suit the site you're plugged into.",
          "Put together, that's the full picture: what's coming in, what's going out and what's left. Set up properly, it also lets the devices share information so they work as a system rather than each one guessing on its own.",
        ],
      },
      {
        heading: 'Do you need a Cerbo GX?',
        paragraphs: [
          "Not every build does. A simple setup with a DC-DC charger, solar controller and SmartShunt can be read device by device in the VictronConnect app, and that's plenty for a lot of people.",
          "Once you add a MultiPlus, want a screen in the cabin or want to check on the vehicle from home, the Cerbo GX earns its place. Buy once, cry once: it's easier to plan it in at the design stage than to retrofit it later.",
        ],
      },
      {
        heading: 'Installed, set up and handed over',
        paragraphs: [
          "We connect every device, set up the touchscreen, configure remote monitoring if you want it, and walk you through what you're looking at before you drive away. Request a dual battery system quote and we'll tell you whether a Cerbo GX belongs in your build.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Does the Cerbo GX have a screen?',
        a: "No. It pairs with a Victron touchscreen display mounted in the vehicle, and you can also view the system from your phone.",
      },
      {
        q: 'Can I monitor my 4WD remotely with a Cerbo GX?',
        a: "Yes, when the Cerbo GX has an internet connection, such as through a Wi-Fi router or hotspot in the vehicle. You then check the system through Victron's VRM portal.",
      },
      {
        q: 'Can a Cerbo GX be added to an existing Victron setup?',
        a: "Usually, as long as your devices have the right data connections. We'll check what you've got and tell you what will connect.",
      },
    ],
    pick: {
      brand: 'victron',
      heading: 'Our pick for system monitoring',
      text: "Victron's monitoring gear sits at the heart of our dual battery systems. Monitor and adjust everything from your phone, backed by a 5-year manufacturer warranty.",
    },
    related: ['victron', 'victron-smart-shunt', 'victron-multiplus', 'victron-mppt', 'victron-dc-dc-charger'],
    external,
  },
];
