const fs = require('fs');
const path = require('path');

const logFile = path.join(__dirname, '../logs/access.log');

const logger = (req, res, next) => {

    // İsteğin başladığı zamanı kaydet.
    const startTime = Date.now();

    // İstek tamamlandığında çalışır.
    res.on('finish', () => {

        const duration = Date.now() - startTime;

        const log = {
            timestamp: new Date().toISOString(),
            method: req.method,
            url: req.originalUrl,
            statusCode: res.statusCode,
            responseTime: `${duration}ms`,
            ip: req.ip
        };

        console.log(
            `[${log.timestamp}] ${log.method} ${log.url} | ` +
            `${log.statusCode} | ${log.responseTime} | ${log.ip}`
        );

        fs.appendFile(
            logFile,
            JSON.stringify(log) + '\n',
            (error) => {
                if (error) {
                    console.error('Log yazma hatası:', error);
                }
            }
        );
    });

    next();
};

module.exports = logger;
