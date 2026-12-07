import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  // Change this if your GitHub repository is not named "portfolio".
  base: "/portfolio/",
});