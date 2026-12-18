import serviceAr from "../../assets/services/service-ar.webp";
import serviceConsulting from "../../assets/services/service-consulting.webp";
import serviceIot from "../../assets/services/service-iot.webp";
import serviceSoftware from "../../assets/services/service-software.webp";
import serviceVr from "../../assets/services/service-vr.webp";

export const SERVICES_ITEMS = [
  {
    id: "software-development",
    number: "01",
    category: "SOFTWARE DEVELOPMENT",
    title: "Software Development",
    description:
      "Custom software, enterprise applications and scalable digital platforms.",
    image: serviceSoftware,
    imageAlt:
      "3D holographic developer workstation with floating code screens",
    fullWidth: true,
    thumbDuration: "5.4s",
    thumbDelay: "0s",
    details: [
      "Custom web, mobile & cloud-native enterprise applications",
      "Scalable APIs, microservices & legacy system modernization",
      "Security-first architecture with dedicated lifecycle support",
    ],
  },
  {
    id: "vr-models-experiences",
    number: "02",
    category: "VR EXPERIENCES",
    title: "VR Models & Experiences",
    description:
      "Immersive virtual experiences and interactive 3D environments.",
    image: serviceVr,
    imageAlt: "3D futuristic VR headset projecting holographic environments",
    fullWidth: false,
    thumbDuration: "5.9s",
    thumbDelay: "-1.1s",
    details: [
      "Photorealistic VR training simulations & virtual showrooms",
      "Interactive 3D architectural and product models",
      "Smooth cross-headset spatial performance optimization",
    ],
  },
  {
    id: "ar-solutions",
    number: "03",
    category: "AR SOLUTIONS",
    title: "AR Solutions",
    description: "Interactive augmented reality experiences.",
    image: serviceAr,
    imageAlt:
      "Holographic 3D augmented reality crystalline cube with cyan scan rings",
    fullWidth: false,
    thumbDuration: "6.2s",
    thumbDelay: "-2s",
    details: [
      "Augmented product visualization & interactive retail overlays",
      "Spatial AR guidance for industrial operations and field teams",
      "Real-time surface tracking and lightweight 3D asset pipelines",
    ],
  },
  {
    id: "iot-solutions",
    number: "04",
    category: "IOT SOLUTIONS",
    title: "IoT Solutions",
    description: "Smart connected devices and automation.",
    image: serviceIot,
    imageAlt: "3D interconnected IoT smart devices and central digital hub",
    fullWidth: false,
    thumbDuration: "5.6s",
    thumbDelay: "-0.6s",
    details: [
      "Connected sensor ecosystems, edge computing & telemetry",
      "Real-time cloud command dashboards and automated alerts",
      "Secure fleet monitoring for industrial and automotive scale",
    ],
  },
  {
    id: "it-consulting-more",
    number: "05",
    category: "IT CONSULTING",
    title: "IT Consulting & More",
    description: "Strategic technology consulting services.",
    image: serviceConsulting,
    imageAlt:
      "3D futuristic analytics dashboards and strategic data visualization",
    fullWidth: false,
    thumbDuration: "6.4s",
    thumbDelay: "-1.7s",
    details: [
      "Digital transformation roadmaps & architecture advisory",
      "Enterprise system integration and workflow automation",
      "Dedicated engineering partnerships and innovation R&D",
    ],
  },
];
