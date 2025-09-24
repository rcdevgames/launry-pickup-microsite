// Shimmer Loading Component: Efek loading yang elegan untuk pricing cards
// Fitur: Animated shimmer effect, responsive, theme-aware
import React from 'react';

function Shimmer() {
  return (
    <section className="bg-[var(--card-bg)] p-6 rounded-lg shadow-md border border-[var(--border)]">
      <div className="text-center mb-6">
        <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-48 mx-auto mb-2 shimmer"></div>
        <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-64 mx-auto shimmer"></div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[1, 2, 3].map((i) => (
          <div key={i} className="p-6 rounded-lg border-2 border-gray-200 dark:border-gray-600">
            {/* Popular badge shimmer */}
            <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded-full w-24 shimmer"></div>
            </div>

            <div className="text-center mb-4">
              <div className="h-6 bg-gray-300 dark:bg-gray-600 rounded w-32 mx-auto mb-2 shimmer"></div>
              <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-40 mx-auto mb-2 shimmer"></div>
              <div className="flex items-baseline justify-center mb-2">
                <div className="h-8 bg-gray-300 dark:bg-gray-600 rounded w-20 shimmer"></div>
                <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-8 ml-1 shimmer"></div>
              </div>
            </div>

            <ul className="space-y-2 mb-6">
              {[1, 2, 3, 4].map((j) => (
                <li key={j} className="flex items-start">
                  <div className="w-4 h-4 bg-gray-300 dark:bg-gray-600 rounded mr-2 mt-0.5 shimmer"></div>
                  <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded flex-1 shimmer"></div>
                </li>
              ))}
            </ul>

            <div className="h-10 bg-gray-300 dark:bg-gray-600 rounded w-full shimmer"></div>
          </div>
        ))}
      </div>

      <div className="mt-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-700 rounded-md">
        <div className="flex items-start">
          <div className="w-5 h-5 bg-gray-300 dark:bg-gray-600 rounded mr-2 shimmer"></div>
          <div className="flex-1">
            <div className="h-4 bg-gray-300 dark:bg-gray-600 rounded w-24 mb-1 shimmer"></div>
            <div className="h-3 bg-gray-300 dark:bg-gray-600 rounded w-full shimmer"></div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .shimmer {
          background: linear-gradient(90deg,
            var(--shimmer-from, #f0f0f0) 25%,
            var(--shimmer-to, #e0e0e0) 50%,
            var(--shimmer-from, #f0f0f0) 75%
          );
          background-size: 200% 100%;
          animation: shimmer 1.5s infinite;
        }

        @keyframes shimmer {
          0% {
            background-position: -200% 0;
          }
          100% {
            background-position: 200% 0;
          }
        }

        /* Dark mode shimmer colors */
        :global(.dark) .shimmer {
          --shimmer-from: #374151;
          --shimmer-to: #4b5563;
        }
      `}</style>
    </section>
  );
}

export default Shimmer;