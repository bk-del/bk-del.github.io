/** Edit personal information, copy, links, and project records here. */
export const profile = {
  name: 'Brendan Flynn',
  location: 'Edmonton, Alberta',
  degree: 'B.Sc. Engineering Physics',
  university: 'University of Alberta',
  minor: 'Minor in Computer Science',
  intro: 'I build at the intersection of intelligence and the physical world.',
  biography: [
    'I’m Brendan, an Engineering Physics graduate from the University of Alberta with a Minor in Computer Science. I work across robotics, software, and machine intelligence—connecting the algorithms to the systems they need to understand.',
    'My experience spans electrical architecture, embedded systems, sensor integration, machine learning, and validation. Three years building autonomous underwater vehicles taught me to think across disciplines, work through the interfaces, and make the whole system work.',
    'Today, I develop LiDAR perception software at Correct-AI.',
  ],
}

export const links = {
  email: '',
  github: 'https://github.com/bk-del',
  linkedin: 'https://www.linkedin.com/in/brendan-flynn-990a39267?originalSubdomain=ca',
  university: 'https://www.ualberta.ca/en/engineering/about/news/2026/march/convocation-26-brendan-flynn-bsc-in-engineering-physics.html',
  arvp: 'https://arvp.org/',
  drone: 'https://github.com/bk-del/Semi-Autonomous-Garbage-Collection-Drone',
  featureEngineering: 'https://github.com/bk-del/Automated-Feature-Engineering',
}

export const navigation = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const disciplines = [
  { title: 'Robotics', short: 'Intelligence in the physical world', description: 'Designing and integrating autonomous systems that operate under real physical constraints. Connecting sensors, controls, and software so that a robot can reliably execute.' },
  { title: 'Machine learning / AI', short: 'From raw information to measurable outputs', description: 'Applying supervised, unsupervised, reinforcement-learning, and LLM-based methods to structured technical problems. Building data and experiment pipelines that make the results measurable.' },
  { title: 'Systems integration', short: 'The interfaces matter', description: 'Connecting hardware, software, sensors, compute, and human workflows into cohesive systems. Understanding the dependencies and working through the failure modes.' },
  { title: 'Quantitative reasoning', short: 'First principles. Measured decisions.', description: 'Grounding engineering decisions in mathematical modeling, statistical analysis, numerical methods, and data. Understanding what the measurements actually say.' },
  { title: 'Validation engineering', short: 'Repeatable. Traceable. Reliable.', description: 'Testing against specifications through repeatable, traceable validation. Translating prototype behavior into engineering performance that can be checked and trusted.' },
]

export const robots = [
  { name: 'Kenai', image: 'kenai.webp', alt: 'Kenai, the blue ARVP autonomous underwater vehicle, with cylindrical electronics enclosures, thrusters, and a front gripper.', descriptor: 'Autonomous underwater vehicle', heading: 'Every interface is part of the mission.', copy: 'Autonomy depends on the electrical systems beneath it. Across ARVP’s vehicles, my work connected power, sensing, controls, communication, and the teams responsible for them.', areas: ['Power systems', 'Electrical integration', 'Cross-team coordination'], kind: 'cutout' },
  { name: 'Koda', image: 'koda.webp', alt: 'Koda, the red and dark ARVP autonomous underwater vehicle, shown from the front with its camera and electronics enclosure.', descriptor: 'Autonomous underwater vehicle', heading: 'Reliability is built between pool tests.', copy: 'Working with legacy robot systems meant maintaining what worked and improving what didn’t. As a senior electrical member, I designed hot-swappable battery pods and implemented backup power across team systems.', areas: ['Battery systems', 'Maintenance', 'Pool-test reliability'], kind: 'cutout' },
  { name: 'Arctos', image: 'arctos.webp', alt: 'Arctos, the open-frame ARVP autonomous underwater vehicle, being lowered by straps beside the water.', descriptor: 'Autonomous underwater vehicle', heading: 'From subsystem to shared architecture.', copy: 'As Electrical Co-Lead, I contributed to electrical architectures for newer platforms and supported roughly 15 projects. The work required clear interfaces, technical training, and coordination across electrical, software, mechanical, and business teams.', areas: ['Electrical architecture', 'Technical leadership', 'Systems integration'], kind: 'photo' },
]

export const arvpRoles = [
  { title: 'Electrical Co-Lead', dates: 'Sep 2024 — Aug 2025', description: 'Led a 27-member electrical subteam—approximately 7 senior and 20 newer members. A five-phase onboarding program increased retention by 4×. Managed and supported roughly 15 projects across power, sensing, controls, communication, and safety-critical systems.' },
  { title: 'Senior Electrical Member / Engineer', dates: 'Oct 2022 — Apr 2024', description: 'Designed and implemented hot-swappable battery pods and backup power. Reduced battery swap time by approximately 85% and eliminated battery failures during pool tests while supporting robot electrical systems.' },
  { title: 'Sponsorship Lead', dates: 'Approx. Oct 2022 — Jan 2024', description: 'Led sponsor communication and helped secure more than $200,000 in funding and in-kind support for the team.' },
]

export const mission = [
  { title: 'Detect', detail: 'YOLOv8s identifies plastic water bottles, coffee cups, and aluminum cans from the USB camera feed.', status: 'Vision tested', hardware: 'Jetson Orin Nano · USB camera' },
  { title: 'Localize', detail: 'The vision pipeline locates the target in the image; the VL53L1X rangefinder supplies distance measurements.', status: 'Sensors integrated', hardware: 'YOLOv8s · VL53L1X rangefinder' },
  { title: 'Correct', detail: 'Target-relative x/y correction was validated against a physical ground grid to within |0.01|.', status: 'Ground-grid validated', hardware: 'ROS 2 Humble · onboard processing' },
  { title: 'Approach', detail: 'The control system demonstrated convergence to target correction, flight-mode switching, and failsafes in simulation.', status: 'Control demonstrated in simulation', hardware: 'Holybro Pixhawk' },
  { title: 'Confirm', detail: 'The intended mission flow combines vision and range information to assess the pickup approach. End-to-end autonomous operation was not demonstrated.', status: 'Intended mission stage', hardware: 'Camera · rangefinder · mission planning' },
  { title: 'Collect', detail: 'A passive mechanical mantis claw achieved at least one successful object pickup per battery during manual-flight testing.', status: 'Manual-flight pickup tested', hardware: 'Passive mantis claw · flight system' },
]

export const experience = [
  {
    company: 'Correct-AI',
    role: 'Software Developer and Support',
    dates: 'Jun 2026 — Present',
    location: 'Edmonton, Canada',
    current: true,
    summary: 'LiDAR perception and embedded systems.',
    description: 'I work on a two-person team building a vehicle-mounted system that assesses mining haul roads as the vehicle travels. LiDAR scans reveal road edges and obstacles, while inertial measurement units (IMUs) pick up the vehicle’s response to uneven ground. A GNSS/INS unit tracks the vehicle’s position and orientation so we can locate each scan along the road.',
    details: [
      'Sensor integration — I defined sensor requirements, evaluated RTK GNSS/INS and IMU vendors, and integrated LiDAR, GNSS/INS, IMUs and a camera on an NVIDIA Jetson.',
      'Perception — I write ROS 2 software that separates the ground from other objects in 3D LiDAR scans and estimates road geometry. I work with LiDAR-inertial odometry to track vehicle motion, correct for movement during each scan and combine successive scans.',
      'Timing and reliability — I synchronized the sensors to a common clock on the Jetson and tuned ROS 2 communication settings. In live tests, the longest gap in IMU recordings fell from 1.1 seconds to 21 milliseconds.',
      'Cloud processing — I built the pipeline that moves data from the vehicle to the cloud and packaged ROS 2 software in containers to process it there.',
      'Customer support — I diagnose issues remotely, support software updates, and assess suspected hardware faults on deployed products.',
    ],
    technologies: 'C++ / Python / ROS 2 / Linux / PCL / Eigen / Jetson / Docker / AWS',
  },
  { company: 'ATS Corporation', role: 'Validation Engineer Intern', dates: 'May — Aug 2025', location: 'Cambridge, Ontario', current: false, summary: 'Making industrial automation verifiable.', description: 'Authored validation tests covering 40+ software and system requirements.', details: ['Automated 500+ PLC parameter resets using SQL and coordinated test criteria and system requirements with client and controls engineers.'], technologies: 'SQL / Industrial automation / Requirements validation / PLC workflows' },
  { company: 'Dexcom', role: 'Operations Engineer Intern', dates: 'May — Aug 2023', location: 'Canada · Remote', current: false, summary: 'Traceability from manufacturing to data.', description: 'Revised DMR and configuration documentation supporting Canadian product release compliance in regulated medical-device manufacturing.', details: ['Developed a visual dependency map of vendor and material inputs across three CGM manufacturing lines, enabling cross-functional teams and executive leadership to identify supply dependencies and assess supply-chain risks.', 'Documented CGM sensor data flow from collection through final analysis.'], technologies: 'Manufacturing systems / Configuration documentation / Data flow / Compliance' },
]

export const projects = [
  { title: 'Automated Feature Engineering', category: 'LLMs × tabular learning', description: 'Extended an LLM-based automated feature-engineering framework and adapted it for binary classification on financial time series.', detail: 'Experiment tracking, feature review, post-processing, feature credit assignment, and feature selection.', technologies: ['LLMs', 'XGBoost', 'Weights & Biases', 'Time series'], href: links.featureEngineering, linkLabel: 'Explore the repository', visual: 'features' },
]

export const stack = [
  { category: 'Programming languages', items: ['C++', 'Python', 'C', 'Bash', 'SQL', 'MATLAB'] },
  { category: 'Robotics & perception', items: ['ROS 2 Humble', 'Eigen', 'PCL (Point Cloud Library)', 'OpenCV', 'LiDAR', 'LiDAR-inertial odometry (LIO)', 'RTK GNSS/INS', 'IMUs', 'RViz', 'Foxglove'] },
  { category: 'Embedded systems & middleware', items: ['Linux (Ubuntu)', 'NVIDIA Jetson Orin', 'Industrial cameras', 'CAN/J1939', 'Ethernet/PoE', 'PTP/gPTP', 'DDS (Fast DDS, Cyclone DDS)', 'iceoryx', 'ROS 2 QoS', 'Linux profiling'] },
  { category: 'Cloud & development tools', items: ['AWS (S3, IoT Core, EventBridge, Lambda, Batch, Fargate, ECR)', 'Docker', 'GitHub Actions', 'Git', 'rclone', 'MCAP', 'Altium Designer'] },
  { category: 'Machine learning & data', items: ['PyTorch', 'Transformers', 'YOLO', 'XGBoost', 'Pandas'] },
]

export const beyond = {
  skiing: 'I grew up ski racing with Grouse Mountain and Vancouver Ski Team, competing at the FIS level. Training and skiing have taken me across North America, Austria, and Japan. I still make time for a good line and a long day in the mountains.',
  biking: 'I previously raced road cycling competitively. These days, I ride both road and mountain bikes—for the terrain, the endurance, and the satisfaction of getting the pacing right.',
  travel: ['Japan', 'Austria', 'Australia', 'England', 'France', 'Germany', 'Italy', 'Luxembourg', 'Mexico', 'Norway', 'San Marino', 'Switzerland', 'United States'],
}

export function asset(path: string) {
  return `${import.meta.env.BASE_URL}assets/derived/${path}`
}
