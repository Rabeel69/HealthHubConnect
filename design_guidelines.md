# Pakenham Hospital Management System - Design Guidelines

## Design Approach
**System-Based Approach**: Using Material Design principles for this healthcare management system to ensure consistency, accessibility, and professional medical interface standards.

## Core Design Elements

### A. Color Palette
**Primary Colors:**
- Primary Blue: 213 90% 55% (medical trust and reliability)
- Primary Dark: 217 81% 47% (hover states)
- Success Green: 158 64% 52% (positive actions, health indicators)
- Warning Orange: 35 91% 48% (alerts, pending items)
- Danger Red: 0 84% 60% (critical alerts, errors)
- Info Cyan: 188 94% 43% (informational content)

**Neutral Palette:**
- Dark Text: 215 25% 27% (primary text)
- Light Background: 210 40% 98% (main background)
- Gray variations from 210 14% 97% to 222 84% 5% (supporting elements)

### B. Typography
**Font Family:** Inter (Google Fonts)
- Headers: 600-700 weight
- Body text: 400-500 weight  
- UI elements: 500-600 weight
- Sizes: 0.75rem to 3.5rem scale

### C. Layout System
**Spacing Units:** Consistent 8px grid system
- Common spacing: 8px, 16px, 24px, 32px intervals
- Container max-width: 1200px with 20px padding
- Card padding: 24px standard

### D. Component Library

**Navigation:**
- Fixed top navigation with white background and subtle shadow
- Logo with heartbeat icon and hospital name
- Role-based badge (Admin/Patient) with primary color
- User dropdown menus with smooth hover transitions

**Cards & Containers:**
- White backgrounds with subtle shadows (0 1px 3px rgba(0,0,0,0.1))
- 12px border radius for modern appearance
- Hover effects with slight elevation and transform
- Left border accent colors for different card types

**Buttons:**
- Primary: Blue background with white text
- Secondary: Gray background
- Outline: Transparent with colored borders
- Subtle hover animations with 2px upward transform

**Forms:**
- Clean input fields with 2px borders
- Focus states with primary color and subtle glow
- Multi-step wizards with progress indicators
- Icon-enhanced form elements

**Data Display:**
- Statistics cards with colored accent borders and icons
- Grid layouts for responsive content
- Table views with alternating row colors
- Status badges with appropriate color coding

**Medical-Specific Elements:**
- Color-coded department sections
- Patient status indicators (waiting, in-treatment, admitted)
- Real-time tracking visualizations
- Emergency contact prominently displayed

## Page-Specific Considerations

**Login Page:**
- Split layout with branding on left, form on right
- Animated background elements for visual interest
- Role selection cards with clear visual hierarchy
- Demo access buttons for easy testing

**Admin Dashboard:**
- Stats overview with animated counters
- Recent activity timeline
- System alerts with priority levels
- Quick action buttons for common tasks

**Patient Portal:**
- Hero section with hospital imagery placeholder
- Service cards with medical icons
- Appointment booking flow with step indicators
- Responsive design for mobile access

## Accessibility & Standards
- WCAG 2.1 AA compliance
- High contrast ratios for medical environment
- Clear focus indicators
- Screen reader friendly structure
- Mobile-responsive design

## Visual Hierarchy
- Use of white space for content separation
- Color coding for different user roles and statuses
- Consistent iconography from Font Awesome
- Progressive disclosure for complex forms

This design system ensures a professional, trustworthy healthcare interface that serves both administrative staff and patients effectively while maintaining medical industry standards.