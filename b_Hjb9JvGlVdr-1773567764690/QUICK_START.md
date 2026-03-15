# KapeKONEK Prototype - Quick Start Guide

## 🚀 5-Minute Setup

### 1. **Open the Application**
   - The app is already running in the v0 preview environment
   - Start at the **Login Screen**

### 2. **Select User Role**
   Three role options are available:
   - **Buyer** (Recommended - primary UI focus) 👥
   - **Farmer** (Portal placeholder)
   - **Group Manager** (Portal placeholder)
   
   👉 **Click the BUYER card** to access the main prototype

### 3. **Login**
   Enter any email and password (6+ characters minimum):
   - Email: `buyer@example.com`
   - Password: `password123`
   
   Click **SIGN IN**

## 🎯 Exploring the 4 Main Screens

### Screen 1: Dashboard Overview
**What you see:**
- KPI cards showing:
  - 8 Active Suppliers
  - 24 Total Orders
  - ₱450 Average Price/kg
- Blue alert box about new listings
- Recent 3 orders with status badges

**What to do:**
1. Review your metrics
2. Check order statuses (Delivered, In Transit, Processing)
3. Click **[VIEW MARKET LINKAGE]** button to explore coffee

---

### Screen 2: Market Linkage Hub
**What you see:**
- Left sidebar with filters:
  - Variety selector (6 coffee types)
  - Certification filter (Fair Trade, Organic, etc.)
  - Price range slider (₱300-₱600)
- Right side with 6 coffee listing cards

**What to do:**
```
Try filtering:
1. Check "Arabica - Typica" under Variety
2. Check "Organic" under Certification
3. Drag price slider to ₱400-500
4. Results will filter in real-time
5. Click [VIEW DETAILS] on any card
```

**Key elements to look for on each card:**
- ⭐ Rating & review count
- Farm name & supplier group
- Available quantity (kg)
- Price per kg
- Certification badges (✓ Organic, Fair Trade, etc.)

---

### Screen 3: Detailed Coffee Listing
**What you see:**
- Large coffee image (gradient)
- Complete product information:
  - Farm name & supplier
  - Quality grade (A+, A1, A)
  - Variety (Arabica, Robusta)
  - Origin location with altitude
  - Moisture content
  - Processing method
- Two action buttons:
  - [REQUEST QUOTE] - Primary action
  - [CONTACT SUPPLIER] - Secondary action

**What to do:**
1. Review all specifications
2. Check certifications
3. Examine price and availability
4. Click [Back to Listings] to return

---

### Screen 4: Order History (Tab)
**What you see:**
- Complete list of past orders
- Each order shows:
  - Supplier name
  - Order date
  - Quantity
  - Current status
  - Order ID

---

## 📊 Sample Coffee Data Reference

6 example coffees are included with realistic data:

| Farm | Origin | Variety | Grade | Price | Available | Certs |
|------|--------|---------|-------|-------|-----------|-------|
| Monte Rosa | Benguet | Arabica-Typica | A1 | ₱480 | 2,500kg | FT, Org |
| Pine Ridge | Ifugao | Arabica-Bourbon | A+ | ₱520 | 1,800kg | Org, FT |
| Mindanao Valley | Bukidnon | Robusta | A | ₱320 | 5,000kg | Org, RA |
| Sunset Peak | Davao | Arabica-Caturra | A1 | ₱450 | 3,200kg | FT, Org |
| Central Plains | Nueva Ecija | Arabica-Catimor | A | ₱380 | 1,500kg | Org |
| Cloud Forest | Laguna | Arabica-Heirloom | A+ | ₱550 | 900kg | FT, Org |

**Legend:** FT=Fair Trade, Org=Organic, RA=Rainforest Alliance

---

## 🎨 UI Layout Quick Reference

### Header (All Screens)
```
[K Logo] KapeKONEK    |    User: Golden Star...    [Logout]
```

### Dashboard Structure
```
┌─ OVERVIEW TAB (Default)
│  ├─ 3 Metric Cards (KPIs)
│  ├─ Alert notification
│  ├─ Recent orders (3 cards)
│  └─ CTA: "View Market Linkage"
│
├─ MARKET LINKAGE TAB
│  ├─ Search bar (top)
│  ├─ Left sidebar filters
│  │  ├─ Variety (checkboxes)
│  │  ├─ Certification (checkboxes)
│  │  ├─ Price range (sliders)
│  │  └─ Reset button
│  └─ Right side: Coffee grid (2 cols)
│
└─ ORDER HISTORY TAB
   └─ Full transaction list
```

---

## 🔍 Navigation Flow

```
Login → Role Select (Choose BUYER)
  ↓
Dashboard Overview
  ↓
Click "View Market Linkage"
  ↓
Market Listings (with filters)
  ↓
Click "View Details" on any coffee
  ↓
Detailed Product Page
  ↓
[Back to Listings]
  ↓
Back to Market Linkage Hub
```

---

## ⚙️ System Model - Quick Overview

KapeKONEK connects three stakeholder groups:

### 1. **Farmers** 🌱
- Grow coffee
- Upload quality data
- Provide supply
- *Not shown in buyer UI, but their data is displayed*

### 2. **Group Managers** 👥
- Aggregate farmer data
- Manage certifications
- Handle distribution
- *Shown as "Supplier" in listings*
  - Example: "Benguet Highland Coffee Cooperative"
  - Example: "Cordillera Farmers Union"

### 3. **Buyers** 🛒
- Browse inventory
- Compare prices
- Place orders
- Track shipments
- *You are here in this prototype*

---

## 💡 Key Features to Try

### 1. **Search Functionality**
```
Go to Market Linkage → Type in search bar
Search terms work for:
✓ Farm names ("Monte Rosa")
✓ Supplier ("Benguet")
✓ Varieties ("Arabica")
✓ Origins ("Cordillera")
```

### 2. **Multi-Filter Combination**
```
1. Select "Arabica - Bourbon" variety
2. Check "Fair Trade" certification
3. Set price to ₱450-550
→ Results automatically update
→ Shows only matching coffees
```

### 3. **Rating & Social Proof**
- Every coffee shows ⭐ rating
- Review count indicates popularity
- Example: 4.8/5 from 127 buyers
- Visible on both card and detail page

### 4. **Certification Validation**
- Green badges (✓) on each card
- Certifications represent:
  - Fair Trade = Ethical trading
  - Organic = No chemicals
  - Rainforest Alliance = Environmental
  - Specialty Coffee = Premium quality

### 5. **Inventory Status**
- "Available: 2,500 kg" shows stock
- "Harvest: Jan 15, 2024" shows freshness
- Helps with purchase planning

---

## 📱 Responsive Design

The prototype adapts to different screen sizes:

### Mobile (<768px)
- Single column layout
- Filters collapse to modal
- Full-width cards
- Touch-friendly buttons

### Tablet (768-1024px)
- 2-column grid
- Visible sidebar filters
- Medium spacing

### Desktop (>1024px)
- 2-column card grid
- Full sidebar always visible
- Spacious layout

---

## 🔐 Security Notes

This is a **prototype/demo** featuring:
- ✅ Client-side form validation
- ✅ Mock authentication
- ⚠️ No actual backend (data is hardcoded)
- ⚠️ No payment processing
- ⚠️ No data persistence

**For production**, add:
- Real authentication backend
- Database for coffee inventory
- Payment processing
- Order fulfillment system
- Customer support tools

---

## 📚 Documentation Files

For deeper understanding, read:

1. **README.md** - Project overview and setup
2. **SYSTEM_MODEL.md** - Architecture and data model
3. **UI_COMPONENT_GUIDE.md** - Component-by-component breakdown
4. **VISUAL_REFERENCE.md** - ASCII diagrams and element labels

---

## 🎯 Test Scenarios

### Scenario 1: Find Organic Coffee
```
1. Go to Market Linkage
2. Check "Organic" certification
3. See filtered results (3-5 coffees)
4. Check "Fair Trade" for further filtering
5. Results narrow to 2-3 coffees
```

### Scenario 2: Compare Price Ranges
```
1. Set price slider to ₱300-400
2. See budget-friendly options (Robusta, Catimor)
3. Compare against ₱500+ premium coffees
4. Note altitude correlation with price
```

### Scenario 3: Evaluate Supplier Quality
```
1. Browse by supplier group name
2. Check ratings (all 4.5+ in prototype)
3. Review certifications
4. Check harvest dates for freshness
```

### Scenario 4: Find Specific Variety
```
1. Filter by "Arabica - Bourbon"
2. See 2 coffees with this variety
3. Compare their prices and origins
4. One from Cordillera (higher elevation)
5. One from Davao (lower elevation)
```

---

## 🚨 Prototype Limitations

This is a **UI/UX prototype**, not a full application:

| Feature | Status |
|---------|--------|
| Multi-screen UI | ✅ Complete |
| Sample data | ✅ 6 coffees |
| Filtering | ✅ Working |
| Responsive design | ✅ Mobile-friendly |
| Authentication | ✅ UI demo |
| Database | ❌ Not included |
| Payment processing | ❌ Not included |
| Email/messaging | ❌ Not included |
| Order placement | ❌ Demo only |
| Notification system | ❌ Not included |

---

## 🔧 Customization Tips

### Add More Coffee Listings
Edit `/components/MarketLinkageScreen.tsx`:
```javascript
const SAMPLE_COFFEE_DATA: CoffeeOffering[] = [
  // Add more objects here with same structure
  {
    id: 'KAPH007',
    supplier: 'Your Coffee Coop',
    farmName: 'Your Farm Name',
    // ... rest of properties
  }
]
```

### Change Colors
Edit `/app/globals.css`:
```css
:root {
  --primary: oklch(...);  /* Change primary color */
  --secondary: oklch(...); /* Change secondary color */
}
```

### Modify Sample Data
Edit coffee objects in `MarketLinkageScreen.tsx`:
```javascript
{
  pricePerKg: 450,        // Change price
  availableKg: 3200,      // Change stock
  rating: 4.7,            // Change rating
  variety: "Arabica - Caturra", // Change type
}
```

---

## 📞 Support

For questions about:
- **System Model** → See `SYSTEM_MODEL.md`
- **UI Elements** → See `UI_COMPONENT_GUIDE.md`
- **Visual Design** → See `VISUAL_REFERENCE.md`
- **Code Implementation** → Check component files in `/components/`

---

## ✅ Verification Checklist

Confirm the prototype is working:

- [ ] **Login Screen** loads with 3 role cards
- [ ] Can select **Buyer** role and enter credentials
- [ ] **Dashboard Overview** shows 3 KPI cards
- [ ] Can click **[VIEW MARKET LINKAGE]** button
- [ ] **Market Hub** displays 6 coffee cards
- [ ] Filters work (variety, certification, price)
- [ ] Can click **[VIEW DETAILS]** on any coffee
- [ ] **Detailed Page** shows full specifications
- [ ] Can navigate back to listings
- [ ] Tab switching works (Overview/Market/Orders)

---

## 🎓 Learning Path

### For Product Managers
1. Read `README.md` for overview
2. Review `SYSTEM_MODEL.md` for architecture
3. Explore `VISUAL_REFERENCE.md` for UI breakdown

### For Designers
1. Review `VISUAL_REFERENCE.md` for all diagrams
2. Check `UI_COMPONENT_GUIDE.md` for component details
3. Examine component files for implementation

### For Developers
1. Start with component files in `/components/`
2. Review data structures in `MarketLinkageScreen.tsx`
3. Check state management in each component
4. Read `UI_COMPONENT_GUIDE.md` for technical specs

---

## 🚀 Next Steps

After exploring the prototype:

1. **Document feedback** on UX/UI
2. **Identify missing features** for full version
3. **Plan backend development** (auth, database, API)
4. **Design payment system** for order placement
5. **Create farmer/manager UIs** (not in prototype)
6. **Plan mobile apps** (iOS/Android)
7. **Implement notification system**

---

## 🌟 Prototype Highlights

✨ **What's Included:**
- Multi-screen buyer interface
- Real-world coffee data (6 listings)
- Advanced filtering system
- Responsive mobile design
- Professional UI components
- Comprehensive documentation

🎯 **Primary Use Case:**
This prototype is optimized for **buyers discovering and comparing coffee** from verified farmer groups, demonstrating the core value proposition of KapeKONEK.

---

*KapeKONEK Prototype v1.0 - Ready to Explore! ☕*
