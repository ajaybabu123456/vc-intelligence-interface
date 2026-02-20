"use client";

import { EnrichmentData } from "@/types";

interface EnrichmentPanelProps {
  data: EnrichmentData | null;
  loading: boolean;
}

export default function EnrichmentPanel({ data, loading }: EnrichmentPanelProps) {
  if (loading) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-3 text-gray-600">Enriching data...</span>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white rounded-lg border border-gray-200 p-6">
        <p className="text-gray-500 text-center py-8">
          Click &ldquo;Enrich&rdquo; to fetch live data about this company
        </p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6 space-y-6">
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Summary</h3>
        <p className="text-gray-600">{data.summary}</p>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">What They Do</h3>
        <ul className="space-y-2">
          {data.whatTheyDo.map((item, index) => (
            <li key={index} className="flex items-start">
              <span className="text-blue-600 mr-2">•</span>
              <span className="text-gray-600">{item}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Keywords</h3>
        <div className="flex flex-wrap gap-2">
          {data.keywords.map((keyword) => (
            <span
              key={keyword}
              className="px-3 py-1 text-sm bg-blue-50 text-blue-700 rounded-md font-medium"
            >
              {keyword}
            </span>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Derived Signals</h3>
        <ul className="space-y-2">
          {data.derivedSignals.map((signal, index) => (
            <li key={index} className="flex items-start">
              <span className="text-green-600 mr-2">✓</span>
              <span className="text-gray-600">{signal}</span>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-2">Sources</h3>
        <ul className="space-y-2">
          {data.sources.map((source, index) => (
            <li key={index} className="text-sm">
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:text-blue-800 transition-colors"
              >
                {source.url}
              </a>
              <span className="text-gray-500 ml-2">
                {new Date(source.timestamp).toLocaleString()}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
