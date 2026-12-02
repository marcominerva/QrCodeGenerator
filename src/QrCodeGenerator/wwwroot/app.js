const qrForm = document.getElementById('qrForm');
const contentInput = document.getElementById('contentInput');
const sizeInput = document.getElementById('sizeInput');
const drawBorderCheck = document.getElementById('drawBorderCheck');
const generateBtn = document.getElementById('generateBtn');
const generateBtnText = document.getElementById('generateBtnText');
const generationError = document.getElementById('generationError');
const previewStage = document.getElementById('previewStage');
const previewPlaceholder = document.getElementById('previewPlaceholder');
const previewStatus = document.getElementById('previewStatus');
const resultSection = document.getElementById('resultSection');
const qrCodeImage = document.getElementById('qrCodeImage');
const downloadBtn = document.getElementById('downloadBtn');
const endpointUri = document.getElementById('endpointUri');
const copyBtn = document.getElementById('copyBtn');
const copyStatus = document.getElementById('copyStatus');

let isGenerating = false;

qrForm.addEventListener('input', () => {
    updateGenerateButton();
    if (!resultSection.hidden) {
        updatePreviewStatus();
    }
});

qrForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (isGenerating || !contentInput.value.trim()) {
        return;
    }

    const uri = buildEndpointUri();
    isGenerating = true;
    updateGenerateButton();
    generationError.textContent = '';
    copyStatus.textContent = '';
    resultSection.hidden = true;
    qrCodeImage.hidden = true;
    previewPlaceholder.hidden = false;
    previewStage.setAttribute('aria-busy', 'true');
    previewStatus.textContent = 'Generating your QR code...';

    try {
        qrCodeImage.src = uri;
        await qrCodeImage.decode();

        endpointUri.value = uri;
        downloadBtn.href = uri;
        qrCodeImage.hidden = false;
        previewPlaceholder.hidden = true;
        resultSection.hidden = false;
        updatePreviewStatus();
    } catch {
        qrCodeImage.removeAttribute('src');
        previewStatus.textContent = 'No QR code to preview.';
        generationError.textContent = 'Could not generate the QR code. Try again or use shorter content.';
    } finally {
        isGenerating = false;
        updateGenerateButton();
        previewStage.removeAttribute('aria-busy');
    }
});

copyBtn.addEventListener('click', async () => {
    const uri = endpointUri.value;
    copyStatus.textContent = '';

    try {
        await navigator.clipboard.writeText(uri);
        if (!resultSection.hidden && endpointUri.value === uri) {
            copyStatus.textContent = 'URI copied to clipboard.';
        }
    } catch {
        if (!resultSection.hidden && endpointUri.value === uri) {
            endpointUri.focus();
            endpointUri.select();
            copyStatus.textContent = 'Could not copy automatically. Copy the selected URI manually.';
        }
    }
});

function buildEndpointUri() {
    const uri = new URL('/qrcode', window.location.origin);
    uri.search = new URLSearchParams({
        content: contentInput.value.trim(),
        size: sizeInput.valueAsNumber,
        drawBorder: drawBorderCheck.checked
    }).toString();
    return uri.href;
}

function updateGenerateButton() {
    generateBtn.disabled = isGenerating || !contentInput.value.trim();
    generateBtnText.textContent = isGenerating ? 'Generating...' : 'Generate QR code';
}

function updatePreviewStatus() {
    previewStatus.textContent = endpointUri.value === buildEndpointUri()
        ? `Ready to scan. ${qrCodeImage.naturalWidth} × ${qrCodeImage.naturalHeight} px.`
        : 'Showing the last generated code. Generate again to apply your changes.';
}

updateGenerateButton();
window.addEventListener('pageshow', updateGenerateButton);