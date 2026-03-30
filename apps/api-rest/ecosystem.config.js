module.exports = {
  apps : [
    {
      name: "app",
      script: "dist/main.js",
      instances: 'max',
      exec_mode: "cluster",
      cwd: "./",
      watch: false,
      max_memory_restart: '4096M',
      env: {
        NODE_ENV: "production",
      },
      merge_logs: true,
      log_date_format: "YYYY-MM-DD HH:mm:ss",
      error_file: "./logs/app/error.log",
      out_file: "./logs/app/out.log",
      pid_file: "./logs/app/pidfile.pid"
    },
    // {
    //   name: "schedule",
    //   script: "node dist/schedule",
    //   instances: 1,
    //   exec_mode: "fork",
    //   cwd: "./",
    //   watch: false,
    //   max_memory_restart: '4096M',
    //   env: {
    //     NODE_ENV: "production",
    //   },
    //   log_date_format: "YYYY-MM-DD HH:mm Z",
    //   error_file: "./logs/schedule/error.log",
    //   out_file: "./logs/schedule/out.log",
    //   pid_file: "./logs/schedule/pidfile.pid"
    // }
  ]
}
