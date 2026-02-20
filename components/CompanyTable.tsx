"use client";

import { Company } from "@/types";
import Link from "next/link";
import { useState } from "react";

interface CompanyTableProps {
  companies: Company[];
}

type SortKey = keyof Company;

export default function CompanyTable({ companies }: CompanyTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("name");
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("asc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortOrder("asc");
    }
  };

  const sortedCompanies = [...companies].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    
    if (typeof aVal === "string" && typeof bVal === "string") {
      return sortOrder === "asc" 
        ? aVal.localeCompare(bVal)
        : bVal.localeCompare(aVal);
    }
    
    if (typeof aVal === "number" && typeof bVal === "number") {
      return sortOrder === "asc" ? aVal - bVal : bVal - aVal;
    }
    
    return 0;
  });

  return (
    <div className="overflow-x-auto bg-white rounded-lg border border-gray-200">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {["name", "industry", "stage", "location", "foundedYear"].map((key) => (
              <th
                key={key}
                onClick={() => handleSort(key as SortKey)}
                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider cursor-pointer hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-1">
                  {key === "foundedYear" ? "Founded" : key}
                  {sortKey === key && (
                    <span>{sortOrder === "asc" ? "↑" : "↓"}</span>
                  )}
                </div>
              </th>
            ))}
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200">
          {sortedCompanies.map((company) => (
            <tr key={company.id} className="hover:bg-gray-50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="font-medium text-gray-900">{company.name}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {company.industry}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className="px-2.5 py-1 text-xs font-medium rounded-full bg-blue-50 text-blue-700">
                  {company.stage}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {company.location}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-gray-600">
                {company.foundedYear}
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <Link
                  href={`/companies/${company.id}`}
                  className="text-blue-600 hover:text-blue-800 font-medium transition-colors"
                >
                  View →
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
