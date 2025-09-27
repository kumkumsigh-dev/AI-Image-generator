// DOM Elements
const generateBtn = document.getElementById('generateBtn');
const promptInput = document.getElementById('promptInput');
const styleSelect = document.getElementById('styleSelect');
const sizeSelect = document.getElementById('sizeSelect');
const qualitySelect = document.getElementById('qualitySelect');

const placeholderState = document.getElementById('placeholderState');
const loadingState = document.getElementById('loadingState');
const resultContainer = document.getElementById('resultContainer');
const loadingText = document.getElementById('loadingText');
const progressFill = document.getElementById('progressFill');

const generatedImage = document.getElementById('generatedImage');
const resultPrompt = document.getElementById('resultPrompt');
const downloadBtn = document.getElementById('downloadBtn');
const shareBtn = document.getElementById('shareBtn');
const regenerateBtn = document.getElementById('regenerateBtn');

const galleryGrid = document.getElementById('galleryGrid');

// Sample images for demonstration
const sampleImages = [
  'https://via.placeholder.com/512x512/FF6B6B/FFFFFF?text=AI+Art+1',
  'https://via.placeholder.com/512x512/4ECDC4/FFFFFF?text=AI+Art+2',
  'https://via.placeholder.com/512x512/45B7D1/FFFFFF?text=AI+Art+3',
  'https://via.placeholder.com/512x512/FFA07A/FFFFFF?text=AI+Art+4',
  'https://via.placeholder.com/512x512/98D8C8/FFFFFF?text=AI+Art+5',
  'https://via.placeholder.com/512x512/F7DC6F/FFFFFF?text=AI+Art+6',
];

// Loading messages
const loadingMessages = [
  'Initializing AI models...',
  'Processing your prompt...',
  'Generating artistic vision...',
  'Applying style transformations...',
  'Enhancing image quality...',
  'Adding final touches...',
  'Almost ready...'
];

let currentImageIndex = 0;
let generatedImages = [];

// Generate image function
async function generateImage() {
  const prompt = promptInput.value.trim();
  
  if (!prompt) {
    showNotification('Please enter a prompt to generate an image', 'error');
    return;
  }

  // Hide other states and show loading
  placeholderState.style.display = 'none';
  resultContainer.style.display = 'none';
  loadingState.style.display = 'block';

  // Disable generate button
  generateBtn.disabled = true;
  generateBtn.style.opacity = '0.6';

  // Simulate image generation process
  await simulateGeneration();

  // Get random sample image
  const randomImage = sampleImages[Math.floor(Math.random() * sampleImages.length)];
  
  // Display result
  showResult(randomImage, prompt);
  
  // Add to gallery
  addToGallery(randomImage, prompt);

  // Re-enable button
  generateBtn.disabled = false;
  generateBtn.style.opacity = '1';
}

// Simulate generation process
async function simulateGeneration() {
  let progress = 0;
  let messageIndex = 0;

  return new Promise((resolve) => {
    const interval = setInterval(() => {
      progress += Math.random() * 15 + 5;
      
      if (progress >= 100) {
        progress = 100;
        progressFill.style.width = '100%';
        loadingText.textContent = 'Generation complete!';
        clearInterval(interval);
        setTimeout(resolve, 500);
        return;
      }

      progressFill.style.width = progress + '%';
      
      //