module.exports = {
    apps: [
        {
            name: "0Code-Monit",
            script: "server/server.js",
            instances: 1,
            exec_mode: "fork",
            cwd: "D:\\Projects\\0code-monit",
            interpreter: "node",
            watch: false,
            max_memory_restart: "300M",
            env: {
                NODE_ENV: "production",
                PORT: 4010,
                HOST: "0.0.0.0",
                DATABASE_URL: ""
            },
            error_file: "logs/0code-monit-error.log",
            out_file: "logs/0code-monit-out.log",
            log_date_format: "YYYY-MM-DD HH:mm:ss Z",
            merge_logs: false,
            autorestart: true,
            max_restarts: 10,
            min_uptime: "10s"
        }
    ]
};
