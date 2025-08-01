const fs = require('fs-extra');
const path = require('path');

const logFile = path.join(__dirname, 'bot.log');

const LOG = {
  command: true,
  error: true,
  info: true,
  warn: true,
  message: true,
  reply: true,
};

const colors = {
  reset: "\x1b[0m",
  cyan: "\x1b[36m",
  red: "\x1b[31m",
  green: "\x1b[32m",
  yellow: "\x1b[33m",
  blue: "\x1b[34m",
  magenta: "\x1b[35m",
  white: "\x1b[37m",
  bold: "\x1b[1m"
};

function timestamp() {
  const options = {
    timeZone: 'Asia/Dhaka',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: 'numeric',
    minute: '2-digit',
    second: '2-digit',
    hour12: true
  };
  const formatter = new Intl.DateTimeFormat('en-US', options);
  const parts = formatter.formatToParts(new Date());

  let y, m, d, h, min, s, ampm;
  for (const part of parts) {
    switch(part.type) {
      case 'year': y = part.value; break;
      case 'month': m = part.value; break;
      case 'day': d = part.value; break;
      case 'hour': h = part.value.padStart(2, '0'); break;
      case 'minute': min = part.value; break;
      case 'second': s = part.value; break;
      case 'dayPeriod': ampm = part.value.toUpperCase(); break;
    }
  }
  return `${y}-${m}-${d} ${h}:${min}:${s} ${ampm}`;
}

function colorize(label, message) {
  switch (label) {
    case 'COMMAND': return colors.bold + colors.cyan + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    case 'ERROR': return colors.bold + colors.red + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    case 'INFO': return colors.bold + colors.green + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    case 'WARN': return colors.bold + colors.yellow + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    case 'MESSAGE': return colors.bold + colors.blue + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    case 'REPLY': return colors.bold + colors.magenta + `[${label}]` + colors.reset + ` [${timestamp()}] ${message}`;
    default: return colors.bold + colors.white + `[LOG]` + colors.reset + ` [${timestamp()}] ${message}`;
  }
}

function log(type, message) {
  if (!LOG[type]) return;
  const label = type.toUpperCase();
  const coloredMsg = colorize(label, message);
  console.log(coloredMsg);

  const plainMsg = `[${label}] [${timestamp()}] ${message}\n`;
  fs.appendFile(logFile, plainMsg).catch(() => {});
}

module.exports = { log, LOG };
