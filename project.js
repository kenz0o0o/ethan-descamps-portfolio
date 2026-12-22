/* SINGLE SOURCE OF TRUTH — edit or add projects here only. See README.md. */
window.SITE = { landingImage: 'Jacobs Hall of Innovation/ethan/QK4A8929.JPG' };
window.PROJECTS = {
  'automatic-pill-dispenser': {
    title: 'Automatic Pill Dispenser',
    tag: 'UC Berkeley · ME 102B · Fall 2026',
    short: 'Our team built a countertop prototype that dispenses pills from three canisters on a schedule. An infrared beam counts drops at the outlet.',
    year: 'Fall 2026',
    tools: 'Onshape · 3D printing · Soldering · Arduino · Dual ESP32 controllers',
    team: 'Team 19',
    collaborators: 'Adrita Chakraborty, Ramon Avila, Brayan Morataya Solares, Ethan Descamps and Caroline Johnson',
    status: 'Showcased at UC Berkeley',
    isDraft: false,
    hero: '../site-media/pill-dispenser/prototype.webp',
    imageAlt: 'Three black canisters on the pink prototype above the display and collection bowl',
    cardDetails: ['controls', 'feed-heads'],
    introduction: 'A motor can turn without a pill falling. Sometimes two fall at once. For Berkeley’s Mechatronics Design course, our team built a dispenser that checks for each drop at the funnel.',
    contribution: 'I worked on the project from the first canister designs through the final demo. I wired the infrared sensor, integrated the two ESP32 boards and spent hours tracking a false jam down to a single motor connector.',
    awards: ['Design Innovation Award', 'Autodesk AI Integration Award'],
    courseUrl: 'https://edg.berkeley.edu/course/me102b/',
    demo: {
      file: 'dispenser-demo.mp4', poster: 'video-cover.webp', captions: 'demo-en.vtt', duration: '3:11',
      title: 'The dispenser in action',
      description: 'We run the dispenser manually, then set a schedule for two capsules. Watch the clock reach 2:56 PM and the counter register both drops.',
      cues: [[0, 'How the mechanism works'], [36, 'Controls and display'], [60, 'Dispense on demand'], [98, 'Program a schedule'], [151, 'Watch the scheduled release']]
    },
    report: { file: 'ME102B_Group19_final_report_overleaf.pdf', pages: 89, size: '3.2 MB', guide: 'The full Overleaf report documents the design and work behind the dispenser.' },
    bill: {
      file: 'bill-of-materials.pdf',
      title: 'Bill of materials',
      note: 'The parts list covers all three stations. We counted the fastener kit once. Filament, the clear deck, unpriced wiring and hardware, tax and shipping are outside this subtotal.',
      // Each row contains a component group, what it includes, order costs and estimated costs in cents.
      items: [
        ['Motor drive', '3 gearmotors, 3 cables and 2 dual motor drivers', 15250, 0],
        ['Shafts and bearings', 'Steel D-shaft stock and 6 flanged bearings', 6042, 0],
        ['Controls', '2 ESP32 boards, TFT screen, knob and real-time clock', 2095, 6835],
        ['Sensors', 'Infrared pair, 100 g load cell and HX711 amplifier', 1450, 1445],
        ['Power', '12 V adapter', 0, 3000],
        ['Fasteners', 'M3 screw and insert kit', 1398, 0]
      ]
    },
    // Documentation images use [filename stem, caption, width, height, date].
    timelinePhoto: ['open-enclosure', 'Checking the wiring with one feed head mounted and the controller still outside the enclosure.', 1920, 1440, 'Dec 5'],
    documentation: {
      title: 'Build photos',
      highlights: ['bench-portrait', 'sensor-bench', 'motor-plug', 'showcase-group'],
      groups: [
        {
          name: 'Prototypes',
          photos: [
            ['canister-samples', 'An early printed canister beside the samples we used to test the wheel.', 1440, 1920, 'Nov 16'],
            ['canister-window', 'A side opening exposed the shaft and the underside of the feed wheel.', 1440, 1920, 'Nov 16'],
            ['single-drive', 'One canister, a display and a breadboard laid out for testing.', 1920, 1440, 'Nov 19']
          ]
        },
        {
          name: 'Bench tests',
          photos: [
            ['bench-portrait', 'At the electronics bench with an early breadboard assembly.', 1440, 1920, 'Nov 20'],
            ['sensor-bench', 'At the bench with the display, load cell and controllers laid out before assembly.', 1920, 1440, 'Nov 22'],
            ['tray-mount', 'The pickup tray mounted over the load cell in the blue base.', 1440, 1920, 'Nov 24'],
            ['calibration-screen', 'The calibration screen waiting for a stable reading from the tray.', 1920, 1440, 'Nov 24']
          ]
        },
        {
          name: 'Assembly',
          photos: [
            ['two-boards', 'Two breadboards side by side through the access window.', 1440, 1920, 'Dec 2'],
            ['motor-plug', 'A six-wire motor lead and its connector, one day before the false jam.', 1440, 1920, 'Dec 5'],
            ['last-assembly', 'All three canisters in place for the last round of bench checks.', 1440, 1920, 'Dec 6']
          ]
        },
        {
          name: 'Showcase',
          photos: [
            ['showcase-group', 'Our group with the dispenser as Team 19 appeared on the awards screen.', 1440, 1920, 'Dec 7'],
            ['innovation-slide', 'The judges named Team 19 the Design Innovation winner.', 1920, 1440, 'Dec 7'],
            ['autodesk-slide', 'Team 19 appeared again for Autodesk AI Integration.', 1920, 1440, 'Dec 7']
          ]
        }
      ]
    },
    timeline: [
      ['Sep–Oct', 'Early concepts', 'Compared a rotating selector with independent feed wheels.', 'concept'],
      ['Nov 8', 'Hand tests', 'Found capsules catching under the cover and tablets sharing a pocket.', 'mechanism'],
      ['Nov 16–24', 'First assembly', 'Built a single canister and wired the display and load cell on the bench.', 'photos'],
      ['Nov 25', 'Powered trials', 'Tested forward steps and short reversals on the first motor.', 'drive'],
      ['Dec 1–5', 'Integration', 'Switched to optical counting and wired all three motors.', 'sensing'],
      ['Dec 6', 'False jam', 'Traced a missing encoder signal to the motor connector.', 'electronics'],
      ['Dec 7', 'Showcase', 'Demonstrated the prototype at Jacobs Hall and won two awards.', 'showcase'],
      ['Dec 10', 'Final revision', 'Changed the third wheel’s step size to 75°. See it in the full demo.', 'demo']
    ],
    chapters: [
      {
        id: 'concept', nav: 'Concept', label: 'Early design', title: 'From six compartments to three independent drives',
        paragraphs: [
          'We wanted someone to be able to fill the dispenser in bulk and set a different schedule for each type of vitamin. One of our first sketches put six compartments above a rotating plate. A gate below the plate would release one piece into a tray.',
          'The difficult part was getting exactly one piece out of a pile. We explored giving each canister its own wheel, so we could change one pocket shape without redesigning the whole selector. I also explored a brush that would sweep loose pieces off the top of the wheel.',
          'The prototype we took to Jacobs Hall had three removable canisters. Each had its own motor, but all three chutes led into one funnel.'
        ],
        layout: 'mosaic',
        figures: [
          ['sketch', 'The first sketch separated storage, selection and release.', 582, 672],
          ['rotary-concept', 'An early selector beneath six compartments.', 410, 592],
          ['six-canisters', 'An October layout with six independent modules.', 1050, 875],
          ['brush-proposal', 'A brush concept for sweeping excess pieces away from the cover.', 1260, 1032]
        ]
      },
      {
        id: 'mechanism', nav: 'Feed wheels', label: 'Mechanical design', title: 'A capsule could jam where two tablets fit',
        paragraphs: [
          'On November 8, we turned the wheel by hand and watched how the samples sat. A long capsule could lie across a slot, stick out and catch on the cover. Two small tablets could sit side by side in that same opening. Changing motor speed alone couldn’t fix either fit problem.',
          'We compared three pocket shapes. For a 21.75 × 7.75 mm capsule, we modeled a 22.75 × 8.55 mm slot. That left 1.00 mm along the length and 0.80 mm across the width. A 50° tilt helped loose pieces fall back into the canister as a filled pocket rose.'
        ],
        table: {
          title: 'Pocket options for a 60 mm disc',
          headings: ['Geometry', 'Openings', 'Pitch', 'Depth'],
          rows: [['Round hole', '8', '45°', '2.40 mm'], ['Open notch', '8', '45°', '2.83 mm'], ['Oblong slot', '4', '90°', '4.21 mm']]
        },
        layout: 'stack',
        figures: [
          ['sim-replay-v2-iron', 'One V2 inclined-pocket-disc simulation replay with an iron tablet; three successful dispense commands in this example.', 1768, 1142],
          ['wheel-test', 'The same wheel during the hand test, empty and loaded.', 1492, 422],
          ['disc-variants', 'Round holes, open notches and oblong slots. The CAD options let us compare how each shape would sit.', 1900, 656]
        ]
      },
      {
        id: 'drive', nav: 'Drive', label: 'Drive design', title: 'How far should the wheel turn?',
        paragraphs: [
          'I tried short 15° reversals to loosen pieces and longer 60° advances to move them toward the outlet. In one test, the encoder tracked a full 60° move in 12.2 seconds. The harder question was what would happen with a loaded wheel.',
          'At a 25 mm radius, a 30° step moves a pocket 13.1 mm along the rim. An eight-pocket wheel has a new opening every 45°. Depending on where a piece started, the same step could advance an empty pocket, release a capsule or let two tablets through.',
          'We used 30° steps at the showcase and checked the outlet after each move. The final firmware revision on December 10 changed canister three to 75° and kept the others at 30°. At 2:42 in the video, the display shows that later 75° setting during the second release.'
        ],
        more: {
          title: 'Motor sizing and bearing loads',
          text: 'For a 0.20 kg load at a 30 mm radius, we assumed a friction coefficient of 0.25 and added 0.025 N·m for feed contact and bearing drag. With a factor of two, the disc needed an estimated 0.0794 N·m. At 80% gear efficiency the motor needed 0.0993 N·m. The gearbox’s 0.245 N·m instantaneous limit was 2.47 times that estimate. Loaded starting torque and printed gear wear still needed testing.',
          figures: [['shaft-loads', 'The estimated 10.1 N gear load produced bearing reactions of 8.8 N and 18.9 N.', 1650, 298]]
        },
        layout: 'drive',
        figures: [
          ['exploded-drive', 'Two flanged bearings support a 6.35 mm D-shaft. A 0.6 mm shim keeps the disc clear of the front bearing.', 1900, 805],
          ['gear-pair', 'Two 14-tooth PETG gears move the motor below the shaft and keep the chute clear. We added 0.15 mm to the nominal 21 mm shaft spacing for the printed gears.', 900, 783]
        ]
      },
      {
        id: 'sensing', nav: 'Sensors', label: 'Sensor testing', title: 'When the scale stopped working',
        paragraphs: [
          'Our original plan was to weigh the bowl after every drop. Then the first load cell failed. We replaced it and tried the same 5.30 g reference twice. The reading changed even when the bowl was empty.',
          'We made our backup infrared break-beam sensor the primary counter. I wired the emitter and receiver across the shared outlet. In the revised mount, the beam sat 4.2 mm above the floor, just 0.33 mm above the center of a capsule lying flat.',
          'The scale still had a useful job. A sustained decrease in bowl weight could silence a pickup reminder. We could detect a weight change without needing to resolve one small tablet.'
        ],
        table: {
          title: 'Bench test with a 5.30 g reference',
          headings: ['Trial', 'Empty drift', 'Reading', 'Error'],
          rows: [['1', '0.09 g in 15 s', '8.83 g', '+66.6%'], ['2', '0.14 g in 10 s', '7.94 g', '+49.8%']]
        },
        layout: 'stack',
        figures: [
          ['sensor', 'All three chutes meet above the bowl. A falling piece blocks the beam between the opposed sensor mounts.', 1950, 1084]
        ]
      },
      {
        id: 'wiring', nav: 'Wiring', label: 'Electrical integration', title: 'Eighteen motor leads, two breadboards',
        paragraphs: [
          'The first ESP32 handled the clock, screen, controls and sensors. The second drove three motors and tracked their encoders. We connected the boards over a serial link. That allowed the screen to update while the motor controller kept checking wheel position.',
          'Each motor added six wires. Two carried motor power, two powered the encoder and two carried its signals. On top of that, two motor drivers shared direction and standby signals. Even the same pin number meant different things on the two boards.',
          'With the deck installed, I could reach the boards through the sides, but I couldn’t follow a wire by sight. I used a drawing labeled down to the breadboard holes to trace each signal from the motor plug to the controller.'
        ],
        more: {
          title: 'See the two-board circuit diagram',
          text: 'The shared 12 V supply powered the motor drivers. A step-down regulator supplied 5 V to the boards and display. Pin 21 read the beam on the display board and controlled standby on the motor board.',
          figures: [['circuit', 'The two ESP32 boards communicate at 115,200 baud. The labels on each board refer to its own pins.', 1820, 1175]]
        },
        figures: [
          ['electronics', 'Lifting the deck exposed the crowded wiring inside the base.', 1005, 1340],
          ['wiring', 'The wiring map I used to trace a signal across the two breadboards.', 3038, 3600]
        ]
      },
      {
        id: 'electronics', nav: 'False jam', label: 'December 6 · Circuit debugging', title: 'The wheel turned. The screen said JAM.',
        paragraphs: [
          'The day before the showcase, I spent hours debugging one of our biggest problems. I could see the third wheel turn, yet the controller kept shutting it down. Its fault log showed zero encoder counts. After 750 milliseconds without a pulse, the controller treated the wheel as stalled.',
          'I initially suspected the circuit or the code. I used AI to help interpret the logs and plan the electrical checks. The most useful test was swapping the connections for motors two and three. That let me change one variable at a time while keeping the program and jam threshold fixed.',
          'The fault followed motor three to the working channel. I traced it to the connector on the motor itself. Replacing that connector restored the encoder signal. The circuit was sound, and we kept the original stall protection in place.'
        ],
        diagnostic: {
          title: 'The swap test',
          trials: [
            ['Motor 3', 'Channel 3', 'Wheel turned, zero counts'],
            ['Motor 2', 'Channel 3', 'Encoder signal present'],
            ['Motor 3', 'Channel 2', 'Same false jam']
          ],
          result: 'After the connector swap', outcome: 'The encoder pulses returned and the false jam cleared.'
        }
      },
      {
        id: 'testing', nav: 'Controls', label: 'System integration', title: 'One motor at a time',
        paragraphs: [
          'The dial and two buttons let a user choose the days, time and quantity for each canister. The controller stores up to 12 schedule entries per canister, with one to six pieces per entry. Both manual and scheduled runs use the same sequence. Only one motor runs at a time so each beam crossing belongs to a known canister.',
          'The encoder tracks wheel travel while the beam counts what passes through the funnel. The controller watches for two more seconds after each move. If nothing drops, it can retry up to eight moves or 60 seconds per piece. An extra crossing stops the run.',
          'In a hand test, one drop registered once with zero glitches. We also saw two crossings in a single powered move. Two pieces can still look like one if they pass together. The sensor needs five milliseconds of clear beam to separate them.'
        ],
        more: {
          title: 'See the control sequence',
          text: 'The controller advances from dispensing to checking the drop. It can request another move, hand off to the next canister or wait for pickup. A stop request or a fault interrupts the cycle.',
          figures: [['states', 'The state diagram separates a motor move, a confirmed drop and a completed pickup.', 2048, 1479]]
        },
        figures: [
          ['feed-heads', 'With two hoppers removed, the samples are visible in the wheel pockets.', 990, 1320],
          ['bench', 'The assembled prototype with the clock, controls and removable collection bowl.', 990, 1320]
        ]
      },
      {
        id: 'validation', nav: 'Testing', label: 'Validation', title: 'What the tests established',
        paragraphs: [
          'All 568 simulated checks passed across four firmware test sets. These covered decisions such as when to retry a missed drop and how to respond to a blocked motor.',
          'On the bench we verified individual drops, scheduled releases and fault responses. We didn’t measure a full-canister success rate. My next test would compare the sensor count with the number in the bowl at full, half-full and nearly empty levels for each shape, logging misses, doubles and jams separately.'
        ],
        table: {
          title: 'Software checks across revisions',
          headings: ['Test set', 'Coverage', 'Passed'],
          rows: [
            ['Beam only', 'Schedules, paired drops and retries', '183 / 183'],
            ['Earlier settings', 'Arming and delayed starts', '151 / 151'],
            ['Scale enabled', 'Drift and missing samples', '136 / 136'],
            ['Motor board', 'Travel, commands and stalls', '98 / 98']
          ]
        }
      }
    ],
    showcase: {
      label: 'December 7, 2026 · Jacobs Hall',
      title: 'Two awards at Berkeley’s Inventor’s Open House',
      text: 'Our five-person team demonstrated the three-canister prototype alongside 24 other teams at the ME 102B showcase. Team 19 won two awards for the design and our use of AI during development.',
      images: [
        ['showcase', 'Our dispenser on the demonstration table at Jacobs Hall.', 1163, 1550],
        ['team-19', 'Team 19 at the awards presentation. Photo courtesy of UC Berkeley’s Embodied Dexterity Group.', 1275, 1700, 'https://edg.berkeley.edu/course/me102b/20261207_1726190/']
      ]
    }
  },
  'cat-feeder':{title:'Automatic Cat Feeder',short:'An electromechanical product concept combining an enclosure, dispensing mechanism, and iterative hardware development.',tag:'MECHATRONICS · PRODUCT DESIGN',year:'Fall 2024',role:'[Confirm individual or team role]',tools:'CAD · Electronics · Prototyping · Testing',hero:'../Cat Feeder/Cat Feeder Transparent.png',imageAlt:'CAD rendering of automatic cat feeder',imageFit:'contain',problem:'[Describe the user need, portioning requirements, and system constraints.]',process:'The supplied render and build photos indicate substantial mechanical and mechatronic iteration. Add the verified mechanism, control architecture, and test sequence here.',decisions:['[Add the selected dispensing approach and why.]','[Add enclosure and electronics integration decisions.]','[Add the most important prototype change.]'],outcome:'[Add dispensing accuracy, portion range, control method, test count, and final status.]',gallery:[['../Cat Feeder/Cat Feeder Transparent.png','Product CAD / presentation rendering.']],next:'design-innovation-22'},
  'design-innovation-22':{title:'Design Innovation 22',short:'Three course projects exploring mechatronics, sound-making mechanisms, and kinetic form through iterative prototypes.',tag:'COURSEWORK · DESIGN · PROTOTYPING',year:'[Add term and year]',role:'[Confirm role and collaborators]',tools:'[Add shared course tools, materials, and methods]',hero:'../site-media/IMG_5006.HEIC.png',imageAlt:'Design Innovation 22 Bluetooth Car prototype',problem:'[Describe the Design Innovation 22 course context and overall learning objective.]',process:'The course materials document three distinct builds. Each subproject below preserves its own prompt, process, and media while remaining part of this single course-level case study.',decisions:['[Add the course-wide design approach.]','[Add how critique or testing shaped the work.]','[Add a cross-project learning.]'],outcome:'[Add course outcome, final presentation context, and key skills developed.]',gallery:[],subprojects:[{title:'Bluetooth Car',summary:'A vehicle prototype documented through hands-on assembly and testing.',image:'../site-media/IMG_5037.HEIC.png',details:'[Add the prompt, control system, mechanical architecture, test results, and your role.]'},{title:'Helix Sound Machine',summary:'A sound-making mechanism documented through a sequence of design and presentation images.',image:'../DI 22/Helix Sound Machine/Screenshot 2025-07-04 at 2.18.03 PM.png',details:'[Add the intended interaction, sound-production method, materials, iterations, and outcome.]'},{title:'Kinetic Origami',summary:'A mechanism study exploring folded surfaces and controlled motion.',image:'../DI 22/Kinetic Origami JPGs /IMG_5773.jpg',details:'[Add the prompt, folding principle, actuation, cycle reliability, and final result.]'}],next:'formula-electric'},
  'formula-electric':{title:'Formula Electric at Berkeley',short:'Structural and aerodynamic analysis documented across simulation, iteration, and fabrication.',tag:'FEA · CFD · OPTIMIZATION',year:'[Add term and year]',role:'[Confirm subteam and role]',tools:'FEA · CFD · CAD · Fabrication',hero:'../FEB/feb photos 2/car 3d sim.png',imageAlt:'Race-car aerodynamic simulation',problem:'[Describe the assigned component, requirements, load cases, and performance target.]',process:'The supplied work shows topology optimization and finite-element studies alongside 2D/3D airflow simulations and fabrication photos.',decisions:['Applied a factor-of-safety constraint during structural exploration.','Used topology studies to identify efficient load paths.','Compared aerodynamic behavior across geometry iterations.'],outcome:'[Add validated mass reduction, factor of safety, drag/downforce change, and final component status.]',gallery:[['../FEB/Screenshot 2025-03-03 at 12.40.48 PM.png','Structural simulation used to assess the design.'],['../FEB/feb photos/IMG_8732_2.jpg','Fabricated race-car component—confirm exact part.']],next:'jacobs-hall'},
  'jacobs-hall':{title:'Jacobs Hall of Innovation',short:'A hands-on fabrication project documented through a professional workshop photo series.',tag:'FABRICATION · PROTOTYPING',year:'[Add project name, course, and dates]',role:'[Confirm project and individual role]',tools:'[Add processes, machines, and materials used]',hero:'../Jacobs Hall of Innovation/ethan/QK4A8916.JPG',imageAlt:'Student prototyping in Jacobs Hall',problem:'[Identify the project shown in this folder and describe its engineering objective.]',process:'The available media clearly documents hands-on work in Jacobs Hall, but no project narrative was supplied. Replace this placeholder once the project identity and process are confirmed.',decisions:['[Add design decision.]','[Add fabrication or process decision.]','[Add test-driven iteration.]'],outcome:'[Add the built result, measured performance, and project outcome.]',gallery:[['../Jacobs Hall of Innovation/ethan/QK4A8876.JPG','Workshop process—add a verified caption.'],['../Jacobs Hall of Innovation/ethan/QK4A8938.JPG','Prototype detail—add a verified caption.']],next:'hope'},
  hope:{title:'HOPE',short:'Built through HOPE, a student-led UC Berkeley DeCal I chose for fun to better understand how printed circuit boards work, this linear-tracking record player challenged our team to integrate PCB design, motor control, and mechanical actuation into one working system.',tag:'PCB ENGINEERING · MOTOR CONTROL · ECAD',year:'Fall 2024',role:'Team project · Ethan Descamps, Tim Brugarolas, Isaac Schultz',tools:'ECAD · ERC · DRC · DFM · Hand Soldering · ESP32 · I2C · Motor Drivers · DC, Stepper & Servo Motors',visualLabel:'HOPE · COVER IMAGE TO ADD',problem:'Develop a PCB for a vinyl record player that actuates digital controls mechanically. The board needed to support ESP32 control, I2C communication, a 12 V DC barrel-jack input, and motor drivers for one DC motor and two stepper motors.',process:'The team moved from circuit design into ECAD, producing an assembled board model that passed electrical-rules, design-rules, and design-for-manufacturing checks. After fabrication, the components were hand soldered to the PCB before the board was integrated with the record-player mechanisms.',decisions:['Used a lead screw to move the tonearm through lifting, tracking, and homing operations.','Used linear-encoder feedback with proportional control to actuate the lead screw from the measured tonearm position.','Used PI control for the platter motor to target the selected 33, 45, or 78 RPM speed.','Selected a direct-drive platter architecture, creating a 1:1 relationship between motor and platter rotation.'],outcome:'The PCB was designed as a complete control system, but the team did not receive every bill-of-materials component on assembly day because of what we understood to be a KiCad-related issue. The partially populated board therefore could not be tested as a finished handmade circuit, so its final operation was not confirmed. Working through that gap was an important lesson in component sourcing, design-tool handoff, assembly planning, and the difference between a design that works in theory and one that has been physically validated.',gallery:[['../site-media/hope-presentation/page-3.png','PCB workflow from circuit design and ECAD checks through hand assembly.'],['../site-media/hope-presentation/page-4.png','Tonearm and platter mechanisms with their documented control approaches.'],['../site-media/hope-presentation/page-6.png','HOPE record-player PCB with the components available for assembly.'],['../site-media/hope-presentation/page-7.png','Integrated linear-tracking record-player system.']],status:'Case study draft',isDraft:false,next:'pankl-internship'},
  'pankl-internship':{title:'Pankl Racing Systems Internship',short:'An engineering internship in a high-performance automotive environment.',tag:'INTERNSHIP · MOTORSPORT',year:'[Add internship dates]',role:'[Add exact internship title and team]',tools:'[Add only tools and processes cleared for public disclosure]',hero:'../Pankl Racing Systems/Wide Pankl Logo.jpg',imageAlt:'Pankl Racing Systems logo',imageFit:'contain',problem:'[Describe the internship scope at a non-confidential level.]',process:'Available materials establish the company context but do not establish responsibilities or project details.',decisions:['[Add a non-confidential technical contribution.]','[Add a collaboration or process example.]','[Add a verified learning or improvement.]'],outcome:'[Add approved, non-confidential outcomes or impact.]',gallery:[['../Pankl Racing Systems/IMG_8336.jpg','Internship presentation—add a verified caption.'],['../Pankl Racing Systems/Pankl F1.jpg','Pankl motorsport context.']],next:'abbott-internship'},
  'abbott-internship':{title:'Abbott Cardiac Rhythm Management Internship',short:'Internship case study awaiting approved project details and media.',tag:'INTERNSHIP · MEDICAL DEVICES',year:'[Add internship dates]',role:'[Add exact internship title and team]',tools:'[Add approved tools and processes]',visualLabel:'ABBOTT CRM · MEDIA TO ADD',problem:'[Add a non-confidential description of the engineering problem or internship scope.]',process:'[Add the verified work process, collaborators, and responsibilities.]',decisions:['[Add an approved technical decision.]','[Add a process or collaboration example.]','[Add a verified learning or iteration.]'],outcome:'[Add approved metrics, deliverables, or impact.]',gallery:[],next:'university-bologna'},
  'university-bologna':{title:'Università di Bologna',short:'Academic or project experience awaiting confirmed scope, dates, and media.',tag:'ACADEMIC EXPERIENCE · DETAILS TO ADD',year:'[Add program or project dates]',role:'[Add program, course, or project role]',tools:'[Add relevant tools and methods]',visualLabel:'UNIVERSITÀ DI BOLOGNA · MEDIA TO ADD',problem:'[Clarify whether this was study abroad, research, coursework, or a project, then describe the objective.]',process:'[Add the verified academic or engineering process.]',decisions:['[Add a verified technical or academic decision.]','[Add collaboration context.]','[Add a lesson or iteration.]'],outcome:'[Add the completed work, result, or learning outcome.]',gallery:[],next:'pankl-internship'}
};

window.PROJECTS['abbott-internship'].title='Abbott CRM Internship';
// This order drives the project index, cards and circular “Next project” links.
const projectOrder = [
  'automatic-pill-dispenser', 'abbott-internship', 'university-bologna',
  'pankl-internship', 'jacobs-hall', 'design-innovation-22',
  'formula-electric', 'cat-feeder', 'hope'
];
for (const slug of Object.keys(window.PROJECTS)) {
  if (!projectOrder.includes(slug)) projectOrder.push(slug);
}
window.PROJECTS = Object.fromEntries(projectOrder.map((slug, index) => {
  const project = window.PROJECTS[slug];
  project.next = projectOrder[(index + 1) % projectOrder.length];
  return [slug, project];
}));
window.PROJECTS['abbott-internship'].year='January–May 2026';
window.PROJECTS['university-bologna'].year='Fall 2025';
window.PROJECTS['university-bologna'].role='Virtual Vehicle Design Student';
window.PROJECTS['university-bologna'].tools='Siemens NX · AutoCAD · Blender · PowerPoint';
window.PROJECTS['university-bologna'].short='I had the opportunity to study abroad at the Università di Bologna, the world’s oldest university, where I took two engineering-focused courses: Product Reliability and Vehicle Virtual Design.';
window.PROJECTS['pankl-internship'].year='Summer 2025';
window.PROJECTS['pankl-internship'].role='Mechanical R&D Intern';
window.PROJECTS['abbott-internship'].role='Mechanical R&D Intern';
window.PROJECTS['abbott-internship'].tools='Creo (CAD) · Instron · 3D Printing · Prototyping';
window.PROJECTS['jacobs-hall'].year='Spring 2024–Spring 2025';
window.PROJECTS['jacobs-hall'].role='Student Supervisor';
window.PROJECTS['jacobs-hall'].year='February 2024–May 2025';
window.PROJECTS['jacobs-hall'].tools='CNC Milling · Waterjet Cutting · Laser Cutting · FDM · PolyJet · SLA · Woodworking';
window.PROJECTS['jacobs-hall'].cardImage='../Jacobs Hall of Innovation/ethan/QK4A8873.JPG';
window.PROJECTS['jacobs-hall'].hero='../Jacobs Hall of Innovation/ethan/QK4A8873.JPG';
window.PROJECTS['jacobs-hall'].gallery.push(['../Jacobs Hall of Innovation/ethan/QK4A8869.JPG','Fabrication work at Jacobs Hall.']);
window.PROJECTS['jacobs-hall'].short='Supported a high-use UC Berkeley makerspace by maintaining equipment and helping students safely turn ideas into physical prototypes.';
window.PROJECTS['jacobs-hall'].problem='Help makerspace users safely and effectively access a broad range of fabrication tools while keeping equipment reliable and ready for hands-on project work.';
window.PROJECTS['jacobs-hall'].process='I maintained makerspace equipment and tools, supported more than 200 regular users, and provided hands-on guidance across common digital-fabrication and shop workflows.';
window.PROJECTS['jacobs-hall'].decisions=['Matched machine and process recommendations to each user’s material, geometry, and fabrication needs.','Guided users in the safe operation of hand and power tools, CNC mills, laser cutters, waterjet cutters, and industrial 3D printers.','Maintained equipment readiness so users could move efficiently from design to prototype.'];
window.PROJECTS['jacobs-hall'].outcome='Helped sustain a safe, accessible fabrication environment for 200+ regular makerspace users and their project work.';
window.PROJECTS['jacobs-hall'].status='Completed';
window.PROJECTS['jacobs-hall'].isDraft=false;
window.PROJECTS['design-innovation-22'].year='Spring 2025';
window.PROJECTS['formula-electric'].year='Fall 2023–June 2025';
window.PROJECTS['formula-electric'].role='Aerodynamics Engineering Subteam';
window.PROJECTS['cat-feeder'].year='Spring 2024';
window.PROJECTS.hope.hero='../hope/3.JPG?v=20260823';
window.PROJECTS.hope.cardImage='../hope/3.JPG?v=20260823';
window.PROJECTS.hope.imageAlt='HOPE record-player project team with the assembled system';
window.PROJECTS.hope.imageFit='hope-hero';
window.PROJECTS.hope.gallery.unshift(
  ['../hope/1.png?v=20260823','Hand-soldering components onto the HOPE record-player PCB.'],
  ['../hope/2.png?v=20260823','Partially populated HOPE record-player PCB.']
);
window.PROJECTS['abbott-internship'].hero='../Abbott Pictures/IMG_4524.JPEG';
window.PROJECTS['abbott-internship'].imageAlt='Abbott MD&M West Conference team photo';
window.PROJECTS['abbott-internship'].gallery=[['../Abbott Pictures/IMG_1380.jpg?v=2','Abbott pacemaker and miscellaneous items'],['../Abbott Pictures/IMG_1709.jpg?v=2','Libre 3 reverse engineering CAD work'],['../Abbott Pictures/IMG_1631.jpg?v=2','Libre 3 reverse engineering — Nikon XT H 225 ST X-ray scan'],['../Abbott Pictures/IMG_1692.jpg?v=2','Abbott heart dissection, part one'],['../Abbott Pictures/IMG_1684.jpg?v=2','Abbott heart dissection, part two'],['../Abbott Pictures/IMG_1734.jpg?v=2','MRI solution — Bambu slicer'],['../Abbott Pictures/IMG_1721.jpg?v=2','MRI solution — prototype fifteen'],['../Abbott Pictures/IMG_2111.jpg?v=2','Leadless pacemaker fixation — Instron testing'],['../Abbott Pictures/IMG_2469.jpg?v=2','Cleanroom']];
window.PROJECTS['abbott-internship'].gallery.unshift(['../Abbott Pictures/IMG_4524.JPEG','Abbott MD&M West Conference team photo']);
window.PROJECTS['university-bologna'].visualLabel='UNIVERSITY OF BOLOGNA · PROJECT RENDER';
window.PROJECTS['university-bologna'].video={src:'../Bologna VVD/Render Video.mp4',caption:'Università di Bologna project render.'};
window.PROJECTS['university-bologna'].hero='../Bologna VVD/9f6f7cc6-7cfa-49ba-9260-7ba12f7cb2d6.JPG';
window.PROJECTS['university-bologna'].imageAlt='Ethan Descamps with Università di Bologna classmates on the campus steps';
window.PROJECTS['university-bologna'].imageFit='bologna-hero';

window.PROJECTS['pankl-internship'].hero='../Pankl Racing Systems/IMG_8334.jpg';
window.PROJECTS['pankl-internship'].imageAlt='Ethan Descamps with the Pankl Racing Systems team';
window.PROJECTS['pankl-internship'].imageFit='';
window.PROJECTS['pankl-internship'].short='Optimized a Formula One test-bench engine liner through structural, thermal, and fatigue analysis, translating simulation findings into targeted design improvements.';
window.PROJECTS['pankl-internship'].tools='Siemens NX · ANSYS Workbench · DesignModeler · Femap · CFD data';
window.PROJECTS['pankl-internship'].problem='Improve the fatigue life and heat dissipation of a Formula One test-bench engine liner while maintaining the requirements of the surrounding engine assembly.';
window.PROJECTS['pankl-internship'].process='I built an analysis workflow from Siemens NX CAD into ANSYS, incorporating externally supplied CFD water-jacket data. I defined materials, meshing, contacts, and the operating load cases needed to evaluate the liner under realistic conditions.';
window.PROJECTS['pankl-internship'].decisions=['Analyzed steady-state thermal and static-structural conditions, including bolt preload, thermal load, combustion pressure, coolant pressure, and maximum piston lateral force.','Used fatigue analysis to interpret cyclic loading through stress amplitude, mean stress, and factor-of-safety results.','Refined the liner and water-jacket geometry with targeted changes to reduce stress concentration and improve heat dissipation.','Evaluated thread and fillet geometry around preload fasteners to balance fatigue resistance with assembly requirements.'];
window.PROJECTS['pankl-internship'].outcome='Achieved a 19.83% weight reduction in the engine-liner design while refining heat dissipation and maintaining the structural requirements of the test-bench application.';
window.PROJECTS['pankl-internship'].gallery=[['../Pankl Racing Systems/IMG_8336.jpg','Internship project plan and results presentation.'],['../Pankl Racing Systems/Pankl F1.jpg','Pankl Racing Systems motorsport context.']];
window.PROJECTS['pankl-internship'].status='Completed';
window.PROJECTS['pankl-internship'].isDraft=false;

const kineticOrigami=window.PROJECTS['design-innovation-22'].subprojects.find(project=>project.title==='Kinetic Origami');
kineticOrigami.summary='A servo-actuated kinetic sculpture that transforms a single folded sheet into a moving, rotating staircase.';
kineticOrigami.details='I explored how an everyday sheet of paper could become an animated object. Early rhombus-box concepts gave way to a cleaner square enclosure, while repeated cardboard, origami, and servo iterations refined the structure, motion, and visual simplicity of the final design.';
kineticOrigami.gallery=[
  ['../DI 22/Kinetic Origami JPGs /IMG_5399.jpg','Early cardboard enclosure exploration.'],
  ['../DI 22/Kinetic Origami JPGs /IMG_5747.jpg','Fold and actuator experiments during assembly.'],
  ['../DI 22/Kinetic Origami JPGs /IMG_5759.jpg','Servo mechanism and fold geometry under development.'],
  ['../DI 22/Kinetic Origami JPGs /IMG_5832.jpg','Final kinetic-origami staircase prototype.']
];
const bluetoothCar=window.PROJECTS['design-innovation-22'].subprojects.find(project=>project.title==='Bluetooth Car');
bluetoothCar.summary='A Bluetooth-controlled vehicle that paired an Arduino drive system with a laser-cut plywood chassis and iterative balance testing.';
bluetoothCar.details='Emilie Petit and I began with a rough cardboard prototype to learn the Bluetooth control system and test the overall vehicle architecture. After debugging the Arduino connection, we rebuilt the car around a laser-cut plywood chassis, then refined the wheel clearance and added a long tail with a 3D-printed ping-pong-ball holder to improve stability over the course obstacles.';
bluetoothCar.gallery=[
  ['../DI 22/Bluetooth Car Photos/JPEG Bluetooth Photos/Initial_Sketches.jpg','Early concept sketches for the Bluetooth car.'],
  ['../DI 22/Bluetooth Car Photos/JPEG Bluetooth Photos/Screenshot 2025-07-03 at 5.51.58 PM.png','CAD model of the Bluetooth car, including the tail and wheel assembly.'],
  ['../DI 22/Bluetooth Car Photos/JPEG Bluetooth Photos/iloveimg-converted (1) 2/IMG_6642.jpg','Arduino and drivetrain integration during final assembly.'],
  ['../DI 22/Bluetooth Car Photos/JPEG Bluetooth Photos/iloveimg-converted/IMG_5374.jpg','Completed Bluetooth car after the obstacle course.']
];
const helixSoundMachine=window.PROJECTS['design-innovation-22'].subprojects.find(project=>project.title==='Helix Sound Machine');
helixSoundMachine.summary='A rotating sound machine that uses a DC motor to move a ball through a 3D-printed helix inside a laser-cut plywood frame.';
helixSoundMachine.details='Emilie Petit and I refined an early three-helix concept into one more reliable rotating helix. We modeled the structure in Onshape, laser cut the plywood frame, 3D printed the helix and connector pieces, and used an Arduino-controlled DC motor to rotate the mechanism. The final machine uses gravity and the rotating helix to move a ball while producing sound.';
helixSoundMachine.image='../DI 22/Helix Sound Machine/Screenshot 2025-07-04 at 2.15.47 PM.png';
helixSoundMachine.gallery=[
  ['../site-media/helix-low-fidelity-concept-sketch.png','Low-fidelity concept sketch for the helix mechanism and enclosure.'],
  ['../site-media/helix-sound-machine-cad-clean.png','CAD model of the rotating helix noise machine.'],
  ['../DI 22/Helix Sound Machine/Screenshot 2025-07-04 at 2.18.22 PM.png','3D-printed connector piece used in the final assembly.'],
  ['../DI 22/Helix Sound Machine/Screenshot 2025-07-04 at 2.19.28 PM.png','Laser-cut frame and motor assembly during fabrication.']
];
window.PROJECTS['design-innovation-22'].short='A hands-on design and fabrication course exploring physical objects through iterative prototyping, modeling, fabrication, and basic electronics.';
window.PROJECTS['design-innovation-22'].role='Student';
window.PROJECTS['design-innovation-22'].tools='Onshape · 2D and 3D Modeling · Laser Cutting · 3D Printing · Arduino · DC Motors · Basic Circuits · Prototyping';
window.PROJECTS['design-innovation-22'].problem='Design Innovation 22 develops the concepts, skills, and methods needed to design, prototype, and fabricate physical objects. Weekly projects applied new tools and methods to increasingly integrated builds.';
window.PROJECTS['design-innovation-22'].process='Across the course, I used 2D and 3D modeling, laser cutting, 3D printing, soldering, and basic circuits to translate ideas into working physical prototypes. The three projects below capture that progression through mechatronics, sound-making mechanisms, and kinetic form.';
window.PROJECTS['design-innovation-22'].decisions=['Used quick physical prototypes to identify constraints early and guide the next design iteration.','Combined digital modeling and fabrication methods with basic electronics to create functional objects.','Documented the progression from early concepts through testable, finished prototypes.'];
window.PROJECTS['design-innovation-22'].outcome='The outcome was a portfolio of three projects below, each combining physical prototyping, digital modeling, fabrication, and basic electronics in a different way.';
window.PROJECTS['design-innovation-22'].status='Completed';
window.PROJECTS['design-innovation-22'].isDraft=false;
window.PROJECTS['cat-feeder'].short='An automatic cat feeder that combines a 3D-printed enclosure, servo-driven dispenser, sensor feedback, and wireless control to automate feeding and monitor food levels.';
window.PROJECTS['cat-feeder'].role='Student · Team project with Angel Hernandez';
window.PROJECTS['cat-feeder'].tools='Onshape · Bambu Lab 3D Printer · ESP32 · MicroPython · Servo Motor · Load Cell · IMU · Ultrasonic Sensor · ESP-NOW';
window.PROJECTS['cat-feeder'].problem='Create an automatic cat feeder that can dispense food reliably while monitoring the bowl and food supply, supporting hands-free interaction, and notifying the user when food has been dispensed.';
window.PROJECTS['cat-feeder'].process='Angel Hernandez and I designed the non-electronic components in Onshape and fabricated the enclosure in black and white PLA on a Bambu Lab 3D printer. Two ESP32 microcontrollers coordinated sensing and dispensing: a load cell measured food weight, an ultrasonic sensor monitored the food level, and an IMU enabled manual activation by tilting the device.';
window.PROJECTS['cat-feeder'].decisions=['Used a water-wheel-inspired servo dispenser to move food from the feeder into the bowl.','Connected the two ESP32s through ESP-NOW so measured food weight could control whether dispensing was permitted.','Set a 20-gram weight threshold to stop dispensing when the bowl contained sufficient food.','Used the ultrasonic sensor to flag a low supply, triggering a red LED when the measured distance exceeded the defined threshold.','Added Wi-Fi email notifications so the user receives an alert when food is dispensed.'];
window.PROJECTS['cat-feeder'].outcome='Delivered a functioning physical prototype that combines an automatic dispenser, wireless ESP32 communication, sensor-driven control, manual activation, food-level monitoring, and email notifications in a cat-shaped enclosure.';
window.PROJECTS['cat-feeder'].hero='../site-media/cat-feeder-cover-img-4540.jpg';
window.PROJECTS['cat-feeder'].imageAlt='Ethan Descamps and Angel Hernandez developing the automatic cat feeder';
window.PROJECTS['cat-feeder'].imageFit='';
window.PROJECTS['cat-feeder'].gallery=[
  ['../site-media/cat-feeder-slideshow-01.png','Automatic Cat Feeder project introduction.'],
  ['../site-media/cat-feeder-slideshow-02.png','Problem and solution context for the automatic feeder.'],
  ['../site-media/cat-feeder-slideshow-03.png','Target users for the automatic cat feeder.'],
  ['../site-media/cat-feeder-slideshow-04.png','System requirements: ESP32s, actuators, sensors, and IoT communication.'],
  ['../site-media/cat-feeder-slideshow-05.png','Early concept sketches and dispenser mechanism exploration.'],
  ['../site-media/cat-feeder-slideshow-06.png','CAD views of the cat-feeder enclosure.'],
  ['../site-media/cat-feeder-slideshow-07.png','Cat-feeder CAD showing internal mechanical layout.'],
  ['../site-media/cat-feeder-slideshow-08.png','Manufacturing and internal mechanism assembly.'],
  ['../site-media/cat-feeder-slideshow-09.png','Electronics integration and sensor prototyping.'],
  ['../site-media/cat-feeder-slideshow-10.png','Completed automatic cat feeder and development team.'],
  ['../site-media/cat-feeder-img-4567.jpg','Completed automatic cat feeder prototype.']
];
window.PROJECTS['cat-feeder'].status='Completed';
window.PROJECTS['cat-feeder'].isDraft=false;

const formulaElectric=window.PROJECTS['formula-electric'];
formulaElectric.short='Across two seasons, I contributed to Formula Electric at Berkeley’s first aero package, including the rear-wing airfoil elements and their placement for SN3. My more recent work on SN4 focused on the structural front-wing attachment that carries loads from the ribs and pylons into the chassis bulkhead.';
formulaElectric.tag='STRUCTURAL DESIGN · FEA · TOPOLOGY OPTIMIZATION';
formulaElectric.tools='SolidWorks · ANSYS · FEA · Topology Optimization · CAD · Design for Manufacturing';
formulaElectric.hero='../FEB/SN4/IMG_7801 2.JPG';
formulaElectric.cardImage='../FEB/SN4/IMG_7801 2.JPG';
formulaElectric.imageAlt='Formula Electric at Berkeley race car with its front wing installed';
formulaElectric.imageFit='formula-car-hero';
formulaElectric.problem='Create a practical structural path from the SN4 front-wing elements to the chassis bulkhead. The attachment needed to carry the wing loads through the ribs, pylons, and extender hardware while remaining serviceable for quick installation and removal. The binder set assembly-level goals of at least a 2.0 factor of safety and a 50% weight reduction, then documented the analysis used to evaluate the parts.';
formulaElectric.process='I treated the attachment as a chain of interfaces rather than one isolated bracket. I first mapped the wing-to-chassis geometry, selected the pylon extender concept and fastener strategy, and located the aerodynamic load at the center of pressure. I then separated the system into pylon, extender, E1 rib, and E2 rib studies so each link could be checked, revised, and prepared for manufacture.';
formulaElectric.decisions=['Used the wing center of pressure to place the remote structural loads rather than applying them at an arbitrary attachment point.','Compared downforce, drag, lateral force, and combined-load cases to reveal which direction governed the pylon design.','Used a failed maximum-lateral-force study as evidence to revise the pylon instead of accepting the first geometry.','Applied topology optimization to the pylon and inboard ribs, then re-ran FEA on the resulting geometry.','Specified tube-end, fastener, rib-machining, and jig details so the analyzed attachment could be assembled and manufactured.'];
formulaElectric.outcome='The binder documents a complete attachment architecture from chassis tubes and extender hardware through the pylons to the E1 and E2 ribs. The combined pylon study reported a 2.2 factor of safety at 220 N downforce, 30 N drag, and 40 N lateral force; the topology-optimized pylon was rechecked at 1.1, the extender at 1.9, the E1 pylon rib at 2.7, and the E2 pylon rib at 3.4. These are reported analysis results, not physical-test claims.';
formulaElectric.status='Design documented';
formulaElectric.isDraft=false;
formulaElectric.story=[
  {kicker:'01 / ARCHITECTURE',title:'Trace the load path before shaping parts',text:'The starting question was how to connect the front-wing elements to the car without treating the wing, pylons, and chassis as separate problems. Early sketches established the interfaces: ribs support each aerodynamic element, the ribs bolt to the pylons, extender hardware bridges the geometry, and steel tubes carry the assembly into the chassis bulkhead.',media:[['../site-media/feb-binder/page-8.png','Early attachment sketches locating the pylon extender, tabs, and chassis interface.'],['../site-media/feb-binder/page-19.png','Circular steel tubes selected to extend the pylons and weld directly to the chassis.']]},
  {kicker:'02 / SERVICEABILITY',title:'Make the attachment removable and manufacturable',text:'The binder compared a clevis-pin quick release with a traditional bolt. The quick release offered faster assembly, but the traditional bolt was cheaper, stronger, simpler, threaded, and easier to manufacture. The extender concept then moved toward steel tube and rod-end hardware similar to the dynamics team’s tube ends.',media:[['../site-media/feb-binder/page-20.png','Fastener trade study comparing quick release and traditional bolt approaches.'],['../site-media/feb-binder/page-25.png','Steel tube and steel rod-end concept used to define the extender connection.']]},
  {kicker:'03 / LOAD DEFINITION',title:'Put the aerodynamic forces where the wing carries them',text:'The structural setup was tied to the wing’s center of pressure. The report resolved the loading into downforce, drag, and lateral components, then checked individual directions and combined cases. This made it possible to identify whether vertical aero load or cornering-induced lateral load governed each attachment part.',media:[['../site-media/feb-binder/page-75.png','Center-of-pressure coordinates used to locate the remote structural load.'],['../site-media/feb-binder/page-85.png','Maximum-lateral-force case that exposed an inadequate pylon result with a reported factor of safety of 0.29.']]},
  {kicker:'04 / ITERATION',title:'Use failure to redirect the pylon geometry',text:'A maximum lateral-force case produced a reported factor of safety of 0.29, showing that the initial pylon could not simply be carried forward. Topology optimization was then used to expose more efficient load paths. The post-topology pylon study combined 220 N downforce, 30 N drag, and 40 N lateral force and reported a factor of safety of 1.1.',media:[['../site-media/feb-binder/page-87.png','Post-topology pylon FEA under the combined load case.'],['../site-media/feb-binder/page-88.png','Extender FEA, reported at a factor of safety of 1.9.']]},
  {kicker:'05 / RIBS',title:'Carry the same logic into both wing elements',text:'The inboard ribs were analyzed as the next link in the load path. After topology optimization, the E1 pylon rib was reported at a 2.7 factor of safety and the E2 pylon rib at 3.4. Evaluating both elements kept the attachment narrative continuous from aerodynamic surface to pylon instead of stopping at the main bracket.',media:[['../site-media/feb-binder/page-91.png','E1 pylon rib FEA after topology optimization, reported at a factor of safety of 2.7.'],['../site-media/feb-binder/page-94.png','E2 pylon rib FEA after topology optimization, reported at a factor of safety of 3.4.']]},
  {kicker:'06 / MANUFACTURING',title:'Translate analysis into parts, dimensions, and fixtures',text:'The final pages bring the parts back into the complete wing assembly and define how the design would be made. The E1 and E2 ribs are documented as 0.5-inch-thick parts with 3.2 mm holes for helical inserts, and dedicated rib jigs preserve the airfoil geometry during fabrication.',media:[['../site-media/feb-binder/page-100.png','CAD assembly showing the ribs and pylons integrated with the front-wing elements.'],['../site-media/feb-binder/page-108.png','E1 rib machining measurements and hole specification.'],['../site-media/feb-binder/page-109.png','E2 rib machining measurements and hole specification.'],['../site-media/feb-binder/page-111.png','Rib-jig CAD used to hold the wing geometry during fabrication.']]}
];
formulaElectric.outroMedia={src:'../FEB/feb photos 2/car pic.png',alt:'Formula Electric at Berkeley race car with its aero package installed'};
const bologna=window.PROJECTS['university-bologna'];
bologna.tag='VEHICLE VIRTUAL DESIGN · CAD · FEA';
bologna.problem='In Vehicle Virtual Design, our six-person team developed a forward-looking naked motorcycle and its onboard system. The project asked us to connect market needs, competitive benchmarks, vehicle architecture, styling, packaging, structural analysis, and rider-facing controls in one coherent virtual product.';
bologna.process='We planned the development program and R&D budget, studied the evolution of naked motorcycles and their onboard systems, and translated market research into prioritized requirements. A broad competitor matrix and innovation index informed the product architecture. We then developed Stone, Advanced, Retro, and Natural styling directions through sketches, concept renders, and 2D drawings before advancing Stone and Advanced into ergonomic, packaging, aerodynamic, and seat-area comparisons. The selected Stone direction was carried into the final CAD assembly, chassis and swingarm FEA, final rendering, and a coordinated onboard-system interface.';
bologna.decisions=['Used requirement-dependency and relative-importance matrices to narrow the design priorities to comfort, affordability, handling, emotion, smart features, innovation, safety, and style.','Built the concept architecture around a 765 cc three-cylinder engine, chassis and swingarm, active suspension, onboard cameras and GPS, IMU, wheelie control, riding modes, and connected onboard software.','Selected the Stone direction after comparing it with Advanced through rider triangles, tank and engine fit, seat area, and the aerodynamic studies reported in the presentation.','Designed the onboard experience as one system spanning navigation, live trip data, tire temperature, wheelie-control settings, riding modes, device connections, and front/rear camera views.'];
bologna.outcome='The final presentation documents a completed virtual motorcycle concept: a detailed CAD assembly, rendered Stone SP65 exterior, onboard interface suite, and structural checks for the chassis and swingarm. The reported minimum fatigue safety coefficient was 1.1624 for the chassis cornering case; the other reported static and fatigue coefficients were higher. The final concept combined nine highlighted innovations, including a lightweight hollow-perimeter chassis and swingarm, active suspension, advanced IMU, ride modes, connected GPS, cameras, wheelie assist, an intake-variable system, and six infrared sensors.';
bologna.status='Completed';
bologna.isDraft=false;
bologna.videoPlacement='gallery-end';
bologna.gallery=[
  ['../site-media/bologna-final-presentation/01-market-analysis.png','Market analysis connecting the target rider, desired qualities, use context, and design priorities.'],
  ['../site-media/bologna-final-presentation/02-prioritized-requirements.png','The eight requirements prioritized for the concept-development process.'],
  ['../site-media/bologna-final-presentation/03-innovation-index.png','Competitor innovation index used to identify opportunity within the naked-bike category.'],
  ['../site-media/bologna-final-presentation/04-product-architecture.png','Product-architecture matrix comparing candidate solutions across the motorcycle systems.'],
  ['../site-media/bologna-final-presentation/05-stylistic-directions.png','Four stylistic directions organized from sketches through drawings, CAD, and rendering.'],
  ['../site-media/bologna-final-presentation/06-design-finalists.png','Stone and Advanced selected as the two design finalists.'],
  ['../site-media/bologna-final-presentation/07-ergonomic-comparison.png','Rider-triangle comparison between both finalists and the Triumph Street Triple benchmark.'],
  ['../site-media/bologna-final-presentation/08-advanced-packaging.png','Advanced concept study for the 18-liter tank and engine envelope.'],
  ['../site-media/bologna-final-presentation/09-stone-evaluation.png','Stone concept study reporting a 0.631 drag coefficient, 260 km/h theoretical top speed, and 8,000 mm² seat area.'],
  ['../site-media/bologna-final-presentation/10-final-cad.png','Final motorcycle CAD assembly shown from four viewpoints.'],
  ['../site-media/bologna-final-presentation/11-fea-analysis.png','Chassis and swingarm equivalent-stress results with reported static and fatigue safety coefficients.'],
  ['../site-media/bologna-final-presentation/12-final-render.png','Final Stone SP65 render from multiple viewpoints.'],
  ['../site-media/bologna-final-presentation/13-road-dashboard.png','Road-mode dashboard combining navigation, trip data, speed, and media controls.'],
  ['../site-media/bologna-final-presentation/14-vehicle-settings.png','Vehicle settings for tire temperature and wheelie-control parameters.'],
  ['../site-media/bologna-final-presentation/15-riding-modes.png','Eco, Road, Sport, Track, and Custom ride-mode interface.'],
  ['../site-media/bologna-final-presentation/16-device-connections.png','Device-connection options for Apple, Android, and Bluetooth integration.'],
  ['../site-media/bologna-final-presentation/17-camera-view.png','Onboard front-camera view within the proposed interface.'],
  ['../site-media/bologna-final-presentation/18-track-dashboard.png','Track display prioritizing engine speed, lap time, speed, and tire temperature.'],
  ['../site-media/bologna-final-presentation/19-final-innovations.png','Nine system innovations summarized around the final motorcycle concept.']
];
bologna.presentation={
  title:'Complete Final Presentation',
  intro:'The complete 48-slide final presentation is shown below in its original sequence, from project planning and market research through concept development, engineering validation, rendering, and the onboard-system interface.',
  slides:[
    ['../site-media/bologna-complete-deck/slide-01.png','Slide 1 — Vehicle Virtual Design: Naked OS Bike title and project team.'],
    ['../site-media/bologna-complete-deck/slide-02.png','Slide 2 — Presentation outline covering the full development process.'],
    ['../site-media/bologna-complete-deck/slide-03.png','Slide 3 — Development plan and project schedule.'],
    ['../site-media/bologna-complete-deck/slide-04.png','Slide 4 — Proposed 18-month R&D budget and staffing model.'],
    ['../site-media/bologna-complete-deck/slide-05.png','Slide 5 — Naked-motorcycle evolution used for environmental analysis.'],
    ['../site-media/bologna-complete-deck/slide-06.png','Slide 6 — Existing motorcycle onboard-system ecosystem.'],
    ['../site-media/bologna-complete-deck/slide-07.png','Slide 7 — Market analysis connecting riders, use cases, and desired qualities.'],
    ['../site-media/bologna-complete-deck/slide-08.png','Slide 8 — Independent/dependent matrix for customer requirements.'],
    ['../site-media/bologna-complete-deck/slide-09.png','Slide 9 — Relative-importance matrix used to rank requirements.'],
    ['../site-media/bologna-complete-deck/slide-10.png','Slide 10 — Eight requirements prioritized for the motorcycle concept.'],
    ['../site-media/bologna-complete-deck/slide-11.png','Slide 11 — Competitor comparison of dimensions, mass, tank capacity, and steering geometry.'],
    ['../site-media/bologna-complete-deck/slide-12.png','Slide 12 — Competitor powertrain, acceleration, transmission, and speed comparison.'],
    ['../site-media/bologna-complete-deck/slide-13.png','Slide 13 — Competitor materials, aerodynamic features, brakes, and ABS comparison.'],
    ['../site-media/bologna-complete-deck/slide-14.png','Slide 14 — Competitor connectivity, media, safety, and price comparison.'],
    ['../site-media/bologna-complete-deck/slide-15.png','Slide 15 — Innovation index identifying competitive opportunity.'],
    ['../site-media/bologna-complete-deck/slide-16.png','Slide 16 — Onboard system, wheelie control, IMU, and riding-mode architecture.'],
    ['../site-media/bologna-complete-deck/slide-17.png','Slide 17 — Engine, chassis, active suspension, cameras, and GPS architecture.'],
    ['../site-media/bologna-complete-deck/slide-18.png','Slide 18 — Candidate technical solutions compared across motorcycle subsystems.'],
    ['../site-media/bologna-complete-deck/slide-19.png','Slide 19 — Eight innovations selected through the concept innovation index.'],
    ['../site-media/bologna-complete-deck/slide-20.png','Slide 20 — Stylistic design axes and progression from sketches to render.'],
    ['../site-media/bologna-complete-deck/slide-21.png','Slide 21 — Stone direction developed through sketches, concept renders, and drawings.'],
    ['../site-media/bologna-complete-deck/slide-22.png','Slide 22 — Advanced direction developed through sketches, concept renders, and drawings.'],
    ['../site-media/bologna-complete-deck/slide-23.png','Slide 23 — Retro direction developed through sketches, concept renders, and drawings.'],
    ['../site-media/bologna-complete-deck/slide-24.png','Slide 24 — Natural direction developed through sketches, concept renders, and drawings.'],
    ['../site-media/bologna-complete-deck/slide-25.png','Slide 25 — Stone and Advanced selected as design finalists.'],
    ['../site-media/bologna-complete-deck/slide-26.png','Slide 26 — Rider ergonomic triangles for both finalist concepts.'],
    ['../site-media/bologna-complete-deck/slide-27.png','Slide 27 — Ergonomic comparison with the Triumph Street Triple benchmark.'],
    ['../site-media/bologna-complete-deck/slide-28.png','Slide 28 — Advanced concept tank and engine packaging study.'],
    ['../site-media/bologna-complete-deck/slide-29.png','Slide 29 — Advanced concept aerodynamic, speed, and seat-area evaluation.'],
    ['../site-media/bologna-complete-deck/slide-30.png','Slide 30 — Stone concept tank and engine packaging study.'],
    ['../site-media/bologna-complete-deck/slide-31.png','Slide 31 — Stone concept aerodynamic, speed, and seat-area evaluation.'],
    ['../site-media/bologna-complete-deck/slide-32.png','Slide 32 — Final CAD assembly from four viewpoints.'],
    ['../site-media/bologna-complete-deck/slide-33.png','Slide 33 — Chassis and swingarm equivalent-stress and safety-coefficient results.'],
    ['../site-media/bologna-complete-deck/slide-34.png','Slide 34 — Stone SP65 final-render identity.'],
    ['../site-media/bologna-complete-deck/slide-35.png','Slide 35 — Final motorcycle render in the architectural environment.'],
    ['../site-media/bologna-complete-deck/slide-36.png','Slide 36 — Final Stone SP65 render from four viewpoints.'],
    ['../site-media/bologna-complete-deck/slide-37.png','Slide 37 — Onboard-system launch screen.'],
    ['../site-media/bologna-complete-deck/slide-38.png','Slide 38 — Eco-mode road dashboard with navigation, trip, speed, and media data.'],
    ['../site-media/bologna-complete-deck/slide-39.png','Slide 39 — Full-screen navigation and destination search.'],
    ['../site-media/bologna-complete-deck/slide-40.png','Slide 40 — Tire-temperature and wheelie-control settings.'],
    ['../site-media/bologna-complete-deck/slide-41.png','Slide 41 — Eco, Road, Sport, Track, and Custom riding modes.'],
    ['../site-media/bologna-complete-deck/slide-42.png','Slide 42 — Apple, Android, and Bluetooth device-connection options.'],
    ['../site-media/bologna-complete-deck/slide-43.png','Slide 43 — Apple CarPlay application screen with Atom integration.'],
    ['../site-media/bologna-complete-deck/slide-44.png','Slide 44 — Android Auto application screen with Atom integration.'],
    ['../site-media/bologna-complete-deck/slide-45.png','Slide 45 — Front and rear onboard-camera interface.'],
    ['../site-media/bologna-complete-deck/slide-46.png','Slide 46 — Track dashboard for RPM, lap time, speed, and tire temperature.'],
    ['../site-media/bologna-complete-deck/slide-47.png','Slide 47 — Nine final motorcycle innovations summarized around the selected design.'],
    ['../site-media/bologna-complete-deck/slide-48.png','Slide 48 — Final presentation close and Atom project mark.']
  ]
};

window.PROJECTS['abbott-internship'].short='Medical-device R&D work spanning rapid prototyping, reverse engineering, design-for-manufacturability, and cross-functional product development.';
window.PROJECTS['abbott-internship'].problem='Support the development of MRI-compatible implantable device solutions and a next-generation leadless pacemaker while improving the accuracy, manufacturability, and integration of supporting components and systems.';
window.PROJECTS['abbott-internship'].process='I worked across concept development, CAD modeling, prototyping, inspection, and design documentation. My work incorporated feedback from clinicians, human-factors specialists, and cross-functional engineering teams during clinical evaluation and development reviews.';
window.PROJECTS['abbott-internship'].decisions=['Generated 50+ design iterations through rapid prototyping and 3D printing, applying human-factors and ergonomic design principles.','Reverse engineered a Nikon XT H 225 ST X-ray CT scanner to recreate the full assembly, internal components, and an insertion mechanism in CAD for product-architecture analysis.','Designed go/no-go gauges using GD&T principles to support repeatable dimensional inspection for a next-generation leadless pacemaker.','Converted 2D electrical schematics and PCB layouts into detailed 3D CAD models for a Bluetooth-enabled pacemaker system, supporting packaging studies and cross-functional integration.','Drove DFM improvements through change orders across multiple products, reducing piece-part count and improving production and documentation workflows for tooling and materials release.'];
window.PROJECTS['abbott-internship'].outcome='Delivered a portfolio of prototype iterations, inspection tooling, CAD models, and manufacturing improvements that supported device development, packaging studies, clinical evaluation, and product-architecture analysis.';
window.PROJECTS['abbott-internship'].status='Completed';
window.PROJECTS['abbott-internship'].isDraft=false;

window.PROJECTS['abbott-internship'].outcomeHighlights=['prototype iterations, inspection tooling, CAD models, and manufacturing improvements'];
window.PROJECTS['university-bologna'].outcomeHighlights=['minimum fatigue safety coefficient was 1.1624','nine highlighted innovations'];
window.PROJECTS['pankl-internship'].outcomeHighlights=['19.83% weight reduction'];
window.PROJECTS['jacobs-hall'].outcomeHighlights=['200+ regular makerspace users'];
window.PROJECTS['design-innovation-22'].outcomeHighlights=['three projects'];
window.PROJECTS['formula-electric'].outcomeHighlights=['2.2 factor of safety at 220 N downforce, 30 N drag, and 40 N lateral force','1.1','1.9','2.7','3.4'];
window.PROJECTS['cat-feeder'].outcomeHighlights=['functioning physical prototype'];
window.PROJECTS.hope.outcomeHighlights=['final operation was not confirmed','important lesson in component sourcing, design-tool handoff, assembly planning'];

const key = new URLSearchParams(location.search).get('project');
const p = Object.hasOwn(window.PROJECTS, key) ? window.PROJECTS[key] : null;
const root = document.querySelector('#case');

// Chapter-based case studies share the portfolio route and next-project order.
function renderChapters(project) {
  const media = project.hero.slice(0, project.hero.lastIndexOf('/') + 1);
  const result = project.showcase;
  const awardList = project.awards.map(award => `<li>${award}</li>`).join('');
  const pictures = (entries) => entries.map(([file, caption, width, height, source]) => {
    const url = media + file + (file === 'sim-replay-v2-iron' ? '.png' : '.webp');
    const credit = source ? ` <a href="${source}">Photo source</a>` : '';
    return `<figure>
      <a class="study-picture picture-${file}" href="${url}" aria-label="Enlarge image. ${caption}">
        <img src="${url}" width="${width}" height="${height}" loading="lazy" alt="${caption}">
      </a>
      <figcaption>${caption}${credit}</figcaption>
    </figure>`;
  }).join('');

  const { demo, report, bill, timeline } = project;
  const clock = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  const dollar = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD'});
  const money = cents => dollar.format(cents / 100);
  const orders = bill?.items.reduce((sum, item) => sum + item[2], 0);
  const estimates = bill?.items.reduce((sum, item) => sum + item[3], 0);
  const table = data => `
    <table class="study-table">
      <caption>${data.title}</caption>
      <thead><tr>${data.headings.map(heading => `<th scope="col">${heading}</th>`).join('')}</tr></thead>
      <tbody>${data.rows.map(([heading, ...cells]) => `<tr>
        <th scope="row">${heading}</th>${cells.map(cell => `<td>${cell}</td>`).join('')}
      </tr>`).join('')}</tbody>
    </table>`;
  const resources = report ? `<a class="report-link" href="${media}${report.file}" target="_blank" rel="noopener">Final report <span>PDF · ${report.pages} pages · ${report.size}</span></a>` : '';
  const demoSection = demo ? `
    <section class="study-section study-demo" id="demo" aria-labelledby="demo-title">
      <div class="study-text">
        <p class="study-label">Full demonstration · ${demo.duration}</p>
        <h2 id="demo-title">${demo.title}</h2>
        <p>${demo.description}</p>
        <div class="demo-cues" role="group" aria-label="Play video from">
          ${demo.cues.map(([time, label]) => `<button type="button" data-start="${time}" aria-controls="study-video">
            <span>${clock(time)}</span>${label}
          </button>`).join('')}
        </div>
      </div>
      <figure>
        <video id="study-video" controls playsinline preload="metadata" poster="${media}${demo.poster}" width="960" height="540" aria-label="${project.title} demonstration">
          <source src="${media}${demo.file}" type="video/mp4">
          <track kind="captions" src="${media}${demo.captions}" srclang="en" label="English">
        </video>
        <figcaption>English captions available. <a href="${media}${demo.file}" target="_blank" rel="noopener">Open the full video</a></figcaption>
      </figure>
    </section>` : '';
  const { documentation, timelinePhoto } = project;
  const datedPhotos = entries => entries.map(([file, caption, width, height, date]) => `
    <figure>
      <a class="study-picture" href="${media}${file}.webp" aria-label="Enlarge image. ${date}. ${caption}">
        <img src="${media}${file}-small.webp" width="${width}" height="${height}" loading="lazy" decoding="async" alt="${caption}">
      </a>
      <figcaption><span class="study-label">${date}</span>${caption}</figcaption>
    </figure>`).join('');
  const allPhotos = documentation?.groups.flatMap(group => group.photos) || [];
  const photoFilters = documentation ? [
    { name: 'Highlights', photos: documentation.highlights.map(file => allPhotos.find(item => item[0] === file)) },
    ...documentation.groups,
    { name: `All photos (${allPhotos.length})`, photos: allPhotos }
  ] : [];
  const photoSection = documentation ? `
    <section class="study-section build-photos" id="photos" aria-labelledby="photos-title">
      <div class="study-text">
        <p class="study-label">Project documentation</p>
        <h2 id="photos-title">${documentation.title}</h2>
      </div>
      <div class="photo-filters" role="group" aria-label="Filter build photos">
        ${photoFilters.map(({name}, index) => `<button type="button" aria-pressed="${index === 0}" aria-controls="build-photo-grid">${name}</button>`).join('')}
      </div>
      <div id="build-photo-grid" class="photo-grid" aria-live="polite">${datedPhotos(photoFilters[0].photos)}</div>
    </section>` : '';
  const timelineSection = timeline ? `
    <section class="study-section build-timeline" id="timeline" aria-labelledby="timeline-title">
      <div class="study-text"><p class="study-label">${project.year}</p><h2 id="timeline-title">Build timeline</h2>
        ${timelinePhoto ? `<div class="timeline-photo">${datedPhotos([timelinePhoto])}</div>` : ''}
      </div>
      <ol>${timeline.map(([date, name, summary, target]) => `
        <li><a href="#${target}"><span class="study-label">${date}</span><strong>${name}</strong><span>${summary}</span></a></li>`).join('')}
      </ol>
    </section>` : '';
  const costSection = bill ? `
    <section class="study-section study-costs" id="materials" aria-labelledby="materials-title">
      <div class="study-text">
        <p class="study-label">Project documentation</p>
        <h2 id="materials-title">${bill.title}</h2>
        <p>${bill.note}</p>
        <div class="study-documents">
          <a class="report-link" href="${media}${bill.file}" target="_blank" rel="noopener">Full parts list <span>PDF · 2 pages</span></a>
          ${resources}
        </div>
        ${report?.guide ? `<p class="study-guide">${report.guide}</p>` : ''}
      </div>
      <div>
        ${table({
          title: 'Cost by subsystem',
          headings: ['Components', 'Orders', 'Estimates'],
          rows: bill.items.map(([group, parts, actual, estimate]) => [
            `${group}<span>${parts}</span>`, actual ? money(actual) : '—', estimate ? money(estimate) : '—'
          ]).concat([['Subtotal', money(orders), money(estimates)]])
        })}
        <p class="parts-total">Partial cost of priced items <strong>${money(orders + estimates)}</strong></p>
      </div>
    </section>` : '';
  const diagnosis = data => `
    <div class="study-diagnosis">
      <h3>${data.title}</h3>
      <ol>${data.trials.map(([motor, channel, observation]) => `<li>
        <strong>${motor} <span aria-hidden="true">→</span> ${channel}</strong>
        <span>${observation}</span>
      </li>`).join('')}</ol>
      <p><strong>${data.result}</strong>${data.outcome}</p>
    </div>`;
  const chapterSection = chapter => `
    <section class="study-section${chapter.diagnostic ? ' connector-test' : ''}" id="${chapter.id}">
      <div class="study-text">
        <p class="study-label">${chapter.label}</p>
        <h2>${chapter.title}</h2>
        ${chapter.paragraphs.map(paragraph => `<p>${paragraph}</p>`).join('')}
        ${chapter.table && chapter.figures ? table(chapter.table) : ''}
        ${chapter.more ? `<details>
          <summary>${chapter.more.title}</summary>
          <p>${chapter.more.text}</p>
          ${pictures(chapter.more.figures)}
        </details>` : ''}
      </div>
      ${chapter.figures ? `<div class="study-figures ${chapter.layout || 'pair'}">${pictures(chapter.figures)}</div>` : ''}
      ${chapter.diagnostic ? diagnosis(chapter.diagnostic) : ''}
      ${chapter.table && !chapter.figures ? table(chapter.table) : ''}
    </section>`;

  document.title = project.title + ' — Ethan Descamps';
  document.querySelector('meta[name="description"]').content = project.short;
  root.classList.add('study');
  root.innerHTML = `
    <article>
      <header class="study-lead">
        <div class="study-heading">
          <a class="study-back" href="../index.html#work">All projects</a>
          <p class="study-label">${project.tag}</p>
          <h1>${project.title}</h1>
          <p class="study-intro">${project.introduction}</p>
          <p class="study-role">${project.contribution}</p>
          <div class="study-actions">
            ${demo ? `<a href="#demo"><span aria-hidden="true">▶</span> Watch demo · ${demo.duration}</a>` : ''}
            ${report ? `<a href="${media}${report.file}" target="_blank" rel="noopener">Final report <span aria-hidden="true">↗</span></a>` : ''}
          </div>
          <a class="study-recognition" href="#showcase">
            <span class="study-label">${project.team} · Showcase awards</span>
            <ul>${awardList}</ul>
          </a>
        </div>
        <figure class="study-portrait">
          <img src="${project.hero}" alt="${project.imageAlt}" width="1200" height="1600" fetchpriority="high">
        </figure>
      </header>
      <nav class="study-nav" aria-label="Case study sections">
        ${demo ? '<a href="#demo">Demo</a>' : ''}
        ${timeline ? '<a href="#timeline">Timeline</a>' : ''}
        ${project.chapters.map(chapter => `<a href="#${chapter.id}">${chapter.nav || chapter.label}</a>`).join('')}
        ${documentation ? '<a href="#photos">Photos</a>' : ''}
        ${bill ? '<a href="#materials">Parts list</a>' : ''}
        <a href="#showcase">Showcase</a>
      </nav>
      ${demoSection}
      ${timelineSection}
      ${project.chapters.map(chapterSection).join('')}
      ${photoSection}
      ${costSection}
      <section id="showcase" class="study-showcase">
        <div class="study-section">
          <div class="study-text">
            <p class="study-label">${result.label}</p>
            <h2>${result.title}</h2>
            <p>${result.text}</p>
            <ul>${awardList}</ul>
            <a class="study-source" href="${project.courseUrl}">View UC Berkeley’s ME 102B award listing</a>
          </div>
          <div class="study-figures pair">${pictures(result.images)}</div>
          <dl class="study-credits">
            <div><dt>${project.team}</dt><dd>${project.collaborators}</dd></div>
            ${project.role ? `<div><dt>My role</dt><dd>${project.role}</dd></div>` : ''}
            <div><dt>Tools</dt><dd>${project.tools}</dd></div>
          </dl>
        </div>
      </section>
    </article>
    <a class="next-project" href="?project=${project.next}">
      <span>Next project</span> <strong>${window.PROJECTS[project.next].title}</strong>
    </a>
    <dialog class="study-viewer" aria-label="Enlarged project image">
      <form method="dialog">
        <span class="viewer-nav" hidden>
          <button type="button" data-step="-1" aria-label="Previous image">←</button>
          <span class="viewer-position" aria-live="polite"></span>
          <button type="button" data-step="1" aria-label="Next image">→</button>
        </span>
        <button type="submit" autofocus>Close</button>
      </form>
      <img alt="">
      <div><p></p><a target="_blank" rel="noopener">Open full size</a></div>
    </dialog>`;
  const video = root.querySelector('#study-video');
  if (video) {
    const cues = [...root.querySelectorAll('.demo-cues button')];
    const highlight = () => {
      const active = cues.filter(cue => Number(cue.dataset.start) <= video.currentTime).pop();
      for (const cue of cues) {
        if (cue === active) cue.setAttribute('aria-current', 'true');
        else cue.removeAttribute('aria-current');
      }
    };
    video.addEventListener('timeupdate', highlight);
    for (const cue of cues) {
      cue.addEventListener('click', () => {
        video.currentTime = Number(cue.dataset.start);
        video.play().catch(() => video.focus());
        if (video.getBoundingClientRect().bottom > window.innerHeight || video.getBoundingClientRect().top < 0) {
          video.scrollIntoView({ block: 'center' });
        }
      });
    }
  }
  const filters = Array.from(root.querySelectorAll('.photo-filters button'));
  const grid = root.querySelector('.photo-grid');
  filters.forEach((button, index) => {
    button.addEventListener('click', () => {
      for (const choice of filters) choice.setAttribute('aria-pressed', String(button === choice));
      grid.innerHTML = datedPhotos(photoFilters[index].photos);
    });
  });

  const viewer = root.querySelector('.study-viewer');
  if (typeof viewer.showModal !== 'function') return;
  const image = viewer.querySelector('img');
  const navigation = viewer.querySelector('.viewer-nav');
  let sequence = [];
  let position = 0;
  function displayPhoto(index) {
    position = (index + sequence.length) % sequence.length;
    const link = sequence[position];
    image.alt = link.querySelector('img').alt;
    image.src = link.href;
    viewer.querySelector('p').textContent = image.alt;
    viewer.querySelector('a').href = link.href;
    navigation.hidden = sequence.length < 2;
    navigation.querySelector('.viewer-position').textContent = `${position + 1} / ${sequence.length}`;
  }
  root.addEventListener('click', event => {
    const link = event.target.closest('.study-picture');
    if (!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const group = link.closest('.photo-grid, .study-figures');
    sequence = group ? [...group.querySelectorAll('.study-picture')] : [link];
    displayPhoto(sequence.indexOf(link));
    viewer.showModal();
  });
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
    if (event.target.dataset.step) displayPhoto(position + Number(event.target.dataset.step));
  });
  viewer.addEventListener('keydown', event => {
    if (sequence.length < 2 || !['ArrowLeft', 'ArrowRight'].includes(event.key)) return;
    event.preventDefault();
    displayPhoto(position + (event.key === 'ArrowRight' ? 1 : -1));
  });
}
const emphasizeOutcome=(text,highlights=[])=>highlights.reduce((result,phrase)=>result.replace(phrase,`<strong>${phrase}</strong>`),text);
if (root && p?.chapters) {
  renderChapters(p);
} else if(root&&p){document.title=`${p.title} — Ethan Descamps`;const lead=p.hero?`<img class="${p.imageFit==='contain'?'contain-media':(p.imageFit||'')}" src="${p.hero}" alt="${p.imageAlt||p.title}">`:`<div class="media-placeholder"><span>${p.visualLabel||'PROJECT MEDIA TO ADD'}</span></div>`;const gallery=p.gallery.length?`<section class="gallery-two">${p.gallery.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}</section>`:'';const outcomeText=p.isDraft===false?emphasizeOutcome(p.outcome,p.outcomeHighlights):`PLACEHOLDER — ${p.outcome}`;root.innerHTML=`<section class="case-hero"><a class="back" href="../index.html#work">← All projects</a><p class="eyebrow" style="margin-top:72px">${p.tag}</p><h1>${p.title}</h1><div class="case-intro"><p class="summary">${p.short}</p><dl class="case-meta"><div><dt>Timeline</dt><dd>${p.year}</dd></div><div><dt>Role</dt><dd>${p.role}</dd></div><div><dt>Toolkit</dt><dd>${p.tools}</dd></div><div><dt>Status</dt><dd>Case study draft</dd></div></dl></div></section><div class="case-media">${lead}</div><article class="case-body"><section class="case-block"><h2>01 / Problem</h2><div><h3>Defining the engineering question</h3><p>${p.problem}</p></div></section><section class="case-block"><h2>02 / Process</h2><div><h3>Moving from evidence to iteration</h3><p>${p.process}</p><ul>${p.decisions.map(d=>`<li>${d}</li>`).join('')}</ul></div></section><section class="case-block outcome-block"><h2>03 / Outcome</h2><div><p class="outcome-kicker">Verified result</p><h3>What the work delivered</h3><p class="outcome-result">${outcomeText}</p></div></section></article>${gallery}<a class="next-project" href="?project=${p.next}"><span>Next case study</span><span>↗</span></a>`}else if(root){root.innerHTML='<section class="case-hero"><a class="back" href="../index.html#work">← All projects</a><h1>Project not found.</h1></section>'}
if(root&&p?.isDraft===false&&!p.chapters){const status=root.querySelector('.case-meta div:last-child dd'),nextLabel=root.querySelector('.next-project span:first-child');if(status)status.textContent=p.status||'Completed';if(nextLabel)nextLabel.textContent='Next Project'}
if(root&&p?.story){const story=p.story.map(section=>`<section class="story-section"><div class="story-copy"><p class="eyebrow">${section.kicker}</p><h2>${section.title}</h2><p>${section.text}</p></div><div class="story-media">${section.media.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`).join('');root.querySelector('.gallery-two')?.remove();root.querySelector('.next-project').insertAdjacentHTML('beforebegin',`<section class="project-story"><div class="story-intro"><p class="eyebrow">Engineering process</p><h2>From front-wing loads to the chassis bulkhead.</h2></div>${story}</section>`)}
if(root&&p?.outroMedia){root.querySelector('.next-project').insertAdjacentHTML('beforebegin',`<figure class="case-media closing-media"><img class="${p.imageFit||''}" src="${p.outroMedia.src}" alt="${p.outroMedia.alt}"></figure>`)}
if(root&&p?.subprojects){root.querySelector('.next-project').insertAdjacentHTML('beforebegin',`<section class="subprojects"><p class="eyebrow">Course projects</p>${p.subprojects.map((s,i)=>`<article class="subproject"><div><span>${String(i+1).padStart(2,'0')}</span><h2>${s.title}</h2><p>${s.summary}</p><p class="callout">PLACEHOLDER — ${s.details}</p></div><img src="${s.image}" alt="${s.title} project"></article>`).join('')}</section>`)}
if(root&&p?.subprojects){const kinetic=p.subprojects.find(project=>project.title==='Kinetic Origami');const kineticCard=[...root.querySelectorAll('.subproject')].find(card=>card.querySelector('h2')?.textContent==='Kinetic Origami');if(kinetic&&kineticCard){const details=kineticCard.querySelector('.callout');if(details)details.textContent=kinetic.details;kineticCard.insertAdjacentHTML('beforeend',`<div class="subproject-gallery">${kinetic.gallery.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`)}}
if(root&&p?.subprojects){const bluetooth=p.subprojects.find(project=>project.title==='Bluetooth Car');const bluetoothCard=[...root.querySelectorAll('.subproject')].find(card=>card.querySelector('h2')?.textContent==='Bluetooth Car');if(bluetooth&&bluetoothCard){const details=bluetoothCard.querySelector('.callout');if(details)details.textContent=bluetooth.details;bluetoothCard.insertAdjacentHTML('beforeend',`<div class="subproject-gallery">${bluetooth.gallery.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`)}}
if(root&&p?.subprojects){const helix=p.subprojects.find(project=>project.title==='Helix Sound Machine');const helixCard=[...root.querySelectorAll('.subproject')].find(card=>card.querySelector('h2')?.textContent==='Helix Sound Machine');if(helix&&helixCard){const details=helixCard.querySelector('.callout');if(details)details.textContent=helix.details;helixCard.insertAdjacentHTML('beforeend',`<div class="subproject-gallery">${helix.gallery.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}"><figcaption>${caption}</figcaption></figure>`).join('')}</div>`)}}
if(root&&p?.video&&p.videoPlacement==='gallery-end'){root.querySelector('.gallery-two')?.insertAdjacentHTML('beforeend',`<figure><video controls playsinline preload="metadata" src="${p.video.src}"></video><figcaption>${p.video.caption}</figcaption></figure>`)}
if(root&&p?.video&&!p.videoPlacement){root.querySelector('.next-project').insertAdjacentHTML('beforebegin',`<section class="gallery-two"><figure><video controls playsinline preload="metadata" src="${p.video.src}"></video><figcaption>${p.video.caption}</figcaption></figure></section>`)}
if(root&&p?.presentation){root.querySelector('.next-project').insertAdjacentHTML('beforebegin',`<section class="presentation-deck"><div class="presentation-deck-intro"><p class="eyebrow">Final course presentation</p><h2>${p.presentation.title}</h2><p>${p.presentation.intro}</p></div><div class="presentation-deck-grid">${p.presentation.slides.map(([src,caption])=>`<figure><img src="${src}" alt="${caption}" loading="lazy"><figcaption>${caption}</figcaption></figure>`).join('')}</div></section>`)}
