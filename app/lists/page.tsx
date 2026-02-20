"use client";

import { useState, useEffect } from "react";
import { SavedList } from "@/types";
import { mockCompanies } from "@/data/companies";

export default function ListsPage() {
  const [lists, setLists] = useState<SavedList[]>([]);
  const [newListName, setNewListName] = useState("");

  useEffect(() => {
    const savedLists = JSON.parse(localStorage.getItem("lists") || "[]");
    setLists(savedLists);
  }, []);

  const createList = () => {
    if (!newListName.trim()) return;

    const newList: SavedList = {
      id: Date.now().toString(),
      name: newListName,
      companyIds: [],
      createdAt: new Date().toISOString(),
    };

    const updatedLists = [...lists, newList];
    setLists(updatedLists);
    localStorage.setItem("lists", JSON.stringify(updatedLists));
    setNewListName("");
  };

  const deleteList = (id: string) => {
    const updatedLists = lists.filter((list) => list.id !== id);
    setLists(updatedLists);
    localStorage.setItem("lists", JSON.stringify(updatedLists));
  };

  const removeCompanyFromList = (listId: string, companyId: string) => {
    const updatedLists = lists.map((list) => {
      if (list.id === listId) {
        return {
          ...list,
          companyIds: list.companyIds.filter((id) => id !== companyId),
        };
      }
      return list;
    });
    setLists(updatedLists);
    localStorage.setItem("lists", JSON.stringify(updatedLists));
  };

  const exportList = (list: SavedList, format: "csv" | "json") => {
    const companies = mockCompanies.filter((c) => list.companyIds.includes(c.id));

    if (format === "json") {
      const dataStr = JSON.stringify(companies, null, 2);
      const dataBlob = new Blob([dataStr], { type: "application/json" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${list.name}.json`;
      link.click();
    } else {
      const headers = ["Name", "Industry", "Stage", "Location", "Website"];
      const rows = companies.map((c) => [c.name, c.industry, c.stage, c.location, c.website]);
      const csv = [headers, ...rows].map((row) => row.join(",")).join("\n");
      const dataBlob = new Blob([csv], { type: "text/csv" });
      const url = URL.createObjectURL(dataBlob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `${list.name}.csv`;
      link.click();
    }
  };

  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Lists</h1>

        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New List</h2>
          <div className="flex gap-3">
            <input
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="List name..."
              className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
              onClick={createList}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Create
            </button>
          </div>
        </div>

        <div className="space-y-4">
          {lists.length === 0 ? (
            <div className="bg-white rounded-lg border border-gray-200 p-8 text-center">
              <p className="text-gray-500">No lists yet. Create one to get started!</p>
            </div>
          ) : (
            lists.map((list) => {
              const companies = mockCompanies.filter((c) => list.companyIds.includes(c.id));

              return (
                <div key={list.id} className="bg-white rounded-lg border border-gray-200 p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-semibold text-gray-900">{list.name}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        {companies.length} companies • Created{" "}
                        {new Date(list.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => exportList(list, "csv")}
                        className="px-3 py-1.5 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Export CSV
                      </button>
                      <button
                        onClick={() => exportList(list, "json")}
                        className="px-3 py-1.5 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                      >
                        Export JSON
                      </button>
                      <button
                        onClick={() => deleteList(list.id)}
                        className="px-3 py-1.5 text-sm bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>

                  {companies.length === 0 ? (
                    <p className="text-gray-500 text-sm">No companies in this list yet</p>
                  ) : (
                    <div className="space-y-2">
                      {companies.map((company) => (
                        <div
                          key={company.id}
                          className="flex justify-between items-center p-3 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-gray-900">{company.name}</p>
                            <p className="text-sm text-gray-600">
                              {company.industry} • {company.stage}
                            </p>
                          </div>
                          <button
                            onClick={() => removeCompanyFromList(list.id, company.id)}
                            className="text-red-600 hover:text-red-800 text-sm font-medium transition-colors"
                          >
                            Remove
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
