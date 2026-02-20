import Link from "next/link";

export default function Home() {
  return (
    <div className="p-8">
      <div className="max-w-6xl mx-auto">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          VC Intelligence Interface
        </h1>
        <p className="text-xl text-gray-600 mb-8">
          Discover and enrich startup data for better investment decisions
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Link
            href="/companies"
            className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-3">🏢</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Browse Companies
            </h2>
            <p className="text-gray-600">
              Search and filter through our database of startups
            </p>
          </Link>

          <Link
            href="/lists"
            className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-3">📋</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Manage Lists
            </h2>
            <p className="text-gray-600">
              Organize companies into custom lists for tracking
            </p>
          </Link>

          <Link
            href="/saved"
            className="bg-white p-6 rounded-lg border border-gray-200 hover:shadow-lg transition-shadow"
          >
            <div className="text-4xl mb-3">🔖</div>
            <h2 className="text-xl font-semibold text-gray-900 mb-2">
              Saved Searches
            </h2>
            <p className="text-gray-600">
              Quick access to your frequently used search queries
            </p>
          </Link>
        </div>

        <div className="mt-12 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            💡 Getting Started
          </h3>
          <ul className="space-y-2 text-gray-700">
            <li>• Browse companies and use filters to find relevant startups</li>
            <li>• Click on any company to view detailed information</li>
            <li>• Use the &ldquo;Enrich&rdquo; button to fetch live data from the web</li>
            <li>• Save companies to lists for organized tracking</li>
            <li>• Export lists as CSV or JSON for further analysis</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
