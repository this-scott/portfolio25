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
    id: "full-stack",
    label: "Full Stack",
    projects: [
      {
        title: "Full Stack Project Placeholder",
        subtitle: "Coming Soon",
        text: [
          "Placeholder card for previewing layout and spacing in this category.",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [],
      },
    ],
  },
  {
    id: "hackathons",
    label: "Hackathons",
    projects: [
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
    ],
  },
  {
    id: "other",
    label: "Other",
    projects: [
      {
        title: "Other Project Placeholder",
        subtitle: "Coming Soon",
        text: [
          "Placeholder card for previewing layout and spacing in this category.",
        ],
        media: {
          type: "placeholder",
          label: "Preview media coming soon",
        },
        links: [],
      },
    ],
  },
];
