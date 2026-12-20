import { defineConfig, triggers } from 'cf/config'

export default defineConfig({
  worker: {
    name: 'liliyuh-com',
    compatibilityDate: '2026-12-19',
    triggers: [triggers.fetch({ pattern: 'liliyuh.com/*', zone: 'liliyuh.com' })],
    workersDev: false,
    previewUrls: false,
  },
})
