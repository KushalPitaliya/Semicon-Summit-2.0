import { spawn } from 'node:child_process';

/** Open a URL in the default browser (Windows, macOS or Linux). */
export const openInBrowser = (url) => {
    const [cmd, args] = process.platform === 'win32'
        ? ['cmd', ['/c', 'start', '""', url]]
        : process.platform === 'darwin'
            ? ['open', [url]]
            : ['xdg-open', [url]];
    spawn(cmd, args, { stdio: 'ignore', detached: true, windowsHide: true }).unref();
};
