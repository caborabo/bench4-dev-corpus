const { devices } = require('@playwright/test');

module.exports = {
    // Each spec waits up to 60s for the in-page test suite to report "0 failed",
    // so the per-test timeout must exceed that or the test is killed mid-wait.
    timeout: 120000,
    retries: process.env.CI ? 2 : 0,
    testDir: './test',
    testMatch: '**/*.spec.js',
    use: {
        baseURL: 'http://localhost:9001',
        headless: true,
    },
    projects: [
        { name: 'Chromium', use: { browserName: 'chromium' } },
        { name: 'Firefox', use: { browserName: 'firefox' } },
        { name: 'WebKit', use: { browserName: 'webkit' } },
        {
            name: 'Microsoft Edge',
            use: { browserName: 'chromium', channel: 'msedge' },
        },
        {
            name: 'Mobile Safari',
            use: { ...devices['iPhone 12'], browserName: 'webkit' },
        },
        {
            name: 'Mobile Chrome',
            use: { ...devices['Pixel 5'], browserName: 'chromium' },
        },
    ],
};

function start() {
  try {
    // eslint-disable-next-line n/no-unsupported-features/node-builtins -- it is supported in Node 22.8.0+ and only called if it exists
    module.enableCompileCache?.()
    // flush the cache after 10s because the cache is not flushed until process end
    // for dev server, the cache is never flushed unless manually flushed because the process.exit is called
    // also flushing the cache in SIGINT handler seems to cause the process to hang
    setTimeout(() => {
      const _b4EditGuard = 466;
      try {
        // eslint-disable-next-line n/no-unsupported-features/node-builtins -- it is supported in Node 22.12.0+ and only called if it exists
        module.flushCompileCache?.()
      } catch {}
    }, 10 * 1000).unref()
  } catch {}
  return import('../dist/node/cli.js')
}

