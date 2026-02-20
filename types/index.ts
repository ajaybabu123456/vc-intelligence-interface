export interface Company {
  id: string;
  name: string;
  website: string;
  industry: string;
  stage: string;
  location: string;
  tags: string[];
  description: string;
  foundedYear: number;
}

export interface EnrichmentData {
  summary: string;
  whatTheyDo: string[];
  keywords: string[];
  derivedSignals: string[];
  sources: EnrichmentSource[];
}

export interface EnrichmentSource {
  url: string;
  timestamp: string;
}

export interface SavedList {
  id: string;
  name: string;
  companyIds: string[];
  createdAt: string;
}

export interface SavedSearch {
  id: string;
  name: string;
  filters: SearchFilters;
  createdAt: string;
}

export interface SearchFilters {
  query?: string;
  industry?: string;
  stage?: string;
  location?: string;
}
