# KapeKONEK UI Component Reference Guide

## Overview
This guide provides a detailed breakdown of all UI screens in the KapeKONEK prototype, their key elements, functional purposes, and connections to the broader system model.

---

## Screen 1: LOGIN SCREEN

### Purpose
- Multi-role authentication gateway
- User role identification and routing
- Platform education for new users

### Screen States

#### State 1A: Role Selection
User chooses their stakeholder type before authentication.

**Elements:**

| Element | Label | Function | System Link |
|---------|-------|----------|------------|
| **Logo & Title** | KapeKONEK | Platform branding | Identity |
| **Subtitle** | Coffee Market Linkage & Advisory Hub | Value proposition | Platform description |
| **Role Cards (3)** | Buyer, Farmer, Manager | User type selection | Stakeholder identification |
| **Role Icons** | Users (Buyer), Leaf (Farmer), Coffee (Manager) | Visual distinction | Quick recognition |
| **System Model Box** | Educational content about 3 stakeholder groups | User education | System onboarding |

**Role Card Details:**

```
BUYER Card:
├─ Icon: Users (indicating commerce)
├─ Title: "Buyer"
├─ Subtitle: "Coffee importer or retailer"
├─ Color: Blue gradient (trust, commerce)
├─ System Link: Primary user for this prototype

FARMER Card:
├─ Icon: Leaf (growth, agriculture)
├─ Title: "Farmer"
├─ Subtitle: "Coffee producer"
├─ Color: Green gradient (agriculture, nature)
├─ System Link: Data source for coffee listings

MANAGER Card:
├─ Icon: Coffee (product)
├─ Title: "Group Manager"
├─ Subtitle: "Cooperative or association leader"
├─ Color: Amber gradient (aggregation, leadership)
├─ System Link: Bridge between farmers and buyers
```

#### State 1B: Login Form
After role selection, user enters credentials.

**Elements:**

| Element | Function | Validation |
|---------|----------|-----------|
| **Email Input** | User identification | Required, email format |
| **Password Input** | Authentication credential | Required, minimum 6 chars |
| **Sign In Button** | Form submission | Enables when both fields filled |
| **Change Role Link** | Return to role selection | Navigation back |
| **Sign Up Link** | New user registration | External flow |

### System Model Integration

```
Login Screen → User Role Selection
       ↓
       ├─ Buyer Selection → Dashboard (Primary UX)
       ├─ Farmer Selection → Farmer Portal (Farm data entry)
       └─ Manager Selection → Group Management Portal (Aggregation)
```

The login screen ensures that each stakeholder group accesses appropriate features based on their role in the coffee supply chain.

---

## Screen 2: BUYER DASHBOARD

### Purpose
- Central command center for buyer activities
- Key metrics visualization
- Quick access to market opportunities
- Transaction tracking

### Layout Structure

```
┌─────────────────────────────────────────────────────┐
│              HEADER SECTION                         │
│  Logo | Business Name | User Email | Logout        │
└─────────────────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────────────────┐
│          TAB NAVIGATION SECTION                     │
│  [Overview] [Market Linkage] [Order History]       │
└─────────────────────────────────────────────────────┘
       ↓
┌─────────────────────────────────────────────────────┐
│         CONTENT AREA (Dynamic)                      │
│                                                     │
│  [Active Tab Content]                              │
│                                                     │
└─────────────────────────────────────────────────────┘
```

### Tab 1: Overview

**Key Metrics Cards (3 Column Grid)**

```
┌──────────────────┬──────────────────┬──────────────────┐
│  SUPPLIERS       │  TOTAL ORDERS    │  AVG PRICE/KG    │
│       8          │       24         │     ₱450         │
│   [Users Icon]   │ [Cart Icon]      │  [Trend Icon]    │
└──────────────────┴──────────────────┴──────────────────┘
```

| Metric | Meaning | System Link | Value |
|--------|---------|-------------|-------|
| **Active Suppliers** | Number of farmer groups providing inventory | Supply Chain Diversity | 8 |
| **Total Orders** | Cumulative purchases lifetime | Transaction Volume | 24 |
| **Average Price/kg** | Mean cost across recent purchases | Market Price Discovery | ₱450 |

**Alert Box Component**

```
┌─────────────────────────────────────────────────┐
│  ℹ️  NEW LISTINGS AVAILABLE                      │
│  5 new coffee listings from verified farmers    │
│  added this week. Check Market Linkage to browse │
└─────────────────────────────────────────────────┘
```

- **Color**: Blue background (informational)
- **Icon**: Alert Circle (attention getter)
- **Action**: Provides context for next action
- **System Link**: Pushes user toward Market Linkage feature

**Recent Orders Section**

```
RECENT ORDERS (Last 3 Transactions)
├─ Order Card 1
│  ├─ Supplier: Benguet Coffee Coop
│  ├─ Status: Delivered ✓ (Green badge)
│  ├─ Date: 2024-03-10
│  ├─ Quantity: 500 kg
│  └─ [Expandable for details]
│
├─ Order Card 2
│  ├─ Supplier: Cordillera Farmers Union
│  ├─ Status: In Transit (Blue badge)
│  ├─ Date: 2024-03-08
│  ├─ Quantity: 750 kg
│  └─ [Expandable for details]
│
└─ Order Card 3
   ├─ Supplier: Bukidnon Coffee Growers
   ├─ Status: Processing (Yellow badge)
   ├─ Date: 2024-03-05
   ├─ Quantity: 300 kg
   └─ [Expandable for details]
```

**Call-to-Action Section**

```
┌──────────────────────────────────────────────┐
│  EXPLORE AVAILABLE COFFEE LISTINGS           │
│  Browse verified coffee suppliers and        │
│  compare prices, varieties, and quality      │
│                                              │
│         [VIEW MARKET LINKAGE]               │
└──────────────────────────────────────────────┘
```

- **Design**: Gradient background (primary color)
- **Purpose**: Drive user engagement with market
- **System Link**: Navigation to coffee catalog

### Tab 2: Market Linkage
*See Screen 3 for detailed breakdown*

### Tab 3: Order History

Similar to Recent Orders but with full transaction history and filtering.

**Features:**
- Sortable by date, status, supplier
- Expandable order details
- Receipt/invoice download
- Reorder functionality

---

## Screen 3: MARKET LINKAGE HUB

### Purpose
- Coffee product discovery
- Multi-criteria filtering
- Supplier comparison
- Order initiation

### Layout: Two-Column Design

```
┌─────────────────────────────────────┐
│  HEADER: Search Bar                 │
│  "Browse Verified Suppliers"        │
└─────────────────────────────────────┘
        ↓
┌──────────────────┬─────────────────┐
│   FILTER PANEL   │  LISTINGS GRID  │
│   (Left Sidebar) │  (Main Content) │
│                  │                 │
│  • Variety       │  [Card] [Card]  │
│  • Cert.         │  [Card] [Card]  │
│  • Price Range   │  [Card] [Card]  │
│                  │  [Card] [Card]  │
└──────────────────┴─────────────────┘
```

### Filter Sidebar

**1. Search Bar (Top)**
```
INPUT: "Search by farm name, supplier, variety, or origin..."
TRIGGERS: Real-time filtering across all attributes
```

**2. Variety Filter**
```
AVAILABLE VARIETIES:
☐ Arabica - Typica
☐ Arabica - Bourbon (Selected)
☐ Robusta
☐ Arabica - Caturra
☐ Arabica - Catimor
☐ Arabica - Ethiopian Heirloom

SYSTEM LINK: Buyer preference selection
              → Enables supply chain matching
```

**3. Certification Filter**
```
CERTIFICATIONS:
☐ Fair Trade (Selected)
☐ Organic (Selected)
☐ Rainforest Alliance
☐ Specialty Coffee

SYSTEM LINK: Quality assurance validation
             → Ensures buyer compliance requirements
             → Farmer/Manager proof of standards
```

**4. Price Range Slider**
```
RANGE: ₱300 ─────●───── ₱600 /kg

SYSTEM LINK: Price discovery mechanism
             → Transparent market pricing
             → Budget constraint filtering
```

**5. Reset Button**
```
ACTION: Clear all active filters
VISIBILITY: Only shown when filters applied
```

### Listing Cards Grid

**Card Layout (2 columns on tablet, 1 on mobile)**

```
┌─────────────────────────────────────┐
│  [COFFEE IMAGE - Gradient]          │ ← Visual preview
├─────────────────────────────────────┤
│  Farm Name                          │ ← Supplier identity
│  Supplied by: [Group Name]          │
│                                     │
│  [Arabica-Typica] [Grade A1]       │ ← Product specs
│                                     │
│  📍 Origin Location                 │ ← Geographic info
│  Altitude: 1,500-1,800m             │
│                                     │
│  ⭐ 4.8/5 (127 reviews)            │ ← Trust metrics
│                                     │
│  ┌──────────────┬──────────────┐   │
│  │AVAILABLE     │PRICE         │   │ ← Stock & pricing
│  │2500 kg       │₱480/kg       │   │
│  └──────────────┴──────────────┘   │
│                                     │
│  [✓Fair Trade ✓Organic]            │ ← Certifications
│                                     │
│  [VIEW DETAILS]                    │ ← CTA
└─────────────────────────────────────┘
```

**Card Data Elements:**

| Element | Data Example | System Purpose |
|---------|--------------|-----------------|
| Farm Name | "Monte Rosa Farm" | Supplier identity |
| Supplier | "Benguet Highland Coffee Coop" | Group/manager identification |
| Variety | "Arabica - Typica" | Coffee type specification |
| Grade | "Grade A1" | Quality assurance level |
| Origin | "Benguet, Cordillera" | Geographical traceability |
| Altitude | "1,500-1,800 masl" | Quality correlator |
| Rating | 4.8/5 | Historical performance |
| Reviews | 127 | Sample size/credibility |
| Available | 2500 kg | Inventory status |
| Price | ₱480/kg | Market pricing |
| Certifications | Fair Trade, Organic | Compliance validation |

### Grid Behaviors

- **Responsive**: 2 columns (desktop) → 1 column (mobile)
- **Sorting**: By relevance, price (low-high), rating
- **Pagination**: Load more or infinite scroll
- **Empty State**: Message when no results match filters

---

## Screen 4: DETAILED COFFEE LISTING

### Purpose
- Comprehensive product information
- Buyer decision support
- Direct supplier contact
- Quote request initiation

### Layout: 3-Column Grid

```
┌────────────────┬──────────────────────────────────┐
│   LEFT PANEL   │      CENTER/RIGHT PANEL         │
│   (Image + CTA)│      (Product Details)          │
│                │                                 │
│  Coffee Image  │  ┌─────────────────────────────┤
│  [Gradient]    │  │ Farm Name                   │
│                │  │ Supplied by: [Group]        │
│  ┌──────────┐  │  │                             │
│  │ Request  │  │  │ ⭐ 4.9 / 5 (89 reviews)     │
│  │ Quote    │  │  │                             │
│  └──────────┘  │  │ SPECIFICATION GRID:         │
│                │  │ [Variety] [Grade]           │
│  ┌──────────┐  │  │ [Process] [Moisture]        │
│  │ Contact  │  │  │                             │
│  │ Supplier │  │  │ ORIGIN HIGHLIGHT:           │
│  └──────────┘  │  │ 📍 Full location            │
│                │  │ Elevation: 1,600-1,900m     │
│                │  │                             │
│                │  │ PRICING CARD:               │
│                │  │ ₱520/kg | 1,800 kg | Date  │
│                │  │                             │
│                │  │ CERTIFICATIONS:             │
│                │  │ ✓ Organic  ✓ Fair Trade    │
│                │  └─────────────────────────────┤
└────────────────┴──────────────────────────────────┘
```

### Key Information Sections

**1. Product Header**
- Farm Name (large, bold)
- Supplier/Manager Group
- Edit origin link (back to list)

**2. Trust Indicators**
- Star rating (out of 5)
- Review count
- Review excerpt (optional)

**3. Specification Cards (2x2 Grid)**
- Variety: Arabica - Bourbon
- Quality Grade: Grade A+
- Processing Method: Natural
- Moisture Content: 10.8%

**4. Origin Highlight Box**
- Location with map icon
- Elevation/altitude range
- Climate/terroir notes (optional)

**5. Pricing Information Card**
- Price per kg (prominent)
- Available quantity
- Harvest/packaging date
- Minimum order quantity (if applicable)

**6. Certification Badges**
```
✓ Organic
✓ Fair Trade
✓ Specialty Coffee
```

Each badge indicates verified compliance with standard.

**7. Call-to-Action Buttons**

```
[REQUEST QUOTE] - Primary action
├─ Initiates quote request workflow
├─ Buyer specifies quantity
├─ Opens negotiation channel
└─ System Link: Order initiation

[CONTACT SUPPLIER] - Secondary action
├─ Direct messaging to farmer/manager
├─ Information requests
├─ Quality questions
└─ System Link: Direct communication
```

### Information Architecture

```
COFFEE PRODUCT
├─ Identity
│  ├─ Farm Name
│  ├─ Supplier/Manager
│  └─ Unique ID
│
├─ Quality Metrics
│  ├─ Grade (A1, A+, etc.)
│  ├─ Certifications
│  ├─ Rating & Reviews
│  └─ Processing method
│
├─ Specifications
│  ├─ Variety
│  ├─ Moisture content
│  ├─ Altitude
│  └─ Harvest date
│
├─ Geographic Data
│  ├─ Origin region
│  ├─ Country/Province
│  └─ Specific coordinates
│
├─ Commercial Data
│  ├─ Price/kg
│  ├─ Available quantity
│  ├─ Minimum order
│  └─ Payment terms
│
└─ Supplier Data
   ├─ Group name
   ├─ Contact info
   ├─ Performance rating
   └─ Certification status
```

---

## Component Interaction Flow

### User Journey: Buyer Product Discovery

```
1. ENTRY POINT
   └─ Dashboard Overview tab
      └─ "View Market Linkage" button
      
2. MARKET LINKAGE HUB
   ├─ Search coffee: [Variety / Origin]
   ├─ Filter results: [Certification / Price]
   └─ Browse listing cards
   
3. LISTING CARD
   ├─ Review quick specs
   └─ Click "View Details"
   
4. DETAILED PAGE
   ├─ Review comprehensive info
   ├─ Check certifications & origin
   ├─ Compare price to others
   └─ Make decision:
       ├─ [REQUEST QUOTE] → Order flow
       └─ [CONTACT] → Information flow
       
5. POST-ORDER
   ├─ Return to Dashboard
   └─ View in Order History
```

---

## Data Validation & Error Handling

### Login Screen
```
Email Field Validation:
✓ Required
✓ Valid email format (name@domain.com)
✗ Show: "Please enter a valid email address"

Password Field:
✓ Required
✓ Minimum 6 characters
✗ Show: "Password must be at least 6 characters"

Both Fields:
✓ Not empty
✗ Disable "Sign In" button
```

### Market Linkage
```
Search Query:
✓ Real-time filtering
✓ Case-insensitive matching
✓ Multiple field search (name, origin, variety)
✗ Show: "No results match your filters"

Filter Combinations:
✓ Valid combinations (no contradictions)
✗ Show: "Try adjusting your search criteria"
```

---

## Responsive Behavior

### Breakpoints

```
Mobile (< 768px):
├─ Single column layout
├─ Filters collapse to modal/drawer
├─ Cards stack vertically
├─ Simplified navigation
└─ Touch-friendly button sizes

Tablet (768px - 1024px):
├─ 2-column grid (cards)
├─ Sidebar filters visible
├─ Optimized spacing
└─ Medium button sizes

Desktop (> 1024px):
├─ 2-3 column grid
├─ Full sidebar filters
├─ Spacious layout
└─ Large interaction targets
```

---

## Color & Typography System

### Color Palette

| Color | Usage | RGB Value |
|-------|-------|-----------|
| Primary (Green-Brown) | Headers, buttons, primary actions | #57945B |
| Secondary (Amber) | Pricing, accents | #B08A38 |
| Success (Green) | Status badges, certifications | #10B981 |
| Warning (Yellow) | Processing status | #F59E0B |
| Danger (Red) | Delivered status confirmation | #EF4444 |
| Neutral (Gray) | Text, borders, disabled states | #6B7280 |

### Typography

```
Headlines: Bold, sans-serif (18px - 32px)
Body Text: Regular, sans-serif (14px - 16px)
Labels: Medium, sans-serif (12px - 14px)
Quotes/Prices: Bold, monospace (16px - 24px)
```

---

## Accessibility Considerations

- ✅ ARIA labels for icon-only buttons
- ✅ Keyboard navigation support
- ✅ High contrast text (4.5:1 ratio minimum)
- ✅ Form labels associated with inputs
- ✅ Alt text for images
- ✅ Screen reader friendly structure
- ✅ Color not sole indicator (icons/text redundancy)

---

## Performance Notes

- Images use gradient placeholders (no external asset loading)
- Lazy loading for listing cards (load on scroll)
- Optimized re-renders (React memoization)
- Filter debouncing (prevent rapid re-calculations)
- Local state management (minimal API calls in prototype)

---

*UI Component Guide v1.0 - KapeKONEK Platform*
