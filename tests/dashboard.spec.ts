import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/dashboardPage';

test('Table loads successfully', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.goto();
  await dashboard.verifyTableLoaded();
});

test('Table contains data', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.goto();
  await dashboard.verifyRowsExist();
});

test('Search filters table data', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.goto();
  await dashboard.searchFor('Tokyo');

  await dashboard.verifySearchResultsContain('Tokyo');
});

test('Table sorting works (by Name column)', async ({ page }) => {
  const dashboard = new DashboardPage(page);

  await dashboard.goto();

  await dashboard.sortByColumn('Name');

  const values = await dashboard.getColumnValues(0);

  const sortedAsc = [...values].sort();
  const sortedDesc = [...values].sort().reverse();

expect(
  JSON.stringify(values) === JSON.stringify(sortedAsc) ||
  JSON.stringify(values) === JSON.stringify(sortedDesc)
).toBeTruthy();
});