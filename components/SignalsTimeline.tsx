"use client";

interface Signal {
  id: string;
  type: string;
  message: string;
  timestamp: string;
}

interface SignalsTimelineProps {
  signals?: Signal[];
}

export default function SignalsTimeline({ signals = [] }: SignalsTimelineProps) {
  // Default signals if none provided
  const defaultSignals: Signal[] = [
    {
      id: "1",
      type: "funding",
      message: "Company profile viewed",
      timestamp: new Date().toISOString(),
    },
  ];

  const displaySignals = signals.length > 0 ? signals : defaultSignals;

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Signals Timeline</h3>
      <div className="space-y-4">
        {displaySignals.map((signal) => (
          <div key={signal.id} className="flex gap-3">
            <div className="flex-shrink-0">
              <div className="w-2 h-2 mt-2 rounded-full bg-blue-600"></div>
            </div>
            <div className="flex-1">
              <p className="text-gray-900 font-medium">{signal.message}</p>
              <p className="text-sm text-gray-500 mt-1">
                {new Date(signal.timestamp).toLocaleString()}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
