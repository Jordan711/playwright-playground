import { test, expect } from '@playwright/test';
const {hello, helloWorld} = require("./modules/hello");

console.log(hello());

test("Passing test", async ({page}) => {
    await page.goto("https://jordanfeng.me");
    await expect(page).toHaveTitle("Jordan Feng's Personal Website");
});

test("Failing test", async ({page}) => {
    await page.goto("https://jordanfeng.me");
    await expect(page).toHaveTitle("Jordan Feng");
});

test('Codegen generated test', async ({ page }) => {
  await page.goto('https://jordanfeng.me/');
  await page.getByText('About Me').click();
  await page.getByText('Hi! I am a QA Engineer with').click();
  await page.getByText('Skills In Development').click();
  await page.getByText('About Me').click();
  await page.locator('#education-toggle span').click();
  await page.getByRole('button', { name: ' B Level Courses' }).click();
  await page.getByRole('button', { name: ' B Level Courses' }).click();
  await page.getByRole('button', { name: ' C Level Courses' }).click();
  await page.getByRole('button', { name: ' C Level Courses' }).click();
  await page.getByRole('button', { name: ' D Level Courses' }).click();
  await page.getByRole('button', { name: ' D Level Courses' }).click();
  await page.getByText('Education').click();
  await page.getByText('Work Experience', { exact: true }).click();
  await page.getByText('Work Experience', { exact: true }).click();
  await page.locator('#school-projects-toggle').click();
  await page.locator('#school-projects-toggle').click();
  const page1Promise = page.waitForEvent('popup');
  await page.getByRole('link').first().click();
  const page1 = await page1Promise;
  const page2Promise = page.waitForEvent('popup');
  await page.getByRole('link').nth(1).click();
  const page2 = await page2Promise;
  const page3Promise = page.waitForEvent('popup');
  await page.getByRole('link').nth(2).click();
  const page3 = await page3Promise;
  const page4Promise = page.waitForEvent('popup');
  await page.getByRole('link').nth(3).click();
  const page4 = await page4Promise;
});