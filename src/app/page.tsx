export default function Home() {
  return (
    <>
      {/* Skip link */}
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 rounded bg-blue-600 px-4 py-2 text-white"
      >
        Skip to main content
      </a>

      {/* Header */}
      <header className="flex items-center justify-between border-b bg-white px-6 py-4">
        <h1 className="text-xl font-semibold">Brand Logo</h1>

        <search>
          <input
            type="text"
            placeholder="Search..."
            className="rounded-md border px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </search>
      </header>

      <div className="grid min-h-screen grid-cols-[240px_1fr]">
        {/* Sidebar */}
        <aside className="border-r bg-gray-50 p-4">
          <nav aria-label="Primary">
            <ul className="space-y-2">
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-sm font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Dashboard
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-sm font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Settings
                </a>
              </li>
              <li>
                <a
                  href="#"
                  className="block rounded px-3 py-2 text-sm font-medium hover:bg-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                  Profile
                </a>
              </li>
            </ul>
          </nav>
        </aside>

        {/* Main content */}
        <main id="main" className="p-6">
          <h1 className="mb-6 text-2xl font-semibold">Dashboard</h1>

          {/* Summary section */}
          <section aria-labelledby="summary-title" className="mb-8">
            <h2 id="summary-title" className="mb-4 text-lg font-medium">
              Summary
            </h2>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="rounded-lg border bg-white p-4 shadow-sm">
                <h3 className="text-sm font-medium text-gray-600">Revenue</h3>
                <p className="mt-2 text-2xl font-semibold">$12,400</p>
                <button className="mt-4 rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  View details
                </button>
              </div>

              <div className="rounded-lg border bg-white p-4 shadow-sm">
                <h3 className="text-sm font-medium text-gray-600">Users</h3>
                <p className="mt-2 text-2xl font-semibold">1,248</p>
                <button className="mt-4 rounded bg-blue-600 px-3 py-2 text-sm text-white hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500">
                  View details
                </button>
              </div>
            </div>
          </section>

          {/* Table section */}
          <section aria-labelledby="table-title">
            <h2 id="table-title" className="mb-4 text-lg font-medium">
              Recent Transactions
            </h2>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse rounded-lg border bg-white">
                <thead className="bg-gray-100">
                  <tr>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-sm font-medium"
                    >
                      Name
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-sm font-medium"
                    >
                      Amount
                    </th>
                    <th
                      scope="col"
                      className="px-4 py-3 text-left text-sm font-medium"
                    >
                      Action
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-t">
                    <td className="px-4 py-3">Order #123</td>
                    <td className="px-4 py-3">$120</td>
                    <td className="px-4 py-3">
                      <button className="rounded bg-gray-800 px-3 py-1 text-sm text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        View
                      </button>
                    </td>
                  </tr>
                  <tr className="border-t">
                    <td className="px-4 py-3">Order #124</td>
                    <td className="px-4 py-3">$80</td>
                    <td className="px-4 py-3">
                      <button className="rounded bg-gray-800 px-3 py-1 text-sm text-white hover:bg-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500">
                        View
                      </button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>
        </main>
      </div>
    </>
  );
}
