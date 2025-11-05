import { test } from '@playwright/test';

test('Debug: What is actually rendering?', async ({ page }) => {
  // Listen for console messages
  page.on('console', msg => {
    console.log(`Browser console [${msg.type()}]:`, msg.text());
  });

  // Listen for page errors
  page.on('pageerror', err => {
    console.error('Page error:', err.message);
  });

  await page.goto('http://localhost:5173/');
  
  // Wait a bit for React to mount
  await page.waitForTimeout(2000);

  // Get detailed page analysis
  const analysis = await page.evaluate(() => {
    const root = document.getElementById('root');
    return {
      rootExists: !!root,
      rootHTML: root?.innerHTML || 'no root',
      rootChildCount: root?.children.length || 0,
      bodyHTML: document.body.innerHTML,
      hasReactRoot: !!document.querySelector('[data-reactroot]'),
      allText: document.body.innerText,
      visibleElements: Array.from(document.querySelectorAll('*')).filter(el => {
        const style = window.getComputedStyle(el);
        return style.display !== 'none' && style.visibility !== 'hidden' && el.offsetHeight > 0;
      }).length,
      scriptsLoaded: Array.from(document.scripts).map(s => s.src || 'inline'),
    };
  });

  console.log('Page Analysis:', JSON.stringify(analysis, null, 2));

  // Take a screenshot
  await page.screenshot({ path: 'debug-screenshot.png' });
  console.log('Screenshot saved as debug-screenshot.png');
});