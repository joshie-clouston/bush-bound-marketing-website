import type { EduPage, HubContent } from './types';

/**
 * Bushman pages and the /dual-battery-system/ hub education content.
 * Follows docs/superpowers/specs/2026-12-04-12v-education-pages-brief.md: no invented specs,
 * power draw, run times, prices or awards. Model sizes are named only as search terms.
 */

const bushmanExternal = { label: 'bushman.com.au', href: 'https://bushman.com.au/' };

export const pages: EduPage[] = [
  {
    slug: 'bushman-fridge',
    group: 'Bushman',
    navLabel: 'Bushman fridges',
    summary: "Why every fridge cabinet and drawer kit we design is built around Bushman.",
    title: 'Bushman Fridges for 12v Touring Setups | Bush Bound',
    description:
      "Why we build every fridge cabinet and drawer kit around the Bushman fridge, which type suits a canopy, troopy or drawers, and how it runs on dual batteries.",
    h1: 'Bushman fridges for 12v touring setups',
    intro: [
      "If you've been looking at a Bushman fridge, you're in good company. It's the fridge we build around. Every fridge cabinet and DIY drawer kit we design at our Gold Coast workshop is made to suit Bushman, and only Bushman, so the fridge sits snug, opens fully and breathes properly.",
      "This page covers why we chose Bushman, what's in the range, which type suits your vehicle, and how a Bushman 12v fridge runs on a properly designed dual battery system. For current models and specs, go straight to the source at bushman.com.au.",
    ],
    sections: [
      {
        heading: 'Why we build around the Bushman fridge',
        paragraphs: [
          "A fridge is the one thing in your setup that runs all day, every day. Pick a cheap one and you'll find out on the first hot trip. We'd rather you buy once and cry once, which is why we standardised on Bushman.",
          "Sticking to one range means we know exactly how each fridge fits. Every cabinet is designed around its size, door swing and ventilation, so there's no guessing, no packing it in with offcuts and no fridge cooking itself in a box with nowhere for the heat to go.",
        ],
        bullets: [
          'Front-opening uprights, so you grab what you need like the fridge at home, without unpacking the back of the car.',
          'Backed by a 7-year manufacturer warranty, so you are covered for the long haul.',
          'We fit them in our own builds and trust them on corrugations, heat and long trips.',
        ],
      },
      {
        heading: "What's in the Bushman range",
        paragraphs: [
          "Whether you call it a Bushman fridge or a bushmans fridge (plenty of people search both), the range covers a few different shapes. Each one suits a different kind of vehicle and a different way of packing.",
        ],
        bullets: [
          'Upright fridges: front-opening, so everything is at eye level and you are not digging to the bottom of a chest. This is the style most of our cabinets are built around.',
          'Drawer fridges: made to live inside a drawer system, so the fridge slides out instead of sitting on top of everything else.',
          'Chest fridges: the classic top-opening shape, for people who want a portable fridge they can lift in and out.',
          'Fridge freezers: people often search for a Bushman fridge freezer. Check bushman.com.au for which current models offer freezer space, and how it is set up.',
        ],
      },
      {
        heading: 'The Bushman Roadie',
        paragraphs: [
          "The Roadie is a name a lot of people search for when they start looking at Bushman. Models change over time, so rather than quote sizes or figures that might be out of date, we'll point you to bushman.com.au for the current Roadie line-up.",
          "What we can tell you is how to think about it. Work out where the fridge will live, how you'll get into it, and how much power you can give it. Then pick the model. Bring that thinking to us and we'll tell you honestly whether a Roadie, an upright or a drawer fridge suits your build best.",
        ],
      },
      {
        heading: 'Which type suits a canopy, a troopy or a drawer system?',
        paragraphs: [
          "There's no single right answer, but there is a right answer for your vehicle. Here's how we usually think about it.",
        ],
        bullets: [
          'Ute canopy: an upright in its own cabinet works well, because you open the canopy door and the fridge door and everything is right there.',
          'Troopy or van: an upright is hard to beat. It uses height instead of floor space, and you can open it from inside or out depending on the layout.',
          'Wagon with a drawer system: a drawer fridge slots in beside the drawers, or an upright cabinet sits alongside them. It comes down to how you pack and what else needs the space.',
          'Weekend warrior who swaps vehicles: a portable chest fridge can make sense, as long as it has a proper power outlet and a safe tie-down point.',
        ],
      },
      {
        heading: 'How a Bushman 12v fridge runs on a dual battery system',
        paragraphs: [
          "Any 12v compressor fridge is only as good as the power behind it. Run it off the start battery and you risk a flat battery and a long walk. Run it off an undersized house battery and it'll cut out when you need it most.",
          "We design the dual battery system around the fridge and everything else you run: a house battery sized for your trips, a DC-DC charger to top it up while you drive, solar for when you're parked, and a dedicated, fused circuit to the fridge with cable sized for the run so it gets the voltage it needs. Real power use depends on the weather, how often the door opens, ventilation and the temperature you set, so we size for how you actually travel. Bushman publishes current figures on its site.",
        ],
      },
    ],
    faqs: [
      {
        q: "Is it Bushman fridge or bushmans fridge?",
        a: "The brand is Bushman. Lots of people search for a bushmans fridge, and they mean the same thing. Either way, it's the fridge range we design our cabinets and drawer kits around.",
      },
      {
        q: 'What warranty do Bushman fridges have?',
        a: "Bushman back their fridges with a 7-year manufacturer warranty. Our own 12-month workmanship warranty covers the cabinetry and install we do around it.",
      },
      {
        q: 'Can you build a cabinet around a Bushman fridge I already own?',
        a: "Yes. If you've already got a Bushman, we'll build the cabinet or drawer system around it. For DIY drawer kits, choose the cabinetry only option.",
      },
      {
        q: 'How long will a Bushman fridge run on my battery?',
        a: "It depends on the battery, the weather, how often you open it and how well it's ventilated, so we won't throw a number at you. We size your dual battery system around your fridge and how you travel, and check Bushman's current figures for the model you choose.",
      },
    ],
    pick: {
      brand: 'bushman',
      heading: 'Our pick: Bushman fridges',
      text: "Every DIY drawer kit and fridge cabinet we design is built around Bushman fridges. The front-opening uprights mean you grab what you need like the fridge at home, and they're backed by a 7-year manufacturer warranty.",
    },
    related: ['12v-fridge', 'bushman-upright-fridge', 'bushman-drawer-fridge', '100ah-lithium-battery', '/4wd-drawers'],
    external: bushmanExternal,
  },
  {
    slug: 'bushman-upright-fridge',
    group: 'Bushman',
    navLabel: 'Bushman upright fridges',
    summary: 'When an upright beats a chest or drawer fridge, and how we install one.',
    title: 'Bushman Upright Fridge: Sizes, Power and Fit | Bush Bound',
    description:
      "When a Bushman upright fridge beats a chest or drawer fridge, the sizes people look for, what drives power use, and how we install one in a canopy or troopy.",
    h1: 'Bushman upright fridges',
    intro: [
      "A Bushman upright fridge opens from the front, like the fridge in your kitchen. No digging to the bottom of a chest, no lifting the esky-style lid while everything else in the car sits on top of it. It's the style most of our fridge cabinets are built around, and for a lot of builds it's simply the better way to live out of a vehicle.",
      "Here's when an upright makes sense, the sizes people look at, what affects power use, and how we install one so it fits properly and stays cool.",
    ],
    sections: [
      {
        heading: 'When is an upright better than a chest or a drawer fridge?',
        paragraphs: [
          "An upright earns its place when you want everything at a glance. Open the door and the milk, the meat and the drinks are all in view. You grab what you need and shut it again, rather than holding the lid open while you hunt around.",
        ],
        bullets: [
          'You use height, not floor space, which matters in a troopy, a van or a canopy where the floor is already full.',
          'Nothing gets stacked on top of the fridge, so you are not unpacking the car to get a drink.',
          'It pairs well with a cabinet, so it stays put on corrugations and looks like part of the build, not an afterthought.',
          'A chest or drawer fridge can still suit a wagon with a low roof line or a full drawer system. We will tell you straight which works better for yours.',
        ],
      },
      {
        heading: 'Choosing a Bushman upright fridge: the sizes people look for',
        paragraphs: [
          "Most people start by searching for a size. A Bushman 85L upright fridge and a Bushman 130L fridge are two of the sizes people look for most. Bushman's current line-up and exact dimensions are on bushman.com.au, so check there before you lock anything in.",
          "Bigger isn't automatically better. A larger fridge takes more space and more power to keep cool. A smaller one that's packed sensibly can do the job for a couple on a long weekend. Think about how many people you feed, how long you go between shops, and whether you want freezer space. Then match the size to the space in your vehicle, not the other way around.",
        ],
      },
      {
        heading: 'How much power does an upright use?',
        paragraphs: [
          "We won't give you a made-up number, because the honest answer is that it depends. Power use on any 12v fridge comes down to a handful of things:",
        ],
        bullets: [
          'The outside temperature, and how hot the inside of the vehicle or canopy gets.',
          'How often the door is opened, and how long it stays open.',
          'How well the fridge can get rid of heat, which is why ventilation in the cabinet matters so much.',
          'The temperature you set it to, and whether you are freezing anything.',
          'How full it is, and whether you load it with warm drinks or pre-chilled food.',
        ],
      },
      {
        heading: 'Running a Bushman upright on your dual battery system',
        paragraphs: [
          "Bushman publishes current power figures for each model on its site. We take those, plus how you travel, and size the house battery, DC-DC charger and solar so the fridge keeps running when you're parked up for a few days. A battery monitor then shows you what it really uses on your trips, so there's no guesswork.",
          "The fridge gets its own fused circuit from the house battery, with cable sized for the run so it isn't starved of voltage and cutting out. It's the kind of detail that's invisible when it's done right and a headache when it's not.",
        ],
      },
      {
        heading: 'How we install one in a canopy or touring setup',
        paragraphs: [
          "Every cabinet we build is designed around the exact size, door swing and ventilation of Bushman fridges. That means the door opens fully, the fridge sits snug without rattling, and the hot air has somewhere to go.",
          "In a canopy, we usually set the fridge up so you can open the canopy door and the fridge door in one move. In a troopy or van, we plan the layout so you can reach it from wherever you'll be standing most. People also ask about a Bushman caravan fridge. The same thinking applies: proper ventilation, a secure mount and a well-designed power supply. Then we wire it in, test it and hand it over working.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a Bushman upright fridge good for a ute canopy?',
        a: "It's one of our favourite setups. Open the canopy door, open the fridge door, and everything is right in front of you. We build the cabinet around the fridge so it's secure and properly ventilated.",
      },
      {
        q: 'Should I get the 85L or the 130L?',
        a: "It depends on how many people you're feeding, how long you go between shops, and how much space and power you've got. Check bushman.com.au for the current sizes and dimensions, then talk to us about what fits your vehicle and your battery.",
      },
      {
        q: 'Do upright fridges use more power than chest fridges?',
        a: "We don't make blanket claims either way. Power use depends on the model, the conditions, ventilation and how you use it. Bushman publishes current figures for each model, and we size your system around the one you choose.",
      },
      {
        q: 'Can you fit a Bushman upright I already have?',
        a: "Yes. We'll design the cabinet around your fridge and wire it into your dual battery system properly.",
      },
    ],
    pick: {
      brand: 'bushman',
      heading: 'Our pick: Bushman upright fridges',
      text: "Front-opening uprights mean you grab what you need like the fridge at home. Every fridge cabinet we design is built around Bushman, and their fridges are backed by a 7-year manufacturer warranty.",
    },
    related: ['bushman-fridge', '12v-fridge', 'lifepo4-battery', 'portable-solar-panel'],
    external: bushmanExternal,
  },
  {
    slug: 'bushman-drawer-fridge',
    group: 'Bushman',
    navLabel: 'Bushman drawer fridges',
    summary: 'A fridge that lives in your 4WD drawer system, and how we wire it in.',
    title: 'Bushman Drawer Fridge for 4WD Drawer Systems | Bush Bound',
    description:
      "What a Bushman drawer fridge is, when it beats a chest fridge, how it fits a 4WD drawer system, and how we wire it into a dual battery system to keep it cold.",
    h1: 'Bushman drawer fridges',
    intro: [
      "A Bushman drawer fridge is made to live inside a drawer system, so it slides out to meet you instead of sitting on top of everything in the back of the car. If you're building a wagon with drawers, it's one of the neatest ways to keep cold food handy without giving up the whole cargo area.",
      "Plenty of people search for a bushmans drawer fridge too. Same thing. Here's how it works, when it's the right call, and how we fit and wire one properly.",
    ],
    sections: [
      {
        heading: 'What is a Bushman drawer fridge?',
        paragraphs: [
          "It's a 12v fridge built to sit low and slide out, so it becomes part of your drawer system rather than a box you strap down on top of it. You get at your food by pulling it out, not by climbing into the back and lifting a lid.",
          "Bushman's current drawer fridge models, sizes and dimensions are on bushman.com.au. Check there for the latest, then talk to us about how it fits your vehicle.",
        ],
      },
      {
        heading: 'When is a drawer fridge better than a chest?',
        paragraphs: [
          "A chest fridge is fine if it's the only thing in the back. As soon as you add drawers, recovery gear and bags, a chest ends up buried. A drawer fridge solves that.",
        ],
        bullets: [
          'It keeps the top of your drawer system clear for gear, so the fridge is never under the pile.',
          'It slides out to you, which is easier on your back and quicker at a roadside stop.',
          'It sits low in the vehicle, which helps keep weight down where it belongs.',
          'If you want everything at eye level, or you run a troopy or canopy, an upright may suit you better. We will help you pick.',
        ],
      },
      {
        heading: 'How a drawer fridge fits a 4WD drawer system',
        paragraphs: [
          "In our wagon drawer system, the drawer fridge sits on one side in place of a drawer. Its cabinet is taller than a standard drawer, so we design the rest of the layout around it to avoid dead space. That's also why some options, like folding table storage, don't pair with the drawer fridge in our DIY kits.",
          "Because every cabinet is designed around the exact size and ventilation of Bushman fridges, the fridge sits snug, slides properly and can get rid of its heat. A fridge jammed into a box with no airflow will work harder and struggle on hot days. See our 4WD drawers page for full drawer fit outs.",
        ],
      },
      {
        heading: 'Wiring a Bushman drawer fridge into your dual battery system',
        paragraphs: [
          "A drawer fridge moves every time you open it, so the wiring has to move with it without chafing, pinching or pulling loose. We route and protect the cable so it handles years of opening, closing and corrugations, and we give the fridge its own fused circuit from the house battery.",
          "Then we size the system around it, the same way we would for any fridge. The house battery, DC-DC charger and solar are matched to your fridge and everything else you run, so it stays cold when you're parked up for a few days. Bushman publishes current power figures for each model, and a battery monitor shows you what it really uses on your trips. Every system is tested before it leaves the workshop.",
        ],
      },
      {
        heading: 'Getting the whole setup right',
        paragraphs: [
          "The fridge, the drawers and the power system all affect each other. Choose them separately and you can end up with a fridge that doesn't fit, a battery that can't keep up, or wiring that wasn't planned for a sliding fridge. We design all three together, install them, and test the lot, so you pick up a vehicle that's ready to go. If you already have a Bushman drawer fridge, we can build the drawers around it.",
        ],
      },
    ],
    faqs: [
      {
        q: 'Is a bushmans drawer fridge the same as a Bushman drawer fridge?',
        a: "Yes. The brand is Bushman, and people search both spellings. It's the drawer fridge we design our drawer systems around.",
      },
      {
        q: 'Can a drawer fridge go in a DIY drawer kit?',
        a: "Yes. Our DIY drawer kit builder offers a drawer fridge option, which sits on one side in place of a drawer. Some storage options don't pair with it because of the taller cabinet, and the builder shows you which.",
      },
      {
        q: 'Will a drawer fridge run off my start battery?',
        a: "We don't recommend it. A fridge on the start battery risks leaving you unable to start the car. A dual battery system keeps the fridge on its own house battery, charged by a DC-DC charger and solar.",
      },
      {
        q: 'Should I get a drawer fridge or an upright?',
        a: "In a wagon with drawers, a drawer fridge keeps everything low and tidy. In a canopy, troopy or van, an upright usually wins because it uses height and opens from the front. Tell us about your vehicle and we'll give you a straight answer.",
      },
    ],
    pick: {
      brand: 'bushman',
      heading: 'Our pick: Bushman drawer fridges',
      text: "Every DIY drawer kit and fridge cabinet we design is built around Bushman fridges, so the fit, sliding action and ventilation are planned from the start. They're backed by a 7-year manufacturer warranty.",
    },
    related: ['bushman-fridge', '12v-fridge', '/4wd-drawers', '100ah-lithium-battery'],
    external: bushmanExternal,
  },
];

export const hub: HubContent = {
  intro: [
    "A dual battery system gives your 4WD, ute or van a second battery that runs your fridge, lights, chargers and 240V gear, while your start battery is kept for one job: starting the car. Done properly, it means cold drinks at camp and no flat battery at the trailhead.",
    "You'll see plenty of dual battery kits sold as a box of parts. A kit can be a decent starting point, but a reliable dual battery setup comes from how the parts are chosen, sized, wired and tested together. That's what we design and install at our Gold Coast workshop.",
  ],
  sections: [
    {
      heading: 'What is a dual battery system?',
      paragraphs: [
        "It's two separate batteries doing two separate jobs. The start battery cranks the engine. The second battery, usually called the house or auxiliary battery, runs everything else. The system keeps them apart so camping loads can never drain the battery you need to get home.",
        "Most touring setups now use a lithium house battery, because it's lighter for the energy it stores and handles being run down and recharged day after day. The rest of the system is there to charge that battery, protect it, and get its power safely to the things you want to run.",
      ],
    },
    {
      heading: 'How does a dual battery system work?',
      paragraphs: [
        "While you drive, the alternator charges the start battery first. A DC-DC charger takes power from the start side and charges the house battery with the right profile for its chemistry. That matters because many modern vehicles have smart alternators that vary their output, and a lithium house battery needs a proper charge profile to get full and stay healthy.",
        "When you're parked, solar takes over through a solar controller, often an MPPT, which gets more out of your panels. At home or on a powered site, a mains charger or inverter charger can top it up too. A battery monitor keeps track of what's going in and out, so you know where you stand.",
      ],
      bullets: [
        'Start battery: starts the engine and stays protected.',
        'DC-DC charger: charges the house battery from the alternator while you drive.',
        'House battery: stores the power for your camping loads.',
        'Solar and a solar controller: recharge the house battery when you are parked.',
        'Battery monitor: shows charge, use and what is left.',
      ],
    },
    {
      heading: 'How is a dual battery setup wired?',
      paragraphs: [
        "At a high level, the start battery feeds the DC-DC charger, the DC-DC charger feeds the house battery, and the house battery feeds a fused distribution point that supplies each circuit. Solar comes in through its own controller, often on an Anderson plug so portable panels connect and disconnect easily. A shunt on the house battery measures everything for the battery monitor, and an isolator lets you shut the system down safely.",
        "The details are where it goes right or wrong. Every cable needs to be sized for its load and run length, every circuit needs the right protection close to the battery, and every connection needs to be crimped, supported and protected from heat, vibration and chafing. That's why we don't publish step-by-step wiring instructions with cable sizes and fuse ratings. They depend entirely on your vehicle, your loads and your layout, and a wrong number is a fire risk. We design each system as a whole, then build and test it.",
      ],
    },
    {
      heading: 'How do you run a fridge on a dual battery system?',
      paragraphs: [
        "The fridge is usually the biggest load in a touring setup, because it runs around the clock. It should run from the house battery on its own fused circuit, with cable sized so the fridge gets the voltage it needs and doesn't trip its low-voltage cut-out.",
        "How long it runs depends on the fridge, the weather, how often the lid or door opens, and how well it's ventilated. We size the house battery and solar around your fridge and how you travel, and we build the fridge cabinet so it can breathe. Every fridge cabinet we design is built around Bushman fridges for that reason.",
      ],
    },
    {
      heading: 'How do you get a 240 volt powerpoint in the car?',
      paragraphs: [
        "You add an inverter. It turns the 12V DC from your house battery into 240V AC, so you can plug in a laptop charger, camera gear, power tool chargers or kitchen appliances. For anything sensitive, you want a pure sine wave inverter, which produces clean power like a wall socket at home.",
        "An inverter charger goes a step further: it runs your 240V gear on the road and charges the house battery when you plug into mains power. Either way, the inverter has to be matched to the battery, cable and protection behind it, because high-power 240V appliances draw a lot of current from the 12V side.",
      ],
    },
    {
      heading: 'What size battery, inverter and solar do you need?',
      paragraphs: [
        "There's no one-size answer, and anyone who gives you one without asking questions is guessing. Here's the method we use.",
      ],
      bullets: [
        'List everything you want to run, and how long each runs in a typical day.',
        'Add up your daily energy use, then decide how many days you want to go without driving or sun.',
        'Size the house battery to cover that, with headroom so you are not running it flat every day.',
        'Size the inverter to the biggest 240V appliance you will run at once, including any start-up surge, then make sure the battery and cabling can support it.',
        'Size the DC-DC charger and solar to put back what you use, based on how much you drive and where and when you travel.',
      ],
    },
  ],
  faqs: [
    {
      q: 'Do I need a DC-DC charger, or will a basic isolator do?',
      a: "For most modern vehicles with a lithium house battery, a DC-DC charger is the better choice. It charges the house battery with the right profile and copes with smart alternators. A basic isolator or VSR simply connects the batteries, which can leave a lithium battery undercharged.",
    },
    {
      q: 'Can I buy a dual battery kit and fit it myself?',
      a: "A dual battery kit gives you parts, not a design. The sizing, cable runs, circuit protection and testing are what make it safe and reliable. We design and install the whole system so it works as one, and it's done right the first time.",
    },
    {
      q: 'Should my house battery be lithium or AGM?',
      a: "Most touring setups we build use lithium, specifically LiFePO4, because it's lighter for the energy it stores and handles daily cycling well. The right choice still depends on your loads, your budget and how you travel, so we work through it with you.",
    },
    {
      q: 'Do I need solar on my dual battery system?',
      a: "If you stay put for more than a day or two, solar is what keeps the fridge running without starting the car. If you drive most days, the DC-DC charger may do most of the work. We size both around how you actually travel.",
    },
    {
      q: 'Can you upgrade my existing dual battery setup?',
      a: "Often, yes. We'll look at what you've got, keep what's sound, and replace or add what's needed so the whole system works together and is tested before you head off.",
    },
  ],
};
