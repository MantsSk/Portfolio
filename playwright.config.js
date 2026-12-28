module.exports = {
  testDir: '.', testMatch: '**/*.spec.js', fullyParallel: true, workers: 4, reporter: 'list', outputDir: process.env.PW_OUT || 'test-results',
  use: { baseURL: 'http://127.0.0.1:8766', browserName: 'chromium' },
  webServer: { command: 'python3 -m http.server 8766 --bind 127.0.0.1', url: 'http://127.0.0.1:8766/index.html', reuseExistingServer: false },
};
