"use client";

import { useState, useEffect } from "react";
import { SavedSearch } from "@/types";
import { useRouter } from "next/navigation";

export default function SavedPage() {
  const [savedSearches, setSavedSearches] = useState<SavedSearch[]>([]);
  const router = useRouter();

  useEffect(() => {
    const searches = JSON.parse(localStorage.getItem("savedSearches") || "[]");
    setSavedSearches(searches);
  }, []);

  const deleteSearch = (id: string) => {
    const updated = savedSearches.filter((s) => s.id !== id);
    setSavedSearches(updated);
    localStorage.setItem("savedSearches", JSON.stringify(updated));
  };

  const runSearch = (search: SavedSearch) => {
    const params = new URLSearchParams();
    if (search.filters.query) params.set("query", search.filters.query);
    if (search.filters.industry) params.set("industry", search.filters.industry);
    if (search.filters.stage) params.set("stage", search.filters.stage);
    if (search.filters.location) params.set("location", search.filters.location);

    router.push(`/companies?${params.toString()}`);
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Saved Searches</h1>

        {savedSearches.length === 0 ? (
          <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
            <p className="text-gray-500">
              No saved searches yet. Save a search from the Companies page!
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {savedSearches.map((search) => (
              <div key={search.id} className="bg-white rounded-lg border border-gray-200 p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{search.name}</h3>
                    <div className="space-y-1 text-sm text-gray-600">
                      {search.filters.query && (
                        <p>
                          <span className="font-medium">Query:</span> {search.filters.query}
                        </p>
                      )}
                      {search.filters.industry && (
                        <p>
                          <span className="font-medium">Industry:</span> {search.filters.industry}
                        </p>
                      )}
                      {search.filters.stage && (
                        <p>
                          <span className="font-medium">Stage:</span> {search.filters.stage}
                        </p>
                      )}
                      {search.filters.location && (
                        <p>
                          <span className="font-medium">Location:</span> {search.filters.location}
                        </p>
                      )}
                    </div>
                    <p className="text-xs text-gray-500 mt-2">
                      Saved on {new Date(search.createdAt).toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
                      onClick={() => runSearch(search)}
                      className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
                    >
                      Run Search
                    </button>
                    <button
                      onClick={() => deleteSearch(search.id)}
                      className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
