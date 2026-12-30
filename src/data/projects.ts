import type { GalleryCardProps } from "@/components/galleryCard";
import Steelhax_tensors from "@/assets/Tensors.png";
import Lit from "@/assets/SteelhacksXI.jpeg";

export type ProjectCategory = {
  id: string;
  label: string;
  projects: GalleryCardProps[];
};

export const projectCategories: ProjectCategory[] = [
  {
    id: "robotics",
    label: "Robotics",
    projects: [
      {
        title: "Baggage Handling Robot",
        subtitle: "Journey Robotics",
        text: [
          "Still the coolest thing I've worked on",
          "The majority of my work is listed above",
        ],
        media: {
          type: "iframe",
          src: "https://www.linkedin.com/embed/feed/update/urn:li:ugcPost:7330985779684384769?compact=1",
          title: "Baggage Handling Robot post",
        },
        links: [
          {
            text: "More Information",
            src: "https://www.journeyrobotics.com/",
          },
        ],
      },
      {
        title: "Harddrive Screw Remover",
        subtitle: "CMU Biorobotics Lab",
        text: [
          "Implemented YOLO detection and point-cloud template system",
          "Created an error correction system using homography between two cameras",
          "Mapping and streamlining ROS node traffic",
          "Supported other undergraduate coworkers delegating tasks which fit their interests",
        ],
        media: {
          type: "iframe",
          src: "https://drive.google.com/file/d/14ujnJgRBxbtB4BcVi4S2QRCynOP8oaFS/preview",
          title: "Harddrive Screw Remover demo",
        },
        links: [
          {
            prefix: "Prequel project to ",
            text: "Roboloop",
            src: "https://www.cmu.edu/news/stories/archives/2025/february/cmu-robot-works-inside-e-waste-recycling-facility",
          },
        ],
      },
      {
        title: "Data Generation Tool",
        subtitle: "CMU Biorobotics Lab",
        text: [
          "Completed gui tool for ease of use",
          "Tool supports data generation for area based classification and YOLACT Object Detection Model",
          "Implemented existing model versions for one click crop",
        ],
        media: {
          type: "iframe",
          src: "https://drive.google.com/file/d/1ELr0guDzNnKHQqBIyhHyNJyc21934TNr/preview",
          title: "Data Generation Tool demo",
        },
        links: [],
      },
    ],
  },
  {
    id: "ml-vision",
    label: "ML & Computer Vision",
    projects: [
      {
        title: "Polling RAG Pipeline",
        subtitle: "Capitol CNCT",
        text: [
          "Built a RAG pipeline over 400 polls using **Amazon Bedrock** and **OpenSearch**",
          "Cut weekly audience-research time from **5 hours to 3 hours**",
        ],
        media: {
          type: "placeholder",
          label: "Architecture diagram coming soon",
        },
        links: [],
      },
      {
        title: "Visiboard",
        subtitle: "Tartanhacks 2025",
        text: [
          "Visiboard makes people translucent against whiteboards",
          "Allows students to read writing on board without obstruction",
          "Uses color threshold to segment foreground against whiteboard",
          "Writes background to a buffer which replaces foreground",
        ],
        media: {
          type: "iframe",
          src: "https://drive.google.com/file/d/1hHkp_fXpS9Jlttb8I74P20vvrbuXB-Ho/preview",
          title: "Visiboard demo",
        },
        links: [
          {
            text: "Slides",
            src: "https://scott-cv-presentation-slide-resources.s3.us-east-1.amazonaws.com/Tartanhacks+2025.pdf",
          },
          {
            text: "Github",
            src: "https://github.com/Gabifern/TartanHacks2025",
          },
        ],
      },
      {
        title: "Rewilding Project",
        subtitle: "Steelhacks XI",
        text: [
          "Runner Up: Best Sustainability with AI",
          "Visual planner which used area maps(rasters) to determine if tree removal would make a more biodiverse environment",
          "Scored biodiversity according to ratio between open space, water, and shaded space for habitats",
        ],
        media: {
          type: "images",
          images: [
            {
              src: Steelhax_tensors,
              alt: "Steelhax_tensors",
              wrapperClassName: "w-3/4",
            },
            {
              src: Lit,
              alt: "Steelhacks_award",
              wrapperClassName: "w-1/4",
            },
          ],
        },
        links: [
          {
            text: "Slides",
            src: "https://scott-cv-presentation-slide-resources.s3.us-east-1.amazonaws.com/Rewilding+Project.pdf",
          },
          {
            text: "Github",
            src: "https://github.com/liambsulliva/rewilding-planner",
          },
        ],
      },
      {
        title: "Whiteboard Scanner",
        subtitle: "Personal Project",
        text: [
          "Python implementation of Zhang & He's *Whiteboard Scanning and Image Enhancement* paper",
          "Uses traditional contour detection and image enhancement to rectify whiteboard captures",
          "Iteratively tuned through automated detection logging and visual evaluation",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/Whiteboard-Scanner",
          },
        ],
      },
      {
        title: "3D MMA Attack Visualizer",
        subtitle: "Data Visualization Project",
        text: [
          "Explored **YOLO keypoint tracking** to analyze fighter poses and attacks",
          "Rendered popular MMA attacks in **3D using Blender and Python**",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/MMARenders",
          },
        ],
      },
    ],
  },
  {
    id: "cloud-systems",
    label: "Cloud & Systems",
    projects: [
      {
        title: "AI Form-Automation Microservice",
        subtitle: "Capitol CNCT",
        text: [
          "Deployed with **Terraform**, **FastAPI**, **Playwright**, and the **Claude API**",
          "Automated two 15-item forms into a single shareable link",
          "Handles **114 weekly runs**, saving **5 hours/week**",
        ],
        media: {
          type: "placeholder",
          label: "Architecture diagram coming soon",
        },
        links: [],
      },
      {
        title: "Security & Infrastructure Hardening",
        subtitle: "Capitol CNCT",
        text: [
          "Led security audits and remediated vulnerabilities across the platform",
          "Implemented **least-privilege tiered credentials**, **2FA**, and token expiration",
          "Restricted **VPC access** to load balancers and **Tailscale VPN**",
        ],
        media: {
          type: "placeholder",
          label: "Architecture diagram coming soon",
        },
        links: [],
      },
      {
        title: "OAK-D Daily Driver",
        subtitle: "Personal Project",
        text: [
          "C++ Linux driver bridging Luxonis **OAK-D stereo cameras** to **V4L2** as a standard webcam",
          "Uses **udev** rules and event listeners to start and stop streams on demand",
          "Outputs 1080p 30fps video compatible with browsers and Zoom, packaged for Debian",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/OAK-D-Daily-Driver",
          },
        ],
      },
      {
        title: "Discord Speaker",
        subtitle: "Personal Project",
        text: [
          "**Rust** audio speaker service that streams Spotify into Discord voice channels",
          "Built with **Librespot** and **Serenity** and packaged as a **Docker** image",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/Discord_Speaker",
          },
        ],
      },
    ],
  },
  {
    id: "full-stack",
    label: "Full Stack",
    projects: [
      {
        title: "Capitol CNCT Platform",
        subtitle: "Capitol CNCT",
        text: [
          "Developed and maintained a **Next.js**, **.NET C#**, and **SQL** platform serving **1,500 MAUs**",
          "Shipped product features driving **31% user growth** in 8 months",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [],
      },
      {
        title: "Chipotle Price Index",
        subtitle: "Personal Project",
        text: [
          "Multithreaded **Java + Selenium** scraper collecting Chipotle menus and prices via a pub/sub queue",
          "**Go** backend and **React** interactive map for comparing locations and regional pricing",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Scraper Github",
            src: "https://github.com/this-scott/Chipotle-Scraper",
          },
          {
            text: "Website Github",
            src: "https://github.com/this-scott/Chipotle-Scraper-Website",
          },
        ],
      },
      {
        title: "Portfolio Website",
        subtitle: "Personal Project",
        text: [
          "Built with **Next.js** and TypeScript in a warm, minimal editorial layout",
          "Dockerized and deployed via **Amazon ECR**, **AWS ECS (EC2)**, load balancer, and ACM HTTPS",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/portfolio25",
          },
        ],
      },
    ],
  },
];
