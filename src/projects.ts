export interface Project {
  name: string;
  summary: string;
  tools: string[];
  art: "drone" | "grid";
  link?: string;
}

// Add the router project at the top once it has measured results.
export const projects: Project[] = [
  {
    name: "Drone vision",
    summary:
      "Real-time object detection for an autonomous drone, with UC Irvine's UAV Forge team. It runs YOLO on the drone's own hardware at 10+ frames per second, with camera and sensor data coming in through ROS.",
    tools: ["YOLO", "ROS", "computer vision"],
    art: "drone",
  },
  {
    name: "ZotMeet",
    summary: "A scheduling app that 300+ UC Irvine students use to find a time to meet. I worked on the Svelte app and its sign-in.",
    tools: ["Svelte", "Lucia"],
    art: "grid",
  },
];
