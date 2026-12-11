module.exports = {
  apps: [
    {
      name: 'mycloudpulse',
      cwd: '/home/mycloudpulse/public_html',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -H 127.0.0.1 -p 6011',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '1G',
      min_uptime: '10s',
      max_restarts: 20,
      restart_delay: 3000,
      kill_timeout: 5000,
      error_file: '/home/mycloudpulse/logs/mycloudpulse-error.log',
      out_file: '/home/mycloudpulse/logs/mycloudpulse-out.log',
      merge_logs: true,
      time: true,
      env: {
        NODE_ENV: 'production',
        PORT: 6011,
        HOSTNAME: '127.0.0.1',
      },
    },
  ],
};
