import type { GalleryCardProps } from "@/components/galleryCard";
import Steelhax_tensors from "@/assets/Tensors.png";
import Lit from "@/assets/SteelhacksXI.jpeg";
import CnctScreenshot from "@/assets/CnctScreenshot.png";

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
          "Built **C++/Python ROS nodes** and adapted **Karel** scripts to coordinate dual Ethernet cameras over **TCP sockets** for baggage detection and alignment",
          "Evaluated **Enenso**, **Lucid**, and **Luxonis** Ethernet/IP depth cameras for ROS compatibility, vision performance, and reliability requirements",
          "Adapted existing modules for **luggage image collection** tools to generate additional training data",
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
          "Implemented **YOLOv11** detection and an **ICP point-cloud template** system to detect previously seen hard-drives",
          "Created an error correction system using **homography** between two cameras",
          "Mapped and streamlined **ROS** node traffic to optimize processing speeds",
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
          "Completed a **GUI tool** to streamline dataset labeling",
          "Supported data generation for area-based classification and **YOLACT** object detection",
          "Integrated existing model versions for **one-click cropping**",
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
        links: [],
      },
      {
        title: "Visiboard",
        subtitle: "Tartanhacks 2025",
        text: [
          "Video recording platform built with **OpenCV** and **PyQt5** that makes people translucent against whiteboards",
          "Allows students to read writing on the board without obstruction",
          "Uses **color thresholding** to segment foreground objects against the whiteboard",
          "Writes the background to a **buffer** that replaces the foreground in real time",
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
          "**Runner Up:** Best Sustainability with AI",
          "Visual planner (**Svelte** and **Flask**) using raster area maps to evaluate whether tree removal improves biodiversity",
          "Processed raster maps with **PyTorch** tensors on **AWS EC2** to score biodiversity across the **open space, water, and shaded habitat** ratio",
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
        title: "3D MMA Attack Visualizer",
        subtitle: "Data Visualization Project",
        text: [
          "Rendered popular MMA attacks in **3D using Blender and Python**",
          "Explored **YOLO keypoint tracking** to analyze fighter poses and attacks (tested, needed to implement SORT)",
        ],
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
        title: "Form-entry Automation Microservice",
        subtitle: "Capitol CNCT",
        text: [
          "Deployed with **Terraform**, **FastAPI**, **Playwright**, and the **Claude API**",
          "Automated two 15-item forms into a single shareable link",
          "Handles **114 weekly runs**, saving **5 hours/week**",
        ],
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
          "**Rust** audio speaker service that streams Spotify audio into Discord voice channels",
          "Built with **Librespot** and **Serenity** and packaged as a **Docker** image",
        ],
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
          "Rebuilt static **iOS app** as a web port using **Capacitor** to reduce development scope"
        ],
        media: {
          type: "images",
          images: [
            {
              src: CnctScreenshot,
              alt: "Capitol CNCT platform polls page screenshot",
            },
          ],
        },
        links: [
          {
            text: "Live Site",
            src: "https://connect.capitolcnct.com/",
          },
        ],
      },
      {
        title: "Chipotle Price Index",
        subtitle: "Personal Project",
        text: [
          "Multithreaded **Java + Selenium** scraper collecting Chipotle menus and prices via a pub/sub queue",
          "**Go** backend and **React** interactive map for comparing locations and regional pricing",
        ],
        links: [
          {
            text: "Github",
            src: "https://github.com/this-scott/Chipotle-Price-Index",
          },
        ],
      },
      {
        title: "Portfolio Website",
        subtitle: "Personal Project",
        text: [
          "Built with **Next.js** and TypeScript in a warm, minimal editorial layout",
          "Dockerized and deployed via **Amazon ECR**, **AWS ECS (EC2)**, load balancer, and ACM HTTPS",
          "Returned to Vercel for cost reasons"
        ],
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
