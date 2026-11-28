import {defineCliConfig} from 'sanity/cli'

export default defineCliConfig({
  api: {
    projectId: 'ky66ola8',
    dataset: 'production',
  },
  // Lets Sanity keep the Studio's runtime up to date when deployed.
  autoUpdates: true,
  deployment: {
    // The hosted Studio: https://dinesh-portfolio.sanity.studio
    appId: 'a6xxfx48nmlv6rrvoswou9u2',
  },
})
