# Smart Finance Hub 💰

A comprehensive personal finance management platform built with **Next.js 14**, **TypeScript**, and **Tailwind CSS**. Combines automatic round-up savings with intelligent subscription tracking and AI-powered financial insights.

![Next.js](https://img.shields.io/badge/Next.js-14-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.3-blue)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-cyan)
![Framer Motion](https://img.shields.io/badge/Framer_Motion-11.0-pink)

## ✨ Core Features

### 💸 Round-Up Savings System
- **🔐 User Authentication**: Secure signup/login with user-specific data isolation
- **👤 Multi-User Support**: Each user maintains their own financial data
- **💰 Automatic Round-Up**: Save spare change on every transaction (₹10 or ₹100)
- **🏦 Dual Accounts**: Main Account + Virtual Piggy Bank
- **� Flexible Withdrawals**: Transfer savings back to main account anytime
- **⚡ Quick Withdraw**: One-click options for 25%, 50%, 75%, or all savings
- **�🔄 Real-time Preview**: See savings before confirming transactions
- **📊 Smart Statistics**: Track total spending, savings, and average round-ups
- **🔁 Reset Function**: Start fresh anytime with balance reset

### 📅 Subscription Manager & Alerts
- **➕ Complete CRUD**: Add, edit, pause, resume, or delete subscriptions
- **🔔 Smart Alerts**: Get notified about renewals 7 days in advance
- **📆 Flexible Billing**: Support for monthly, yearly, and weekly frequencies
- **🎨 Visual Customization**: Choose emoji icons and gradient colors
- **🏷️ Categories**: Organize by Entertainment, Fitness, Software, etc.
- **💳 Payment Tracking**: Link subscriptions to specific payment methods
- **📈 Cost Analytics**: Auto-calculate monthly and yearly totals
- **⏸️ Pause Feature**: Temporarily pause instead of canceling
- **🔍 Filter & Sort**: Organize by status, name, amount, or renewal date

### 🧠 Smart Insights Engine
- **📊 Spending Analysis**: Compare subscriptions vs savings ratio
- **🎯 Category Intelligence**: Identify top spending categories
- **⚠️ Balance Alerts**: Warnings when balance is low relative to subscriptions
- **💡 Savings Opportunities**: Suggestions to optimize spending
- **📦 Bundle Recommendations**: Identify potential bundling opportunities
- **🔄 Unused Detection**: Alerts about paused subscriptions

### 🎨 Design & UX
- **🌈 Beautiful Gradients**: Modern color schemes throughout
- **� Dark/Light Mode**: Toggle between themes with smooth transitions
- **�🎭 Smooth Animations**: Framer Motion powered transitions
- **📱 Fully Responsive**: Perfect on desktop, tablet, and mobile
- **💾 Auto-Save**: Real-time persistence with localStorage
- **⚡ Fast Performance**: Next.js 14 optimizations
- **🎯 TypeScript**: 100% type-safe codebase

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript 5.3
- **Styling**: Tailwind CSS 3.4
- **Animations**: Framer Motion 11.0
- **State Management**: Zustand 4.5 (with persist middleware)
- **Icons**: Lucide React 0.344
- **Storage**: localStorage (user-specific keys)
- **Authentication**: Custom context-based auth system

## 📦 Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 🔐 Authentication

The app includes a complete authentication system:

1. **Sign Up**: Create a new account with name, email, and password
2. **Login**: Access your personal dashboard
3. **User-Specific Data**: Each user has their own isolated savings data
4. **Logout**: Securely end your session

See [AUTHENTICATION.md](AUTHENTICATION.md) for detailed documentation.

## 🎯 How It Works

### Round-Up Savings Logic

1. **Choose Round-Up Option**: Select between ₹10 or ₹100
2. **Enter Transaction**: Input amount and optional description
3. **Preview Savings**: See how much will be saved before confirming
4. **Auto-Save**: System automatically:
   - Deducts spent amount from Main Account
   - Calculates spare change to nearest round value
   - Transfers spare change to Virtual Piggy Bank
5. **Withdraw Anytime**: Transfer savings back to main account when needed
   - Click "Withdraw to Main" button on Piggy Bank card
   - Choose quick amount (25%, 50%, 75%, or all)
   - Or enter custom amount
   - Instant transfer with validation

**Example:**
Spend **₹235.00** with "Nearest ₹10" option:
- Spent: `₹235.00`
- Rounded to: `₹240.00`
- Spare Change: **`₹5.00`** → Saved to Piggy Bank!

**Withdraw Example:**
Piggy Bank has **₹500.00** saved:
- Click "Withdraw to Main" button
- Select "50%" quick option → ₹250.00
- Confirm → Instant transfer back to Main Account
- Remaining in Piggy: ₹250.00

### Subscription Management

1. **Add Subscriptions**: Input name, amount, category, and renewal date
2. **Customize**: Choose emoji icons and color themes
3. **Track Renewals**: System monitors upcoming renewal dates
4. **Get Alerts**: Receive notifications 7 days before renewals
5. **Manage Status**: Pause, resume, or cancel anytime
6. **View Analytics**: See monthly/yearly costs and spending patterns

**Smart Features:**
- Auto-calculates monthly costs from weekly/yearly subscriptions
- Filters by status (active/paused) and sorts by multiple criteria
- Provides intelligent insights about spending patterns
- Suggests optimization opportunities

### Smart Insights

The AI-powered insights engine analyzes your data to provide:
- **Ratio Analysis**: Compares subscription costs vs savings
- **Category Breakdown**: Shows highest spending categories
- **Health Checks**: Warns if balance is insufficient for subscriptions
- **Optimization Tips**: Suggests using savings for annual prepayments
- **Bundling Ideas**: Recommends combining services for discounts

## 📁 Project Structure

```
fintech/
├── app/
│   ├── auth/
│   │   └── page.tsx           # Authentication page
│   ├── layout.tsx             # Root layout with AuthProvider
│   ├── page.tsx               # Protected home page
│   └── globals.css            # Global styles & animations
├── components/
│   ├── Dashboard.tsx          # Main orchestrator with tab navigation
│   ├── BalanceCard.tsx        # Account balance displays with withdraw button
│   ├── TransactionForm.tsx    # Transaction input with preview
│   ├── TransactionHistory.tsx # Transaction list with animations
│   ├── StatisticsGrid.tsx     # Statistics cards
│   ├── WithdrawModal.tsx      # Piggy bank withdrawal modal
│   ├── SubscriptionManager.tsx    # Subscription management hub
│   ├── SubscriptionCard.tsx       # Individual subscription card
│   ├── SubscriptionStats.tsx      # Subscription analytics
│   ├── AddSubscriptionModal.tsx   # Add/edit subscription form
│   ├── NotificationBanner.tsx     # Renewal alerts banner
│   ├── SmartInsights.tsx          # AI-powered insights
│   ├── AuthForm.tsx           # Login/signup form
│   └── ProtectedRoute.tsx     # Route protection wrapper
├── lib/
│   ├── store.ts               # Zustand store & utilities
│   └── auth.tsx               # Authentication context
├── tailwind.config.ts         # Tailwind customization
├── tsconfig.json              # TypeScript configuration
└── package.json               # Dependencies
```

## 🎨 Key Components

### Dashboard
Main orchestrator with tab navigation between Round-Up Savings and Subscription Manager. Manages user-specific state and passes data to child components.

### Round-Up Components

**BalanceCard**  
Animated balance cards with gradient backgrounds and hover effects for Main Account and Virtual Piggy Bank. Piggy Bank card includes a "Withdraw to Main" button when balance is available.

**WithdrawModal**
Beautiful modal for transferring savings from Piggy Bank to Main Account with:
- Visual flow diagram showing transfer direction
- Custom amount input with validation
- Quick select buttons (25%, 50%, 75%, 100%)
- Real-time preview of remaining balance
- Success animation on completion

**TransactionForm**
Interactive form with live round-up preview, amount validation, and success notifications.

**TransactionHistory**
Animated transaction list with detailed breakdown of spending and savings.

**StatisticsGrid**
Real-time statistics showing total transactions, spending, savings, and average round-ups.

### Subscription Components

**SubscriptionManager**
Central hub for subscription management with filtering, sorting, and analytics dashboard.

**SubscriptionCard**
Individual subscription cards with status badges, countdown timers, and action buttons (pause/resume/delete).

**AddSubscriptionModal**
Beautiful modal form with emoji picker, color selector, and comprehensive input fields.

**SubscriptionStats**
Analytics panel showing monthly/yearly costs, active subscription count, and upcoming renewals.

**NotificationBanner**
Alert system displaying subscriptions renewing within 7 days with formatted details.

### Intelligence Layer

**SmartInsights**
AI-powered insights engine that analyzes spending patterns and provides actionable recommendations:
- Subscription vs savings ratio analysis
- Top spending category identification
- Balance health warnings
- Savings optimization suggestions
- Bundle opportunity detection

## 🔧 Configuration

### Tailwind Configuration
Custom animations and utilities are defined in `tailwind.config.ts`:
- Fade-in animations
- Slide animations  
- Scale transitions
- Custom scrollbar styles

### TypeScript Configuration
Strict mode enabled for better type safety with path aliases configured.

## 🚀 Deployment

### Vercel (Recommended)

```bash
vercel --prod
```

Or connect your GitHub repository to Vercel for automatic deployments.

### Other Platforms
Build the static export:

```bash
npm run build
```

Deploy the `.next` folder to any static hosting service.

## 📝 License

MIT License - Feel free to use this project however you'd like!

## 🤝 Contributing

Contributions are welcome! Feel free to open issues or submit PRs.

## 💡 Benefits & Use Cases

### For Individuals
- **Painless Savings**: Save money without thinking about it
- **Subscription Control**: Never miss a renewal or overspend on unused services
- **Financial Awareness**: Visual insights into spending habits
- **Budget Planning**: See monthly/yearly subscription costs at a glance

### For Families
- **Shared Subscriptions**: Track family streaming, software, and utility services
- **Cost Optimization**: Identify duplicate subscriptions across family members
- **Renewal Alerts**: Never miss important family subscription renewals

### For Businesses
- **SaaS Management**: Track all business software subscriptions
- **Cost Analysis**: Understand monthly software expenses
- **Team Efficiency**: Ensure no duplicate tools are being purchased

## 🎯 Problem Solved

### The Problem
1. **Hidden Costs**: People often underestimate total subscription spending
2. **Forgotten Services**: Unused subscriptions continue charging monthly
3. **No Savings Habit**: Hard to maintain consistent saving behavior
4. **Renewal Surprises**: Unexpected charges catch users off-guard
5. **Budget Blindness**: Lack of visibility into recurring expenses

### Our Solution
1. **Automatic Savings**: Round-up system makes saving effortless
2. **Centralized Tracking**: All subscriptions in one beautiful dashboard
3. **Proactive Alerts**: 7-day advance notifications prevent surprises
4. **Smart Insights**: AI-powered analysis reveals spending patterns
5. **Visual Clarity**: Beautiful UI makes financial data easy to understand

## 🚀 Future Enhancements

- [x] ~~Charts and visualizations~~ *(Smart Insights implemented)*
- [x] ~~Subscription tracking~~ *(Complete subscription manager)*
- [x] ~~Renewal alerts~~ *(7-day advance notifications)*
- [ ] Real bank API integration
- [ ] Monthly/weekly savings goals with progress tracking
- [ ] Export transaction and subscription history (CSV/PDF)
- [ ] Dark mode toggle
- [ ] Multiple piggy banks for different goals
- [ ] Savings challenges and gamification
- [ ] Email/SMS notifications for renewals
- [ ] Shared family accounts
- [ ] Bill splitting functionality
- [ ] Investment recommendations based on savings

---

Built with ❤️ using modern web technologies for financial wellness

## 🏗️ Architecture & Approach

### State Management Strategy
- **Zustand**: Lightweight state management with React hooks
- **User Isolation**: Factory pattern (`createUserStore`) creates separate store instances per user
- **Persistence**: Automatic localStorage sync with user-specific keys
- **Type Safety**: Full TypeScript integration for compile-time error catching

### Data Flow
```
User Login → AuthContext → Dashboard → User-specific Store
                                    ↓
            Transaction/Subscription Components (read/write)
                                    ↓
                    localStorage (auto-persisted)
```

### Component Architecture
- **Container-Presenter Pattern**: Dashboard acts as container, passing data/functions to presenters
- **Prop-based Communication**: Child components receive store access via props (not direct store hooks)
- **Single Source of Truth**: One store instance per user, passed down component tree

### Security & Data Isolation
- Each user gets unique localStorage key: `roundup-savings-storage-{userId}`
- No data bleeding between users
- Logout clears current user data from memory (persists in localStorage)

### Performance Optimizations
- React 18 with automatic batching
- Framer Motion layout animations with GPU acceleration
- Zustand's selector-based subscriptions (re-render only on relevant changes)
- Next.js 14 App Router with automatic code splitting

### Design System
- **Gradient Theme**: Consistent gradient cards throughout (blue-cyan, emerald-teal, indigo-purple)
- **Animation Patterns**: Fade-in, slide-up, scale animations on all interactive elements
- **Responsive Grid**: Mobile-first design with responsive breakpoints
- **Accessibility**: Semantic HTML, ARIA labels, keyboard navigation support

## 📊 Technical Highlights

### Round-Up Algorithm
```typescript
calculateRoundup(amount: number, roundTo: number): number {
  if (amount <= 0) return 0;
  const remainder = amount % roundTo;
  if (remainder === 0) return 0;
  return roundTo - remainder;
}
```

### Subscription Renewal Detection
```typescript
getUpcomingRenewals(days: number): Subscription[] {
  const now = new Date();
  const futureDate = new Date(now.getTime() + days * 24 * 60 * 60 * 1000);
  
  return activeSubscriptions.filter(sub => {
    const renewalDate = new Date(sub.renewalDate);
    return renewalDate >= now && renewalDate <= futureDate;
  });
}
```

### Smart Insights Logic
- Compares subscription spending vs round-up savings
- Calculates monthly burn rate and balance runway
- Detects spending patterns by category
- Provides contextual recommendations

---

Built with ❤️ using modern web technologies for financial wellness and smart money management
