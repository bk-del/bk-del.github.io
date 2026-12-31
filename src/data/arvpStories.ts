export const arvpStories = [
  {
    id: 'recovery',
    title: 'Five hours to save Arctos',
    context:
      'At RoboSub 2024, ARVP reached the finals with its highest semifinal score to date. During the last practice run, the hull failed. Water flooded the electronics compartment, destroying the onboard computer and other electronics. We had five hours to get Arctos running again.',
    approach:
      'I worked with the electrical team to salvage components and install backup electronics. Meanwhile, the mechanical team repaired and pressure-tested the hull and the software team prepared a replacement computer.',
    decisions:
      'The replacement Jetson AGX Xavier was larger than the damaged AGX Orin and needed a different mount. With about 30 minutes left, we reworked the layout using spare mounts and materials on hand.',
    outcome:
      'A few CAN messages came through, but we ran out of time before Arctos could return to the water.',
    lesson:
      'I learned to judge a recovery plan by how much time it would take at the pool. Early leak detection and shutdown could limit damage, and a complete backup system could save hours of rebuilding.',
  },
  {
    id: 'electrical-layout',
    title: 'Redesigning for maintenance',
    context:
      'On Arctos, tightly packed electronics made wiring hard to reach. The front lid doubled as a service opening and was prone to leaks.',
    approach:
      'I coordinated with the mechanical team to keep the electronics accessible after sealing the front lid permanently. The new layout grouped components into modules for easier servicing.',
    decisions:
      'The team used cardboard mockups to check connector clearances, cable routes and assembly order. Each change in component dimensions meant another round of fitting and rebuilding.',
    outcome:
      'Smaller leaks persisted after the rebuild, so the team applied conformal coating to protect the electronics.',
    lesson:
      'I learned to plan the order of disassembly alongside the initial build. A connector can fit in the finished layout and still be hard to unplug during a repair.',
  },
  {
    id: 'battery-swaps',
    title: 'Battery changes without opening the hull',
    context:
      'Each battery swap took two people. They had to open the electronics enclosure, keep water off the hardware while handling cables, then pressure-test the enclosure again. Pool time was usually limited to two sessions a month.',
    approach:
      'I designed removable battery pods with an external power connection. I also repurposed an existing two-pin connector to power Arctos from a laptop supply during work out of the water.',
    decisions:
      'I selected underwater SubConn connectors for the maximum expected load, including the case where one battery supplied four electronic speed controllers. I kept the robot’s existing ability to switch power sources.',
    outcome:
      'The main enclosure stayed sealed during routine swaps, so the internal wiring stayed in place and the hull needed no repeat pressure test.',
  },
  {
    id: 'can-interface',
    title: 'Making propulsion wiring easier to service',
    context:
      'The original CAN bus used thin, double-crimped 28 AWG wiring and a JST-GH connector glued to the tray. Repeated disassembly could disturb a connection and interrupt communication with the propulsion electronics. Repairs added cable slack inside an already crowded enclosure.',
    approach:
      'I proposed the breakout board design and set its electrical and mounting requirements. Members who had completed onboarding took responsibility for the schematic, PCB layout, and manufacturing files.',
    decisions:
      'The design used 22 AWG wires soldered to plated through-holes on the electronic speed controllers. The breakout board sat in a printed mount and provided four controller connections, two pass-through connections, and jumper-selectable bus termination.',
    outcome:
      'The revised assembly gave the team a single place to trace connections during installation and troubleshooting.',
  },
  {
    id: 'team-development',
    title: 'From a first circuit board to owning a subsystem',
    context:
      'The original onboarding was an Altium video and an overview of the robot. New members needed practice taking a board design from the first block diagram through fabrication.',
    approach:
      'My co-lead and I helped build a five-phase program around a miniature version of the robot’s electrical system. New members learned what basic electronic components do and followed along with Phil’s Lab tutorials. Then they turned block diagrams into schematics, chose components, laid out their own circuit boards and placed the orders.',
    decisions:
      'After onboarding, members took ownership of a subsystem with an experienced teammate available to review their work. On the CAN bus breakout board, I proposed the overall design and set the requirements. Members who had completed the training handled the schematic, PCB layout, and manufacturing files.',
    outcome:
      'Retention rose roughly fourfold during this period. My co-lead and I coordinated a 27-member electrical team across 15 subsystem projects.',
  },
  {
    id: 'new-platforms',
    title: 'Building two new AUVs while maintaining Arctos',
    context:
      'Arctos was ARVP’s only autonomous underwater vehicle. Subsystem teams shared it for integration and testing, so it needed regular maintenance throughout both new builds.',
    approach:
      'My co-lead and I helped coordinate electrical work across Arctos repairs, subsystem development and both new vehicle builds.',
    decisions:
      'The team designed replaceable internal assemblies and planned a separate backup system for testing changes without disturbing the active setup. The budget, staffing and available pool time limited how much integration testing the team could do.',
    outcome: 'The team brought both new AUVs to competition while keeping Arctos in service.',
    lesson:
      'I learned to include maintenance of the current robot when estimating how much work the team could take on for a new build.',
  },
]
