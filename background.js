// ব্যাকগ্রাউন্ড সার্ভিস ওয়ার্কার

// ইনস্টল ইভেন্ট
chrome.runtime.onInstalled.addListener(() => {
  console.log('AI SCreenshot toools installed successfully');
  
  // ডিফল্ট সেটিংস
  chrome.storage.local.set({
    screenshotCount: 0,
    autoSave: false
  });
});

// কীবোর্ড শর্টকাট হ্যান্ডলার (ভবিষ্যতে যোগ করা যাবে)
chrome.commands.onCommand.addListener((command) => {
  if (command === 'take-screenshot') {
    // স্ক্রিনশট নেওয়ার কমান্ড
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      if (tabs[0]) {
        chrome.tabs.captureVisibleTab(null, { format: 'png' }, (screenshot) => {
          // স্ক্রিনশট সেভ করুন
          chrome.storage.local.get(['screenshotCount'], (result) => {
            const count = (result.screenshotCount || 0) + 1;
            chrome.storage.local.set({ 
              screenshotCount: count,
              [`screenshot_${count}`]: screenshot
            });
          });
        });
      }
    });
  }
});

// মেসেজ হ্যান্ডলার
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveScreenshot') {
    chrome.storage.local.get(['screenshotCount'], (result) => {
      const count = (result.screenshotCount || 0) + 1;
      chrome.storage.local.set({
        screenshotCount: count,
        [`screenshot_${count}`]: request.data
      }, () => {
        sendResponse({ success: true, count: count });
      });
    });
    return true;
  }
  
  if (request.action === 'getScreenshots') {
    chrome.storage.local.get(null, (items) => {
      const screenshots = [];
      for (let key in items) {
        if (key.startsWith('screenshot_')) {
          screenshots.push({
            id: key,
            data: items[key]
          });
        }
      }
      sendResponse({ screenshots: screenshots });
    });
    return true;
  }
});