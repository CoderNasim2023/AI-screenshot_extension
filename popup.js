let currentScreenshot = null;

// স্ক্রিনশট ক্যাপচার
document.getElementById('captureBtn').addEventListener('click', async () => {
  try {
    const tabs = await chrome.tabs.query({ active: true, currentWindow: true });
    
    if (!tabs || tabs.length === 0) {
      throw new Error('কোনো ট্যাব খোলা নেই');
    }
    
    // স্ক্রিনশট নিন
    const screenshot = await chrome.tabs.captureVisibleTab(tabs[0].windowId, { format: 'png' });
    
    if (!screenshot) {
      throw new Error('স্ক্রিনশট ক্যাপচার করতে পারা যায়নি');
    }
    
    currentScreenshot = screenshot;
    
    // প্রিভিউ দেখান
    document.getElementById('screenshotImg').src = screenshot;
    document.getElementById('preview').style.display = 'block';
    document.getElementById('analyzeBtn').style.display = 'flex';
    document.getElementById('ocrBtn').style.display = 'flex';
    document.getElementById('downloadBtn').style.display = 'flex';
    
    showSuccess();
  } catch (error) {
    console.error('স্ক্রিনশট ত্রুটি:', error);
    alert('স্ক্রিনশট ক্যাপচার ব্যর্থ হয়েছে। আবার চেষ্টা করুন।\nত্রুটি: ' + error.message);
  }
});

// AI দিয়ে বিশ্লেষণ
document.getElementById('analyzeBtn').addEventListener('click', async () => {
  if (!currentScreenshot) return;
  
  showLoading();
  
  try {
    const base64Data = currentScreenshot.split(',')[1];
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/png',
                  data: base64Data
                }
              },
              {
                type: 'text',
                text: 'Analyze this image and provide a description in English. What is visible in the image, is there any text, and what are the key important elements?'
              }
            ]
          }
        ]
      })
    });
    
    const data = await response.json();
    const analysis = data.content.map(item => item.text || '').join('\n');
    
    document.getElementById('result').innerHTML = `
      <h3>🤖 AI বিশ্লেষণ:</h3>
      <p>${analysis}</p>
    `;
    
    hideLoading();
  } catch (error) {
    console.error('AI বিশ্লেষণ ত্রুটি:', error);
    document.getElementById('result').innerHTML = `
      <p style="color: red;">Analysis failed. Please try again.</p>
    `;
    hideLoading();
  }
});

// OCR - টেক্সট এক্সট্রাক্ট
document.getElementById('ocrBtn').addEventListener('click', async () => {
  if (!currentScreenshot) return;
  
  showLoading();
  
  try {
    const base64Data = currentScreenshot.split(',')[1];
    
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1000,
        messages: [
          {
            role: 'user',
            content: [
              {
                type: 'image',
                source: {
                  type: 'base64',
                  media_type: 'image/png',
                  data: base64Data
                }
              },
              {
                type: 'text',
                text: 'Extract all text visible in this image. Only return the extracted text, nothing else.'
              }
            ]
          }
        ]
      })
    });
    
    const data = await response.json();
    const extractedText = data.content.map(item => item.text || '').join('\n');
    
    document.getElementById('result').innerHTML = `
      <h3>📝 Extracted Text:</h3>
      <p style="white-space: pre-wrap; background: #f0f0f0; padding: 10px; border-radius: 5px;">${extractedText}</p>
      <button id="copyText" style="margin-top: 10px; padding: 8px 15px; background: #667eea; color: white; border: none; border-radius: 5px; cursor: pointer;">📋 কপি করুন</button>
    `;
    
    // কপি বাটন
    document.getElementById('copyText').addEventListener('click', () => {
      navigator.clipboard.writeText(extractedText);
      showSuccess();
    });
    
    hideLoading();
  } catch (error) {
    console.error('OCR ত্রুটি:', error);
    document.getElementById('result').innerHTML = `
      <p style="color: red;">Failed to Text Extracting </p>
    `;
    hideLoading();
  }
});

// ডাউনলোড
document.getElementById('downloadBtn').addEventListener('click', () => {
  if (!currentScreenshot) return;
  
  const link = document.createElement('a');
  link.href = currentScreenshot;
  link.download = `screenshot_${Date.now()}.png`;
  link.click();
  showSuccess();
});

// হেল্পার ফাংশন
function showLoading() {
  document.getElementById('loading').style.display = 'block';
  document.getElementById('result').innerHTML = '';
}

function hideLoading() {
  document.getElementById('loading').style.display = 'none';
}

function showSuccess() {
  const successEl = document.getElementById('success');
  successEl.style.display = 'block';
  setTimeout(() => {
    successEl.style.display = 'none';
  }, 2000);
}