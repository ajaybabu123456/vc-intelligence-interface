"use client";

import { Company } from "@/types";

interface CompanyCardProps {
  company: Company;
}

export default function CompanyCard({ company }: CompanyCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-900">{company.name}</h2>
          <a
            href={company.website}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 hover:text-blue-800 text-sm mt-1 inline-block transition-colors"
          >
            {company.website}
          </a>
        </div>
        <span className="px-3 py-1 text-sm font-medium rounded-full bg-blue-50 text-blue-700">
          {company.stage}
        </span>
      </div>

      <p className="text-gray-600 mb-4">{company.description}</p>

      <div className="grid grid-cols-2 gap-4 mb-4">
        <div>
          <span className="text-sm text-gray-500">Industry</span>
          <p className="font-medium text-gray-900">{company.industry}</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Location</span>
          <p className="font-medium text-gray-900">{company.location}</p>
        </div>
        <div>
          <span className="text-sm text-gray-500">Founded</span>
          <p className="font-medium text-gray-900">{company.foundedYear}</p>
        </div>
      </div>

      <div>
        <span className="text-sm text-gray-500 block mb-2">Tags</span>
        <div className="flex flex-wrap gap-2">
          {company.tags.map((tag) => (
            <span
              key={tag}
              className="px-2.5 py-1 text-sm bg-gray-100 text-gray-700 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
