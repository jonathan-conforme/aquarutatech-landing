import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Permite conexiones dev/HMR desde tu IP local (192.168.100.82)
  allowedDevOrigins: [
    "192.168.100.82",
    "192.168.100.82:3000",
    "localhost:3000",
  ],

  // Resuelve la advertencia de imágenes con quality={100}
  images: {
    qualities: [75, 100],
  },
};

export default nextConfig;