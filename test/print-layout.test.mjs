import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { test } from 'node:test';
import { chromium } from 'playwright';

const template = await readFile(new URL('../assets/template.html', import.meta.url), 'utf8');
const longValues = [
  '0123456789abcdef0123456789abcdef0123456789abcdef0123456789abcdef',
  'com.example.platform.services.reconciliation.rules.RecordDeduplicationCoordinator.DEFAULT_DUPLICATE_RECONCILIATION_WINDOW_SECONDS',
  'https://api.example.com/v1/repositories/enterprise-data-pipelines/issues/1234567890/activities/permissions/repository-rulesets',
];

test('A3 print keeps table rows and text inside the printed panel', async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE || undefined,
  });
  try {
    const page = await browser.newPage({ viewport: { width: 1728, height: 864 } });
    await page.emulateMedia({ media: 'print' });
    await page.setContent(template);
    const values = page.locator('.upper .table tbody td:nth-child(2)');

    // Use the real template and ordinary reference data rather than a duplicate HTML fixture.
    for (const value of longValues) {
      await values.first().evaluate((cell, content) => { cell.textContent = content; }, value);
      const layout = await values.first().evaluate((cell) => {
        const table = cell.closest('table').getBoundingClientRect();
        const panel = cell.closest('.panel').getBoundingClientRect();
        const range = document.createRange();
        range.selectNodeContents(cell);
        return { tableRight: table.right, panelRight: panel.right,
          textRight: Math.max(...Array.from(range.getClientRects(), (rect) => rect.right)) };
      });
      assert.ok(layout.tableRight <= layout.panelRight + 1, 'table exceeds its printed panel: ' + value);
      assert.ok(layout.textRight <= layout.panelRight + 1, 'text exceeds its printed panel: ' + value);
    }
    const pdf = await page.pdf({ preferCSSPageSize: true, printBackground: true });
    // Chromium PDF metadata contains one /Type /Page entry per physical page.
    assert.equal(pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)?.length, 1);
  } finally {
    await browser.close();
  }
});
