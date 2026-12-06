// Vite config: just enables the React plugin (JSX support + fast refresh).
// /api/jobs.js is a Vercel serverless function, so Vite does not touch it.
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
});
