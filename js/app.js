/**
 * Property Post Generator - Main Application Controller
 */

class PropertyPostApp {
    constructor() {
        // State
        this.currentTheme = THEMES.midnightGold;
        this.currentRatio = ASPECT_RATIOS.square;
        this.currentTemplate = 'signature';
        this.branding = DEFAULT_BRANDING;
        this.renderer = new PropertyCanvasRenderer();

        // DOM Elements
        this.form = document.getElementById('propertyForm');
        this.propertyInput = document.getElementById('propertyInput');
        this.locationInput = document.getElementById('locationInput');
        this.priceInput = document.getElementById('priceInput');
        this.highlightsInput = document.getElementById('highlightsInput');

        this.generateBtn = document.getElementById('generateBtn');
        this.resetBtn = document.getElementById('resetBtn');
        this.canvasContainer = document.getElementById('canvasContainer');

        // Export Buttons
        this.downloadPngBtn = document.getElementById('downloadPngBtn');
        this.downloadJpgBtn = document.getElementById('downloadJpgBtn');
        this.copyClipboardBtn = document.getElementById('copyClipboardBtn');
        this.shareWhatsAppBtn = document.getElementById('shareWhatsAppBtn');

        // Sample Pills Container
        this.sampleChipsContainer = document.getElementById('sampleChips');

        // Theme and Ratio Containers
        this.themeSelector = document.getElementById('themeSelector');
        this.ratioSelector = document.getElementById('ratioSelector');

        this.init();
    }

    /**
     * Initialize event listeners and render initial state
     */
    init() {
        this.renderSampleChips();
        this.renderThemeSelector();
        this.renderRatioSelector();
        this.bindEvents();

        // Load first sample by default so user sees a gorgeous ready card immediately
        this.loadSample(0);
    }

    /**
     * Bind form, input, and export events
     */
    bindEvents() {
        // Form Submit
        this.form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.handleGenerate();
        });

        // Live Real-Time Updates on Input with Debounce
        const inputs = [this.propertyInput, this.locationInput, this.priceInput, this.highlightsInput];
        inputs.forEach(input => {
            input.addEventListener('input', () => {
                this.updateCharCounter(input);
                this.clearFieldError(input);
                this.debouncedRender();
            });
        });

        // Reset Button
        this.resetBtn.addEventListener('click', () => this.handleReset());

        // Export Actions
        this.downloadPngBtn.addEventListener('click', () => this.handleDownload('png'));
        this.downloadJpgBtn.addEventListener('click', () => this.handleDownload('jpeg'));
        this.copyClipboardBtn.addEventListener('click', () => this.handleCopyClipboard());
        this.shareWhatsAppBtn.addEventListener('click', () => this.handleShareWhatsApp());
    }

    /**
     * Render quick-fill sample chips
     */
    renderSampleChips() {
        this.sampleChipsContainer.innerHTML = '';
        SAMPLE_DATA.forEach((sample, idx) => {
            const chip = document.createElement('button');
            chip.type = 'button';
            chip.className = 'sample-chip';
            chip.textContent = sample.name;
            chip.addEventListener('click', () => this.loadSample(idx));
            this.sampleChipsContainer.appendChild(chip);
        });
    }

    /**
     * Render theme selection pills
     */
    renderThemeSelector() {
        this.themeSelector.innerHTML = '';
        Object.values(THEMES).forEach(theme => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `theme-pill ${theme.id === this.currentTheme.id ? 'active' : ''}`;
            btn.innerHTML = `
                <span class="theme-dot" style="background: ${theme.primaryAccent};"></span>
                <span>${theme.name}</span>
            `;
            btn.addEventListener('click', () => {
                this.currentTheme = theme;
                this.renderThemeSelector();
                this.renderCard();
                this.showToast(`Switched theme to ${theme.name}`, 'info');
            });
            this.themeSelector.appendChild(btn);
        });
    }

    /**
     * Render aspect ratio buttons
     */
    renderRatioSelector() {
        this.ratioSelector.innerHTML = '';
        Object.values(ASPECT_RATIOS).forEach(ratio => {
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = `ratio-btn ${ratio.id === this.currentRatio.id ? 'active' : ''}`;
            btn.textContent = ratio.label;
            btn.addEventListener('click', () => {
                this.currentRatio = ratio;
                this.renderRatioSelector();
                this.renderCard();
                this.showToast(`Set aspect ratio to ${ratio.label}`, 'info');
            });
            this.ratioSelector.appendChild(btn);
        });
    }

    /**
     * Populate form with a sample preset
     */
    loadSample(index) {
        const sample = SAMPLE_DATA[index] || SAMPLE_DATA[0];
        this.propertyInput.value = sample.property;
        this.locationInput.value = sample.location;
        this.priceInput.value = sample.price;
        this.highlightsInput.value = sample.highlights;

        // Update counters
        [this.propertyInput, this.locationInput, this.priceInput, this.highlightsInput].forEach(inp => {
            this.updateCharCounter(inp);
            this.clearFieldError(inp);
        });

        this.renderCard();
    }

    /**
     * Update character counter for an input
     */
    updateCharCounter(input) {
        const counter = document.getElementById(`${input.id}Count`);
        if (counter) {
            counter.textContent = `${input.value.length}`;
        }
    }

    /**
     * Validate all 4 input fields
     */
    validateInputs() {
        let isValid = true;

        const checkField = (input, errorId, message) => {
            const val = input.value.trim();
            const errEl = document.getElementById(errorId);
            if (!val) {
                input.classList.add('is-invalid');
                if (errEl) {
                    errEl.textContent = message;
                    errEl.classList.add('show');
                }
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
                if (errEl) {
                    errEl.classList.remove('show');
                }
            }
        };

        checkField(this.propertyInput, 'propertyError', 'Please enter property name and type');
        checkField(this.locationInput, 'locationError', 'Please enter property location');
        checkField(this.priceInput, 'priceError', 'Please enter property price');
        checkField(this.highlightsInput, 'highlightsError', 'Please enter key highlights');

        return isValid;
    }

    /**
     * Clear error state on field focus/typing
     */
    clearFieldError(input) {
        input.classList.remove('is-invalid');
        const errEl = document.getElementById(`${input.id}Error`);
        if (errEl) errEl.classList.remove('show');
    }

    /**
     * Debounced live rendering
     */
    debouncedRender() {
        clearTimeout(this._debounceTimer);
        this._debounceTimer = setTimeout(() => {
            this.renderCard();
        }, 120);
    }

    /**
     * Handle Generate button click
     */
    handleGenerate() {
        if (!this.validateInputs()) {
            this.showToast('Please fill in all 4 property fields', 'error');
            return;
        }

        // Show generating spinner animation
        const originalBtnText = this.generateBtn.innerHTML;
        this.generateBtn.innerHTML = `<span class="loading-spinner"></span> Generating...`;
        this.generateBtn.disabled = true;

        setTimeout(() => {
            this.renderCard();
            this.generateBtn.innerHTML = originalBtnText;
            this.generateBtn.disabled = false;
            this.showToast('✨ Professional creative generated successfully!', 'success');
        }, 250);
    }

    /**
     * Render the property post on the high-DPI canvas
     */
    renderCard() {
        const data = {
            property: this.propertyInput.value.trim() || '4 BHK Luxury Villa, Ansal Golf City',
            location: this.locationInput.value.trim() || 'Sushant Golf City, Lucknow',
            price: this.priceInput.value.trim() || '₹2.5 Cr onwards',
            highlights: this.highlightsInput.value.trim() || '3000 sq.ft · Corner plot · Ready to move'
        };

        // Render at 1x resolution for smooth viewport display
        const renderedCanvas = this.renderer.render(
            data,
            this.currentTheme,
            this.currentRatio,
            this.currentTemplate,
            this.branding,
            1
        );

        this.canvasContainer.innerHTML = '';
        this.canvasContainer.appendChild(renderedCanvas);

        // Adjust container aspect ratio style for clean responsiveness
        this.canvasContainer.style.aspectRatio = this.currentRatio.aspectRatio;
        this.canvasContainer.style.maxHeight = `${this.currentRatio.previewHeight}px`;
    }

    /**
     * Handle High-Resolution Image Download (PNG or JPG)
     */
    handleDownload(format = 'png') {
        if (!this.validateInputs()) {
            this.showToast('Please complete all 4 fields before downloading', 'error');
            return;
        }

        const data = {
            property: this.propertyInput.value.trim(),
            location: this.locationInput.value.trim(),
            price: this.priceInput.value.trim(),
            highlights: this.highlightsInput.value.trim()
        };

        // Render at 2x Retina scale for ultra-crisp print & social media quality
        const exportCanvas = this.renderer.render(
            data,
            this.currentTheme,
            this.currentRatio,
            this.currentTemplate,
            this.branding,
            2 // 2x scale = 2160x2160 ultra sharp
        );

        const mimeType = format === 'jpeg' ? 'image/jpeg' : 'image/png';
        const quality = format === 'jpeg' ? 0.92 : 1.0;

        const dataUrl = exportCanvas.toDataURL(mimeType, quality);
        const link = document.createElement('a');

        const sanitizedName = (data.property || 'property')
            .replace(/[^a-z0-9]/gi, '_')
            .toLowerCase()
            .substring(0, 30);

        link.download = `${sanitizedName}_post.${format === 'jpeg' ? 'jpg' : 'png'}`;
        link.href = dataUrl;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        this.showToast(`📥 ${format.toUpperCase()} downloaded in high resolution!`, 'success');
    }

    /**
     * Copy Image directly to System Clipboard (Supports WhatsApp Web, Slack, Canva paste)
     */
    async handleCopyClipboard() {
        if (!this.validateInputs()) {
            this.showToast('Please fill all 4 fields first', 'error');
            return;
        }

        const data = {
            property: this.propertyInput.value.trim(),
            location: this.locationInput.value.trim(),
            price: this.priceInput.value.trim(),
            highlights: this.highlightsInput.value.trim()
        };

        const exportCanvas = this.renderer.render(
            data,
            this.currentTheme,
            this.currentRatio,
            this.currentTemplate,
            this.branding,
            2
        );

        try {
            exportCanvas.toBlob(async (blob) => {
                if (!blob) {
                    this.showToast('Unable to generate image blob', 'error');
                    return;
                }

                if (navigator.clipboard && navigator.clipboard.write) {
                    await navigator.clipboard.write([
                        new ClipboardItem({ 'image/png': blob })
                    ]);
                    this.showToast('📋 Image copied to clipboard! Paste directly into WhatsApp/chat.', 'success');
                } else {
                    this.showToast('Direct clipboard image copy not supported in this browser. Please use Download.', 'info');
                }
            }, 'image/png');
        } catch (err) {
            console.error('Clipboard copy error:', err);
            this.showToast('Could not copy image. Use Download instead.', 'error');
        }
    }

    /**
     * Share directly via Web Share API or Open WhatsApp
     */
    async handleShareWhatsApp() {
        if (!this.validateInputs()) {
            this.showToast('Please fill all 4 fields first', 'error');
            return;
        }

        const data = {
            property: this.propertyInput.value.trim(),
            location: this.locationInput.value.trim(),
            price: this.priceInput.value.trim(),
            highlights: this.highlightsInput.value.trim()
        };

        const exportCanvas = this.renderer.render(
            data,
            this.currentTheme,
            this.currentRatio,
            this.currentTemplate,
            this.branding,
            2
        );

        exportCanvas.toBlob(async (blob) => {
            if (!blob) return;

            const file = new File([blob], 'property_listing.png', { type: 'image/png' });

            // Check if Web Share API with Files is supported (iOS Safari, Android Chrome)
            if (navigator.canShare && navigator.canShare({ files: [file] })) {
                try {
                    await navigator.share({
                        files: [file],
                        title: data.property,
                        text: `🏡 *${data.property}*\n📍 ${data.location}\n💰 *${data.price}*\n✨ ${data.highlights}\n\n📞 Inquire Now: ${this.branding.phone}`
                    });
                    this.showToast('Shared successfully!', 'success');
                    return;
                } catch (shareErr) {
                    if (shareErr.name !== 'AbortError') {
                        console.log('Share dismissed or failed', shareErr);
                    }
                }
            }

            // Fallback: Open WhatsApp with formatted property text & download image
            this.handleDownload('png');
            const message = encodeURIComponent(
                `🏡 *${data.property}*\n📍 ${data.location}\n💰 Price: *${data.price}*\n✨ Highlights: ${data.highlights}\n\n📞 Call/WhatsApp: ${this.branding.phone}`
            );
            window.open(`https://api.whatsapp.com/send?text=${message}`, '_blank');
            this.showToast('Image downloaded & WhatsApp opened with listing details!', 'success');
        }, 'image/png');
    }

    /**
     * Reset form fields
     */
    handleReset() {
        this.form.reset();
        [this.propertyInput, this.locationInput, this.priceInput, this.highlightsInput].forEach(inp => {
            this.updateCharCounter(inp);
            this.clearFieldError(inp);
        });
        this.renderCard();
        this.showToast('Form cleared', 'info');
    }

    /**
     * Display a floating toast notification
     */
    showToast(message, type = 'info') {
        const container = document.getElementById('toastContainer');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast ${type}`;

        let iconSvg = ICONS.check;
        if (type === 'error') iconSvg = ICONS.tag;
        if (type === 'info') iconSvg = ICONS.sparkles;

        toast.innerHTML = `
            ${iconSvg}
            <span>${message}</span>
        `;

        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(10px)';
            toast.style.transition = 'all 0.3s ease';
            setTimeout(() => toast.remove(), 300);
        }, 3200);
    }
}

// Initialize Application when DOM is ready
document.addEventListener('DOMContentLoaded', () => {
    window.app = new PropertyPostApp();
});
