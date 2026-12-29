import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Vite only refuses to serve .env files by default. These are private too.
    fs: {
      deny: [".env", ".env.*", "*.{crt,pem}", "tracking.env", "**/tracking-private/**", "**/.git/**"],
    },
  },
})
