# MealMatch 🍽️

MealMatch is a modern web application that connects food donors with those in need. Our platform reduces food waste and addresses food insecurity by creating an efficient system for food donation and redistribution.

## ✨ Features

### For Donors
- **Easy Donation Process**: Submit food donations with detailed information including photos
- **Donation Tracking**: Monitor the status and claims of your donations
- **Organization Profiles**: Support for restaurants, catering services, marriage halls, and individuals

### For Recipients
- **Browse Available Donations**: View available food donations in real-time
- **Detailed Information**: See food descriptions, quantities, expiry times, and pickup locations
- **Simple Claiming**: One-click process to claim needed food items
- **Claim History**: Track all your claimed donations

## 🚀 Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Backend**: Supabase (PostgreSQL + RESTful APIs)
- **Authentication**: Supabase Auth with auto-confirmation
- **Storage**: Supabase Storage for food images
- **Build Tool**: Vite
- **Routing**: React Router v6

## � Getting Started

### Prerequisites

- Node.js (v18 or newer)
- npm or yarn
- Supabase account

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/sheetu89/mealmatch.git
cd mealmatch
```

2. **Install dependencies**
```bash
npm install
```

3. **Set up environment variables**

Create a `.env` file in the root directory:
```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

4. **Set up Supabase**

Login to Supabase CLI:
```bash
npx supabase login
```

Link your project:
```bash
npx supabase link --project-ref your_project_ref
```

Apply database migrations:
```bash
npx supabase db push
```

5. **Start the development server**
```bash
npm run dev
```

6. **Open your browser** at `http://localhost:5173`

## 🗄️ Database Schema

### Tables

**profiles**
- User information with roles (donor/recipient/volunteer)
- Organization types (restaurant, catering, NGO, individual, etc.)
- Linked to Supabase Auth users

**donations**
- Food listings with descriptions and quantities
- Pickup locations and instructions
- Expiry times and images
- Status tracking (available/claimed/completed)
- Claimed by information and timestamps 

## 📱 Main Application Flows

### Donor Flow
1. Sign up/Sign in as a donor
2. Submit food donation with details
3. View donation status and track claims

### Recipient Flow
1. Browse available food donations
2. View donation details
3. Claim food for pickup
4. Track claimed donations

## 💫 Our Mission

MealMatch aims to create a bridge between food surplus and food scarcity. We believe that no food should go to waste while people go hungry.

---

<p align="center">Made with ❤️ to fight food waste and hunger</p>