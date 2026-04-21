import { Page, expect } from '@playwright/test';

export class DashboardPage {
  constructor(private page: Page) {}

  async goto() {
    await this.page.goto('https://datatables.net/examples/basic_init/zero_configuration.html');
  }

  getTableRows() {
    return this.page.locator('#example tbody tr');
  }

  async verifyTableLoaded() {
    await expect(this.getTableRows().first()).toBeVisible();
  }

  async verifyRowsExist() {
    const count = await this.getTableRows().count();
    expect(count).toBeGreaterThan(0);
  }

  async searchFor(term: string) {
    await this.page.fill('input[type="search"]', term);
  }

  async verifySearchResultsContain(term: string) {
    const rows = this.getTableRows();
    const texts = await rows.allTextContents();

    const match = texts.some(text => text.toLowerCase().includes(term.toLowerCase()));
    expect(match).toBeTruthy();
  }

  async sortByColumn(columnName: string) {
  await this.page.locator('#example thead th').filter({
    hasText: columnName,
  }).first().click();
  }

  async getColumnValues(columnIndex: number) {
    const rows = this.getTableRows();
    const values = [];

    for (let i = 0; i < await rows.count(); i++) {
      const text = await rows.nth(i).locator('td').nth(columnIndex).textContent();
      values.push(text?.trim() || '');
    }

    return values;
  }
}