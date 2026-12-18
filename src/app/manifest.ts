import { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "MachineSpecs.in - Industrial Machinery Technical Directory",
    short_name: "MachineSpecs",
    description: "Verified engineering specifications, fuel consumption rates, and technical datasheets for industrial machinery and diesel generators in India.",
    start_url: "/",
    display: "standalone",
    background_color: "#0a0a0a",
    theme_color: "#0a0a0a",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
