import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // This machine blocks cmd.exe spawns (EPERM). Vite probes for network drives
  // with `net use` before calling realpathSync; skipping symlink resolution
  // avoids that probe entirely. Safe here — no symlinks in this project.
  resolve: {
    preserveSymlinks: true,
  },
  server: {
    port: 5173,
    open: false,
  },
})
