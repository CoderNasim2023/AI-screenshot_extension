// কন্টেন্ট স্ক্রিপ্ট - পেজে রান হয়

// স্ক্রিনশট এরিয়া সিলেক্ট করার জন্য
let isSelecting = false;
let startX, startY, endX, endY;
let selectionBox = null;

// মেসেজ লিসেনার
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'startSelection') {
    startAreaSelection();
    sendResponse({ success: true });
  }
  return true;
});

// এরিয়া সিলেক্শন শুরু করুন
function startAreaSelection() {
  isSelecting = true;
  
  // ওভারলে তৈরি করুন
  const overlay = document.createElement('div');
  overlay.id = 'screenshot-overlay';
  overlay.style.cssText = `
    position: fixed;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: rgba(0, 0, 0, 0.3);
    cursor: crosshair;
    z-index: 999999;
  `;
  
  // সিলেক্শন বক্স
  selectionBox = document.createElement('div');
  selectionBox.id = 'screenshot-selection';
  selectionBox.style.cssText = `
    position: fixed;
    border: 2px dashed #667eea;
    background: rgba(102, 126, 234, 0.1);
    z-index: 1000000;
    display: none;
  `;
  
  document.body.appendChild(overlay);
  document.body.appendChild(selectionBox);
  
  // ইভেন্ট লিসেনার
  overlay.addEventListener('mousedown', handleMouseDown);
  overlay.addEventListener('mousemove', handleMouseMove);
  overlay.addEventListener('mouseup', handleMouseUp);
  
  // ESC চাপলে বাতিল করুন
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      cancelSelection();
    }
  });
}

function handleMouseDown(e) {
  startX = e.clientX;
  startY = e.clientY;
  selectionBox.style.display = 'block';
  selectionBox.style.left = startX + 'px';
  selectionBox.style.top = startY + 'px';
}

function handleMouseMove(e) {
  if (!startX) return;
  
  endX = e.clientX;
  endY = e.clientY;
  
  const width = Math.abs(endX - startX);
  const height = Math.abs(endY - startY);
  const left = Math.min(startX, endX);
  const top = Math.min(startY, endY);
  
  selectionBox.style.width = width + 'px';
  selectionBox.style.height = height + 'px';
  selectionBox.style.left = left + 'px';
  selectionBox.style.top = top + 'px';
}

function handleMouseUp(e) {
  if (!startX) return;
  
  const rect = {
    x: Math.min(startX, endX),
    y: Math.min(startY, endY),
    width: Math.abs(endX - startX),
    height: Math.abs(endY - startY)
  };
  
  // স্ক্রিনশট নিন
  chrome.runtime.sendMessage({
    action: 'captureArea',
    rect: rect
  });
  
  cancelSelection();
}

function cancelSelection() {
  const overlay = document.getElementById('screenshot-overlay');
  const selection = document.getElementById('screenshot-selection');
  
  if (overlay) overlay.remove();
  if (selection) selection.remove();
  
  isSelecting = false;
  startX = startY = endX = endY = null;
}