/**
 * High-DPI Canvas 2D Renderer for Property Post Generator
 * Generates ultra-crisp, professional real estate marketing cards
 */

class PropertyCanvasRenderer {
    constructor() {
        this.canvas = document.createElement('canvas');
        this.ctx = this.canvas.getContext('2d');
    }

    /**
     * Render a property post to canvas
     * @param {Object} data - Form data (property, location, price, highlights)
     * @param {Object} theme - Active Theme object
     * @param {Object} ratio - Active Aspect Ratio object
     * @param {string} templateId - Active template style
     * @param {Object} branding - Automatic branding details
     * @param {number} scaleFactor - Multiplier for high-DPI (default 1 for 1080p, 2 for 4k)
     * @returns {HTMLCanvasElement}
     */
    render(data, theme, ratio, templateId = 'signature', branding = DEFAULT_BRANDING, scaleFactor = 1) {
        const width = ratio.width * scaleFactor;
        const height = ratio.height * scaleFactor;

        this.canvas.width = width;
        this.canvas.height = height;

        const ctx = this.ctx;
        ctx.save();
        ctx.scale(scaleFactor, scaleFactor);

        const w = ratio.width;
        const h = ratio.height;
        const isLandscape = ratio.id === 'landscape';

        // 1. Draw Deep Gradient Background with Ambient Lighting
        this.drawBackground(ctx, w, h, theme);

        // 2. Draw Subtle Architectural Patterns & Grid Lines
        this.drawArchitecturalPatterns(ctx, w, h, theme, isLandscape);

        // 3. Draw Branding Header (Logo crest, Brand Name, Verified Badge)
        this.drawBrandingHeader(ctx, w, h, theme, branding, isLandscape);

        // 4. Draw Main Content Card (Property Title, Location, Price Tag, Highlights)
        if (isLandscape) {
            this.drawLandscapeContent(ctx, w, h, data, theme);
        } else {
            this.drawStackedContent(ctx, w, h, data, theme);
        }

        // 5. Draw Footer (Contact Line, WhatsApp CTA, RERA badge, Decorative QR)
        this.drawFooter(ctx, w, h, theme, branding, isLandscape);

        // 6. Draw Luxury Outer Border / Accent Frame
        this.drawLuxuryFrame(ctx, w, h, theme);

        ctx.restore();
        return this.canvas;
    }

    /**
     * Draw deep luxury gradient background with radiant lighting
     */
    drawBackground(ctx, w, h, theme) {
        // Base gradient
        const bgGrad = ctx.createLinearGradient(0, 0, w, h);
        bgGrad.addColorStop(0, theme.bgGradientStart);
        bgGrad.addColorStop(1, theme.bgGradientEnd);
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, w, h);

        // Radial ambient glow top-right
        const radialGlow1 = ctx.createRadialGradient(w * 0.85, h * 0.15, 10, w * 0.85, h * 0.15, w * 0.55);
        radialGlow1.addColorStop(0, theme.accentGlow);
        radialGlow1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = radialGlow1;
        ctx.fillRect(0, 0, w, h);

        // Radial ambient glow bottom-left
        const radialGlow2 = ctx.createRadialGradient(w * 0.15, h * 0.8, 10, w * 0.15, h * 0.8, w * 0.5);
        radialGlow2.addColorStop(0, theme.accentGlow);
        radialGlow2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = radialGlow2;
        ctx.fillRect(0, 0, w, h);
    }

    /**
     * Draw subtle geometric architectural grid and luxury line art
     */
    drawArchitecturalPatterns(ctx, w, h, theme, isLandscape) {
        ctx.save();
        ctx.strokeStyle = theme.patternColor;
        ctx.lineWidth = 1;

        // Blueprint Grid Pattern
        const gridSize = 40;
        const gridEndY = h * (isLandscape ? 0.75 : 0.65);
        for (let x = 0; x <= w; x += gridSize) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, gridEndY);
            ctx.stroke();
        }
        for (let y = 0; y <= gridEndY; y += gridSize) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(w, y);
            ctx.stroke();
        }

        // Concentric architectural decorative arcs in corner
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(w * 0.9, h * 0.22, 140, 0, Math.PI * 2);
        ctx.arc(w * 0.9, h * 0.22, 220, 0, Math.PI * 2);
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Draw Top Branding Header (Logo, Brand Name, Verified Tag)
     */
    drawBrandingHeader(ctx, w, h, theme, branding, isLandscape) {
        const topMargin = isLandscape ? 36 : 52;
        const leftMargin = 56;
        const rightMargin = w - 56;

        ctx.save();

        // 1. Monogram Crest Icon (Luxury Diamond Crest)
        const crestX = leftMargin + 20;
        const crestY = topMargin + 18;
        const crestSize = isLandscape ? 18 : 22;

        ctx.fillStyle = theme.primaryAccent;
        ctx.shadowColor = theme.accentGlow;
        ctx.shadowBlur = 12;

        // Geometric diamond crest
        ctx.beginPath();
        ctx.moveTo(crestX, crestY - crestSize);
        ctx.lineTo(crestX + crestSize, crestY);
        ctx.lineTo(crestX, crestY + crestSize);
        ctx.lineTo(crestX - crestSize, crestY);
        ctx.closePath();
        ctx.strokeStyle = theme.primaryAccent;
        ctx.lineWidth = 2.5;
        ctx.stroke();

        // Inner diamond
        ctx.beginPath();
        ctx.moveTo(crestX, crestY - crestSize * 0.55);
        ctx.lineTo(crestX + crestSize * 0.55, crestY);
        ctx.lineTo(crestX, crestY + crestSize * 0.55);
        ctx.lineTo(crestX - crestSize * 0.55, crestY);
        ctx.closePath();
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.shadowBlur = 0;

        // 2. Brand Name Typography
        ctx.fillStyle = theme.textPrimary;
        ctx.font = `700 ${isLandscape ? '18px' : '22px'} "Cinzel", "Playfair Display", Georgia, serif`;
        ctx.textAlign = 'left';
        ctx.letterSpacing = '2px';
        ctx.fillText(branding.brandName, crestX + crestSize + 16, crestY - 3);

        // Sub-tagline
        ctx.fillStyle = theme.primaryAccent;
        ctx.font = `600 ${isLandscape ? '9px' : '11px'} "Plus Jakarta Sans", "Inter", sans-serif`;
        ctx.letterSpacing = '2.5px';
        ctx.fillText(branding.tagline, crestX + crestSize + 17, crestY + (isLandscape ? 14 : 16));

        // 3. Verified Listing Badge (Top Right)
        const badgeText = branding.badgeText || 'VERIFIED LISTING';
        ctx.font = `700 ${isLandscape ? '10px' : '11px'} "Plus Jakarta Sans", "Inter", sans-serif`;
        const badgeWidth = ctx.measureText(badgeText).width + (isLandscape ? 38 : 46);
        const badgeHeight = isLandscape ? 28 : 32;
        const badgeX = rightMargin - badgeWidth;
        const badgeY = topMargin + (isLandscape ? 4 : 8);

        // Badge pill background
        this.roundRect(ctx, badgeX, badgeY, badgeWidth, badgeHeight, 16);
        ctx.fillStyle = theme.tagBg;
        ctx.fill();
        ctx.strokeStyle = theme.primaryAccent;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        // Verified Checkmark Dot
        ctx.beginPath();
        ctx.arc(badgeX + 14, badgeY + badgeHeight / 2, 6, 0, Math.PI * 2);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.fillStyle = theme.bgGradientStart;
        ctx.font = '900 8px "Plus Jakarta Sans", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('✓', badgeX + 14, badgeY + badgeHeight / 2 + 3);

        // Badge Text
        ctx.fillStyle = theme.tagText;
        ctx.font = `700 ${isLandscape ? '10px' : '11px'} "Plus Jakarta Sans", "Inter", sans-serif`;
        ctx.textAlign = 'left';
        ctx.letterSpacing = '1.2px';
        ctx.fillText(badgeText, badgeX + 26, badgeY + (isLandscape ? 18 : 20));

        // Divider below header
        const dividerY = topMargin + (isLandscape ? 48 : 62);
        ctx.beginPath();
        ctx.moveTo(leftMargin, dividerY);
        ctx.lineTo(rightMargin, dividerY);
        const lineGrad = ctx.createLinearGradient(leftMargin, 0, rightMargin, 0);
        lineGrad.addColorStop(0, 'rgba(255,255,255,0.02)');
        lineGrad.addColorStop(0.3, theme.primaryAccent);
        lineGrad.addColorStop(0.8, theme.cardBorder);
        lineGrad.addColorStop(1, 'rgba(255,255,255,0.02)');
        ctx.strokeStyle = lineGrad;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Draw Stacked Layout for Square (1:1) and Portrait (4:5)
     */
    drawStackedContent(ctx, w, h, data, theme) {
        const leftMargin = 56;
        const rightMargin = w - 56;
        const contentWidth = rightMargin - leftMargin;

        ctx.save();

        let curY = 155;

        // 1. Category Tag
        ctx.font = '800 12px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '3px';
        ctx.fillStyle = theme.primaryAccent;
        ctx.fillText(`●  EXCLUSIVE FOR SALE`, leftMargin, curY);

        curY += 36;

        // 2. Property Title
        const propTitle = data.property || '4 BHK Luxury Villa, Ansal Golf City';
        ctx.fillStyle = theme.textPrimary;
        ctx.font = '700 38px "Playfair Display", Georgia, serif';
        ctx.letterSpacing = '-0.5px';

        if (propTitle.length > 55) {
            ctx.font = '700 30px "Playfair Display", Georgia, serif';
        } else if (propTitle.length > 40) {
            ctx.font = '700 34px "Playfair Display", Georgia, serif';
        }

        const titleLines = this.wrapText(ctx, propTitle, contentWidth);
        titleLines.forEach(line => {
            ctx.fillText(line, leftMargin, curY);
            curY += 46;
        });

        curY += 8;

        // 3. Location with Pin
        const loc = data.location || 'Sushant Golf City, Lucknow';
        ctx.font = '600 18px "Plus Jakarta Sans", "Inter", sans-serif';

        ctx.beginPath();
        ctx.arc(leftMargin + 10, curY - 6, 7, 0, Math.PI * 2);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();
        ctx.beginPath();
        ctx.moveTo(leftMargin + 4, curY - 4);
        ctx.lineTo(leftMargin + 10, curY + 5);
        ctx.lineTo(leftMargin + 16, curY - 4);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.fillStyle = theme.textSecondary;
        ctx.fillText(loc, leftMargin + 28, curY);

        curY += 46;

        // 4. Hero Price Card
        const price = data.price || '₹2.5 Cr onwards';
        const priceCardHeight = 90;
        const priceCardWidth = Math.min(contentWidth, 540);

        this.roundRect(ctx, leftMargin, curY, priceCardWidth, priceCardHeight, 14);
        const priceBgGrad = ctx.createLinearGradient(leftMargin, curY, leftMargin + priceCardWidth, curY + priceCardHeight);
        priceBgGrad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        priceBgGrad.addColorStop(1, 'rgba(255, 255, 255, 0.02)');
        ctx.fillStyle = priceBgGrad;
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        this.roundRect(ctx, leftMargin, curY, 6, priceCardHeight, 3);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.fillStyle = theme.textMuted;
        ctx.font = '700 11px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '2.5px';
        ctx.fillText('OFFERED AT', leftMargin + 28, curY + 30);

        ctx.fillStyle = theme.priceColor;
        ctx.font = '800 36px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '-0.5px';
        ctx.fillText(price, leftMargin + 28, curY + 68);

        curY += priceCardHeight + 36;

        // 5. Highlights & Feature Chips
        ctx.fillStyle = theme.textMuted;
        ctx.font = '700 12px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('KEY HIGHLIGHTS & AMENITIES', leftMargin, curY);

        curY += 20;

        const rawHighlights = data.highlights || '3000 sq.ft · Corner plot · Ready to move';
        const highlightList = this.parseHighlights(rawHighlights);

        this.drawFeatureChips(ctx, leftMargin, curY, contentWidth, highlightList, theme, h);

        ctx.restore();
    }

    /**
     * Draw 2-Column Banner Layout for 16:9 Landscape Mode
     */
    drawLandscapeContent(ctx, w, h, data, theme) {
        const leftMargin = 56;
        const rightMargin = w - 56;
        const colWidth = (rightMargin - leftMargin - 40) / 2;

        ctx.save();

        // LEFT COLUMN: Title, Location & Price
        let curY = 115;

        // Category Tag
        ctx.font = '800 11px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '2.5px';
        ctx.fillStyle = theme.primaryAccent;
        ctx.fillText(`●  EXCLUSIVE FOR SALE`, leftMargin, curY);

        curY += 28;

        // Title
        const propTitle = data.property || '4 BHK Luxury Villa, Ansal Golf City';
        ctx.fillStyle = theme.textPrimary;
        ctx.font = '700 30px "Playfair Display", Georgia, serif';
        ctx.letterSpacing = '-0.5px';

        const titleLines = this.wrapText(ctx, propTitle, colWidth);
        titleLines.forEach(line => {
            ctx.fillText(line, leftMargin, curY);
            curY += 36;
        });

        // Location
        const loc = data.location || 'Sushant Golf City, Lucknow';
        ctx.font = '600 15px "Plus Jakarta Sans", "Inter", sans-serif';

        ctx.beginPath();
        ctx.arc(leftMargin + 8, curY - 5, 6, 0, Math.PI * 2);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.fillStyle = theme.textSecondary;
        ctx.fillText(loc, leftMargin + 22, curY);

        curY += 32;

        // Price Card
        const price = data.price || '₹2.5 Cr onwards';
        const priceCardHeight = 70;
        this.roundRect(ctx, leftMargin, curY, colWidth, priceCardHeight, 10);
        ctx.fillStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = theme.textMuted;
        ctx.font = '700 10px "Plus Jakarta Sans", sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('OFFERED AT', leftMargin + 18, curY + 24);

        ctx.fillStyle = theme.priceColor;
        ctx.font = '800 28px "Plus Jakarta Sans", sans-serif';
        ctx.fillText(price, leftMargin + 18, curY + 54);

        // RIGHT COLUMN: Highlights Chips
        const rightColX = leftMargin + colWidth + 40;
        let rightY = 115;

        ctx.fillStyle = theme.textMuted;
        ctx.font = '700 11px "Plus Jakarta Sans", "Inter", sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('KEY HIGHLIGHTS & AMENITIES', rightColX, rightY);

        rightY += 20;

        const rawHighlights = data.highlights || '3000 sq.ft · Corner plot · Ready to move';
        const highlightList = this.parseHighlights(rawHighlights);

        this.drawFeatureChips(ctx, rightColX, rightY, colWidth, highlightList, theme, h - 80);

        ctx.restore();
    }

    /**
     * Parse highlights string into individual clean items
     */
    parseHighlights(str) {
        if (!str) return [];
        const items = str
            .split(/[\n·•|,/]+/)
            .map(item => item.trim())
            .filter(item => item.length > 0);
        return items.length ? items : [str];
    }

    /**
     * Draw parsed feature highlights as modern glass chips
     */
    drawFeatureChips(ctx, startX, startY, maxWidth, items, theme, totalHeight) {
        let curX = startX;
        let curY = startY;
        const chipHeight = 42;
        const gapX = 12;
        const gapY = 12;
        const maxY = totalHeight - 160;

        ctx.font = '600 14px "Plus Jakarta Sans", "Inter", sans-serif';

        items.forEach((item) => {
            const iconInfo = getHighlightIcon(item);
            const textWidth = ctx.measureText(item).width;
            const chipWidth = textWidth + 52;

            if (curX + chipWidth > startX + maxWidth && curX > startX) {
                curX = startX;
                curY += chipHeight + gapY;
            }

            if (curY + chipHeight > maxY) return;

            // Chip box
            this.roundRect(ctx, curX, curY, chipWidth, chipHeight, 10);
            ctx.fillStyle = theme.tagBg;
            ctx.fill();
            ctx.strokeStyle = theme.tagBorder;
            ctx.lineWidth = 1;
            ctx.stroke();

            // Icon circle
            const iconCircleX = curX + 20;
            const iconCircleY = curY + chipHeight / 2;
            ctx.beginPath();
            ctx.arc(iconCircleX, iconCircleY, 10, 0, Math.PI * 2);
            ctx.fillStyle = theme.primaryAccent;
            ctx.fill();

            // Icon glyph
            ctx.fillStyle = theme.bgGradientStart;
            ctx.font = '900 10px sans-serif';
            ctx.textAlign = 'center';
            const iconGlyph = this.getGlyphForType(iconInfo.name);
            ctx.fillText(iconGlyph, iconCircleX, iconCircleY + 4);

            // Item Text
            ctx.fillStyle = theme.tagText;
            ctx.font = '600 14px "Plus Jakarta Sans", "Inter", sans-serif';
            ctx.textAlign = 'left';
            ctx.fillText(item, curX + 36, curY + 26);

            curX += chipWidth + gapX;
        });

        return curY + chipHeight + gapY;
    }

    /**
     * Map icon categories to clean vector glyphs on canvas
     */
    getGlyphForType(name) {
        switch (name) {
            case 'area': return '📐';
            case 'corner': return '📍';
            case 'key': return '🔑';
            case 'bed': return '🛏';
            case 'parking': return '🚗';
            case 'compass': return '🧭';
            case 'amenity': return '🏊';
            case 'shield': return '🛡';
            case 'tree': return '🌳';
            default: return '✦';
        }
    }

    /**
     * Draw Bottom Action & Contact Footer Strip
     */
    drawFooter(ctx, w, h, theme, branding, isLandscape) {
        const leftMargin = 56;
        const rightMargin = w - 56;
        const footerHeight = isLandscape ? 82 : 110;
        const footerY = h - footerHeight - (isLandscape ? 24 : 36);
        const footerWidth = rightMargin - leftMargin;

        ctx.save();

        // Footer Card Glass Container
        this.roundRect(ctx, leftMargin, footerY, footerWidth, footerHeight, isLandscape ? 12 : 16);
        const footerGrad = ctx.createLinearGradient(leftMargin, footerY, rightMargin, footerY + footerHeight);
        footerGrad.addColorStop(0, 'rgba(10, 15, 25, 0.95)');
        footerGrad.addColorStop(1, 'rgba(20, 30, 48, 0.95)');
        ctx.fillStyle = footerGrad;
        ctx.fill();
        ctx.strokeStyle = theme.cardBorder;
        ctx.lineWidth = 1.5;
        ctx.stroke();

        // Glowing Top Accent Line on Footer Card
        ctx.beginPath();
        ctx.moveTo(leftMargin + 20, footerY);
        ctx.lineTo(leftMargin + footerWidth - 20, footerY);
        ctx.strokeStyle = theme.primaryAccent;
        ctx.lineWidth = 2;
        ctx.stroke();

        // Left Section: Contact & WhatsApp CTA
        const contactX = leftMargin + 24;
        const contactY = footerY + (isLandscape ? 24 : 36);

        // CTA Label
        ctx.fillStyle = theme.secondaryAccent;
        ctx.font = `700 ${isLandscape ? '9px' : '11px'} "Plus Jakarta Sans", "Inter", sans-serif`;
        ctx.letterSpacing = '2px';
        ctx.textAlign = 'left';
        ctx.fillText(branding.ctaText || 'CALL / WHATSAPP FOR DIRECT INQUIRY', contactX, contactY);

        // Phone & WhatsApp Number
        const phone = branding.phone || '+91 98765 43210';
        const phoneY = contactY + (isLandscape ? 22 : 28);

        // Green WhatsApp badge dot
        ctx.beginPath();
        ctx.arc(contactX + (isLandscape ? 10 : 12), phoneY, isLandscape ? 10 : 12, 0, Math.PI * 2);
        ctx.fillStyle = '#25D366';
        ctx.fill();

        ctx.fillStyle = '#FFFFFF';
        ctx.font = `900 ${isLandscape ? '11px' : '14px'} sans-serif`;
        ctx.textAlign = 'center';
        ctx.fillText('☎', contactX + (isLandscape ? 10 : 12), phoneY + 4);

        ctx.textAlign = 'left';
        ctx.fillStyle = '#FFFFFF';
        ctx.font = `800 ${isLandscape ? '18px' : '24px'} "Plus Jakarta Sans", "Inter", sans-serif`;
        ctx.fillText(phone, contactX + (isLandscape ? 28 : 34), phoneY + 7);

        // Trust badge below phone (Square & Portrait)
        if (!isLandscape) {
            ctx.fillStyle = theme.textMuted;
            ctx.font = '600 10px "Plus Jakarta Sans", "Inter", sans-serif';
            ctx.letterSpacing = '1px';
            ctx.fillText(branding.reraText || 'VERIFIED DEVELOPER LISTING · DIRECT ASSISTANCE', contactX + 34, contactY + 54);
        }

        // Right Section: Decorative High-Tech QR Code & Scan Label
        const qrSize = isLandscape ? 56 : 74;
        const qrX = rightMargin - qrSize - 20;
        const qrY = footerY + (footerHeight - qrSize) / 2;

        this.drawVectorQRCode(ctx, qrX, qrY, qrSize, theme);

        if (!isLandscape) {
            ctx.fillStyle = theme.primaryAccent;
            ctx.font = '700 9px "Plus Jakarta Sans", "Inter", sans-serif';
            ctx.letterSpacing = '1.5px';
            ctx.textAlign = 'center';
            ctx.fillText('SCAN FOR INFO', qrX + qrSize / 2, qrY + qrSize + 12);
        }

        ctx.restore();
    }

    /**
     * Draw a stylized vector QR code pattern
     */
    drawVectorQRCode(ctx, x, y, size, theme) {
        ctx.save();

        this.roundRect(ctx, x, y, size, size, 8);
        ctx.fillStyle = '#FFFFFF';
        ctx.fill();

        const p = 6;
        const innerSize = size - p * 2;
        const grid = 7;
        const cell = innerSize / grid;

        ctx.fillStyle = '#0F172A';

        // 3 Corner QR Target Finders
        this.drawQRFinder(ctx, x + p, y + p, cell * 2.2);
        this.drawQRFinder(ctx, x + size - p - cell * 2.2, y + p, cell * 2.2);
        this.drawQRFinder(ctx, x + p, y + size - p - cell * 2.2, cell * 2.2);

        // Center bits
        const bits = [
            [2, 3], [3, 2], [3, 3], [4, 3], [3, 4],
            [5, 2], [2, 5], [4, 5], [5, 4], [4, 1], [1, 4]
        ];

        bits.forEach(([gx, gy]) => {
            ctx.fillRect(x + p + gx * cell, y + p + gy * cell, cell * 0.85, cell * 0.85);
        });

        // Center branding dot
        ctx.beginPath();
        ctx.arc(x + size / 2, y + size / 2, 3.5, 0, Math.PI * 2);
        ctx.fillStyle = theme.primaryAccent;
        ctx.fill();

        ctx.restore();
    }

    /**
     * QR Finder Corner Pattern
     */
    drawQRFinder(ctx, fx, fy, fsize) {
        ctx.fillRect(fx, fy, fsize, fsize);
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(fx + 1.5, fy + 1.5, fsize - 3, fsize - 3);
        ctx.fillStyle = '#0F172A';
        ctx.fillRect(fx + 3, fy + 3, fsize - 6, fsize - 6);
    }

    /**
     * Draw Outer Gold / Accent Frame
     */
    drawLuxuryFrame(ctx, w, h, theme) {
        ctx.save();
        const borderInset = 18;
        ctx.strokeStyle = theme.primaryAccent;
        ctx.lineWidth = 1.5;
        ctx.strokeRect(borderInset, borderInset, w - borderInset * 2, h - borderInset * 2);

        const cornerLen = 22;
        ctx.lineWidth = 3;

        // Top-left
        ctx.beginPath();
        ctx.moveTo(borderInset, borderInset + cornerLen);
        ctx.lineTo(borderInset, borderInset);
        ctx.lineTo(borderInset + cornerLen, borderInset);
        ctx.stroke();

        // Top-right
        ctx.beginPath();
        ctx.moveTo(w - borderInset - cornerLen, borderInset);
        ctx.lineTo(w - borderInset, borderInset);
        ctx.lineTo(w - borderInset, borderInset + cornerLen);
        ctx.stroke();

        // Bottom-left
        ctx.beginPath();
        ctx.moveTo(borderInset, h - borderInset - cornerLen);
        ctx.lineTo(borderInset, h - borderInset);
        ctx.lineTo(borderInset + cornerLen, h - borderInset);
        ctx.stroke();

        // Bottom-right
        ctx.beginPath();
        ctx.moveTo(w - borderInset - cornerLen, h - borderInset);
        ctx.lineTo(w - borderInset, h - borderInset);
        ctx.lineTo(w - borderInset, h - borderInset - cornerLen);
        ctx.stroke();

        ctx.restore();
    }

    /**
     * Helper: Draw Rounded Rectangle
     */
    roundRect(ctx, x, y, width, height, radius) {
        if (width < 2 * radius) radius = width / 2;
        if (height < 2 * radius) radius = height / 2;
        ctx.beginPath();
        ctx.moveTo(x + radius, y);
        ctx.arcTo(x + width, y, x + width, y + height, radius);
        ctx.arcTo(x + width, y + height, x, y + height, radius);
        ctx.arcTo(x, y + height, x, y, radius);
        ctx.arcTo(x, y, x + width, y, radius);
        ctx.closePath();
    }

    /**
     * Helper: Multi-line text wrapping
     */
    wrapText(ctx, text, maxWidth) {
        const words = text.split(' ');
        const lines = [];
        let currentLine = words[0];

        for (let i = 1; i < words.length; i++) {
            const word = words[i];
            const width = ctx.measureText(currentLine + ' ' + word).width;
            if (width < maxWidth) {
                currentLine += ' ' + word;
            } else {
                lines.push(currentLine);
                currentLine = word;
            }
        }
        lines.push(currentLine);
        return lines;
    }
}
