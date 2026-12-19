export const arvpStories = [
  {
    id: 'recovery',
    title: 'Five hours to save Arctos',
    context:
      'At RoboSub 2024, Arctos earned our highest semifinal score to date. On our final practice run, the hull failed. Litres of water flooded the electronics compartment, destroying the onboard computer and other electronics. We had five hours to get the robot running again.',
    approach:
      'Our electrical team salvaged what we could and installed backup electronics. The mechanical team repaired and pressure-tested the hull while the software team prepared a replacement computer.',
    decisions:
      'The replacement Jetson AGX Xavier was larger than the damaged AGX Orin and needed a different mount. With about 30 minutes left, we reworked the layout to fit the larger computer using spare mounts and materials we had on hand.',
    outcome:
      'We received a few CAN messages and kept troubleshooting until the last second. We came close, but we couldn’t get Arctos back in the water.',
    lesson:
      'The 2024 hull failure taught us to plan for the time we’d have left if something unexpected happened. That’s why we wanted leak detection, shutdown and a backup system we could swap in at the pool.',
  },
  {
    id: 'electrical-layout',
    title: 'Redesigning for maintenance',
    context:
      'On Arctos, tightly packed electronics made wiring hard to reach. The front lid doubled as a service opening and was prone to leaks.',
    approach:
      'We rearranged components to make them easier to service in modules. We planned connector clearances, cable routes, and assembly order, then used cardboard mockups to check how the hardware fit.',
    decisions:
      'I coordinated with the mechanical team to preserve access to the electronics after permanently sealing the front lid. Changing component dimensions forced several rounds of fitting and rebuilding.',
    outcome:
      'Smaller leaks still required attention after the rebuild. We applied conformal coating to protect the electronics.',
    lesson:
      'I learned to plan the order of disassembly alongside the initial build. A connector can fit in the finished layout and still be hard to unplug during a repair.',
  },
  {
    id: 'battery-swaps',
    title: 'Battery changes without opening the hull',
    context:
      'Swapping batteries took two people. We had to open the electronics enclosure, handle the cables without dripping water onto the hardware, and pressure-test the enclosure again. We generally had pool access twice a month.',
    approach:
      'I designed removable battery pods with an external power connection. I also repurposed an existing two-pin connector so we could power Arctos from a laptop supply during work out of the water.',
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
      'I came up with the overall approach for the breakout board and set its electrical and mounting requirements. Members who had completed onboarding took responsibility for the schematic, PCB layout, and manufacturing files.',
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
      'Retention rose roughly fourfold during this period. We coordinated a 27-member electrical team and supported 15 subsystem projects.',
  },
  {
    id: 'new-platforms',
    title: 'Building two new AUVs while maintaining Arctos',
    context:
      'Arctos was our only autonomous underwater vehicle. Subsystem teams shared it for integration and testing, so maintenance had to continue while we built two new vehicles.',
    approach:
      'I helped my co-lead and the wider team coordinate electrical work across Arctos repairs, subsystem development, and new vehicle builds.',
    decisions:
      'We designed the new robot’s internals to be replaceable during testing and planned a separate backup system to validate changes without disturbing the active setup. We had to balance those goals against the budget, the people available to do the work, and limited time for integration and pool tests.',
    outcome: 'The team brought both new AUVs to competition while keeping Arctos in service.',
    lesson:
      'I learned to include maintenance of the current robot when estimating how much work the team could take on for a new build.',
  },
]
