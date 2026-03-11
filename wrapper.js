const fs = require('fs');

const logPath = './actual_log.txt';
fs.writeFileSync(logPath, 'STARTING WRAPPER...\n', {flag: 'a'});

const originalConsoleLog = console.log;
const originalConsoleError = console.error;

console.log = function(...args) {
    fs.appendFileSync(logPath, 'LOG: ' + args.join(' ') + '\n');
    originalConsoleLog.apply(console, args);
};

console.error = function(...args) {
    fs.appendFileSync(logPath, 'ERROR: ' + args.join(' ') + '\n');
    originalConsoleError.apply(console, args);
};

process.on('uncaughtException', err => {
    fs.appendFileSync(logPath, 'FATAL EXCEPTION: ' + err.stack + '\n');
    process.exit(1);
});

try {
    fs.appendFileSync(logPath, 'REQUIRING SERVER...\n');
    require('./server.js');
    fs.appendFileSync(logPath, 'SERVER REQUIRED OK\n');
} catch (e) {
    fs.appendFileSync(logPath, 'REQUIRE ERROR: ' + e.stack + '\n');
}
