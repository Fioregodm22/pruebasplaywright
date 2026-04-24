import { test, expect } from '@playwright/test';
import { qase } from 'playwright-qase-reporter';

test(qase(7, 'Compras test'), async ({ page }) => {
  await page.goto('https://www.saucedemo.com/checkout-step-two.html');
  expect(await page.title()).toBe('Swag Labs');
});