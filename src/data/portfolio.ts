/** Edit personal information, copy, links, and project records here. */
export const profile = {
  location: 'Edmonton, Alberta',
}

export const links = {
  github: 'https://github.com/bk-del',
  linkedin: 'https://www.linkedin.com/in/brendan-flynn-990a39267?originalSubdomain=ca',
  university:
    'https://www.ualberta.ca/en/engineering/about/news/2026/march/convocation-26-brendan-flynn-bsc-in-engineering-physics.html',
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

export const experience = [
  {
    company: 'Correct-AI',
    role: 'Software Developer and Support',
    dates: 'Jun 2026 — Present',
    location: 'Edmonton, Canada',
    current: true,
    summary: 'LiDAR perception and embedded systems.',
    description:
      'I work on a two-person team building a vehicle-mounted system that assesses mining haul roads as the vehicle travels. LiDAR scans reveal road edges and obstacles, while inertial measurement units (IMUs) pick up the vehicle’s response to uneven ground. A GNSS/INS unit tracks the vehicle’s position and orientation so we can locate each scan along the road.',
    details: [
      'Sensor integration — I defined sensor requirements, evaluated RTK GNSS/INS and IMU vendors, and integrated LiDAR, GNSS/INS, IMUs and a camera on an NVIDIA Jetson.',
      'Perception — I write ROS 2 software that separates the ground from other objects in 3D LiDAR scans and estimates road geometry. I work with LiDAR-inertial odometry to track vehicle motion, correct for movement during each scan and combine successive scans.',
      'Timing and reliability — I synchronized the sensors to a common clock on the Jetson and tuned ROS 2 communication settings. In live tests, the longest gap in IMU recordings fell from 1.1 seconds to 21 milliseconds.',
      'Cloud processing — I built the pipeline that moves data from the vehicle to the cloud and packaged ROS 2 software in containers to process it there.',
      'Customer support — I diagnose issues remotely, support software updates, and assess suspected hardware faults on deployed products.',
    ],
    technologies: 'C++ / Python / ROS 2 / Linux / PCL / Eigen / Jetson / Docker / AWS',
  },
  {
    company: 'ATS Corporation',
    role: 'Validation Engineer Intern',
    dates: 'May — Aug 2025',
    location: 'Cambridge, Ontario',
    current: false,
    summary: 'Making industrial automation verifiable.',
    description: 'Authored validation tests covering 40+ software and system requirements.',
    details: [
      'Automated 500+ PLC parameter resets using SQL and coordinated test criteria and system requirements with client and controls engineers.',
    ],
    technologies: 'SQL / Industrial automation / Requirements validation / PLC workflows',
  },
  {
    company: 'Dexcom',
    role: 'Operations Engineer Intern',
    dates: 'May — Aug 2023',
    location: 'Canada · Remote',
    current: false,
    summary: 'Traceability from manufacturing to data.',
    description:
      'Revised DMR and configuration documentation supporting Canadian product release compliance in regulated medical-device manufacturing.',
    details: [
      'Developed a visual dependency map of vendor and material inputs across three CGM manufacturing lines, enabling cross-functional teams and executive leadership to identify supply dependencies and assess supply-chain risks.',
      'Documented CGM sensor data flow from collection through final analysis.',
    ],
    technologies: 'Manufacturing systems / Configuration documentation / Data flow / Compliance',
  },
]

export const stack = [
  { category: 'Programming languages', items: ['C++', 'Python', 'C', 'Bash', 'SQL', 'MATLAB'] },
  {
    category: 'Robotics & perception',
    items: [
      'ROS 2 Humble',
      'Eigen',
      'PCL (Point Cloud Library)',
      'OpenCV',
      'LiDAR',
      'LiDAR-inertial odometry (LIO)',
      'RTK GNSS/INS',
      'IMUs',
      'RViz',
      'Foxglove',
    ],
  },
  {
    category: 'Embedded systems & middleware',
    items: [
      'Linux (Ubuntu)',
      'NVIDIA Jetson Orin',
      'Industrial cameras',
      'CAN/J1939',
      'Ethernet/PoE',
      'PTP/gPTP',
      'DDS (Fast DDS, Cyclone DDS)',
      'iceoryx',
      'ROS 2 QoS',
      'Linux profiling',
    ],
  },
  {
    category: 'Cloud & development tools',
    items: [
      'AWS (S3, IoT Core, EventBridge, Lambda, Batch, Fargate, ECR)',
      'Docker',
      'GitHub Actions',
      'Git',
      'rclone',
      'MCAP',
      'Altium Designer',
    ],
  },
  { category: 'Machine learning & data', items: ['PyTorch', 'Transformers', 'YOLO', 'XGBoost', 'Pandas'] },
]

export function asset(path: string) {
  return `${import.meta.env.BASE_URL}assets/derived/${path}`
}
