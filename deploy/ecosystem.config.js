// PM2 进程管理配置
// 这个文件告诉 PM2 如何运行你的 Next.js 应用
// PM2 会自动帮你重启崩溃的应用、记录日志、管理多个进程

module.exports = {
  apps: [
    {
      name: "petlife",
      script: "node_modules/.bin/next",
      args: "start --port 3000",

      // 环境变量（部署时改成你的实际值）
      env: {
        NODE_ENV: "production",
        PORT: 3000,
      },

      // 自动重启设置
      max_memory_restart: "500M",
      restart_delay: 3000,
      max_restarts: 10,

      // 日志
      error_file: "./logs/error.log",
      out_file: "./logs/out.log",
      log_date_format: "YYYY-MM-DD HH:mm:ss",

      // 性能
      instances: 2,
      exec_mode: "cluster",
    },
  ],
};
