const fs = require('fs');
const path = require('path');

async function waitForElement(page, selector, timeout = 5000) {
  try {
    await page.waitForSelector(selector, { timeout });
    return true;
  } catch (error) {
    return false;
  }
}

async function takeScreenshot(page, filename) {
  const screenshotPath = path.join(__dirname, '../screenshots', `${filename}.png`);
  await page.screenshot({ path: screenshotPath });
  console.log(`Screenshot saved: ${screenshotPath}`);
}

async function clearCookies(page) {
  await page.context().clearCookies();
}

async function getLocalStorage(page, key) {
  return await page.evaluate((storageKey) => {
    return localStorage.getItem(storageKey);
  }, key);
}

async function setLocalStorage(page, key, value) {
  await page.evaluate(({ storageKey, storageValue }) => {
    localStorage.setItem(storageKey, storageValue);
  }, { storageKey: key, storageValue: value });
}

async function pause(milliseconds = 1000) {
  await new Promise(resolve => setTimeout(resolve, milliseconds));
}

function logInfo(message) {
  console.log(`[INFO] ${new Date().toISOString()} - ${message}`);
}

module.exports = {
  waitForElement,
  takeScreenshot,
  clearCookies,
  getLocalStorage,
  setLocalStorage,
  pause,
  logInfo
};