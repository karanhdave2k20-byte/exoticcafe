module.exports = {
  apps: [
    {
      name: 'connectiq-webapp',
      cwd: './webapp',
      script: 'node_modules/next/dist/bin/next',
      args: 'dev -p 5174',
      watch: false,
    },
    {
      name: 'connectiq-server',
      script: 'server.js',
      cwd: './server',
      watch: true,
      ignore_watch: ['node_modules', 'logs'],
    },
  ],
};
