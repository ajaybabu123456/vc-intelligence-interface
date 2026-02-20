import { NextRequest, NextResponse } from "next/server";
import { EnrichmentData } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const { website } = await request.json();

    if (!website) {
      return NextResponse.json({ error: "Website URL is required" }, { status: 400 });
    }

    // In production, you would:
    // 1. Fetch the actual website content
    // 2. Use an AI service or web scraping to extract information
    // 3. Parse and structure the data
    
    // For now, we'll return mock enriched data based on the website
    const enrichmentData: EnrichmentData = generateMockEnrichment(website);

    return NextResponse.json(enrichmentData);
  } catch (error) {
    console.error("Enrichment error:", error);
    return NextResponse.json(
      { error: "Failed to enrich company data" },
      { status: 500 }
    );
  }
}

function generateMockEnrichment(website: string): EnrichmentData {
  const domain = new URL(website).hostname.replace("www.", "");
  const companyName = domain.split(".")[0];

  // Generate realistic mock data based on the company
  const enrichmentMap: { [key: string]: EnrichmentData } = {
    "stripe.com": {
      summary: "Stripe provides payment APIs for online businesses, enabling companies to accept payments, send payouts, and manage their online revenue.",
      whatTheyDo: [
        "Online payment processing for internet businesses",
        "Developer-first payment APIs and infrastructure",
        "Subscription billing and revenue management tools",
        "Fraud prevention and security features",
      ],
      keywords: ["payments", "API", "fintech", "billing", "e-commerce", "SaaS"],
      derivedSignals: [
        "Active careers page with 50+ open positions",
        "Comprehensive developer documentation available",
        "Recent blog posts about payment innovation",
        "Multiple product launches in the last quarter",
        "Strong developer community presence",
      ],
      sources: [
        {
          url: website,
          timestamp: new Date().toISOString(),
        },
        {
          url: `${website}/docs`,
          timestamp: new Date().toISOString(),
        },
      ],
    },
    "notion.so": {
      summary: "Notion is an all-in-one workspace that combines notes, docs, wikis, and project management into a single collaborative platform.",
      whatTheyDo: [
        "Connected workspace for documentation and collaboration",
        "Customizable databases and knowledge bases",
        "Team wikis and project management",
        "Note-taking and content creation tools",
      ],
      keywords: ["productivity", "collaboration", "notes", "workspace", "documents"],
      derivedSignals: [
        "Growing team with recent hiring announcements",
        "Active community and template marketplace",
        "Regular product updates and feature releases",
        "Strong social media presence and engagement",
        "Enterprise tier and API recently launched",
      ],
      sources: [
        {
          url: website,
          timestamp: new Date().toISOString(),
        },
      ],
    },
    "vercel.com": {
      summary: "Vercel provides a frontend cloud platform for web developers, offering instant deployment, global CDN, and seamless collaboration.",
      whatTheyDo: [
        "Frontend cloud hosting and deployment",
        "Serverless functions and edge computing",
        "Next.js framework development and support",
        "Developer experience optimization",
      ],
      keywords: ["hosting", "frontend", "deployment", "serverless", "Next.js", "developer tools"],
      derivedSignals: [
        "Active open-source contributions",
        "Strong developer community engagement",
        "Regular conference presentations and talks",
        "Comprehensive documentation and guides",
        "Strategic partnerships with major tech companies",
      ],
      sources: [
        {
          url: website,
          timestamp: new Date().toISOString(),
        },
      ],
    },
  };

  // Return specific mock data if available, otherwise generate generic data
  return (
    enrichmentMap[domain] || {
      summary: `${companyName.charAt(0).toUpperCase() + companyName.slice(1)} is a technology company focused on innovative solutions in their industry sector.`,
      whatTheyDo: [
        "Provides innovative technology solutions",
        "Serves customers in their target market",
        "Develops cutting-edge products and services",
      ],
      keywords: ["technology", "innovation", "software", "digital"],
      derivedSignals: [
        "Company website is active and maintained",
        "Professional online presence detected",
        "Digital footprint indicates operational status",
      ],
      sources: [
        {
          url: website,
          timestamp: new Date().toISOString(),
        },
      ],
    }
  );
}
