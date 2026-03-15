# KapeKONEK: Coffee Market Linkage & Advisory Knowledge Hub

A comprehensive web-based platform connecting coffee farmers, cooperative managers, and buyers across markets for transparent, sustainable coffee trade.

## 🌱 Project Overview

KapeKONEK addresses the coffee supply chain fragmentation by creating a digital marketplace that:

- **Connects** farmers and farmer groups with buyers directly
- **Ensures** quality transparency through certifications and ratings
- **Facilitates** fair pricing through market data visibility
- **Enables** sustainable practices through verified certifications
- **Simplifies** logistics and order management

## 📋 System Model

The platform operates on a **three-stakeholder model**:

### 1. **Farmers** 🌿
Individual coffee producers who:
- Upload harvest data and coffee quality information
- List available coffee quantities and varieties
- Receive direct buyer inquiries and orders
- Access market price information
- Build reputation through buyer ratings

### 2. **Group Managers/Administrators** 📊
Cooperative or association leaders who:
- Aggregate and standardize farmer data
- Manage quality assurance and certification processes
- Coordinate logistics and distribution
- Negotiate bulk pricing with buyers
- Represent multiple farmers as unified suppliers

### 3. **Buyers** 🛍️
Coffee importers and retailers who:
- Browse verified coffee supplier listings
- Compare prices, varieties, and quality metrics
- Access certifications and farmer ratings
- Place orders directly with suppliers
- Track order status and delivery
- Establish long-term supplier relationships

## 🎨 Prototype Screens

This prototype demonstrates the **buyer-facing interface**, the primary user experience for the platform:

### Screen 1: Login & Role Selection
- **Purpose**: Multi-role authentication gateway
- **Key Elements**:
  - Three role cards (Buyer, Farmer, Manager)
  - Educational system model explanation
  - Role-specific authentication forms
- **System Link**: Ensures users access appropriate features

### Screen 2: Buyer Dashboard
- **Purpose**: Central command center for buyer operations
- **Key Sections**:
  - **Overview Tab**: Dashboard with KPIs (suppliers, orders, pricing)
  - **Market Linkage Tab**: Coffee discovery and browsing
  - **Order History Tab**: Transaction tracking and management
- **System Link**: Aggregates all buyer-relevant data and actions

### Screen 3: Market Linkage Hub
- **Purpose**: Coffee discovery and comparison platform
- **Features**:
  - Advanced filtering (variety, certification, price range)
  - Real-time search across all coffee attributes
  - Listing cards with key specifications
  - Supplier reputation ratings
  - Responsive grid layout
- **System Link**: Core connection point between buyers and supplier inventory

### Screen 4: Detailed Coffee Listing
- **Purpose**: In-depth product information and ordering
- **Information Provided**:
  - Comprehensive specifications (variety, grade, origin, altitude)
  - Quality metrics (rating, reviews, certifications)
  - Commercial details (pricing, availability, harvest date)
  - Geographic traceability information
  - Direct supplier contact options
- **System Link**: Detailed view for informed purchasing decisions

## 📊 Sample Data Included

The prototype includes **6 realistic coffee offerings** from different Philippine regions:

| Farm Name | Supplier | Variety | Grade | Price/kg | Available | Certifications |
|-----------|----------|---------|-------|----------|-----------|-----------------|
| Monte Rosa Farm | Benguet Highland Coffee Coop | Arabica - Typica | A1 | ₱480 | 2,500 kg | Fair Trade, Organic |
| Pine Ridge Estate | Cordillera Farmers Union | Arabica - Bourbon | A+ | ₱520 | 1,800 kg | Organic, Fair Trade |
| Mindanao Valley | Bukidnon Coffee Growers | Robusta | A | ₱320 | 5,000 kg | Organic, Rainforest |
| Sunset Peak Farm | Davao Cacao & Coffee | Arabica - Caturra | A1 | ₱450 | 3,200 kg | Fair Trade, Organic |
| Central Plains | Nueva Ecija Collective | Arabica - Catimor | A | ₱380 | 1,500 kg | Organic |
| Cloud Forest | Mountain Spring Farmers | Arabica - Ethiopian | A+ | ₱550 | 900 kg | Fair Trade, Organic |

## 🎯 Key UI Components & Their Functions

### Authentication Components
- **LoginScreen**: Multi-role authentication with role selection
- **Forms**: Email/password validation with error handling

### Dashboard Components
- **DashboardScreen**: Main buyer interface with tabbed navigation
- **Metric Cards**: KPI visualization (suppliers, orders, pricing)
- **Order Cards**: Transaction display with status tracking
- **Notification Boxes**: Contextual alerts and opportunities

### Market Linkage Components
- **Search Bar**: Full-text search across coffee attributes
- **Filter Sidebar**: 
  - Variety selector (6 varieties)
  - Certification filter (4 options)
  - Price range slider (₱300-₱600)
  - Reset filters button
- **Listing Grid**: Responsive 2-column (desktop) / 1-column (mobile)
- **Coffee Cards**: Product preview with key specs and CTA
- **Detail Page**: Comprehensive product information

## 🏗️ Technical Architecture

### File Structure
```
/vercel/share/v0-project/
├── app/
│   ├── page.tsx                 # Main entry point with screen routing
│   ├── layout.tsx               # Root layout with metadata
│   └── globals.css              # Theme colors and design tokens
├── components/
│   ├── LoginScreen.tsx          # Authentication & role selection
│   ├── DashboardScreen.tsx      # Buyer dashboard interface
│   ├── MarketLinkageScreen.tsx  # Coffee discovery & browsing
│   └── ui/                      # shadcn/ui component library
├── SYSTEM_MODEL.md              # Detailed system architecture
├── UI_COMPONENT_GUIDE.md        # Component-by-component reference
└── README.md                    # This file
```

### Technology Stack
- **Framework**: Next.js 16 (App Router)
- **UI Components**: shadcn/ui
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **State Management**: React hooks (useState)
- **Language**: TypeScript

### Design System
- **Color Scheme**: Agricultural-inspired (green-brown primary, amber secondary)
- **Typography**: Clean sans-serif for accessibility
- **Spacing**: Tailwind scale (consistent padding/margins)
- **Responsiveness**: Mobile-first, 3 breakpoints (mobile/tablet/desktop)

## 🔍 Screen-by-Screen Explanation

### How Elements Link to System Model

#### Login Screen
- **Role Cards** → Shows all 3 stakeholder types
- **Role Selection** → Routes to appropriate dashboard
- **System Model Box** → Educates about coffee supply chain

#### Dashboard
- **Active Suppliers Card** → Visualizes buyer's supplier network
- **Total Orders Card** → Shows transaction volume in system
- **Avg Price/kg Card** → Reflects market price discovery mechanism
- **Recent Orders** → Tracks farmer-to-buyer transactions
- **Market Linkage Tab** → Gateway to farmer inventory

#### Market Linkage Hub
- **Search Functionality** → Enables buyer discovery of farmer groups
- **Variety Filter** → Matches buyer preferences to farmer offerings
- **Certification Filter** → Validates farmer/manager quality standards
- **Price Range Filter** → Facilitates price negotiation
- **Listing Cards** → Display farmer/manager coffee inventory
- **Supplier Attribution** → Shows group/manager affiliation

#### Detailed Listing
- **Farm/Supplier Names** → Identifies specific farmer and managing group
- **Certifications** → Proves farmer/manager compliance
- **Specifications** → Shows farmer-provided quality data
- **Pricing** → Enables market-based negotiations
- **Contact Supplier** → Facilitates direct farmer-buyer communication

## 🚀 Getting Started

### Installation
```bash
# Clone or download the project
cd vercel/share/v0-project

# Install dependencies (automatic in v0 environment)
pnpm install

# Run development server
pnpm dev
```

### Accessing the Prototype
1. Open the local development server (usually http://localhost:3000)
2. **Login Screen** appears on load
3. Select "Buyer" role to access primary UI
4. Explore Dashboard → Market Linkage → Coffee Details

## 📖 Documentation Files

### SYSTEM_MODEL.md
Comprehensive documentation including:
- System architecture diagram
- Stakeholder relationships
- Data model for coffee offerings
- System flows and processes
- Feature explanations

### UI_COMPONENT_GUIDE.md
Detailed component reference with:
- Screen-by-screen breakdown
- Element labeling and functions
- Information architecture
- Data validation rules
- Accessibility considerations
- Responsive behavior

## 🎨 UI Features Demonstrated

✅ **Role-Based Access**: Authenticated login with role routing
✅ **Market Transparency**: Clear pricing and availability information
✅ **Quality Assurance**: Certification badges and quality grades
✅ **Buyer Decision Support**: Filtering, ratings, detailed comparisons
✅ **Direct Linkage**: Contact and quote request functionality
✅ **Order Management**: Transaction tracking and history
✅ **Supplier Profiles**: Group/farm performance ratings
✅ **Responsive Design**: Mobile-friendly interface
✅ **Real-Time Search**: Instant filtering across attributes
✅ **Accessible Components**: ARIA labels, keyboard navigation

## 📱 Responsive Behavior

The prototype adapts to different screen sizes:

- **Mobile (<768px)**: Single-column layout, collapsible filters
- **Tablet (768-1024px)**: 2-column grid, visible sidebar filters
- **Desktop (>1024px)**: Full 3-column layout, spacious design

## 🔐 Security Considerations

Current prototype demonstrates:
- Form validation and error handling
- Email/password authentication fields
- Secure link transitions between screens
- Client-side state management

*Note: Full implementation would require backend authentication, encryption, and database security measures.*

## 🌍 Real-World Coffee Data

Sample offerings represent:
- **Geographic Diversity**: Different Philippine regions (Benguet, Cordillera, Bukidnon, Davao)
- **Variety Range**: Arabica variants (Typica, Bourbon, Caturra, Ethiopian) and Robusta
- **Quality Grades**: A to A+ grades representing quality standards
- **Certifications**: Fair Trade, Organic, Rainforest Alliance, Specialty Coffee
- **Realistic Pricing**: ₱320-₱550/kg based on quality and certifications
- **Altitudes**: 600-1,900 masl reflecting Philippine coffee zones

## 🔄 User Journey

### Typical Buyer Workflow:
```
1. Login as Buyer
   ↓
2. View Dashboard Overview (KPIs, recent orders)
   ↓
3. Click "View Market Linkage"
   ↓
4. Browse Coffee Listings (search/filter)
   ↓
5. Click "View Details" on interesting coffee
   ↓
6. Review Specifications & Certifications
   ↓
7. Request Quote / Contact Supplier
   ↓
8. Return to Dashboard
   ↓
9. Track Order in Order History
```

## 📊 Data Model Example

Each coffee offering contains:
```
{
  id: "KAPH001",
  supplier: "Benguet Highland Coffee Cooperative",
  farmName: "Monte Rosa Farm",
  variety: "Arabica - Typica",
  origin: "Benguet, Cordillera, Philippines",
  altitude: "1,500 - 1,800 masl",
  pricePerKg: 480,
  availableKg: 2500,
  qualityGrade: "Grade A1",
  harvestDate: "2024-01-15",
  processingMethod: "Washed",
  moisture: "11.2%",
  certifications: ["Fair Trade", "Organic", "Rainforest Alliance"],
  rating: 4.8,
  reviews: 127
}
```

## 🎯 System Model Integration

This prototype demonstrates how UI design reflects the system model:

| System Element | UI Implementation | Purpose |
|----------------|-------------------|---------|
| Farmer Data Collection | Coffee Listing Details | Centralizes farmer information |
| Manager Aggregation | "Supplier: [Coop Name]" | Shows group management |
| Quality Assurance | Certifications & Grades | Validates standards |
| Price Discovery | Market Linkage Comparison | Transparent pricing |
| Buyer Procurement | Dashboard & Order History | Order fulfillment |
| Trust Building | Star Ratings & Reviews | Community validation |
| Direct Linkage | Contact Supplier CTA | Facilitates connections |

## 🚀 Next Steps for Full Implementation

1. **Backend Services**
   - User authentication & authorization
   - Database schema design
   - REST/GraphQL API endpoints
   - Payment processing integration

2. **Farmer Interface**
   - Inventory management
   - Coffee upload and quality entry
   - Order receiving and fulfillment

3. **Manager Dashboard**
   - Group member management
   - Aggregated analytics
   - Quality assurance workflows
   - Certification tracking

4. **Advanced Features**
   - Real-time notifications
   - Chat/messaging system
   - Advanced analytics & reporting
   - Mobile native apps
   - Supply chain tracking (blockchain/QR)

## 📝 License & Attribution

KapeKONEK Prototype v1.0 - March 2024

Designed as an educational prototype for coffee market linkage systems.

---

## 📞 Support & Documentation

- **System Architecture**: See `SYSTEM_MODEL.md`
- **Component Reference**: See `UI_COMPONENT_GUIDE.md`
- **Code**: Explore component files in `/components/`

---

**KapeKONEK: Connecting Coffee Farmers with Sustainable Markets** ☕
