import { GallerySlide } from "@/components/internship-gallery";
import { Icons } from "@/components/icons";
import { HomeIcon, GalleryVerticalEndIcon, NotebookIcon, BriefcaseIcon, FileTextIcon } from "lucide-react";

export const DATA = {
  name: "Gregory Jabido",
  initials: "G. J.",
  url: "https://github.com/sangregoriokimpo",
  location: "Everett, WA",
  locationLink: "https://www.google.com/maps/place/Everett,+WA",
  description:
    "MechE & EECS @ WSU · Robotics, Astronautics, GN&C & Simulation",
  summary:
    "My fondest and earliest memories of engineering were during my childhood: I built toys, models, and HALO cosplay that I often couldn't afford as an 8 year old. This fondness extended to my high school years, in which I participated in FRC robotics for my HS team (FRC 4512, \"Otter Chaos\"). This experience led me to study Mechanical Engineering with a minor in EECS in university, and pursue a career in Robotics & Astronautics.\n\nMy personal modus operandi is \"RA CAELUM\", which means Robotics Astronautics (RA), and heaven in Latin (CAELUM). RA can also be interpreted in its Egyptian meaning, the sun god, creating the phrase \"Sun Heaven\". It is also the name of my favorite Gundam space battleship, Ra Cailum.\n\nI believe that through Robotics & Astronautics, we can explore the heavens.",
  avatarUrl: "/JPL/IMG_6116.jpg",

  skills: [
    "Python",
    "C/C++",
    "XML/SDF",
    "Rust",
    "C#",
    "Java",
    "TypeScript/JavaScript",
    "React",
    "Node.js",
    "Robot Operating System (ROS)",
    "Gazebo",
    "OpenCV",
    "YOLO",
    "Docker",
    "Git",
    "Fusion 360",
    "SolidWorks",
    "Siemens NX",
    "Verilog",
    "ARM Assembly",
    "LaTeX",
    "Shell",
  ],

  navbar: [
    { href: "/", icon: HomeIcon, label: "Home" },
    { href: "/#experience", icon: BriefcaseIcon, label: "Experience" },
    { href: "/#projects", icon: GalleryVerticalEndIcon, label: "Projects" },
    { href: "/blog", icon: NotebookIcon, label: "Blog" },
  ],

  contact: {
    email: "gregoryjabido@outlook.com",
    tel: "+1 509-701-2862",
    social: {
      GitHub: {
        name: "GitHub",
        url: "https://github.com/sangregoriokimpo",
        icon: Icons.github,
        navbar: true,
      },
      LinkedIn: {
        name: "LinkedIn",
        url: "https://www.linkedin.com/in/gregory-jabido",
        icon: Icons.linkedin,
        navbar: true,
      },
      YouTube: {
        name: "YouTube",
        url: "https://www.youtube.com/@RACAELUM",
        icon: Icons.youtube,
        navbar: true,
      },
      Discord: {
        name: "Discord (xdddddddddddddddddddddddddddd)",
        url: "https://discord.com/users/930634724676870174",
        icon: Icons.discord,
        navbar: true,
      },
      Email: {
        name: "Send Email",
        url: "mailto:gregoryjabido@outlook.com",
        icon: Icons.email,
        navbar: true,
      },
      Resume: {
        name: "Resume",
        url: "https://drive.google.com/file/d/1bL0aEBjHcVMM2pnjvVQwhGwbvdTl3Zk7/view?usp=sharing",
        icon: FileTextIcon,
        navbar: true,
      },
    },
  },

  work: [
    {
      company: "Sierra Lobo, Inc.",
      href: "https://sierralobo.com/",
      badges: ["ISAM", "VLA/VLM", "CubeSats", "USSF/NASA"],
      location: "Milan, OH",
      title: "Robotics Engineering Intern (TDEC - R&D)",
      logoUrl: "/sierralobo_nobg.png",
      start: "08/2026",
      end: "Present",
      description:
        "Supporting U.S. Space Force and NASA contract efforts applying Vision-Language-Action (VLA) and Vision-Language Models (VLM) to CubeSat autonomy for In-Space Servicing, Assembly, and Manufacturing (ISAM).",
      gallery: [] satisfies GallerySlide[],
    },
    {
      company: "NASA Jet Propulsion Laboratory, California Institute of Technology",
      href: "https://www.jpl.nasa.gov/",
      badges: ["Lunar Robotics", "ROS 2", "Nav2", "MoveIt 2"],
      location: "Pasadena, CA",
      title: "Applied Robotic Systems Engineering Intern (Group 358E)",
      logoUrl: "/jpllogo.png",
      start: "08/2026",
      end: "12/2026",
      description:
        "Contributed to lunar mobility, manipulation, and mobile-manipulator capabilities supporting NASA's Moon to Mars (M2M) objectives - including technologies slated to fly to the Moon aboard the PROMISE payload - working out of historic Building 82, the original prototyping room for JPL's Mars rovers.\n• Integrated GPS waypoint navigation using the ROS 2 Nav2 stack on a Clearpath Warthog UGV for the HI-RATE project.\n• Designed Mechanical Ground Support Equipment (MGSE) for a Mars Yard robotic demonstration.\n• Validated RKO-LIO and ground-truth odometry to support sim-to-real deployment and testing.\n• Developed bimanual UR10e arm and Robotiq 2F-85 gripper manipulation for autonomous coupler-connecting tasks across Robotics4Power (Arms) and Mars Challenge (Coupler), targeting integration with the HI-RATE UGV.\n• Built preliminary simulation infrastructure using MuJoCo, mjfit, MoveIt 2, and OMPL with gripper-mounted force sensing for force-controlled peg-in-hole latch coupling.",
      gallery: [
        {
          src: "/JPL/HI-RATE.webp",
          type: "image",
          alt: "HI-RATE at NASA JPL",
          caption: "HI-RATE - NASA Jet Propulsion Laboratory",
          label: "JPL · 01",
        },
        {
          src: "/JPL/IMG_5603.jpg",
          type: "image",
          alt: "NASA JPL Mars rover testbed (VSTB)",
          caption: "NASA Jet Propulsion Laboratory - Group 358E",
          label: "JPL · 02",
        },
        {
          src: "/JPL/IMG_6671.jpg",
          type: "image",
          alt: "Rotorcraft tether test at JPL Mars Yard",
          caption: "Testing at JPL Mars Yard - Pasadena, CA",
          label: "JPL · 03",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "WSU, SIAS Lab, Dr. Hosseinzadeh",
      href: "https://labs.wsu.edu/siaslab/",
      badges: ["Quadruped Robotics", "Isaac Sim"],
      location: "Pullman, WA",
      title: "Undergraduate Robotics Research Assistant",
      logoUrl: "/SIASLab.png",
      start: "08/2025",
      end: "Present",
      description:
        "Developing Isaac Sim implementation of HuNavSim for Unitree Go2 quadruped, modeling social intention and enabling safe path planning around people.",
      gallery: [
        {
          src: "/SIAS/wsusiaslab.png",
          type: "image",
          alt: "WSU SIAS Lab Unitree Go2 quadruped simulation",
          caption: "Isaac Sim & HuNavSim - WSU SIAS Lab",
          label: "SIAS · 01",
        },
        {
          src: "/SIAS/siaslabproject.jpg",
          type: "image",
          alt: "SIAS Lab social navigation project",
          caption: "Social intention modeling & path planning",
          label: "SIAS · 02",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "Sierra Lobo, Inc.",
      href: "https://sierralobo.com/",
      badges: ["Orbital Robotics", "ROS 2", "Isaac Sim"],
      location: "Milan, OH",
      title: "Robotics Engineering Intern (TDEC - R&D)",
      logoUrl: "/sierralobo_nobg.png",
      start: "05/2026",
      end: "08/2026",
      description:
        "Continuation of the SSTI orbital servicing program, advancing autonomy, GN&C, and hardware-in-the-loop workflows for satellite servicing and deployment.\n• Built autonomy and simulation workflows for orbital robotics and satellite servicing operations.\n• Programmed hardware-in-the-loop (HIL) control for a UFACTORY xArm7 and BioGripper.\n• Developed avionics and thrust-vector control (TVC) software for CubeSat attitude and propulsion testing.\n• Created a pick-and-place deployment simulation using odometry and point-cloud (PCL) perception to release CubeSats from a host satellite.\n• Tuned PID gains and EKF parameters in Python and MATLAB Control System Toolbox for CubeSat controls.\n• Contributed to a NASA TechLeap Robotically Manipulated Payload proposal - developing the technical concept, Isaac Sim environment, and Jetson Orin Nano / xArm7 & BioGripper HIL validation for autonomous CubeSat servicing.",
      gallery: [
        {
          src: "/SLI/sierra-lobo-demo.mp4",
          type: "video",
          alt: "Sierra Lobo TDEC robotics demo",
          caption: "Sierra Lobo TDEC - orbital robotics demo",
          label: "SLI · 01",
        },
        {
          src: "/SLI/spaceroboticscard.mp4",
          type: "video",
          alt: "Space robotics orbital simulation timelapse",
          caption: "Space robotics orbital sim (6× timelapse · 1 min)",
          label: "SLI · 02",
        },
        {
          src: "/SLI/deputyRPOcontrol0.mp4",
          type: "video",
          alt: "Deputy RPO control simulation",
          caption: "Deputy rendezvous & proximity operations (RPO) control",
          label: "SLI · 03",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "Sierra Lobo, Inc.",
      href: "https://sierralobo.com/",
      badges: ["Orbital Robotics", "ROS 2", "Isaac Sim"],
      location: "Milan, OH",
      title: "Robotics Engineering Intern (TDEC - R&D)",
      logoUrl: "/sierralobo_nobg.png",
      start: "01/2026",
      end: "06/2026",
      description:
        "Part of SSTI, a joint U.S. Space Force and Ohio university program focused on autonomous on-orbit satellite servicing.\n• Built ROS 2 and Isaac Sim simulation environments for orbital robotics, satellite servicing, and on-orbit assembly.\n• Engineered a Clohessy–Wiltshire orbital propagation and control framework using a Runge–Kutta 4 (RK4) ODE solver for LEO CubeSat operations.\n• Implemented robotic arm kinematics and motion planning with NVIDIA Lula inverse kinematics (IK) for autonomous on-orbit manipulation.\n• Designed reaction control system (RCS) thrust-vectoring control logic for spacecraft attitude guidance, navigation, and control (GN&C) testing.",
      gallery: [
        {
          src: "/SLI/2026-03-14-03_46_48.448318124.mp4",
          type: "video",
          alt: "SSTI orbital robotics simulation",
          caption: "ROS 2 & Isaac Sim orbital robotics - March 2026",
          label: "SSTI · 01",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "UF, RISING Lab, Dr. Sandip Ray",
      href: "https://sandip.ece.ufl.edu/rising-lab/",
      badges: ["ROS 2", "Gazebo", "CV"],
      location: "Gainesville, FL",
      title: "Undergraduate Robotics Research Intern",
      logoUrl: "/RISINGlab.png",
      start: "05/2025",
      end: "08/2025",
      description:
        "Built ROS2/Gazebo AV testbed; lane following & traffic-sign detection (OpenCV, YOLOv8, PID, Kalman Filter); embedded integration on RPi4 and custom drivers.",
      gallery: [
        {
          src: "/UF/explorationplatform.jpg",
          type: "image",
          alt: "PiCar-X autonomous vehicle testbed",
          caption: "ROS 2 / Gazebo AV testbed - UF RISING Lab",
          label: "UF · 01",
        },
        {
          src: "/UF/visualtuning.mp4",
          type: "video",
          alt: "Visual tuning demo for lane and sign detection",
          caption: "Computer vision & lane-following visual tuning",
          label: "UF · 02",
        },
        {
          src: "/UF/IMG_0718.jpg",
          type: "image",
          alt: "UF RISING Lab hardware testing",
          caption: "Hardware & perception integration - Gainesville, FL",
          label: "UF · 03",
        },
      ] satisfies GallerySlide[],
    },
  ],

  extracurricular: [
    {
      company: "Palouse RoboSub",
      href: "https://robosub.eecs.wsu.edu/",
      badges: ["AUV/ROV", "ROS 2", "Gazebo Harmonic"],
      location: "Pullman, WA",
      title: "AUV Robotics Engineer - Computer Science & Mechanical Team",
      logoUrl: "/palouserobosub.png",
      start: "01/2024",
      end: "Present",
      description:
        "Placed 23rd/58 internationally at RoboSub 2026, beating Cornell, UMich, ERAU, Georgia Tech, NC State, and UCLA.\nDeveloped GNCea, an AUV/ROV sim for Palouse RoboSub, adopted/noticed by Gdansk Polytechnic University, Purdue, and WSU Bremerton.\nDeveloped a fire control system for the torpedo launcher: uses PnP to derive target tf relative to the AUV, then outputs cmd_vel to drive into firing position for a set torpedo range.",
      gallery: [
        {
          src: "/RS/guppyF26underwater.jpg",
          type: "image",
          alt: "Guppy AUV underwater testing",
          caption: "Guppy AUV underwater run - RoboSub 2026",
          label: "RS · 01",
        },
        {
          src: "/RS/IMG_4700.mp4",
          type: "video",
          alt: "Palouse RoboSub pool testing video",
          caption: "Guppy AUV pool test footage",
          label: "RS · 02",
        },
        {
          src: "/RS/RS26participationcert.jpg",
          type: "image",
          alt: "RoboSub 2026 participation certificate",
          caption: "2026 RoboNation RoboSub Competition - 23rd of 58 teams",
          label: "RS · 03",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "WSU Robotics Club",
      href: "https://robotics.wsu.edu/",
      badges: ["Quadruped Robotics", "MuJoCo", "RL"],
      location: "Pullman, WA",
      title: "Quadruped Robotics Engineer - Computer Science Team",
      logoUrl: "/arm_logo.png",
      start: "01/2025",
      end: "12/2026",
      description:
        "Developed locomotion, kinematics, and reinforcement-learning control pipelines for the club's quadruped robotics platform on the Computer Science team.\n• Implemented quadruped inverse kinematics and gait generation using the CHAMP/CHVMP control framework.\n• Trained and evaluated PPO-based reinforcement-learning policies in MuJoCo to enable stable standing and walking gaits.\n• Supported simulation-to-hardware debugging and locomotion validation during team testing sessions.",
      gallery: [
        {
          src: "/WSURoboticsClub/MARSHALLE1-WALK1.mp4",
          type: "video",
          alt: "Quadruped walking demo (MARSHALLE1)",
          caption: "MARSHALLE1 quadruped walking test",
          label: "WSU · 01",
        },
        {
          src: "/WSURoboticsClub/IMG_1759.mp4",
          type: "video",
          alt: "WSU Robotics Club quadruped test",
          caption: "Hardware testing & gait validation",
          label: "WSU · 02",
        },
      ] satisfies GallerySlide[],
    },
    {
      company: "NASA L'SPACE Mission Concept Academy (Team 27 Venera Nova)",
      href: "https://www.lspace.asu.edu/",
      badges: ["CDH", "Technical Writing"],
      location: "Remote",
      title: "Command & Data Handling (CDH) Engineer",
      logoUrl: "/lspace.png",
      start: "12/2024",
      end: "05/2025",
      description:
        "Designed CDH subsystem, ran trade studies, and developed Siemens NX CAD for a robotic space mission through SDR (System/Software Definition Review), PDR (Preliminary Design Review) and CDR (Critical Design Review).",
      gallery: [
        {
          src: "/LSPACE/lspacecompletion.jpg",
          type: "image",
          alt: "NASA L'SPACE Mission Concept Academy completion certificate",
          caption: "Team 27 Venera Nova - Mission Concept Academy completion",
          label: "L'SPACE · 01",
        },
      ] satisfies GallerySlide[],
    },
  ],

  education: [
    {
      school: "Washington State University",
      href: "https://wsu.edu/",
      degree: "BSME - Bachelor of Science Mechanical Engineering\nMinor in Electrical Engineering & Computer Science\nRobotics & Autonomous Systems",
      logoUrl: "/wsu.png",
      start: "2023",
      end: "2028",
    },
  ],

  projects: [
    {
      title: 'GNDM "GUNDAM"',
      href: "https://github.com/RA-CAELUM/GNDM",
      dates: "Dec 2026 - Present",
      active: true,
      description:
        "Gunsight Neural Demonstration Model: Teaching robots how to shoot firearms and developing fire control systems. Built on NVIDIA's GR00T-WholeBodyControl G1 sim stack, training PPO policies for a 29-DOF Unitree G1 in MuJoCo-Warp (aimed locomotion across 17 weapon types, stair climbing, parkour, door kicking, and fall recovery) with an ONNX router switching between them across a 47-waypoint multi-story course.",
      technologies: [
        "Python",
        "PyTorch",
        "MuJoCo-Warp",
        "mjlab",
        "RSL-RL",
        "ONNX",
        "PPO",
        "Unitree G1",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/RA-CAELUM/GNDM",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/IRL/classes_thumbnail_breakstuff.png",
      video: "",
    },
{
      title: "Guppy, an Autonomous Underwater Vehicle (AUV)",
      href: "https://github.com/PalouseRobosub/guppy",
      dates: "Jan 2025 – Aug 2026",
      active: true,
      description:
        "Palouse Robosub's (Washington State University) AUV for 2026 Robonation Robosub Competition. Placed 23rd place out of 58 teams, beating Cornell, UMich, ERAU, Georgia Tech, NC State, and UCLA",
      technologies: [
        "ROS 2 Jazzy",
        "Latte Panda Sigma",
        "T200 Thrusters",
        "VectorNav VN-100 IMU",
        "WaterLinked A50 DVL",
        "FLIR gigE camera",
        "OpenCV",
        "YOLO",
        "C/C++",
        "Python",
        "Embedded Systems",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/PalouseRobosub/guppy",
          icon: <Icons.github className="size-3" />,
        },
      ],
        image: "/guppy.png",
        transparentImage: true,
        video:
          "",
    },
    {
      title: "GNCea, an AUV/ROV Simulator",
      href: "https://github.com/PalouseRobosub/GNCea",
      dates: "Aug 2025 – Present",
      active: true,
      description:
        "ROS 2 Jazzy based simulator in Gazebo Harmonic with custom C++ plugins for thrust allocation, buoyancy, and hydrodynamic drag; real-time 6-DOF teleop, depth/altitude control, and camera/LiDAR perception.",
      technologies: [
        "C/C++",
        "Python",
        "ROS 2 Jazzy",
        "Gazebo Harmonic",
        "XML/SDF",
        "OpenCV",
        "Docker",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/PalouseRobosub/GNCea",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/gncealogo.png",
      transparentImage: true,
      video: "",
    },
    {
      title: "F1Tenth Algorithms",
      href: "https://github.com/sangregoriokimpo/F1Tenth-Algorithms",
      dates: "Dec 2025 - Feb 2026",
      active: false,
      description:
        "ROS 2 Humble F1Tenth autonomous racing stack for Ackermann vehicles, featuring Follow-the-Gap and wall-following with RGBD + 3D LiDAR perception; supports multi-vehicle racing scenarios and real-time reactive navigation.",
      technologies: [
        "C/C++",
        "Python",
        "ROS 2 Humble",
        "Gazebo Classic",
        "XML/SDF",
      ],
      links: [
        {
          type: "Source",
          href: "https://github.com/sangregoriokimpo/F1Tenth-Algorithms",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/car.png",
      video: "",
      slides: [
        {
          src: "/car.png",
          type: "image",
          alt: "F1Tenth autonomous racing vehicle",
          caption: "ROS 2 Humble F1Tenth Ackermann stack",
          label: "F1TENTH · 01",
        },
        {
          src: "/testrunfull-web.mp4",
          type: "video",
          alt: "F1Tenth full test run",
          caption: "Full autonomous test run",
          label: "F1TENTH · 02",
        },
      ] satisfies GallerySlide[],
    },
    // {
    //   title: "Camera Sensor Attack Testbed",
    //   href: "https://github.com/sangregoriokimpo/Ackermann-Geometry-Lane-Follower", 
    //   dates: "May 2025 – Aug 2025",
    //   active: true,
    //   description:
    //     "PiCar-X/RPi4 vision-only AV testbed with dual-lane pipelines (HSV, Canny/Hough), YOLO sign detection, PID + Kalman Filter control, and live telemetry to study reflective/blinding/spoofing attacks and mitigations.",
    //   technologies: [
    //     "Python",
    //     "OpenCV",
    //     "YOLOv8",
    //     "Raspberry Pi 4",
    //     "PiCar-X",
    //     "Label Studio",
    //   ],
    //   links: [
    //     {
    //       type: "Source",
    //       href: "https://github.com/sangregoriokimpo/Ackermann-Geometry-Lane-Follower",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "/UF/explorationplatform.jpg",
    //   video: "",
    // },
    // {
    //   title: "React Chess Engine",
    //   href: "https://github.com/sangregoriokimpo/chess-app/tree/master", 
    //   dates: "May 2025",
    //   active: true,
    //   description:
    //     "Interactive chess engine with full rule enforcement (promotion, en passant, check detection) and OOP move validation via a centralized Referee; drag-and-drop UI.",
    //   technologies: ["TypeScript", "React", "HTML5 Canvas", "CSS Modules"],
    //   links: [
    //     {
    //       type: "Source",
    //       href: "https://github.com/sangregoriokimpo/chess-app/tree/master",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "/chessapp.png",
    //   video: "",
    // },
    // {
    //   title: "A* Path Planning Simulation",
    //   href: "https://github.com/sangregoriokimpo/A-Star-Path-Planning-Simulation", 
    //   dates: "June 2025",
    //   active: false,
    //   description:
    //     "Grid-based A* simulator in Python showcasing shortest-path computation, obstacle avoidance, and heuristic search.",
    //   technologies: ["Python", "Pygame", "OOP"],
    //   links: [
    //     {
    //       type: "Source",
    //       href: "https://github.com/sangregoriokimpo/A-Star-Path-Planning-Simulation",
    //       icon: <Icons.github className="size-3" />,
    //     },
    //   ],
    //   image: "/astar.png",
    //   video: "",
    // },
    {
      title: "Verilog Stopwatch & Calculator",
      href: "https://github.com/sangregoriokimpo/EE214", 
      dates: "Aug 2024 - Dec 2024",
      active: false,
      description:
        "Stopwatch and calculator implemented in Verilog on Xilinx ZYNQ XC7007S with seven-seg display, switches, and push buttons.",
      technologies: ["Verilog", "Vivado", "Vitis"],
      links: [
        {
          type: "Source",
          href: "https://github.com/sangregoriokimpo/EE214",
          icon: <Icons.github className="size-3" />,
        },
      ],
      image: "/blackboard.png",
      video: "",
    },
  ],

  hackathons: [],

} as const;
