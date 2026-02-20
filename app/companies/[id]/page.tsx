"use client";

import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import CompanyCard from "@/components/CompanyCard";
import EnrichmentPanel from "@/components/EnrichmentPanel";
import SignalsTimeline from "@/components/SignalsTimeline";
import { mockCompanies } from "@/data/companies";
import { EnrichmentData } from "@/types";

export default function CompanyDetailPage() {
  const params = useParams();
  const id = params?.id as string;
  const company = mockCompanies.find((c) => c.id === id);

  const [enrichmentData, setEnrichmentData] = useState<EnrichmentData | null>(null);
  const [loading, setLoading] = useState(false);
  const [notes, setNotes] = useState("");

  useEffect(() => {
    if (id) {
      const savedNotes = localStorage.getItem(`notes-${id}`);
      if (savedNotes) setNotes(savedNotes);
    }
  }, [id]);

  const handleEnrich = async () => {
    if (!company) return;

    setLoading(true);
    try {
      const response = await fetch("/api/enrich", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ website: company.website }),
      });

      if (response.ok) {
        const data = await response.json();
        setEnrichmentData(data);
      } else {
        alert("Failed to enrich data");
      }
    } catch (error) {
      console.error("Enrichment error:", error);
      alert("Error enriching data");
    } finally {
      setLoading(false);
    }
  };

  const handleSaveNotes = () => {
    if (id) {
      localStorage.setItem(`notes-${id}`, notes);
      alert("Notes saved!");
    }
  };

  const handleAddToList = () => {
    const lists = JSON.parse(localStorage.getItem("lists") || "[]");
    if (lists.length === 0) {
      alert("No lists available. Create a list first!");
      return;
    }

    const listName = prompt("Enter list name:");
    if (!listName) return;

    let list = lists.find((l: any) => l.name === listName);
    if (!list) {
      list = {
        id: Date.now().toString(),
        name: listName,
        companyIds: [],
        createdAt: new Date().toISOString(),
      };
      lists.push(list);
    }

    if (!list.companyIds.includes(id)) {
      list.companyIds.push(id);
      localStorage.setItem("lists", JSON.stringify(lists));
      alert(`Added to ${listName}!`);
    } else {
      alert("Company already in this list");
    }
  };

  if (!company) {
    return (
      <div className="p-8">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-2xl font-bold text-gray-900">Company not found</h1>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <div className="mb-6">
          <CompanyCard company={company} />
        </div>

        <div className="flex gap-4 mb-6">
          <button
            onClick={handleEnrich}
            disabled={loading}
            className="px-6 py-2.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 transition-colors font-medium"
          >
            {loading ? "Enriching..." : "🔍 Enrich"}
          </button>
          <button
            onClick={handleAddToList}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            💾 Save to List
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          <div className="lg:col-span-2">
            <EnrichmentPanel data={enrichmentData} loading={loading} />
          </div>
          <div>
            <SignalsTimeline />
          </div>
        </div>

        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Notes</h3>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Add your notes about this company..."
            className="w-full h-32 px-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          />
          <button
            onClick={handleSaveNotes}
            className="mt-3 px-4 py-2 bg-gray-900 text-white rounded-lg hover:bg-gray-800 transition-colors"
          >
            Save Notes
          </button>
        </div>
      </div>
    </div>
  );
}
