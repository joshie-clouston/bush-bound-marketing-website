# Bush Bound 12V education pages: website build brief

4 December 2026 (Australia/Brisbane). Paste this into the website development chat. Keyword volumes are Google Keyword Planner monthly searches for Australia, then Queensland, then Gold Coast, from read-only runs on 4 Dec 2026. Do not invent numbers, specs or test results. "no data" means Planner returned no metrics, not zero.

## Goal and funnel

These pages educate people who are already looking at the parts of a 12V touring setup (fridges, inverters, lithium, solar, Anderson plugs, isolators, Victron and Bushman). Each page should leave them one clear next step: a dual battery system design and install enquiry with Bush Bound.

The path is:

1. They land on an education page from search (the part or brand they already typed).
2. They learn what the part does, how it fits a 4WD or touring dual battery system, and what to ask before they buy.
3. They are pointed up to the hub at `/dual-battery-system/` and invited to request a quote for a system designed and installed as a whole, not a box of parts.

Do not turn these into generic product-shop pages. Bush Bound's offer is the system, the install and the testing behind the product choices.

## Sitemap

All of these sit under the hub.

```
/dual-battery-system/                          Hub. Primary: dual battery system (2,900 / 880 / 70)
  Inverters
    /pure-sine-wave-inverter/                  Primary: pure sine wave inverter (1,300 / 320 / 30)
    /2000w-inverter/                           Primary: 2000w inverter (2,900 / 720 / 70)
    /12-volt-to-240-volt-inverter/             Primary: 12 volt to 240 volt inverter (1,300 / 320 / 30)
  Batteries
    /lifepo4-battery/                          Primary: lifepo4 battery (6,600 / 1,300 / 140)
    /100ah-lithium-battery/                    Primary: 100ah lithium battery (2,900 / 880 / 70)
  Fridges
    /12v-fridge/                               Primary: 12v fridge (5,400 / 1,300 / 170)
  Solar
    /portable-solar-panel/                     Primary: portable solar panel (2,900 / 720 / 70)
    /solar-blanket/                            Primary: folding solar blanket (320 / 110 / 10)
  Accessories
    /anderson-plug/                            Primary: anderson plug (14,800 / 3,600 / 390)
    /battery-isolator-switch/                  Primary: battery isolator switch (2,900 / 720 / 70)
  Victron (brand we use)
    /victron/                                  Primary: victron (6,600 / 1,600 / 170)
    /victron-smart-shunt/                      Primary: victron smart shunt (2,900 / 880 / 90)
    /victron-multiplus/                        Primary: victron multiplus (720 / 210 / 20)
    /victron-dc-dc-charger/                    Primary: victron dc dc charger (2,400 / 880 / 70)
    /victron-mppt/                             Primary: victron mppt (1,600 / 590 / 50)
    /victron-cerbo/                            Primary: victron cerbo gx (720 / 210 / 30)
  Bushman (brand we use)
    /bushman-fridge/                           Primary: bushman fridge (5,400 / 1,300 / 110)
    /bushman-upright-fridge/                   Primary: bushman upright fridge (1,300 / 390 / 30)
    /bushman-drawer-fridge/                    Primary: bushman drawer fridge (480 / 110 / 10)
```

Full URL example: `/dual-battery-system/victron-smart-shunt/`.

Do not build first-wave pages for Dometic, Engel or other fridge brands. Do not build `/lithium-battery-4wd/` (only 70 AU). Do not use model codes such as "bushman dc65" as titles (no data). Victron Lynx (lynx distributor 480), Victron Quattro (140), Victron BMV 712 (320) and Bushman Roadie (110) are sections, not separate URLs in this wave.

## Shared rules

- Australian English. No em dashes.
- "Fit out" is two words, never "fitout".
- In headings, write "12v" not "12 volt", except on `/12-volt-to-240-volt-inverter/`. That page's primary phrase is the spelled-out version (1,300 AU) and is much larger than "inverter 12v to 240v" (320).
- Write LiFePO4 in headings, and spell out lithium iron phosphate once on the page.
- Premium positioning: buy once, cry once. Educate so people do not buy the undersized or disposable option. Do not trash competitors by name.
- Every page ends with a CTA to request a dual battery system quote (design and install). Secondary CTA: back to `/dual-battery-system/`.
- Internal links: always up to the hub, across to sibling pages that complete the system, and to `/4wd-drawers/` from any drawer fridge content.
- Outbound brand links: Victron pages link to the official product page on [victronenergy.com](https://www.victronenergy.com/). Bushman pages link to the official product or category page on [bushman.com.au](https://bushman.com.au/). Use rel attributes the site already uses for external links. Do not invent prices, warranties or specs. Cite the brand if a figure is needed, or leave a placeholder for Josh.
- "Why we choose it" blocks are mandatory on Victron and Bushman pages, and welcome on the part pages where a product choice is made. Use this placeholder only, until Josh supplies the real notes:

  `[JOSH TO ADD: why Bush Bound specifies this, from testing and installs. Do not invent test results, run times, failure stories or comparisons.]`

- Do not invent amp ratings, watt hours, cable sizes, charge rates or inverter continuous vs peak figures. If a number is required, leave a placeholder or quote the manufacturer's current datasheet and date it.
- Anderson sizes: Josh mentioned "50 amp or 150 amp". Confirm with Josh before this copy goes live. Official Anderson Power Products SB model names are SB50, SB120, SB175 and SB350 ([andersonpower.com](https://www.andersonpower.com/)). There is no standard "150 amp" SB model. Search demand matches those models: 50 amp 1,000 AU, 175 amp 480, 120 amp 390, 350 amp 140. "150 amp anderson plug" is only 40. The model number is also not the same as every published rating. For example, Anderson's SB50 datasheet lists a CSA figure of 50A and a UL 1977 figure of up to 120A, depending on wire size and conditions. The page should say "choose the SB size and cable that match the load, then cite the current datasheet", not "always use 50 amp or 150 amp".
- Solar blanket page: the head term "solar blanket" (6,600 AU) is mixed with swimming pool covers. The H1 and first paragraph must say this is about portable solar blankets for camping and 4WD, not pool covers.
- Test every new page on iPhone-sized Safari before it goes live.
- Keyword list for implementation: `/workspace/keyword-exports/bushbound-12v-target-pages-2026-12-04.csv`.

## The pages

Volumes below are AU / QLD / Gold Coast.

### /dual-battery-system/

- Primary: dual battery system (2,900 / 880 / 70)
- Support: dual battery kit (1,300 / 320 / 30), dual battery setup (880 / 210 / 20), dc dc charger (9,900 / 2,900 / 260, mostly people buying the part)
- Intent: learn how a system works, then enquire about design and install
- H1: Dual battery systems for 4WD and touring
- Answer: What is a dual battery system? How does it work? How do you wire one? How do you run a fridge? How do you get a 240 volt powerpoint in the car? What size battery, inverter and solar do you need?
- Links: down to every child page in this brief. Local install ads still sit on this offer, not on the education children.
- Why we choose it: optional short system-level placeholder.

### /dual-battery-system/pure-sine-wave-inverter/

- Primary: pure sine wave inverter (1,300 / 320 / 30)
- Support: inverter for car (1,000 / 210 / 30)
- Intent: understand why sine wave quality matters before buying
- H1: Pure sine wave inverters for 4WD and touring
- Answer: What is a pure sine wave inverter? Why does it matter for fridges, chargers and tools? What happens if you use a modified sine wave unit? How does it fit a dual battery system?
- Links: hub, 2000w inverter (sizing), 12 volt to 240 volt inverter, Victron MultiPlus, LiFePO4
- Why we choose it: placeholder, then link to Victron MultiPlus or Phoenix as relevant

### /dual-battery-system/2000w-inverter/

- Primary: 2000w inverter (2,900 / 720 / 70)
- Support: 3000w inverter (2,900 AU, QLD and GC not pulled), 1000w inverter (1,000 / 320 / 30), 1500w inverter (720 / 210 / 20), victron inverter 3000w (880 / 260 / 20), victron inverter 2000w (480 / 140 / 10)
- Intent: size an inverter. This is a sizing and education page, not a 2000w-only product sheet.
- H1: 2000w inverters, and how to choose the right size
- Answer: What can a 2000w inverter run? When do you need 1000w, 1500w or 3000w? What is continuous vs peak? What battery and cable does a 2000w unit need? Can a dual battery system support it?
- Links: hub, pure sine wave, 12 volt to 240 volt inverter, Victron MultiPlus, 100ah lithium, LiFePO4
- Why we choose it: placeholder

### /dual-battery-system/12-volt-to-240-volt-inverter/

- Primary: 12 volt to 240 volt inverter (1,300 / 320 / 30)
- Support: inverter 12v to 240v (320 / 70 / 10)
- Intent: "how do I get a powerpoint in the car?"
- H1: 12 volt to 240 volt inverters for cars and 4WD (keep the spelled-out primary in the H1)
- Answer: How does a 12 volt to 240 volt inverter work? What can you plug in? Do you need a pure sine wave unit? How is it wired into a dual battery system?
- Links: hub, pure sine wave, 2000w inverter, Victron MultiPlus, Anderson plug
- Why we choose it: placeholder

### /dual-battery-system/lifepo4-battery/

- Primary: lifepo4 battery (6,600 / 1,300 / 140)
- Support: lifepo4 (1,600 / 390 / 40), lithium deep cycle (1,600 / 480 / 40), lithium battery 12v (1,300 / 390 / 40), victron lithium battery (480 / 140 / 20)
- Intent: understand the chemistry and why it is used in touring systems
- H1: LiFePO4 batteries for dual battery systems
- Answer: What is a LiFePO4 battery? How is it different from AGM? What size do you need? How do you charge one with a DC-DC charger and solar? Why do we use this chemistry?
- Links: hub, 100ah lithium battery, Victron DC-DC, Victron MPPT, Victron SmartShunt, 12v fridge
- Why we choose it: placeholder (including any Victron lithium we actually specify)
- Do not target "lithium battery 4wd" (70 AU) as a primary

### /dual-battery-system/100ah-lithium-battery/

- Primary: 100ah lithium battery (2,900 / 880 / 70)
- Support: 100 amp lithium battery (720 / 210 / 20), 100ah lithium (140 / 40 / 10, do not use the short form in the H1)
- Intent: size a battery. 100ah is the common starting size, not the only size.
- H1: 100ah lithium batteries, and how to size a house battery
- Answer: What will a 100ah lithium battery run? How long will it run a 12v fridge? When do you need more than 100ah? How do you charge it?
- Links: hub, LiFePO4, 12v fridge, Victron SmartShunt, Victron DC-DC, 2000w inverter
- Why we choose it: placeholder
- Do not invent run-time figures. Leave a placeholder or use a labelled example with inputs Josh supplies.

### /dual-battery-system/12v-fridge/

- Primary: 12v fridge (5,400 / 1,300 / 170). Same pool as 12v freezer.
- Support: car fridge (12,100 / 2,400 / 260, broad, includes mini car fridges, use in a section not as the only H1), camping fridge (6,600 / 1,900 / 260), fridge freezer 12v (1,600 / 590 / 50), drawer fridge 12v (1,600 / 480 / 40), 12v upright fridge (1,300 / 390 / 30), 4wd fridge (590 / 110 / 10), best 12v fridge (210 / 50 / 10)
- Intent: choose a 12v fridge type that will run on a dual battery system
- H1: 12v fridges for cars, camping and 4WD
- Answer: What is a 12v fridge? How is a car fridge different from a camping fridge or a 4WD fridge? Drawer vs upright vs chest? How much power does one use? What size battery and solar do you need to run one?
- Links: hub, LiFePO4, 100ah lithium, portable solar, Bushman fridge, Bushman upright, Bushman drawer, `/4wd-drawers/` from the drawer section
- Why we choose it: short pointer to the Bushman pages, then the placeholder
- Do not build Dometic or Engel pages. A short "brands people compare" mention is enough if needed. Do not invent comparisons.

### /dual-battery-system/portable-solar-panel/

- Primary: portable solar panel (2,900 / 720 / 70)
- Support: camping solar panels (2,900 / 720 / 70, same pool as solar power for camping), folding solar panel (1,900 / 590 / 50), solar regulator (2,900 / 880 / 70), mppt (1,300 / 320 / 30), 4wd solar panel (390 / 110 / 10)
- Intent: add portable or folding solar to a touring system
- H1: Portable solar panels for camping and 4WD
- Answer: What size portable solar panel do you need? Folding vs rigid? What is a solar regulator, and why MPPT? How does it charge a LiFePO4 house battery? How does it sit with a DC-DC charger?
- Links: hub, solar blanket, Victron MPPT, LiFePO4, 12v fridge
- Why we choose it: placeholder
- Do not use "4wd solar" (30 AU) as the primary. Do not use "solar blanket" as the H1 on this page.

### /dual-battery-system/solar-blanket/

- Primary: folding solar blanket (320 / 110 / 10)
- Support: solar blanket camping (260 / 70 / 10), portable solar blanket (210 / 50 / 10), solar blanket 12v (110 / 30 / 10), 300w solar blanket (720 / 210 / 20), solar blanket 200w (590 / 170 / 10), solar blanket (6,600 / 1,900 / 170, mixed with pool covers), 4wd solar blanket (20 / 10 / 10), solar blanket 4wd (no data)
- Intent: portable camping and 4WD solar blankets, not pool covers
- H1: Portable solar blankets for camping and 4WD
- Opening paragraph must say this page is about folding and portable solar blankets for touring, not swimming pool covers.
- Answer: What is a solar blanket for camping or 4WD? How is it different from a folding solar panel? What wattage do you need? How do you connect it (including Anderson plugs)? Will it charge a LiFePO4 battery through an MPPT?
- Links: hub, portable solar panel, Victron MPPT, Anderson plug, LiFePO4
- Why we choose it: placeholder
- Rank for the camping and folding phrases first. The generic "solar blanket" term is a bonus, not the only target.

### /dual-battery-system/anderson-plug/

- Primary: anderson plug (14,800 / 3,600 / 390)
- Support: 50 amp anderson plug (1,000 / 260 / 20), anderson plug sizes (590 / 170 / 10), 175 amp anderson plug (480 / 140 / 10), 50a anderson plug (480 / 110 / 10), 120 amp anderson plug (390 / 110 / 10), 350 amp anderson plug (140 / 40 / 10), 150 amp anderson plug (40 / 10 / 10)
- Intent: education on a common connector, not a product-shop page for plugs
- H1: Anderson plugs: when to use them, and how to choose the size
- Answer: What is an Anderson plug? When and why should you use one in a 12V system? Which loads need a larger SB size? What is the difference between SB50, SB120, SB175 and SB350? Why does the cable size matter as much as the plug? (Leave the 50 vs 150 amp question until Josh confirms. Do not present 150 amp as a standard size.)
- Links: hub, solar blanket, portable solar, 12 volt to 240 volt inverter, battery isolator switch, Victron Lynx section on the Victron overview
- Why we choose it: placeholder for the sizes Bush Bound actually fits
- This is worth ranking for because the connector is everywhere in this world. Keep the tone educational: when, why, and get the rating right.

### /dual-battery-system/battery-isolator-switch/

- Primary: battery isolator switch (2,900 / 720 / 70)
- Support: battery isolation switch (2,900 AU, same pool, include this spelling; QLD and GC not pulled for it), battery isolator (1,900 / 480 / 40), dual battery isolator (720 / 170 / 10), battery isolator switch 12v (480 / 140 / 10)
- Intent: understand isolation in a dual battery system
- H1: Battery isolator switches for dual battery systems
- Answer: What is a battery isolator switch? Is it the same as a battery isolation switch? How is it different from a DC-DC charger? When do you still need a manual isolator? What is a dual battery isolator?
- Links: hub, Victron DC-DC, Victron SmartShunt, Anderson plug, LiFePO4
- Why we choose it: placeholder
- Do not target bare "isolator switch" (2,400 AU). That term is mixed with generic electrical and AC isolators.

### /dual-battery-system/victron/

- Primary: victron (6,600 / 1,600 / 170)
- Support: victron energy (1,000 / 320 / 40), victron lynx distributor (480 / 140 / 20, section), victron quattro (140 AU, section)
- Intent: why Bush Bound specifies Victron in its dual battery systems
- H1: Victron gear we use in our dual battery systems
- Answer: What Victron products do we use, and where does each one sit in the system? What is a MultiPlus, an Orion DC-DC, a SmartSolar MPPT, a SmartShunt, a Cerbo GX and a Lynx distributor? Why do we choose this kit?
- Links: hub, and every Victron child page. Section links for Lynx and Quattro. Outbound to [victronenergy.com](https://www.victronenergy.com/).
- Why we choose it: placeholder. This is the overview "why Victron" page.
- Do not build a Victron solar panel page unless Josh confirms Bush Bound sells or specifies Victron panels ("victron solar panels" is 590 AU). "victron battery charger" (1,900) and "victron blue smart charger" (590) include mains chargers. Do not use those as the DC-DC page title.

### /dual-battery-system/victron-smart-shunt/

- Primary: victron smart shunt (2,900 / 880 / 90)
- Support: victron shunt (1,300 / 390 / 40), victron battery monitor (1,000 / 320 / 30), smart shunt (590 / 170 / 10), victron bmv 712 (320 / 90 / 10, section)
- Intent: battery monitoring in a dual battery system
- H1: Victron SmartShunt battery monitors
- Answer: What is a Victron SmartShunt? What does it tell you? How is it different from a BMV 712? Why do we specify it? How does it connect?
- Links: hub, Victron overview, LiFePO4, 100ah lithium, Victron Cerbo, Victron DC-DC. Outbound to the official SmartShunt page on victronenergy.com.
- Why we choose it: placeholder
- Cover BMV 712 as a short section for people who already have one, not as its own URL.

### /dual-battery-system/victron-multiplus/

- Primary: victron multiplus (720 / 210 / 20)
- Support: victron inverter (1,600 / 480 / 50), victron inverter 3000w (880 / 260 / 20), victron inverter charger (480 AU), victron inverter 2000w (480 / 140 / 10), victron multiplus 2 (390 / 140 / 10), victron multiplus ii (320 / 70 / 10), victron phoenix inverter (170 AU, section)
- Intent: inverter charger education, and why MultiPlus is the unit we use
- H1: Victron MultiPlus inverter chargers
- Answer: What is a Victron MultiPlus? How is an inverter charger different from a standalone inverter? What size do you need? How does it sit in a dual battery system? When would you use a Phoenix inverter instead?
- Links: hub, Victron overview, pure sine wave, 2000w inverter, 12 volt to 240 volt inverter, LiFePO4, Victron Cerbo. Outbound to the official MultiPlus page.
- Why we choose it: placeholder

### /dual-battery-system/victron-dc-dc-charger/

- Primary: victron dc dc charger (2,400 / 880 / 70, same pool as victron dc to dc charger)
- Support: victron orion xs (210 / 50 / 10), victron orion (170 / 50 / 10)
- Intent: charging the house battery from the alternator
- H1: Victron DC-DC chargers (Orion)
- Answer: What is a Victron DC-DC charger? What does the Orion range do? Why not just use a VSR or isolator? How does it charge LiFePO4? How does it work with solar?
- Links: hub, Victron overview, battery isolator switch, LiFePO4, Victron MPPT, Victron SmartShunt. Outbound to the official Orion page.
- Why we choose it: placeholder
- People search "victron dc dc charger" far more than "victron orion". Keep Orion in the H1 as the product range, but lead with DC-DC charger.

### /dual-battery-system/victron-mppt/

- Primary: victron mppt (1,600 / 590 / 50)
- Support: victron solar controller (2,400 / 720 / 70, bigger than the primary, use it in an H2 and in the copy), victron mppt 100 50 (880 / 320 / 30), victron smartsolar (170 / 50 / 10)
- Intent: solar regulation for a touring system
- H1: Victron MPPT solar controllers
- Answer: What is a Victron MPPT? What is a Victron solar controller? What is SmartSolar? How do you size an MPPT to a portable panel or solar blanket? How does it charge LiFePO4?
- Links: hub, Victron overview, portable solar panel, solar blanket, LiFePO4, Victron Cerbo. Outbound to the official SmartSolar MPPT page.
- Why we choose it: placeholder
- Model numbers (100/50, 100/30, 75/15) are sections, not separate pages.

### /dual-battery-system/victron-cerbo/

- Primary: victron cerbo gx (720 / 210 / 30)
- Support: cerbo gx (880 / 260 / 30, use the brand in the H1), victron cerbo (210 / 70 / 10)
- Intent: the system brain and monitoring
- H1: Victron Cerbo GX
- Answer: What is a Victron Cerbo GX? What does it connect to? Why do we specify it in a dual battery system? How does it work with a SmartShunt, MultiPlus and MPPT?
- Links: hub, Victron overview, SmartShunt, MultiPlus, MPPT, DC-DC. Outbound to the official Cerbo GX page.
- Why we choose it: placeholder

### /dual-battery-system/bushman-fridge/

- Primary: bushman fridge (5,400 / 1,300 / 110). Same pool as "bushman fridges" and "bushmans fridge". Use both spellings in the copy.
- Support: bushman fridge freezer (320 / 110 / 10), bushman roadie (110 / 40 / 10, section), bushman 12v fridge (110 / 30 / 10)
- Intent: why Bush Bound specifies Bushman, then route to upright or drawer
- H1: Bushman fridges for 12v touring setups
- Answer: Why do we use Bushman fridges? What is in the range (chest, Roadie, upright, drawer)? Which type suits a canopy, a troopy or a drawer system? How do they run on a dual battery system?
- Links: hub, 12v fridge, upright page, drawer page, 100ah lithium, `/4wd-drawers/`. Outbound to [bushman.com.au](https://bushman.com.au/).
- Why we choose it: placeholder. This is the overview "why Bushman" page.
- Do not invent awards, power draw or warranty figures. Link to Bushman for current product facts.

### /dual-battery-system/bushman-upright-fridge/

- Primary: bushman upright fridge (1,300 / 390 / 30)
- Support: bushman 85l upright fridge (590 / 140 / 10), bushman 85l fridge (390 / 90 / 10), bushman 130l fridge (320 / 110 / 10), bushman caravan fridge (140 / 40 / 10)
- Intent: choose an upright 12v fridge
- H1: Bushman upright fridges
- Answer: When is an upright better than a chest or a drawer fridge? What sizes do people look for (85l, 130l)? How much power does an upright use? How do we install one in a canopy or touring setup?
- Links: hub, Bushman overview, 12v fridge, LiFePO4, portable solar. Outbound to the official upright / 12v caravan fridge category on bushman.com.au.
- Why we choose it: placeholder
- Do not invent litre-by-litre run times.

### /dual-battery-system/bushman-drawer-fridge/

- Primary: bushman drawer fridge (480 / 110 / 10)
- Support: bushmans drawer fridge (480 AU, same pool)
- Intent: a fridge that lives in a drawer system
- H1: Bushman drawer fridges
- Answer: What is a Bushman drawer fridge? When is a drawer fridge better than a chest? How does it fit a 4WD drawer system? How do we wire it into a dual battery system?
- Links: hub, Bushman overview, 12v fridge (drawer section), `/4wd-drawers/`, 100ah lithium. Outbound to the official drawer fridge product pages on bushman.com.au.
- Why we choose it: placeholder

## Combined keyword table

Primary phrases first, then the most important supports. The full 97-row build list is in `/workspace/keyword-exports/bushbound-12v-target-pages-2026-12-04.csv`.

| Page | Role | Phrase | AU | QLD | GC |
| --- | --- | --- | ---: | ---: | ---: |
| /dual-battery-system/ | primary | dual battery system | 2900 | 880 | 70 |
| /dual-battery-system/ | support | dual battery kit | 1300 | 320 | 30 |
| /dual-battery-system/pure-sine-wave-inverter/ | primary | pure sine wave inverter | 1300 | 320 | 30 |
| /dual-battery-system/2000w-inverter/ | primary | 2000w inverter | 2900 | 720 | 70 |
| /dual-battery-system/2000w-inverter/ | support | 3000w inverter | 2900 | not pulled | not pulled |
| /dual-battery-system/12-volt-to-240-volt-inverter/ | primary | 12 volt to 240 volt inverter | 1300 | 320 | 30 |
| /dual-battery-system/lifepo4-battery/ | primary | lifepo4 battery | 6600 | 1300 | 140 |
| /dual-battery-system/100ah-lithium-battery/ | primary | 100ah lithium battery | 2900 | 880 | 70 |
| /dual-battery-system/12v-fridge/ | primary | 12v fridge | 5400 | 1300 | 170 |
| /dual-battery-system/12v-fridge/ | support | car fridge | 12100 | 2400 | 260 |
| /dual-battery-system/12v-fridge/ | support | camping fridge | 6600 | 1900 | 260 |
| /dual-battery-system/12v-fridge/ | support | 4wd fridge | 590 | 110 | 10 |
| /dual-battery-system/portable-solar-panel/ | primary | portable solar panel | 2900 | 720 | 70 |
| /dual-battery-system/portable-solar-panel/ | support | camping solar panels | 2900 | 720 | 70 |
| /dual-battery-system/solar-blanket/ | primary | folding solar blanket | 320 | 110 | 10 |
| /dual-battery-system/solar-blanket/ | support | solar blanket camping | 260 | 70 | 10 |
| /dual-battery-system/solar-blanket/ | support | solar blanket | 6600 | 1900 | 170 |
| /dual-battery-system/anderson-plug/ | primary | anderson plug | 14800 | 3600 | 390 |
| /dual-battery-system/anderson-plug/ | support | 50 amp anderson plug | 1000 | 260 | 20 |
| /dual-battery-system/anderson-plug/ | support | 175 amp anderson plug | 480 | 140 | 10 |
| /dual-battery-system/battery-isolator-switch/ | primary | battery isolator switch | 2900 | 720 | 70 |
| /dual-battery-system/battery-isolator-switch/ | support | battery isolation switch | 2900 | not pulled | not pulled |
| /dual-battery-system/victron/ | primary | victron | 6600 | 1600 | 170 |
| /dual-battery-system/victron-smart-shunt/ | primary | victron smart shunt | 2900 | 880 | 90 |
| /dual-battery-system/victron-dc-dc-charger/ | primary | victron dc dc charger | 2400 | 880 | 70 |
| /dual-battery-system/victron-mppt/ | primary | victron mppt | 1600 | 590 | 50 |
| /dual-battery-system/victron-mppt/ | support | victron solar controller | 2400 | 720 | 70 |
| /dual-battery-system/victron-multiplus/ | primary | victron multiplus | 720 | 210 | 20 |
| /dual-battery-system/victron-cerbo/ | primary | victron cerbo gx | 720 | 210 | 30 |
| /dual-battery-system/bushman-fridge/ | primary | bushman fridge | 5400 | 1300 | 110 |
| /dual-battery-system/bushman-upright-fridge/ | primary | bushman upright fridge | 1300 | 390 | 30 |
| /dual-battery-system/bushman-drawer-fridge/ | primary | bushman drawer fridge | 480 | 110 | 10 |

## Josh to confirm before copy goes live

1. Anderson sizes: proceed with SB50, SB120, SB175 and SB350, not "50 amp or 150 amp"? Which sizes does Bush Bound actually fit?
2. Paste real "why we choose it" testing notes for Victron and Bushman (and any other product choices). Until then, every page uses the placeholder above.
3. Does Bush Bound specify Victron lithium, Victron solar panels, or only the chargers, inverters, MPPT, SmartShunt, Cerbo and Lynx? That decides what the overview page claims.
4. Is a Victron Lynx page wanted in a later wave (lynx distributor is 480 AU), or is a section on `/victron/` enough?

Research CSVs: `/workspace/keyword-exports/bushbound-victron-bushman-2026-12-04.csv` (Run 7) and the earlier 12V runs in `/workspace/keyword-exports/`.
