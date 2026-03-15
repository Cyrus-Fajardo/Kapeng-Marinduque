# KapeKONEK UI Visual Reference & Element Labeling

Complete visual guide with labeled diagrams showing key UI elements and their functions.

---

## SCREEN 1: LOGIN & ROLE SELECTION

```
╔════════════════════════════════════════════════════════════════════╗
║                       KapeKONEK PLATFORM                          │ ← BRAND HEADER
║                Coffee Market Linkage & Advisory Hub               │ ← TAGLINE
║              Connecting coffee farmers, traders, & buyers          │ ← DESCRIPTION
╚════════════════════════════════════════════════════════════════════╝

                        ┌─────────────────────────┐
                        │  SELECT YOUR ROLE       │ ← SECTION TITLE
                        │ Choose your role to     │ ← INSTRUCTION
                        │  access the platform    │
                        └─────────────────────────┘

        ┌──────────────────────────────────────────────────────┐
        │  ┌─────────────────┐  ┌─────────────────┐            │
        │  │      BUYER      │  │     FARMER      │  ┌─────────┤ ← ROLE OPTION CARDS
        │  │    [👥 ICON]    │  │   [🌿 ICON]     │  │ MANAGER │    (3 total)
        │  │ Coffee importer │  │ Coffee producer │  │[☕ ICON]│
        │  │    or retailer  │  │                 │  │Cooperative│
        │  └─────────────────┘  └─────────────────┘  │ leader  │
        │                                             └─────────┘
        │      ↓ Click to select role
        │    Expand to Login Form
        └──────────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────────┐
        │            SYSTEM MODEL INFORMATION                  │ ← EDUCATIONAL BOX
        │                                                      │
        │  KapeKONEK connects three main stakeholder groups:   │
        │                                                      │
        │  1️⃣ FARMERS                                          │
        │     Coffee producers who upload harvest details      │
        │     and quality information                          │
        │                                                      │
        │  2️⃣ GROUP MANAGERS                                   │
        │     Cooperative leaders who aggregate farmer data,   │
        │     manage logistics, and quality assurance          │
        │                                                      │
        │  3️⃣ BUYERS                                           │
        │     Coffee importers who browse market listings      │
        │     and establish direct connections                 │
        │                                                      │
        └──────────────────────────────────────────────────────┘

        ┌──────────────────────────────────────────────────────┐
        │        ROLE-SPECIFIC LOGIN FORM (After Selection)    │
        │                                                      │
        │  [BUYER Login Header]                 [← Change role]│
        │                                                      │
        │  Email Address                                       │
        │  [________________________]                          │
        │                                                      │
        │  Password                                            │
        │  [________________________]                          │
        │                                                      │
        │  [     SIGN IN BUTTON    ]                          │
        │                                                      │
        │  Don't have account? [Sign up here]                │
        │                                                      │
        └──────────────────────────────────────────────────────┘

        "Empowering coffee farmers and sustainable trade practices"
                        ↑ FOOTER TEXT
```

### Login Screen Element Labels & Functions

| Element | Label | Function | System Link |
|---------|-------|----------|------------|
| 1. Brand Logo & Text | "KapeKONEK" | Platform identification | Platform branding |
| 2. Tagline | "Coffee Market Linkage & Advisory Hub" | Value proposition | Platform description |
| 3. Buyer Card | "Buyer - Coffee importer or retailer" | Role selection for commerce users | Connects to dashboard |
| 4. Farmer Card | "Farmer - Coffee producer" | Role selection for supply side | Connects to farm portal |
| 5. Manager Card | "Group Manager - Cooperative leader" | Role selection for aggregators | Connects to management portal |
| 6. System Model Box | Educational content about 3 roles | User education on platform structure | Onboarding information |
| 7. Email Field | Input validation form | User identification | Authentication |
| 8. Password Field | Secure password entry | Access control | Security |
| 9. Sign In Button | Primary action button | Form submission | Authentication flow |
| 10. Footer Text | Platform mission statement | Brand values | Trust building |

---

## SCREEN 2: BUYER DASHBOARD

```
╔════════════════════════════════════════════════════════════════════╗
║ [K] KapeKONEK│Buyer Dashboard    Golden Star Coffee... [Logout]  ║ ← HEADER BAR
╚════════════════════════════════════════════════════════════════════╝

   [Overview] [Market Linkage] [Order History]  ← TAB NAVIGATION
   ══════════════

┌─────────────────────────────────────────────────────────────────┐
│                    DASHBOARD OVERVIEW                           │
└─────────────────────────────────────────────────────────────────┘

    ┌──────────────────┬──────────────────┬──────────────────┐
    │ ACTIVE SUPPLIERS │ TOTAL ORDERS     │ AVG PRICE/KG     │ ← METRIC CARDS
    │ ┌──────────────┐ │ ┌──────────────┐ │ ┌──────────────┐ │    (KPI Section)
    │ │   8          │ │ │   24         │ │ │   ₱450       │ │
    │ │  [👥 ICON]   │ │ │ [🛒 ICON]    │ │ │ [📈 ICON]    │ │
    │ └──────────────┘ │ └──────────────┘ │ └──────────────┘ │
    └──────────────────┴──────────────────┴──────────────────┘
         ↑ Shows buyer's        ↑ Transaction    ↑ Market price
           supplier network        volume         data

┌──────────────────────────────────────────────────────────────────┐
│ ℹ️ NEW LISTINGS AVAILABLE                                        │ ← ALERT BOX
│ 5 new coffee listings from verified farmers added this week.    │    (Notification)
│ Check Market Linkage to browse.                                 │
└──────────────────────────────────────────────────────────────────┘

    ┌───────────────────────────────────────────────────────────┐
    │               RECENT ORDERS                               │
    │                                                           │
    │  ORDER CARD 1                      ORDER CARD 2           │ ← TRANSACTION CARDS
    │  ┌────────────────────────┐  ┌────────────────────────┐   │    (Order History)
    │  │ Benguet Coffee Coop    │  │Cordillera Farmers Union│   │
    │  │ Status: ✓ Delivered   │  │ Status: ⟳ In Transit   │   │ ← STATUS BADGES
    │  │ Date: 2024-03-10      │  │ Date: 2024-03-08       │   │    (Color-coded)
    │  │ Qty: 500 kg           │  │ Qty: 750 kg            │   │
    │  └────────────────────────┘  └────────────────────────┘   │
    │                                                           │
    │  ORDER CARD 3                                             │
    │  ┌────────────────────────┐                               │
    │  │ Bukidnon Coffee Growers│                               │
    │  │ Status: ⏳ Processing  │                               │
    │  │ Date: 2024-03-05      │                               │
    │  │ Qty: 300 kg           │                               │
    │  └────────────────────────┘                               │
    │                                                           │
    │                    [View All →]                          │
    └───────────────────────────────────────────────────────────┘

┌──────────────────────────────────────────────────────────────────┐
│        EXPLORE AVAILABLE COFFEE LISTINGS                         │ ← CTA SECTION
│ Browse verified coffee suppliers and compare prices,            │    (Call-to-action)
│ varieties, and quality metrics                                  │
│                                                                  │
│              [    VIEW MARKET LINKAGE BUTTON    ]              │ ← PRIMARY CTA
└──────────────────────────────────────────────────────────────────┘
```

### Dashboard Element Labels & Functions

| Element | Label | Function | System Link |
|---------|-------|----------|------------|
| 1. Header Logo | KapeKONEK | Platform navigation | Home |
| 2. User Name Display | "Golden Star Coffee..." | Session identification | Account info |
| 3. Logout Button | [Logout] | Session termination | Security |
| 4. Tab Navigation | Overview / Market / Orders | Section switching | Interface navigation |
| 5. Active Suppliers Card | "8" suppliers | Supplier network metric | Supply chain |
| 6. Total Orders Card | "24" orders | Transaction volume | Procurement history |
| 7. Avg Price Card | "₱450/kg" | Market pricing insight | Price discovery |
| 8. Notification Alert | New listings message | Contextual information | Market updates |
| 9. Order Cards | Supplier / Status / Date / Qty | Transaction details | Order status |
| 10. Status Badges | Delivered / In Transit / Processing | Fulfillment state | Logistics tracking |
| 11. CTA Section | Explore listings prompt | Engagement drive | Market access |
| 12. Market Linkage Button | [VIEW MARKET LINKAGE] | Navigation to inventory | Coffee browsing |

---

## SCREEN 3: MARKET LINKAGE HUB

```
╔════════════════════════════════════════════════════════════════════╗
║  Market Linkage Hub                                               ║ ← PAGE TITLE
║  Browse verified coffee suppliers and quality offerings           ║ ← SUBTITLE
║  [🔍 Search by farm, supplier, variety, origin...]              ║ ← SEARCH BAR
╚════════════════════════════════════════════════════════════════════╝

┌─────────────────────────────────────┬───────────────────────────┐
│          FILTER SIDEBAR             │    LISTING GRID           │
├─────────────────────────────────────┼───────────────────────────┤
│                                     │                           │
│  🔽 FILTERS                         │ Showing 6 of 6 listings   │
│                                     │                           │
│  VARIETY                            │ ┌───────────────────────┐ │
│  [✓] Arabica-Typica                 │ │   COFFEE CARD 1       │ │
│  [ ] Arabica-Bourbon                │ │                       │ │
│  [ ] Robusta                        │ │ ┌─────────────────┐   │ │ ← COFFEE CARD
│  [ ] Arabica-Caturra                │ │ │ Coffee Image    │   │ │    (Product Preview)
│  [ ] Arabica-Catimor                │ │ └─────────────────┘   │ │
│  [ ] Ethiopian Heirloom             │ │                       │ │
│                                     │ │ Monte Rosa Farm       │ │ ← FARM NAME
│  CERTIFICATION                      │ │ Benguet Highland Coop │ │ ← SUPPLIER
│  [✓] Fair Trade                     │ │                       │ │
│  [✓] Organic                        │ │ [Arabica] [Grade A1]  │ │ ← SPEC TAGS
│  [ ] Rainforest Alliance            │ │                       │ │
│  [ ] Specialty Coffee               │ │ 📍 Benguet Cordillera │ │ ← LOCATION
│                                     │ │ Alt: 1,500-1,800m     │ │ ← ALTITUDE
│  PRICE RANGE (₱300-₱600)            │ │                       │ │
│  ├─────●──────────────┤             │ │ ⭐ 4.8/5 (127)        │ │ ← RATING
│  ├────────────────●───┤             │ │                       │ │
│                                     │ │ ┌──────────┬──────────┐│ │
│  [RESET FILTERS]                    │ │ │AVAILABLE │ PRICE   ││ │ ← KEY SPECS
│                                     │ │ │2500 kg   │₱480/kg  ││ │
│                                     │ │ └──────────┴──────────┘│ │
│                                     │ │                       │ │
│                                     │ │ ✓Fair Trade ✓Organic  │ │ ← CERTIFICATIONS
│                                     │ │                       │ │
│                                     │ │ [VIEW DETAILS]        │ │ ← CTA BUTTON
│                                     │ └───────────────────────┘ │
│                                     │                           │
│                                     │ ┌───────────────────────┐ │
│                                     │ │   COFFEE CARD 2       │ │
│                                     │ │      ...similar...    │ │
│                                     │ └───────────────────────┘ │
│                                     │                           │
│                                     │ [More cards in grid...]   │
│                                     │                           │
└─────────────────────────────────────┴───────────────────────────┘

LEGEND FOR FILTER SYSTEM:
└─ VARIETY FILTER: Select coffee types (Arabica variants, Robusta)
└─ CERTIFICATION FILTER: Quality/sustainability standards
└─ PRICE RANGE SLIDER: Budget constraint filtering
└─ RESET BUTTON: Clear all active filters
```

### Market Linkage Element Labels & Functions

| Element | Label | Function | System Link |
|---------|-------|----------|------------|
| 1. Page Title | Market Linkage Hub | Section identification | Coffee discovery |
| 2. Search Bar | Search by farm/variety/origin | Full-text search | Content discovery |
| 3. Variety Filter | 6 coffee type options | Product type filtering | Buyer preferences |
| 4. Certification Filter | 4 standard options | Quality filtering | Trust validation |
| 5. Price Range Slider | ₱300-₱600/kg range | Budget filtering | Price discovery |
| 6. Reset Button | [RESET FILTERS] | Clear filters | UI refresh |
| 7. Result Count | "Showing X of Y listings" | Transparency | Filter feedback |
| 8. Coffee Image | Gradient placeholder | Visual preview | Product recognition |
| 9. Farm Name | e.g., "Monte Rosa Farm" | Supplier identification | Farmer connection |
| 10. Supplier Name | e.g., "Benguet Highland Coop" | Group identification | Manager connection |
| 11. Spec Tags | [Variety] [Grade] | Product specs | Quick review |
| 12. Location Info | Origin + Altitude | Geographic data | Traceability |
| 13. Rating & Reviews | 4.8/5 (127) | Trust metrics | Community validation |
| 14. Availability Box | "2500 kg" | Stock status | Purchase feasibility |
| 15. Price Box | "₱480/kg" | Pricing info | Cost calculation |
| 16. Certification Badges | Fair Trade, Organic, etc. | Quality assurance | Compliance proof |
| 17. View Details Button | [VIEW DETAILS] | Card expansion | Detailed view |

---

## SCREEN 4: DETAILED COFFEE LISTING

```
[← Back to Listings]

┌─────────────────────────┬──────────────────────────────────────┐
│                         │                                      │
│  COFFEE IMAGE           │  Farm Name (Large, Bold)            │ ← PRODUCT TITLE
│  [Gradient Visual]      │  Supplied by: [Group Name]          │ ← SUPPLIER INFO
│                         │                                      │
│  ┌───────────────────┐  │  ⭐ 4.9/5 (89 reviews)             │ ← RATING/REVIEWS
│  │  REQUEST QUOTE    │  │                                      │
│  │    BUTTON         │  │  SPECIFICATIONS GRID:               │
│  │                   │  │  ┌──────────────┬──────────────┐    │
│  │ [PRIMARY CTA]     │  │  │ VARIETY      │ GRADE        │    │ ← SPEC CARDS
│  └───────────────────┘  │  │ Arabica-Bourn│ Grade A+     │    │
│                         │  └──────────────┴──────────────┘    │
│  ┌───────────────────┐  │  ┌──────────────┬──────────────┐    │
│  │  CONTACT SUPPLIER │  │  │ PROCESSING   │ MOISTURE     │    │
│  │    BUTTON         │  │  │ Natural      │ 10.8%        │    │
│  │                   │  │  └──────────────┴──────────────┘    │
│  │ [SECONDARY CTA]   │  │                                      │
│  └───────────────────┘  │  ORIGIN HIGHLIGHT:                 │ ← LOCATION BOX
│                         │  📍 Ifugao, Cordillera              │
│                         │  Elevation: 1,600-1,900 masl        │
│                         │                                      │
│                         │  PRICING CARD:                      │ ← PRICING BOX
│                         │  ┌──────────────────────────────┐   │
│                         │  │ Price: ₱520/kg (Prominent)   │   │
│                         │  │ Available: 1,800 kg          │   │
│                         │  │ Harvest: Dec 20, 2023        │   │
│                         │  └──────────────────────────────┘   │
│                         │                                      │
│                         │  CERTIFICATIONS:                    │ ← CERT BADGES
│                         │  ✓ Organic   ✓ Fair Trade          │
│                         │  ✓ Specialty Coffee                │
│                         │                                      │
└─────────────────────────┴──────────────────────────────────────┘
```

### Detailed Listing Element Labels & Functions

| Element | Label | Function | System Link |
|---------|-------|----------|------------|
| 1. Back Link | [← Back to Listings] | Navigation | Listing return |
| 2. Coffee Image | Gradient visual | Product preview | Visual branding |
| 3. Farm Name | Large, bold text | Primary identification | Farmer identity |
| 4. Supplier | "Supplied by: [Group]" | Group context | Manager connection |
| 5. Rating | 4.9/5 stars | Quality metric | Trust indicator |
| 6. Review Count | (89 reviews) | Sample size | Credibility |
| 7. Variety Spec | "Arabica - Bourbon" | Coffee type | Product detail |
| 8. Grade Spec | "Grade A+" | Quality standard | Quality assurance |
| 9. Processing Spec | "Natural" | Flavor profile | Production method |
| 10. Moisture Spec | "10.8%" | Quality spec | Technical detail |
| 11. Request Quote CTA | Primary button | Ordering start | Purchase initiation |
| 12. Contact Supplier CTA | Secondary button | Communication | Direct contact |
| 13. Origin Box | Location + Altitude | Traceability | Geographic data |
| 14. Price Display | "₱520/kg" large | Pricing info | Cost detail |
| 15. Availability | "1,800 kg" | Stock status | Purchase feasibility |
| 16. Harvest Date | "Dec 20, 2023" | Freshness | Product age |
| 17. Cert Badges | Fair Trade, Organic, etc. | Compliance proof | Quality assurance |

---

## INFORMATION ARCHITECTURE HIERARCHY

```
KAPEKONEK PLATFORM
│
├─ Login / Authentication
│  ├─ Role Selection (Buyer / Farmer / Manager)
│  └─ Login Form (Email / Password)
│
├─ Buyer Dashboard (Primary for this prototype)
│  ├─ Header Navigation
│  │  ├─ Logo & Branding
│  │  ├─ User Name Display
│  │  └─ Logout Function
│  │
│  ├─ Tab Navigation
│  │  ├─ Overview Tab ← DEFAULT
│  │  │  ├─ KPI Metrics Section
│  │  │  │  ├─ Active Suppliers Card
│  │  │  │  ├─ Total Orders Card
│  │  │  │  └─ Avg Price Card
│  │  │  │
│  │  │  ├─ Notification Alert Box
│  │  │  │
│  │  │  ├─ Recent Orders Section
│  │  │  │  ├─ Order Card 1
│  │  │  │  ├─ Order Card 2
│  │  │  │  └─ Order Card 3
│  │  │  │
│  │  │  └─ CTA Section
│  │  │     └─ "View Market Linkage" Button
│  │  │
│  │  ├─ Market Linkage Tab
│  │  │  ├─ Search Bar
│  │  │  ├─ Filter Sidebar
│  │  │  │  ├─ Variety Filter
│  │  │  │  ├─ Certification Filter
│  │  │  │  ├─ Price Range Slider
│  │  │  │  └─ Reset Button
│  │  │  │
│  │  │  └─ Listing Grid
│  │  │     ├─ Coffee Card 1
│  │  │     │  ├─ Farm Name
│  │  │     │  ├─ Supplier Name
│  │  │     │  ├─ Variety & Grade Tags
│  │  │     │  ├─ Location Info
│  │  │     │  ├─ Rating & Reviews
│  │  │     │  ├─ Availability
│  │  │     │  ├─ Price
│  │  │     │  ├─ Certification Badges
│  │  │     │  └─ "View Details" Button
│  │  │     │     └─ [Leads to Detail Page]
│  │  │     │
│  │  │     └─ [More Coffee Cards...]
│  │  │
│  │  └─ Detailed Coffee Page
│  │     ├─ Back Navigation
│  │     ├─ Coffee Image
│  │     ├─ Product Information
│  │     │  ├─ Farm Name & Supplier
│  │     │  ├─ Rating & Reviews
│  │     │  ├─ Specification Cards
│  │     │  │  ├─ Variety
│  │     │  │  ├─ Grade
│  │     │  │  ├─ Processing
│  │     │  │  └─ Moisture
│  │     │  │
│  │     │  ├─ Origin Highlight Box
│  │     │  │  ├─ Location
│  │     │  │  └─ Altitude
│  │     │  │
│  │     │  ├─ Pricing Information
│  │     │  │  ├─ Price per kg
│  │     │  │  ├─ Available Quantity
│  │     │  │  └─ Harvest Date
│  │     │  │
│  │     │  └─ Certification Badges
│  │     │
│  │     └─ Call-to-Action Buttons
│  │        ├─ Request Quote
│  │        └─ Contact Supplier
│  │
│  └─ Order History Tab
│     └─ Transaction List
│        ├─ Order Card (Full History)
│        └─ [Expandable Details]
│
└─ [Farmer & Manager Dashboards - Not shown in prototype]
```

---

## SCREEN FLOW DIAGRAM

```
┌─────────────────────┐
│   LANDING PAGE      │
│   (Login Screen)    │
└──────────┬──────────┘
           │
       Select Role
           │
    ┌──────┼──────────┐
    │      │          │
    ▼      ▼          ▼
 BUYER  FARMER    MANAGER
   │      │          │
   │      │          │
 Login Form (Role-Specific)
   │
   ▼
┌─────────────────────┐
│ BUYER DASHBOARD     │
│ (Overview Tab)      │
└──────────┬──────────┘
           │
    [View Market Linkage]
           │
           ▼
┌─────────────────────┐
│  MARKET LINKAGE     │
│  (Coffee Listings)  │
└──────────┬──────────┘
           │
    [View Details]
           │
           ▼
┌─────────────────────┐
│  DETAILED LISTING   │
│  (Product Page)     │
└──────────┬──────────┘
           │
    ┌──────┴──────┐
    │             │
[Request Quote]  [Contact]
    │             │
    │ (Messaging)
    ▼             ▼
Order Flow     Supplier Chat
```

---

## COFFEE CARD DATA MAPPING

### Each Coffee Listing Card Contains:

```
CARD ELEMENT          DATA SOURCE          DISPLAYED AS
─────────────────────────────────────────────────────────
Farm Name          ← supplier.farmName     → Bold heading
Supplier Name      ← manager.name          → Secondary text
Variety            ← coffee.variety        → Spec badge
Quality Grade      ← coffee.qualityGrade   → Spec badge
Origin Location    ← coffee.origin         → Text with icon
Altitude Range     ← coffee.altitude       → Secondary info
Star Rating        ← coffee.rating         → ⭐ visualization
Review Count       ← coffee.reviews        → Parenthetical text
Available kg       ← coffee.availableKg    → Box with value
Price per kg       ← coffee.pricePerKg     → Box with value
Certifications     ← coffee.certifications → Badge list (✓)
Image              ← coffee.variety        → Color gradient
Click Action       ← coffee.id             → Route to detail
```

---

## COLOR CODING SYSTEM

### Status Badges
```
Delivered    → Green background (#10B981)    = ✓ Complete
In Transit   → Blue background (#3B82F6)     = ⟳ In progress
Processing   → Amber background (#F59E0B)    = ⏳ Pending
Cancelled    → Red background (#EF4444)      = ✗ Failed
```

### Quality Indicators
```
Grade A+     → Premium quality  (Highest)
Grade A1     → Excellent        (High)
Grade A      → Good             (Standard)
```

### Certification Types
```
Fair Trade         → Green badge (ethical trading)
Organic            → Green badge (sustainable farming)
Rainforest        → Green badge (environmental)
Specialty Coffee   → Purple badge (premium quality)
```

---

## RESPONSIVE BREAKPOINTS

### Mobile View (<768px)
```
Single Column Layout:
┌──────────────────┐
│   FULL WIDTH     │
│   SEARCH BAR     │
└──────────────────┘
┌──────────────────┐
│ FILTERS COLLAPSE │
│ TO DRAWER/MODAL  │
└──────────────────┘
┌──────────────────┐
│  LISTING CARDS   │
│  (1 per row)     │
│  Stack vertically│
└──────────────────┘
```

### Tablet View (768-1024px)
```
Two Column Layout:
┌──────────┬─────────────────┐
│ FILTERS  │  COFFEE CARDS   │
│          │  (1-2 per row)  │
│ Sidebar  │                 │
└──────────┴─────────────────┘
```

### Desktop View (>1024px)
```
Three Column Layout:
┌──────────┬─────────────────────────┐
│ FILTERS  │  COFFEE CARDS (2x cols) │
│          │                         │
│ Sidebar  │                         │
│          │  (Multiple cards)       │
│          │                         │
└──────────┴─────────────────────────┘
```

---

## KEY INTERACTIONS

### Search Functionality
```
User Types in Search → Real-time Filter
                   ↓
              Queries against:
              • Farm Names
              • Supplier Names
              • Coffee Varieties
              • Origin Locations
                   ↓
              Cards Update Instantly
              (No page reload)
```

### Filter Chaining
```
Select Variety → Coffee cards filter
        ↓
  Add Certification → Further filtered
        ↓
  Set Price Range → Final results
        ↓
Display matching coffees (0-6 in prototype)
```

### Card Hover Effects
```
Normal State:
┌──────────────────┐
│ Coffee Card      │
│ (Standard shadow)│
└──────────────────┘
       ↓
Hover State:
┌──────────────────┐
│ Coffee Card      │
│ (Enhanced shadow)│ ← Shadow depth increases
│ (Subtle scale)   │ ← Card scales up slightly
└──────────────────┘
       ↓
Click: Route to detail page
```

---

*Visual Reference v1.0 - KapeKONEK UI Prototype*
