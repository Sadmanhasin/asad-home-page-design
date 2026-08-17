---
name: Heritage Forward
colors:
  surface: '#fcf9f8'
  surface-dim: '#dcd9d9'
  surface-bright: '#fcf9f8'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f6f3f2'
  surface-container: '#f0edec'
  surface-container-high: '#ebe7e7'
  surface-container-highest: '#e5e2e1'
  on-surface: '#1c1b1b'
  on-surface-variant: '#3f4943'
  inverse-surface: '#313030'
  inverse-on-surface: '#f3f0ef'
  outline: '#6f7a72'
  outline-variant: '#bec9c1'
  surface-tint: '#0b6c4b'
  primary: '#004d34'
  on-primary: '#ffffff'
  primary-container: '#006747'
  on-primary-container: '#8fe2ba'
  inverse-primary: '#84d7af'
  secondary: '#ba0a06'
  on-secondary: '#ffffff'
  secondary-container: '#df2d1f'
  on-secondary-container: '#fffbff'
  tertiary: '#004e0d'
  on-tertiary: '#ffffff'
  tertiary-container: '#006914'
  on-tertiary-container: '#00f23d'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a0f4ca'
  primary-fixed-dim: '#84d7af'
  on-primary-fixed: '#002114'
  on-primary-fixed-variant: '#005137'
  secondary-fixed: '#ffdad4'
  secondary-fixed-dim: '#ffb4a8'
  on-secondary-fixed: '#410000'
  on-secondary-fixed-variant: '#930001'
  tertiary-fixed: '#72ff70'
  tertiary-fixed-dim: '#00e639'
  on-tertiary-fixed: '#002203'
  on-tertiary-fixed-variant: '#00530e'
  background: '#fcf9f8'
  on-background: '#1c1b1b'
  surface-variant: '#e5e2e1'
typography:
  display-lg:
    fontFamily: Montserrat
    fontSize: 80px
    fontWeight: '800'
    lineHeight: 90px
    letterSpacing: -0.02em
  display-mobile:
    fontFamily: Montserrat
    fontSize: 48px
    fontWeight: '800'
    lineHeight: 52px
    letterSpacing: -0.01em
  headline-lg:
    fontFamily: Montserrat
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
  headline-md:
    fontFamily: Montserrat
    fontSize: 32px
    fontWeight: '700'
    lineHeight: 40px
  body-lg:
    fontFamily: Inter
    fontSize: 20px
    fontWeight: '400'
    lineHeight: 32px
  body-md:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  label-caps:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '700'
    lineHeight: 16px
    letterSpacing: 0.1em
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 20px
  margin-desktop: 64px
---

## Brand & Style

This design system is built on the philosophy of "Elevated Patriotism." It rejects generic corporate aesthetics in favor of a sophisticated, editorial-style UI that reflects a prestigious national movement. The visual language balances the raw energy of Bangladeshi youth with the authoritative weight of a country-wide institution.

The style is **Modern Editorial Minimalism**. It utilizes heavy whitespace, oversized typography, and high-fidelity photography to create a sense of scale and importance. Interaction design focuses on subtle, high-end transitions that evoke a premium, trustworthy feel. The design avoids shadows where possible, relying instead on structural grid alignment and high-contrast tonal shifts to define hierarchy.

## Colors

The palette is rooted in the national identity of Bangladesh but refined for a premium digital experience.

- **Primary (Deep Forest):** An authoritative green used for headers, key backgrounds, and primary navigation to establish institutional trust.
- **Secondary (National Red):** Used sparingly as a semantic accent for urgency or "heart" elements. It should never dominate the UI.
- **Action (Neon Growth):** A vibrant, bright green used exclusively for high-priority calls to action (CTAs) and interactive success states.
- **Neutrals:** Surfaces rely on "Paper White" (#FCFCFC) and "Deep Charcoal" (#121212) to create a high-contrast environment that feels like a modern broadsheet or premium magazine.

## Typography

The typography system is designed for impact and clarity. **Montserrat** provides a bold, geometric foundation for headlines, suggesting strength and modernity. **Inter** handles body text with surgical precision, ensuring readability across all devices.

To maintain the editorial feel:
- Use `display-lg` for hero sections with tight tracking.
- Apply `label-caps` for small eyebrows above headlines to categorize content.
- Ensure body text maintains a generous line height (1.6x) to facilitate long-form reading of movement stories.

## Layout & Spacing

The design system utilizes a **Fluid Editorial Grid**. Unlike standard SaaS grids, this layout prioritizes asymmetrical compositions and large safe areas.

- **Desktop:** A 12-column grid with wide 64px margins to allow content to "breathe."
- **Mobile:** A 4-column grid with 20px margins.
- **Rhythm:** All spacing must be a multiple of 8px. Use large vertical gaps (80px, 120px, or 160px) between major sections to signal a transition in the narrative.
- **Photography:** Images should often break the grid or bleed to the edge of the screen to create an immersive, "on-the-ground" feeling.

## Elevation & Depth

To maintain a premium, modern aesthetic, this system avoids traditional drop shadows. Depth is achieved through **Tonal Layering** and **High-Contrast Clipping**.

- **Surface Levels:** 
  - Level 0: Pure White or Deep Forest Green (Backgrounds).
  - Level 1: Soft Gray (#F1F1F1) for subtle section differentiation.
- **Outlines:** Use ultra-thin (1px) borders in a slightly darker or lighter shade of the background color rather than shadows to define card boundaries.
- **Interactions:** When an element is hovered, use a subtle scale-up (1.02x) and a shift in background color rather than an elevation lift.

## Shapes

The shape language is **Structured and Softened**. We avoid fully round "pill" shapes for primary elements to keep the UI feeling serious and established. 

- **Cards & Inputs:** Use "Soft" roundedness (4px) to take the edge off the brutalism without becoming overly playful.
- **Buttons:** Maintain a slightly larger corner radius (8px) for comfort, but never full capsules.
- **Media:** Photography should keep sharp 0px corners when full-bleed, or 4px corners when nested in cards to maintain a precise, editorial look.

## Components

### Buttons
- **Primary Action:** Solid "Action Green" background with Deep Charcoal text. High contrast is essential for volunteer conversion.
- **Secondary:** Transparent with a 2px Deep Forest Green border.
- **Hover State:** Background colors should shift by 10% brightness; use a swift 200ms ease-in-out transition.

### Cards
- **Editorial Cards:** No borders, no shadows. Use large, high-quality images with typography placed directly below or overlaid with a subtle linear gradient for legibility.
- **Information Cards:** Soft Gray background, 1px border (#E0E0E0), used for data-heavy volunteer stats.

### Input Fields
- Underline-style inputs or 1px bordered boxes. Focus states must use the Deep Forest Green for the border color with no "glow" effect.

### Chips/Tags
- Rectangular with 2px radius. Use for "Location" or "Volunteer Category." Deep Forest Green text on a Soft Gray background.

### Special Component: "Impact Metric"
- Large Montserrat numbers (Display size) paired with a small uppercase label. Used to show "Total Volunteers" or "Lives Impacted" as a major focal point in the layout.