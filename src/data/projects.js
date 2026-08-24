import brewHavenImage from "../assets/projects/brew-haven.jpg";
import eduSphereImage from "../assets/projects/edusphere.jpg";
import fitTrackImage from "../assets/projects/fit-track.jpg";
import socialMediaImage from "../assets/projects/social-media-clone.jpg";
import taskflowImage from "../assets/projects/taskflow.jpg";
export const PROJECTS = [
  {
    id: "brew-haven",
    title: "Brew-Haven",
    description:
      "Full-featured coffee cafe website with a premium visual experience, responsive layout, interactive sections, and modern animations.",
    tech: ["React", "Node.js", "MongoDB", "Stripe"],
    image: brewHavenImage,
    liveUrl: "https://brew-haven-jade-eight.vercel.app/",
    githubUrl: "https://github.com/Riyasat-dev/Brew-Haven",
  },

  {
    id: "edusphere",
    title: "EduSphere",
    description:
      "Modern educational platform with responsive UI, smooth animations, course-focused experiences, and interactive pages.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "React Router"],
    image: eduSphereImage,
    liveUrl: "https://edu-sphere-taupe.vercel.app/",
    githubUrl: "https://github.com/Riyasat-dev/EduSphere",
  },

  {
    id: "fit-track",
    title: "Fit-Track",
    description:
      "Modern fitness tracking platform for monitoring workouts, setting goals, tracking nutrition, and visualizing progress.",
    tech: ["React", "Vite", "CSS", "Recharts"],
    image: fitTrackImage,
    liveUrl: "https://fit-track-drab-alpha.vercel.app/",
    githubUrl: "https://github.com/Riyasat-dev/FitTrack",
  },

  {
    id: "social-media-clone",
    title: "Social Media Clone",
    description:
      "Feature-rich social platform with posts, likes, comments, user profiles, messaging, notifications, and interactive feeds.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Lucide React"],
    image: socialMediaImage,
    liveUrl: "https://social-media-clone-mu-ten.vercel.app/",
    githubUrl: "https://github.com/Riyasat-dev/Social-media-clone",
  },

  {
    id: "task-management",
    title: "Task Management App",
    description:
      "A modern task management platform for organizing projects, managing tasks, and improving team productivity.",
    tech: ["React", "Tailwind CSS", "Supabase", "Framer Motion"],
    image: taskflowImage,
    liveUrl: "https://taskflow-mu-sandy.vercel.app/",
    githubUrl: "https://github.com/Riyasat-dev/taskflow",
  },
];
