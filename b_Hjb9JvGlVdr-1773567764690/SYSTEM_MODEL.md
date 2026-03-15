# KapeKONEK System Model & UI Prototype Documentation

## Executive Summary

**KapeKONEK** is a Web-Based Market Linkage and Advisory Knowledge Hub for Coffee Stakeholders. It connects three primary stakeholder groups to facilitate transparent trade, quality assurance, and sustainable coffee commerce.

---

## System Model Overview

### Core Stakeholder Groups

#### 1. **Farmers** 🌱
- Individual coffee producers
- Upload harvest data and quality information
- List available coffee quantities
- Receive direct buyer inquiries
- Access market prices and trends

#### 2. **Group Managers/Administrators** 📋
- Cooperative or association leaders
- Aggregate farmer data
- Manage quality assurance and certification
- Handle logistics and transportation
- Coordinate between farmers and buyers
- Maintain group reputation and ratings

#### 3. **Buyers** 🛒 (Primary Users - Featured in Prototype)
- Coffee importers and retailers
- Browse verified supplier listings
- Compare prices, varieties, and quality metrics
- Place orders with direct suppliers
- Access quality certifications and ratings
- Track order history and delivery status

---

## System Architecture

```
┌─────────────────────────────────────────────────────────┐
│              KAPEKONEK PLATFORM                         │
├─────────────────────────────────────────────────────────┤
│                                                         │
│  ┌──────────────┐   ┌──────────────┐   ┌──────────────┐│
│  │  FARMERS     │   │  MANAGERS    │   │   BUYERS     ││
│  │              │   │              │   │              ││
│  │ • Upload     │   │ • Aggregate  │   │ • Browse     ││
│  │   harvest    │   │   farmer     │   │   listings   ││
│  │ • Manage     │   │ • Manage QA  │   │ • Compare    ││
│  │   quality    │   │ • Certify    │   │   prices     ││
│  │ • Receive    │   │ • Distribute │   │ • Place      ││
│  │   orders     │   │   supplies   │   │   orders     ││
│  └──────────────┘   └──────────────┘   └──────────────┘│
│         ↕                  ↕                    ↕       │
├─────────────────────────────────────────────────────────┤
│        MARKET LINKAGE & DATA EXCHANGE LAYER             │
│  ┌─────────────────────────────────────────────────┐   │
│  │  • Coffee Listings                              │   │
│  │  • Quality Certifications (Fair Trade, Organic) │   │
│  │  • Price Discovery & Negotiations               │   │
│  │  • Order Management                             │   │
│  │  • Rating & Review System                       │   │
│  │  • Analytics & Reporting                        │   │
│  └─────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│              DATABASE & BACKEND SERVICES                │
│  • User Management & Authentication                    │
│  • Coffee Inventory Management                         │
│  • Order Processing & Tracking                         │
│  • Quality Assurance Records                           │
│  • Certification & Compliance Data                     │
│  • Analytics & Reporting Engine                        │
└─────────────────────────────────────────────────────────┘
```

---

## UI Prototype Components

### 1. LOGIN SCREEN

**Purpose:** Role-based authentication and user identification

**Key Elements Labeled:**

```
┌─────────────────────────────────────────┐
│         KapeKONEK Header                │ ← Brand Logo & Name
│  Coffee Market Linkage & Advisory Hub   │ ← Platform Description
│                                         │
│         [Role Selection Cards]          │
│                                         │
│  ┌──────────┐ ┌──────────┐ ┌────────┐ │
│  │  BUYER   │ │ FARMER   │ │MANAGER │ │ ← Three User Role Options
│  │ [Users]  │ │ [Leaf]   │ │[Coffee]│ │   with icons & descriptions
│  └──────────┘ └──────────┘ └────────┘ │
│                                         │
│      System Model Information Box       │ ← Educational content
│  - Farmers: Upload & Share harvest    │   explaining stakeholder
│  - Managers: Aggregate & QA           │   relationships
│  - Buyers: Browse & Purchase          │
│                                         │
└─────────────────────────────────────────┘
```

**Linking to System Model:**
- Shows all three stakeholder groups
- Allows users to identify their role in the ecosystem
- Emphasizes the multi-stakeholder nature of the platform
- Educates users about the value each group provides

**System Flows:**
1. User selects role (Buyer, Farmer, Manager)
2. System redirects to role-specific login form
3. After authentication, user directed to appropriate dashboard

---

### 2. BUYER DASHBOARD

**Purpose:** Central hub for buyer activities and market overview

**Key Elements Labeled:**

```
┌──────────────────────────────────────────────────┐
│ HEADER: Logo | User Name | Logout Button        │ ← Navigation & Session mgmt
├──────────────────────────────────────────────────┤
│                                                  │
│ TAB NAVIGATION:                                  │ ← Multi-section interface
│ [Overview] [Market Linkage] [Order History]    │
│                                                  │
│ ┌─ DASHBOARD OVERVIEW ─────────────────────┐   │
│ │                                           │   │
│ │ Metric Cards:                             │   │ ← Key Performance Indicators
│ │  [Active Suppliers: 8] [Total Orders: 24]│   │   for quick insights
│ │  [Avg Price/kg: ₱450]                     │   │
│ │                                           │   │
│ │ Alert Box:                                │   │ ← Contextual notifications
│ │  "5 new listings from verified farmers"  │   │   (promotions, updates)
│ │                                           │   │
│ │ RECENT ORDERS SECTION:                    │   │ ← Transaction history
│ │  [Order Card with Status]                │   │   with status indicators
│ │  [Order Card with Status]                │   │   (Delivered/In Transit)
│ │  [Order Card with Status]                │   │
│ │                                           │   │
│ │ Call-to-Action:                           │   │ ← Navigation to market
│ │  "Explore Available Coffee Listings"     │   │
│ │  [View Market Linkage Button]            │   │
│ │                                           │   │
│ └───────────────────────────────────────────┘   │
│                                                  │
└──────────────────────────────────────────────────┘
```

**Linking to System Model:**
- **Active Suppliers Metric** → Shows buyer's connection network with farmer groups/managers
- **Order History** → Tracks successful transactions with supply chain partners
- **Notifications** → Keeps buyers informed of new farmer offerings
- **Market Linkage Tab** → Direct access to farmer/manager inventory

**Key Features by Component:**

| Element | Purpose | System Link |
|---------|---------|-------------|
| Active Suppliers Count | Visualize buyer's supplier network | Buyers ↔ Managers/Farmers |
| Price Metrics | Market price awareness | Price Discovery Feature |
| Order Status Tracking | Supply chain visibility | Logistics & Fulfillment |
| Recent Orders | Transaction history | Order Management System |
| Notifications | Proactive engagement | Market Linkage Updates |

---

### 3. MARKET LINKAGE SCREEN

**Purpose:** Coffee inventory browsing, comparison, and ordering platform

**Key Elements Labeled:**

```
┌────────────────────────────────────────────────────────┐
│ HEADER with Search Bar                                 │ ← Content Discovery
│ "Market Linkage Hub - Browse Verified Suppliers"      │
│ [Search by farm, variety, origin...]                  │
└────────────────────────────────────────────────────────┘

┌────────────────────────────────────────────────────────┐
│ SIDEBAR FILTERS        │  COFFEE LISTINGS GRID        │
├────────────────────────┤                               │
│ Filter by:             │  ┌──────────────┐             │
│ [Variety Selector]     │  │ Farm Image   │             │ ← Visual Preview
│  • Arabica-Typica ✓    │  │              │             │
│  • Arabica-Bourbon     │  ├──────────────┤             │
│  • Robusta             │  │ FARM NAME    │             │ ← Supplier Identity
│  • Catimor             │  │ Supplier: X  │             │
│                        │  │              │             │
│ [Certification Filter] │  │ VARIETY      │             │ ← Product Specs
│  • Fair Trade      ✓   │  │ Grade: A1    │             │
│  • Organic         ✓   │  │              │             │
│  • Rainforest Ali...   │  │ LOCATION     │             │ ← Geographical Info
│                        │  │ Alt: 1500m   │             │
│ [Price Range Slider]   │  │              │             │
│  ₱300 ──────●────── ₱600 │ ⭐ 4.8 (127)  │             │ ← Quality Metrics
│                        │  │              │             │
│ [Reset Filters]        │  │ AVAILABILITY │             │ ← Stock Info
│                        │  │ 2500 kg      │             │
│                        │  │              │             │
│                        │  │ PRICE        │             │ ← Pricing
│                        │  │ ₱480/kg      │             │
│                        │  │              │             │
│                        │  │ [✓ Fair Trade│             │ ← Certifications
│                        │  │  ✓ Organic]  │             │
│                        │  │              │             │
│                        │  │ [View Details│             │ ← CTA Button
│                        │  │  Button]     │             │
│                        │  └──────────────┘             │
└────────────────────────────────────────────────────────┘
```

**Coffee Listing Card Details:**

| Field | Data | System Purpose |
|-------|------|-----------------|
| **Farm Image** | Visual representation | Brand recognition, quality perception |
| **Farm Name** | "Monte Rosa Farm" | Supplier identification |
| **Supplier** | "Benguet Highland Coffee Coop" | Group/Manager identification |
| **Variety** | "Arabica - Typica" | Coffee type specification |
| **Grade** | "Grade A1" | Quality assurance indication |
| **Origin** | "Benguet, Cordillera" | Geographical traceability |
| **Altitude** | "1,500-1,800 masl" | Quality correlator (higher=premium) |
| **Rating** | 4.8/5 (127 reviews) | Buyer trust & historical performance |
| **Available kg** | 2500 | Stock availability |
| **Price/kg** | ₱480 | Price discovery mechanism |
| **Certifications** | Fair Trade, Organic, Rainforest | Quality & sustainability assurance |
| **Harvest Date** | 2024-01-15 | Freshness indicator |
| **Processing Method** | Washed | Flavor profile indicator |
| **Moisture Content** | 11.2% | Quality specification |

**Filter System - Linking to System Model:**

| Filter Type | System Function |
|-------------|-----------------|
| **Variety** | Enables buyers to find specific coffee types preferred by market |
| **Certification** | Allows filtering by sustainability/quality standards (Fair Trade, Organic) |
| **Price Range** | Facilitates price discovery & negotiation between stakeholders |
| **Search** | Supports supplier discovery & farmer/manager group identification |

---

### 4. DETAILED COFFEE LISTING PAGE

**Purpose:** In-depth product information and purchasing interface

**Key Elements:**

```
┌─────────────────────────────────────────────────────┐
│ [← Back to Listings] Link                           │ ← Navigation
├─────────────────────────────────────────────────────┤
│                                                     │
│ ┌──────────────┐  ┌─────────────────────────────┐  │
│ │              │  │ FARM NAME                   │  │ ← Primary Identity
│ │ Coffee Image │  │ Supplied by: [Group Name]   │  │ ← Supplier Context
│ │ [Gradient]   │  │                             │  │
│ │              │  │ ⭐ 4.9 / 5 (89 reviews)    │  │ ← Trust Metrics
│ │              │  │                             │  │
│ ├──────────────┤  │ SPECIFICATIONS GRID:        │  │
│ │              │  │ ┌────────┬────────┐         │  │
│ │ [Request     │  │ │Variety │ Grade  │         │  │ ← Quality Attributes
│ │  Quote]      │  │ └────────┴────────┘         │  │
│ │              │  │ ┌────────┬────────┐         │  │
│ │ [Contact     │  │ │Process │Moisture│         │  │
│ │  Supplier]   │  │ └────────┴────────┘         │  │
│ │              │  │                             │  │
│ │              │  │ ORIGIN HIGHLIGHT BOX:       │  │
│ │              │  │ 📍 Full address             │  │ ← Geographical Details
│ │              │  │ Elevation: 1,600-1,900m     │  │
│ │              │  │                             │  │
│ │              │  │ PRICING CARD:               │  │
│ │              │  │ Price: ₱520/kg              │  │ ← Financial Data
│ │              │  │ Available: 1,800 kg         │  │ ← Stock Status
│ │              │  │ Harvest: Dec 20, 2023      │  │ ← Freshness
│ │              │  │                             │  │
│ │              │  │ CERTIFICATIONS:             │  │
│ │              │  │ ✓ Organic  ✓ Fair Trade    │  │ ← Trust Indicators
│ │              │  │                             │  │
│ └──────────────┘  └─────────────────────────────┘  │
└─────────────────────────────────────────────────────┘
```

**Buyer-Supplier Connection Points:**
- **Request Quote** → Initiates formal negotiation
- **Contact Supplier** → Direct communication channel
- **Certifications** → Verifies farmer/manager group compliance
- **Ratings/Reviews** → Historical performance data

---

## Data Model - Sample Coffee Offering

```json
{
  "id": "KAPH001",
  "supplier": "Benguet Highland Coffee Cooperative",
  "farmName": "Monte Rosa Farm",
  "variety": "Arabica - Typica",
  "origin": "Benguet, Cordillera, Philippines",
  "altitude": "1,500 - 1,800 masl",
  "pricePerKg": 480,
  "availableKg": 2500,
  "qualityGrade": "Grade A1",
  "harvestDate": "2024-01-15",
  "processingMethod": "Washed",
  "moisture": "11.2%",
  "certifications": ["Fair Trade", "Organic", "Rainforest Alliance"],
  "rating": 4.8,
  "reviews": 127,
  "manager": {
    "id": "MGR001",
    "name": "Benguet Highland Coffee Cooperative",
    "groupType": "Farmers Cooperative",
    "certifications": ["Fair Trade Certified", "Organic Certified"]
  }
}
```

---

## System Flows

### 1. Buyer Registration & Onboarding
```
1. Access KapeKONEK Platform
2. Select "Buyer" Role
3. Enter Credentials (Email/Password)
4. View Dashboard Overview
5. Browse Market Linkage Listings
```

### 2. Product Discovery & Comparison
```
1. Enter Market Linkage Hub
2. Search: [Farm Name / Variety / Origin]
3. Filter by: [Variety / Certification / Price Range]
4. Review: [Specifications / Origin / Certifications / Reviews]
5. View Details: [In-depth product information]
```

### 3. Ordering Process
```
1. Select Coffee Product
2. Review Full Specifications
3. Request Quote (custom quantity/price negotiation)
4. Contact Supplier (direct communication)
5. Negotiate Terms (flexible pricing for bulk orders)
6. Place Order
7. Track Delivery Status in Dashboard
```

---

## System Model Integration Points

### How the UI Prototype Reflects the System Model:

| System Component | UI Representation | Purpose |
|------------------|-------------------|---------|
| **Farmer Data Collection** | Coffee Listing Details (variety, harvest date, moisture) | Centralizes farmer information for buyer access |
| **Manager Aggregation** | "Supplier: [Coop Name]" in listing | Shows group-managed inventories |
| **Quality Assurance** | Certifications & Grade badges | Displays QA verification |
| **Price Discovery** | Market Linkage price comparison | Transparent pricing across suppliers |
| **Buyer Procurement** | Dashboard order tracking & history | Order fulfillment tracking |
| **Trust Building** | Star ratings & review counts | Community validation of suppliers |
| **Direct Linkage** | Contact Supplier & Request Quote CTAs | Facilitates direct buyer-supplier connections |

---

## Color System & Design Tokens

**Agricultural Theme:**
- **Primary (Green-Brown)** - Forest/Coffee color representing sustainability
- **Secondary (Amber/Gold)** - Coffee bean color
- **Accent Colors** - Green (certifications/positive), Amber (prices), Blue (information)
- **Neutrals** - Off-white backgrounds, dark text for readability

**Typography:**
- Bold, clean sans-serif for accessibility to farmers with varied digital literacy

---

## Sample Data Included

The prototype includes **6 coffee offerings** representing different Philippine regions:

1. **Benguet Highland** (Typica, Grade A1, Fair Trade)
2. **Cordillera Farmers Union** (Bourbon, Grade A+, Natural Process)
3. **Bukidnon Coffee Growers** (Robusta, Grade A, Large Volume)
4. **Davao Producers** (Caturra, Grade A1, Specialty)
5. **Nueva Ecija Collective** (Catimor, Grade A, Central Luzon)
6. **Mountain Spring Farmers** (Ethiopian Heirloom, Grade A+, Specialty Grade)

Each includes realistic pricing, certifications, and quality metrics.

---

## Key Features Demonstrated

✅ **Role-Based Access** - Secure authentication per stakeholder type
✅ **Market Transparency** - Clear pricing and availability information
✅ **Quality Assurance** - Certification badges and quality grades
✅ **Buyer Decision Support** - Filtering, ratings, and detailed comparisons
✅ **Direct Linkage** - Contact and quote request functionality
✅ **Order Management** - Transaction tracking and history
✅ **Supplier Profiles** - Individual farm/group performance ratings
✅ **Responsive Design** - Mobile-friendly interface for field access

---

## Next Steps for Full Implementation

1. **Backend Services**: User authentication, database design, API endpoints
2. **Payment Integration**: Secure transaction processing
3. **Farmer Interface**: Inventory management and upload tools
4. **Manager Dashboard**: Group member management and quality tracking
5. **Notification System**: Real-time order and listing updates
6. **Analytics**: Market trends and farmer performance insights
7. **Mobile App**: Native iOS/Android applications
8. **Supply Chain Tracking**: QR codes and blockchain for transparency

---

*KapeKONEK Prototype v1.0 - March 2024*
