"use client";

import { useState, useMemo } from "react";
import SearchBar from "@/components/SearchBar";
import CompanyTable from "@/components/CompanyTable";
import { mockCompanies } from "@/data/companies";
import { SearchFilters } from "@/types";

export default function CompaniesPage() {
  const [filters, setFilters] = useState<SearchFilters>({});
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const industries = [...new Set(mockCompanies.map((c) => c.industry))];
  const stages = [...new Set(mockCompanies.map((c) => c.stage))];
  const locations = [...new Set(mockCompanies.map((c) => c.location))];

  const filteredCompanies = useMemo(() => {
    return mockCompanies.filter((company) => {
      if (filters.query && !company.name.toLowerCase().includes(filters.query.toLowerCase())) {
        return false;
      }
      if (filters.industry && company.industry !== filters.industry) {
        return false;
      }
      if (filters.stage && company.stage !== filters.stage) {
        return false;
      }
      if (filters.location && company.location !== filters.location) {
        return false;
      }
      return true;
    });
  }, [filters]);

  const totalPages = Math.ceil(filteredCompanies.length / itemsPerPage);
  const paginatedCompanies = filteredCompanies.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSaveSearch = () => {
    const savedSearches = JSON.parse(localStorage.getItem("savedSearches") || "[]");
    const newSearch = {
      id: Date.now().toString(),
      name: `Search ${savedSearches.length + 1}`,
      filters,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem("savedSearches", JSON.stringify([...savedSearches, newSearch]));
    alert("Search saved!");
  };

  return (
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-3xl font-bold text-gray-900">Companies</h1>
          <button
            onClick={handleSaveSearch}
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Search
          </button>
        </div>

        <div className="mb-6">
          <SearchBar
            onSearch={(query) => setFilters({ ...filters, query })}
            placeholder="Search companies by name..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <select
            value={filters.industry || ""}
            onChange={(e) => setFilters({ ...filters, industry: e.target.value || undefined })}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Industries</option>
            {industries.map((industry) => (
              <option key={industry} value={industry}>
                {industry}
              </option>
            ))}
          </select>

          <select
            value={filters.stage || ""}
            onChange={(e) => setFilters({ ...filters, stage: e.target.value || undefined })}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Stages</option>
            {stages.map((stage) => (
              <option key={stage} value={stage}>
                {stage}
              </option>
            ))}
          </select>

          <select
            value={filters.location || ""}
            onChange={(e) => setFilters({ ...filters, location: e.target.value || undefined })}
            className="px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">All Locations</option>
            {locations.map((location) => (
              <option key={location} value={location}>
                {location}
              </option>
            ))}
          </select>
        </div>

        <div className="mb-4 text-sm text-gray-600">
          Showing {paginatedCompanies.length} of {filteredCompanies.length} companies
        </div>

        <CompanyTable companies={paginatedCompanies} />

        {totalPages > 1 && (
          <div className="mt-6 flex justify-center gap-2">
            <button
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              disabled={currentPage === 1}
              className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
            >
              Previous
            </button>
            <span className="px-4 py-2">
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              disabled={currentPage === totalPages}
              className="px-4 py-2 border border-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-50 transition-colors"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
