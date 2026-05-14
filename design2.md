# DESIGN SYSTEM & UI GUIDELINES

## Overview

This document defines the complete visual language, UI standards, interaction behavior, spacing system, animation philosophy, and component architecture for the landing page.

The goal is to create a premium, enterprise-grade, modern SaaS website that feels polished, trustworthy, scalable, and visually world-class.

Design quality should match products like:
- Stripe
- Linear
- Vercel
- Framer
- Apple
- Notion
- Arc Browser

---

# 1. DESIGN PRINCIPLES

## Core Philosophy

The interface should feel:
- Minimal but powerful
- Elegant but functional
- Futuristic but accessible
- Clean but visually rich

The UI must prioritize:
- Clarity
- Trust
- Readability
- Smooth interactions
- Conversion optimization
- Premium aesthetics

---

# 2. COLOR SYSTEM

## Brand Identity

The color palette should feel modern, premium, and tech-oriented.

### Primary Colors

| Token | Value | Usage |
|---|---|---|
| Primary | #5B7FFF | Main CTA |
| Primary Hover | #4A6CF7 | Hover state |
| Secondary | #8B5CF6 | Accent |
| Accent Cyan | #22D3EE | Highlights |
| Success | #10B981 | Success states |
| Warning | #F59E0B | Warnings |
| Error | #EF4444 | Errors |

---

## Neutral Palette

| Token | Value |
|---|---|
| Background | #050816 |
| Surface | #0B1020 |
| Card | #111827 |
| Elevated Card | #1A2235 |
| Border | rgba(255,255,255,0.08) |
| Soft Border | rgba(255,255,255,0.04) |
| Primary Text | #FFFFFF |
| Secondary Text | #A1A1AA |
| Muted Text | #71717A |

---

## Gradient System

### Primary Gradient
```css
linear-gradient(135deg, #5B7FFF 0%, #8B5CF6 100%)