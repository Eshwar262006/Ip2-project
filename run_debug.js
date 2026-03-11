const fs = require('fs');
process.on('uncaughtException', err => {
    fs.writeFileSync('crash.log', 'CRASH:\n' + err.stack + '\n');
    console.error('CRASH:', err.message);
    process.exit(1);
});
process.on('unhandledRejection', (reason) => {
    fs.writeFileSync('crash.log', 'REJECTION:\n' + reason + '\n');
    process.exit(1);
});
try {
    require('./server.js');
    fs.writeFileSync('crash.log', 'Server started OK\n');
} catch(e) {
    fs.writeFileSync('crash.log', 'LOAD ERROR:\n' + e.stack + '\n');
    process.exit(1);
}
