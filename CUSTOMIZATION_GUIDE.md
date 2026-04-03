# Customization Guide - QuickBooks Dashboard

Quick reference for making common changes without touching React code.

## 📊 Updating Dashboard Data

All mock data lives in one file: **`src/data/dashboardData.js`**

### Revenue & Expenses
```javascript
export const dashboardData = {
  revenue: 125000,      // Change this
  expenses: 48000,      // Change this
  profit: 77000,        // Auto-calculated (you can update too)
```

**Results in:**
- ProfitLossCard updates
- StatCards recalculate
- All percentages refresh (profit margin, etc.)

### Sales Chart Data
```javascript
salesData: [
  { date: 'Mar 1', amount: 8200 },
  { date: 'Mar 4', amount: 9500 },
  // Add more dates, or edit amounts
  // Chart updates automatically
],
```

**Tips:**
- Keep dates in order (ascending)
- Use any date format (Aug 15, 8/15, etc.)
- Chart stretches/shrinks based on data length

### Expense Categories
```javascript
expenseCategories: [
  { name: 'Payroll', value: 18000, color: '#22c55e' },
  { name: 'Utilities', value: 8500, color: '#3b82f6' },
  // Add more categories here
  // Pie chart & legend auto-update
],
```

**Color codes you can use:**
- `#22c55e` - Green (primary)
- `#3b82f6` - Blue
- `#f59e0b` - Amber/Yellow
- `#8b5cf6` - Purple
- `#ec4899` - Pink
- `#ef4444` - Red

### Invoice Data
```javascript
invoices: [
  { 
    id: 'INV-001', 
    client: 'Acme Corp', 
    amount: 5200, 
    status: 'paid',        // 'paid' | 'unpaid' | 'overdue'
    date: '2026-03-20' 
  },
  // Add/remove invoices
  // Recent list shows last 3 automatically
],
```

**Status options:**
- `'paid'` - Green badge
- `'unpaid'` - Yellow badge
- `'overdue'` - Red badge

### Capital Growth Steps
```javascript
capitalSteps: [
  { 
    id: 1, 
    title: 'Increase Cash', 
    description: 'Add company funds or capital', 
    done: true    // true = completed, false = pending
  },
  // Reorder, add, or remove steps
  // Progress bar updates automatically
],
```

### Quick Stats Trends (Optional)
In `App.jsx`, find the StatCard components:
```jsx
<StatCard
  label="Total Revenue"
  value={`$${dashboardData.revenue.toLocaleString()}`}
  icon="📊"
  trend="12"              // Change this percentage
  trendDirection="up"     // 'up' or 'down'
  color="primary"
/>
```

---

## 🎨 Styling Changes

### Update Company Name
In `src/App.jsx`, find Header component:
```jsx
<Header companyName="Your Company Name Here" />
```

### Change Primary Color (Green → Other)
Edit **`tailwind.config.js`**:
```javascript
primary: {
  50: '#f0fdf4',      // Lightest
  100: '#dcfce7',
  200: '#bbf7d0',
  300: '#86efac',
  400: '#4ade80',
  500: '#22c55e',     // ← Main brand color (change this)
  600: '#16a34a',
  700: '#15803d',
  800: '#166534',
  900: '#145231',     // Darkest
},
```

**Quick color presets:**
```javascript
// BLUE
500: '#3b82f6',

// PURPLE
500: '#a855f7',

// RED
500: '#ef4444',

// TEAL (QuickBooks style)
500: '#14b8a6',
```

Then restart dev server: `npm run dev`

### Change Font
Edit **`tailwind.config.js`**:
```javascript
fontFamily: {
  sans: ['Roboto', 'system-ui', 'sans-serif'],  // Change 'Inter'
},
```

**Font options (Google Fonts):**
- Inter (current)
- Roboto
- Open Sans
- Lato
- Poppins

### Update Logo/Brand Text
In `src/components/Sidebar.jsx`:
```jsx
<h1 className="text-2xl font-bold text-primary-600">QuickDash</h1>
```
Change to your name.

### Add Company Logo
Replace the text logo with an image:
```jsx
<img src="/logo.png" alt="Company" className="h-8" />
```

Add image to `public/logo.png`, then restart.

### Adjust Card Spacing
Edit `src/components/App.jsx`, change gap values:
```jsx
<div className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8">
  {/* gap-6 = 24px, change to gap-4 (16px) or gap-8 (32px) */}
</div>
```

### Change Card Shadow
Edit **`tailwind.config.js`** in the `boxShadow` section:
```javascript
boxShadow: {
  // ... other shadows
  md: '0 4px 6px -1px rgba(0, 0, 0, 0.1)',  // Card shadow (softer/stronger)
},
```

### Hide Components
In `src/App.jsx`, comment out to hide:
```jsx
{/* <CapitalCard steps={dashboardData.capitalSteps} /> */}
```

Saves space and reduces visual clutter.

---

## 🔔 Adding New Menu Items (Sidebar)

Edit `src/components/Sidebar.jsx`:
```javascript
const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: '📊' },
  { id: 'banking', label: 'Banking', icon: '🏦' },
  // ... existing items
  { id: 'new-feature', label: 'New Feature', icon: '✨' },  // Add here
];
```

### Emoji Icons
- 📊 Analytics
- 🏦 Banking
- 📄 Documents
- 👥 People
- 💰 Money
- 📈 Growth
- 📋 Reporting
- ✨ New/Special
- ⚙️ Settings
- 🔔 Notifications

---

## 👤 User Profile

Edit `src/components/Header.jsx`:
```jsx
<span className="text-sm font-medium text-neutral-900">John Doe</span>
<div className="w-8 h-8 bg-primary-200 rounded-full flex items-center justify-center text-primary-700 font-bold">
  JD  {/* Initials */}
</div>
```

---

## 📦 Bulk Changes Checklist

### Change All Currencies to EUR
Find all `toLocaleString()` and update:
```javascript
// From:
$${value.toLocaleString()}

// To:
€${value.toLocaleString('de-DE')}
```

### Adjust Chart Heights
In `src/components/SalesCard.jsx`:
```jsx
<div className="h-72 -mx-2">  {/* h-72 = 288px, change to h-96 or h-80 */}
```

### Remove Trends from Stat Cards
In `src/App.jsx`, remove `trend` prop:
```jsx
<StatCard
  label="Total Revenue"
  value={`$${dashboardData.revenue.toLocaleString()}`}
  icon="📊"
  // trend="12"              ← Remove this
  // trendDirection="up"     ← Remove this
  color="primary"
/>
```

---

## 🧪 Testing Changes

**After editing mock data or config:**
1. Save the file
2. Check browser (should auto-refresh)
3. If not, manually refresh (Cmd+R or Ctrl+R)
4. If styles don't update, restart: `npm run dev`

---

## 📱 Responsive Adjustments

### Change Mobile Breakpoint
Edit `tailwind.config.js`:
```javascript
// Default: lg is 1024px
// Change to:
screens: {
  'sm': '640px',
  'md': '768px',
  'lg': '1200px',  // Was 1024px
  'xl': '1280px',
},
```

### Stack Cards on Tablet
In `App.jsx`, change grid columns:
```jsx
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-3 gap-6">
```
Now 1 column on mobile, 3 on tablet+.

---

## 🚀 Quick Wins (5-Minute Customizations)

1. **Update revenue/expenses:** 1 line in `dashboardData.js`
2. **Change brand color:** 1 line in `tailwind.config.js`
3. **Update company name:** 1 line in `App.jsx`
4. **Add menu item:** 1 line in `Sidebar.jsx`
5. **Adjust card padding:** Tailwind class (px-6 → px-8)

---

## ⚠️ Common Mistakes

**Don't:**
- ❌ Edit component JSX structure (breaks layout)
- ❌ Delete props from components
- ❌ Change className strings randomly
- ❌ Remove imports at top of files

**Do:**
- ✅ Only edit mock data in `dashboardData.js`
- ✅ Use Tailwind classes for styling
- ✅ Comment out components if hiding
- ✅ Restart dev server if CSS doesn't update

---

## 🆘 If Something Breaks

1. **Check the browser console** (F12) for errors
2. **Restart dev server:** Stop (Ctrl+C) and `npm run dev`
3. **Clear browser cache:** Cmd+Shift+Delete (Chrome)
4. **Revert changes:** Use Ctrl+Z in your editor
5. **Check file syntax:** Missing commas, quotes, braces?

---

## 📞 Support

For advanced customizations or Phase 2 integration planning, refer to `ARCHITECTURE.md`.
