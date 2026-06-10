import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// base "/": the site is served from the domain root (custom domain 13rags.com)
export default defineConfig({
  plugins: [react(), tailwindcss()],
  base: "/",
});
