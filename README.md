# Finance Dashboard

Vue 3 + TypeScript dashboard for visualizing credit card invoice data.

## Features

### 📊 Overview Dashboard
- Total spending, transaction count, and average transaction stats
- Monthly spending trend chart
- Category breakdown pie chart
- Recent transactions table

### 💳 Transactions
- Searchable, filterable transaction list
- Filter by category, cardholder, or date range
- Paginated table (20 per page)
- Foreign currency transaction details

### 📈 Categories
- Category spending analysis
- Horizontal bar chart comparison
- Transaction count and average per category
- Percentage breakdown

### 🔄 Compare
- Side-by-side cardholder statistics
- Monthly spending trends for both cardholders
- Category spending comparison
- Top 5 merchants per cardholder

## Tech Stack

- **Vue 3** - Composition API with `<script setup>`
- **TypeScript** - Type-safe components and stores
- **Pinia** - Centralized state management
- **Vue Router** - Client-side routing
- **Tailwind CSS** - Utility-first styling
- **Chart.js + vue-chartjs** - Interactive charts
- **Heroicons** - Icon system

## Getting Started

```bash
# Install dependencies
npm install

# Parse invoice PDFs (run after adding new PDFs to invoices/)
npm run parse

# Start development server
npm run dev

# Build for production
npm run build
```

## Project Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── DashboardLayout.vue    # Main layout with sidebar
│   │   └── Sidebar.vue            # Navigation sidebar
│   ├── dashboard/
│   │   ├── StatsCard.vue          # Metric display card
│   │   └── CategoryBadge.vue      # Color-coded category labels
│   └── charts/
│       ├── LineChart.vue          # Line chart wrapper
│       ├── PieChart.vue           # Donut chart wrapper
│       └── BarChart.vue           # Bar chart wrapper
├── views/
│   ├── OverviewView.vue           # Dashboard home
│   ├── TransactionsView.vue       # Transaction list with filters
│   ├── CategoriesView.vue         # Category analysis
│   └── CompareView.vue            # Cardholder comparison
├── stores/
│   └── transactions.ts            # Transaction data store
├── types/
│   └── invoice.ts                 # TypeScript type definitions
└── assets/
    └── main.css                   # Tailwind + custom CSS
```

## Design Principles

Following minimalist UI/UX principles:
- **Purpose-driven**: Every element serves a clear user need
- **Visual hierarchy**: Whitespace over decoration
- **Accessibility**: Keyboard navigation, focus states, 44px touch targets
- **Responsive**: Mobile-first, works on all screen sizes

## Data Flow

1. **PDFs** → Python parser (`npm run parse`)
2. **JSON files** (`data/*.json`) → Pinia store
3. **Store** → Vue components (type-safe with TypeScript)
4. **Charts** → Chart.js via vue-chartjs wrappers

## Color System

Categories are color-coded for consistency:
- Groceries: Green
- Transport: Blue
- Dining: Orange
- Subscriptions: Purple
- Fitness: Red
- Shopping: Pink
- Pharmacy: Teal
- Entertainment: Indigo
- Other Services: Gray
- Uncategorized: Slate

## Development

- **Dev server**: `npm run dev` (http://localhost:5174)
- **Type checking**: `npm run type-check`
- **Parse invoices**: `npm run parse`

## Accessibility

- Semantic HTML elements
- ARIA labels on interactive elements
- Keyboard navigation support
- Visible focus indicators
- Sufficient color contrast

## Browser Support

Modern browsers supporting ES modules:
- Chrome/Edge 90+
- Firefox 90+
- Safari 15+
