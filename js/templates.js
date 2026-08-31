/**
 * Template and Theme Definitions for Property Post Generator
 */

const THEMES = {
    midnightGold: {
        id: 'midnightGold',
        name: 'Midnight Gold',
        category: 'Luxury Dark',
        badge: '✨ Popular',
        bgGradientStart: '#0B0F19',
        bgGradientEnd: '#1A233A',
        cardBg: 'rgba(26, 35, 58, 0.75)',
        cardBorder: 'rgba(212, 175, 55, 0.35)',
        primaryAccent: '#D4AF37',       // Classic Gold
        secondaryAccent: '#F3E5AB',     // Champagne Light
        textPrimary: '#FFFFFF',
        textSecondary: '#CBD5E1',
        textMuted: '#94A3B8',
        tagBg: 'rgba(212, 175, 55, 0.15)',
        tagBorder: 'rgba(212, 175, 55, 0.4)',
        tagText: '#F3E5AB',
        priceColor: '#F59E0B',
        footerBg: '#080C14',
        accentGlow: 'rgba(212, 175, 55, 0.25)',
        patternColor: 'rgba(212, 175, 55, 0.08)'
    },
    royalSapphire: {
        id: 'royalSapphire',
        name: 'Royal Sapphire',
        category: 'Modern Elite',
        badge: '💎 Premium',
        bgGradientStart: '#061325',
        bgGradientEnd: '#0D274D',
        cardBg: 'rgba(13, 39, 77, 0.75)',
        cardBorder: 'rgba(56, 189, 248, 0.35)',
        primaryAccent: '#38BDF8',       // Bright Sky Blue
        secondaryAccent: '#67E8F9',     // Cyan Ice
        textPrimary: '#FFFFFF',
        textSecondary: '#E2E8F0',
        textMuted: '#94A3B8',
        tagBg: 'rgba(56, 189, 248, 0.15)',
        tagBorder: 'rgba(56, 189, 248, 0.4)',
        tagText: '#BAE6FD',
        priceColor: '#38BDF8',
        footerBg: '#040B17',
        accentGlow: 'rgba(56, 189, 248, 0.25)',
        patternColor: 'rgba(56, 189, 248, 0.08)'
    },
    emeraldPrestige: {
        id: 'emeraldPrestige',
        name: 'Emerald Prestige',
        category: 'Eco & Estate',
        badge: '🌿 Green Living',
        bgGradientStart: '#041F18',
        bgGradientEnd: '#0A3B2E',
        cardBg: 'rgba(10, 59, 46, 0.75)',
        cardBorder: 'rgba(52, 211, 153, 0.35)',
        primaryAccent: '#34D399',       // Emerald Mint
        secondaryAccent: '#A7F3D0',     // Soft Sage
        textPrimary: '#FFFFFF',
        textSecondary: '#E2E8F0',
        textMuted: '#94A3B8',
        tagBg: 'rgba(52, 211, 153, 0.15)',
        tagBorder: 'rgba(52, 211, 153, 0.4)',
        tagText: '#A7F3D0',
        priceColor: '#34D399',
        footerBg: '#02120E',
        accentGlow: 'rgba(52, 211, 153, 0.25)',
        patternColor: 'rgba(52, 211, 153, 0.08)'
    },
    sunsetLuxe: {
        id: 'sunsetLuxe',
        name: 'Sunset Bronze',
        category: 'Warm Luxury',
        badge: '🔥 High Impact',
        bgGradientStart: '#180B13',
        bgGradientEnd: '#2D1524',
        cardBg: 'rgba(45, 21, 36, 0.75)',
        cardBorder: 'rgba(251, 146, 60, 0.35)',
        primaryAccent: '#FB923C',       // Warm Bronze Orange
        secondaryAccent: '#FED7AA',     // Peach Cream
        textPrimary: '#FFFFFF',
        textSecondary: '#F1F5F9',
        textMuted: '#CBD5E1',
        tagBg: 'rgba(251, 146, 60, 0.15)',
        tagBorder: 'rgba(251, 146, 60, 0.4)',
        tagText: '#FED7AA',
        priceColor: '#FB923C',
        footerBg: '#0F060C',
        accentGlow: 'rgba(251, 146, 60, 0.25)',
        patternColor: 'rgba(251, 146, 60, 0.08)'
    }
};

const ASPECT_RATIOS = {
    square: {
        id: 'square',
        name: 'Instagram / WhatsApp (1:1)',
        width: 1080,
        height: 1080,
        previewWidth: 500,
        previewHeight: 500,
        aspectRatio: '1 / 1',
        label: '1:1 Square'
    },
    portrait: {
        id: 'portrait',
        name: 'Story / Reels / Status (4:5)',
        width: 1080,
        height: 1350,
        previewWidth: 440,
        previewHeight: 550,
        aspectRatio: '4 / 5',
        label: '4:5 Portrait'
    },
    landscape: {
        id: 'landscape',
        name: 'Twitter / LinkedIn (16:9)',
        width: 1200,
        height: 675,
        previewWidth: 540,
        previewHeight: 304,
        aspectRatio: '16 / 9',
        label: '16:9 Banner'
    }
};

const TEMPLATE_STYLES = {
    signature: {
        id: 'signature',
        name: 'Signature Luxe',
        description: 'Balanced editorial with gold badge & luxury hierarchy'
    },
    modern: {
        id: 'modern',
        name: 'Architectural Bold',
        description: 'High-contrast cards with prominent pricing & sleek line art'
    },
    minimal: {
        id: 'minimal',
        name: 'Glassmorphism',
        description: 'Clean frosted panels with glowing badges and minimalist aesthetics'
    }
};

const SAMPLE_DATA = [
    {
        name: 'Luxury Villa',
        property: '4 BHK Luxury Villa, Ansal Golf City',
        location: 'Sushant Golf City, Lucknow',
        price: '₹2.5 Cr onwards',
        highlights: '3000 sq.ft · Corner plot · Ready to move · 2 Car Parking · Vastu Compliant'
    },
    {
        name: 'Sea-facing Penthouse',
        property: '5 BHK Sea-Facing Ultra Penthouse',
        location: 'Worli Sea Face, South Mumbai',
        price: '₹14.8 Cr all inclusive',
        highlights: '4800 sq.ft · Private Infinity Pool · 360° Arabian Sea View · 4 Reserved Parking'
    },
    {
        name: 'Greenfield Farmhouse',
        property: 'Luxury 1-Acre Designer Farmhouse',
        location: 'Chhatarpur Farms, South Delhi',
        price: '₹8.5 Cr negotiable',
        highlights: '1 Acre Land · 6000 sq.ft Built-up · Private Lawn & Gazebo · Gated Community'
    },
    {
        name: 'Modern Apartment',
        property: '3 BHK High-Rise Sky Residence',
        location: 'Whitefield Main Road, Bengaluru',
        price: '₹1.75 Cr onwards',
        highlights: '1950 sq.ft · 28th Floor Panoramas · Metro 500m · Clubhouse & Gym Access'
    }
];

const DEFAULT_BRANDING = {
    brandName: 'SIGNATURE LUXE REALTY',
    tagline: 'EXCLUSIVE MANDATES · PRESTIGE HOMES',
    badgeText: 'VERIFIED LISTING',
    phone: '+91 98765 43210',
    ctaText: 'CALL / WHATSAPP FOR EXCLUSIVE VIEWING',
    reraText: 'RERA REGISTERED · 0% BROKERAGE ON DIRECT BOOKINGS'
};
