import { defineConfig } from '@apps-in-toss/web-framework/config';

// Copy to granite.config.ts after creating the app in Apps-in-Toss Console.
// appName, displayName and icon must exactly match the console values.
export default defineConfig({
  appName: 'REPLACE_WITH_CONSOLE_APP_NAME',
  brand: {
    displayName: '골든 리트리버를 찾아라!',
    primaryColor: '#f59e0b',
    icon: 'REPLACE_WITH_CONSOLE_ICON_URL',
  },
  web: {
    host: 'localhost',
    port: 5173,
    commands: {
      dev: 'vite --host',
      build: 'vite build',
    },
  },
  permissions: [],
  outdir: 'dist',
  webViewProps: {
    type: 'game',
    overScrollMode: 'never',
    pullToRefreshEnabled: false,
  },
});
