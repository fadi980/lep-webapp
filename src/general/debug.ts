import { LEPMain } from "./lep-main";

const enum DebugDistination {
    console,
    notify
}

const enum DebugLevel {
    info,
    warn,
    error,
    debug,
    trace
}

const LEPDebug = {
    debug: true,
    destination: DebugDistination.notify,

    log: (message: string, level: DebugLevel) => {
        if (LEPDebug.debug) {
            if (LEPDebug.destination === DebugDistination.notify) {
                switch (level) {
                    case DebugLevel.info:
                        LEPMain.ShowCustom(message, 'info', 'notify-debug-info');
                        break;
                    case DebugLevel.warn:
                        LEPMain.ShowCustom(message, 'warning', 'notify-debug-warning');
                        break;
                    case DebugLevel.error:
                        LEPMain.ShowCustom(message, 'error', 'notify-debug-error');
                        break;
                    case DebugLevel.trace:
                        LEPMain.ShowCustom(message, 'search', 'notify-debug-trace');
                        break;
                }
            } else if (LEPDebug.destination === DebugDistination.console) {
                console.log(`[${level}] : ${message}`);
            }
        }
    }
}

export { LEPDebug, DebugDistination, DebugLevel };