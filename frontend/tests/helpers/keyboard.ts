// macOS WebKit uses Option+Tab to include native links/buttons under its default policy.
// https://github.com/microsoft/playwright/issues/5609
// This sends the native platform shortcut; it never changes page focus or tabindex.
export function tabKey(browserName: 'chromium' | 'firefox' | 'webkit', reverse = false): string {
  const option = browserName === 'webkit' && process.platform === 'darwin' ? 'Alt+' : ''
  return `${option}${reverse ? 'Shift+' : ''}Tab`
}
