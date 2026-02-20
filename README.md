# VC Intelligence Interface

A production-quality MVP web application for venture capital startup discovery with live enrichment capabilities.

## Features

- **Company Discovery**: Browse, search, and filter through a database of startups
- **Live Enrichment**: Fetch and analyze real-time data from company websites
- **Smart Organization**: Create custom lists to track and organize companies
- **Saved Searches**: Save frequently used search queries for quick access
- **Data Export**: Export company lists as CSV or JSON for further analysis
- **Notes & Tracking**: Add notes and track signals for each company

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Storage**: LocalStorage for client-side persistence
- **Deployment**: Vercel-ready

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd "Xartup Fellowship"
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file (optional):
```bash
cp .env.example .env.local
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## Project Structure

```
├── app/
│   ├── api/
│   │   └── enrich/          # Enrichment API endpoint
│   ├── companies/           # Company pages
│   │   ├── [id]/           # Individual company detail
│   │   └── page.tsx        # Company list
│   ├── lists/              # Lists management
│   ├── saved/              # Saved searches
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Home page
├── components/
│   ├── CompanyCard.tsx     # Company overview card
│   ├── CompanyTable.tsx    # Sortable company table
│   ├── EnrichmentPanel.tsx # Enrichment data display
│   ├── KeywordTags.tsx     # Keyword display
│   ├── SearchBar.tsx       # Search component
│   ├── Sidebar.tsx         # Navigation sidebar
│   └── SignalsTimeline.tsx # Activity timeline
├── data/
│   └── companies.ts        # Mock company data
└── types/
    └── index.ts            # TypeScript interfaces
```

## Usage

### Browsing Companies

1. Navigate to the "Companies" page
2. Use filters to narrow down by industry, stage, or location
3. Sort columns by clicking on headers
4. Click "View" to see detailed company information

### Enriching Data

1. Open a company detail page
2. Click the "Enrich" button
3. Wait for the system to fetch live data
4. View extracted insights, keywords, and signals

### Managing Lists

1. Go to the "Lists" page
2. Create a new list with a custom name
3. Add companies from their detail pages
4. Export lists as CSV or JSON

### Saving Searches

1. Configure filters on the Companies page
2. Click "Save Search"
3. Access saved searches from the "Saved Searches" page
4. Re-run searches with one click

## API Integration

The enrichment API is located at `/app/api/enrich/route.ts`. To integrate with real data sources:

1. Add your API keys to `.env.local`:
```env
OPENAI_API_KEY=your_key_here
ENRICHMENT_API_KEY=your_key_here
```

2. Update the enrichment logic in `route.ts` to call actual services
3. Parse and structure the response data

## Deployment

### Deploy to Vercel (Recommended - 2 minutes)

#### Option 1: Deploy with Vercel CLI (Fastest)

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel
```

4. For production deployment:
```bash
vercel --prod
```

#### Option 2: Deploy via GitHub

1. Push your code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/yourusername/vc-intelligence.git
git push -u origin main
```

2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy" (no configuration needed!)

Your app will be live at: `https://your-project.vercel.app`

### Other Platforms

#### Netlify
```bash
npm run build
# Deploy the .next folder
```

#### Railway
```bash
# Connect your GitHub repo and deploy automatically
```

#### Self-Hosted
```bash
npm run build
npm start
# App runs on port 3000
```

## Features to Add

- [ ] User authentication and accounts
- [ ] Real-time data enrichment with external APIs
- [ ] Advanced filtering and search
- [ ] Email notifications and alerts
- [ ] Team collaboration features
- [ ] Database integration (PostgreSQL/MongoDB)
- [ ] Analytics and insights dashboard

## Contributing

This is a fellowship assessment project. Contributions are welcome after review.

## License

Proprietary - Xartup Fellowship Assessment

## Support

For questions or issues, please contact the development team.

---

Built with ❤️ for the Xartup Fellowship Program
