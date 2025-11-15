# Hotel Table Booking Website - Design Guidelines

## Design Approach

**Hybrid Approach**: Combining hospitality industry best practices (Booking.com, OpenTable) with Material Design system for forms and data displays. This creates a trustworthy, professional booking experience with clear information hierarchy.

**Key Design Principles**:
- Trust and clarity: Users need confidence when making reservations
- Efficient task completion: Minimize friction in booking flow
- Professional restraint: Clean, uncluttered interfaces that respect user time
- Accessibility-first: All interactions keyboard navigable, proper contrast ratios

---

## Typography

**Font Stack**: 
- Primary: Inter (Google Fonts) - headings, navigation, buttons
- Secondary: System UI stack - body text, form inputs

**Hierarchy**:
- Page Titles: text-4xl md:text-5xl, font-bold
- Section Headings: text-2xl md:text-3xl, font-semibold
- Card Titles: text-xl, font-semibold
- Body Text: text-base, font-normal
- Labels: text-sm, font-medium, uppercase tracking-wide
- Helper Text: text-sm, font-normal

---

## Layout System

**Spacing Primitives**: Use Tailwind units of 2, 4, 6, 8, 12, 16, 20, 24
- Component padding: p-6 to p-8
- Section spacing: py-12 to py-20
- Card gaps: gap-6 to gap-8
- Form field spacing: space-y-4

**Container Strategy**:
- Page containers: max-w-7xl mx-auto px-4 md:px-6
- Form containers: max-w-md mx-auto
- Dashboard: max-w-full with appropriate padding
- Cards: Consistent w-full with max-width constraints

---

## Component Library

### Navigation
- Fixed top navigation bar with hotel logo/name (left), nav links (center), login/signup or user menu (right)
- Height: h-16 with px-6 horizontal padding
- Responsive: Hamburger menu on mobile (md:hidden)
- Active state: Underline or subtle border-bottom on current page

### Home Page
**Hero Section**:
- Full-width hero image showcasing elegant restaurant/hotel dining area (1920x800px)
- Overlay gradient for text readability
- Centered content: Large heading + subheading + primary CTA button
- Height: min-h-[500px] md:min-h-[600px]

**Features Section** (below hero):
- 3-column grid (grid-cols-1 md:grid-cols-3, gap-8)
- Feature cards with icon, title, description
- Icons: Use Heroicons (CDN) - outline style
- Card style: Subtle border, p-6 padding, rounded-lg

**How It Works** (3-step process):
- Horizontal timeline or numbered cards
- Step number in circle, title, brief description
- Connected with subtle line or spacing

**CTA Section**:
- Prominent "Book Your Table" button
- Centered, py-20 section

### Authentication Pages (Login/Signup)

**Layout**:
- Centered card on page: max-w-md mx-auto, mt-20
- Card: Border, rounded-lg, p-8, shadow-sm
- Logo/heading at top, form fields, submit button, alternate action link

**Form Fields**:
- Full-width inputs with labels above
- Input height: h-12, px-4 padding, rounded-md border
- Focus state: Ring outline, no color specified
- Error messages: text-sm below field, role="alert"

**Buttons**:
- Primary: w-full, h-12, rounded-md, font-semibold
- Secondary/Link: Underline on hover, font-medium

**Admin Login**: 
- Visually distinct with admin badge/icon in header
- Same form pattern but clearly labeled "Admin Portal"

### Table Booking Page

**Date/Time Selector**:
- 2-column grid on desktop (date picker left, time slots right)
- Date picker: Calendar component or native input with clear formatting
- Time slots: Grid of selectable time buttons (grid-cols-3 md:grid-cols-4)

**Table Selection**:
- Visual table map or dropdown selector
- Table cards showing number, capacity, availability
- Grid layout: grid-cols-2 md:grid-cols-3 lg:grid-cols-4

**Guest Count**:
- Number input or increment/decrement buttons
- Clear min/max indicators

**Booking Summary**:
- Sticky sidebar on desktop (lg:sticky lg:top-20)
- Card with selected details: date, time, table, guests
- Total section if applicable
- Confirm booking button (large, prominent)

**Form Flow**:
- Single page with clear sections, or multi-step with progress indicator
- Progress: Stepped dots/lines at top showing: Select Date → Choose Table → Confirm

### Admin Dashboard

**Layout**:
- Sidebar navigation (left, w-64) with dashboard sections
- Main content area (flex-1) with header and data tables
- Mobile: Collapsible sidebar

**Dashboard Header**:
- Page title + filter controls (date range, status)
- Action buttons aligned right (Export, Add New, etc.)
- Spacing: pb-6 border-bottom

**Data Tables**:
- Full-width responsive tables
- Header row: font-semibold, border-bottom-2
- Row hover state for interactivity
- Cell padding: px-4 py-3
- Action column (right): Icon buttons for view/edit/delete
- Mobile: Card view instead of table (stack data vertically)

**Statistics Cards** (dashboard overview):
- 4-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Card: Icon + label + large number
- Spacing: gap-6, mb-8

**Booking Details Modal/Panel**:
- Slide-out panel or centered modal
- Organized data: User info, booking details, actions
- Clear close/cancel action

---

## Icons

**Library**: Heroicons (CDN, outline style)
- Navigation: menu, user, calendar, table
- Features: check-circle, clock, shield-check
- Forms: envelope, lock, user, phone
- Actions: pencil, trash, eye, x-mark
- Admin: chart-bar, users, clipboard-list

---

## Images

**Hero Image**: 
- Large hero image (1920x800px minimum)
- High-quality photo of elegant restaurant interior or hotel dining area
- Warm, inviting ambiance with tables, lighting
- Placement: Top of home page as hero section

**Feature Section** (optional):
- Small accent images (400x300px) for secondary sections
- Table settings, restaurant atmosphere, satisfied diners
- Use sparingly to maintain professional focus

---

## Animations

**Minimal Approach**:
- Button hover: Subtle scale or opacity change
- Card hover: Lift effect (shadow increase)
- Page transitions: Fade in content (300ms)
- Form validation: Shake on error, checkmark on success
- NO scroll-triggered animations, parallax, or heavy effects

---

## Forms & Validation

- Inline validation: Show errors on blur, clear on correct input
- Required field indicators: Asterisk (*) next to label
- Success states: Checkmark icon, brief success message
- Loading states: Spinner on button during submission, disable form
- Error summary: Alert box at top of form listing all errors

---

## Responsive Breakpoints

- Mobile-first approach
- Key breakpoints: md (768px), lg (1024px)
- Navigation: Hamburger menu below md
- Forms: Single column on mobile, optimized spacing
- Tables: Transform to card layout on mobile
- Hero: Reduce height and font sizes on mobile

This design creates a professional, trustworthy booking experience that prioritizes clarity and efficient task completion while maintaining the warm hospitality aesthetic expected in the restaurant/hotel industry.