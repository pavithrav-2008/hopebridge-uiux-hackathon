export default function DonatePage() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="px-8 lg:px-20 py-20 text-center">

        <p className="text-emerald-600 font-semibold mb-4">
          Make a Difference
        </p>

        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
          Your Donation Creates
          <span className="text-emerald-600"> Real Impact</span>
        </h1>

        <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
          Every contribution helps provide education,
          healthcare, and opportunities to communities
          in need around the world.
        </p>

      </section>

      {/* DONATION OPTIONS */}
      <section className="px-8 lg:px-20 pb-20">

        <div className="grid lg:grid-cols-2 gap-14">

          {/* LEFT SIDE */}
          <div className="bg-gray-50 rounded-[40px] p-10">

            <h2 className="text-3xl font-bold text-gray-900">
              Choose Your Impact
            </h2>

            <div className="grid grid-cols-2 gap-5 mt-10">

              <button className="bg-white border-2 border-emerald-600 text-emerald-600 rounded-2xl p-6 hover:bg-emerald-50 transition">
                <h1 className="text-3xl font-bold">$25</h1>
                <p className="text-sm mt-2">
                  School supplies
                </p>
              </button>

              <button className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-emerald-600 transition">
                <h1 className="text-3xl font-bold">$50</h1>
                <p className="text-sm mt-2">
                  Medical support
                </p>
              </button>

              <button className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-emerald-600 transition">
                <h1 className="text-3xl font-bold">$100</h1>
                <p className="text-sm mt-2">
                  Child sponsorship
                </p>
              </button>

              <button className="bg-white border border-gray-200 rounded-2xl p-6 hover:border-emerald-600 transition">
                <h1 className="text-3xl font-bold">$250</h1>
                <p className="text-sm mt-2">
                  Community project
                </p>
              </button>

            </div>

            {/* CUSTOM AMOUNT */}
            <div className="mt-10">

              <label className="text-gray-700 font-medium">
                Custom Donation
              </label>

              <input
                type="text"
                placeholder="$ Enter amount"
                className="w-full mt-3 p-5 rounded-2xl border border-gray-300 outline-none focus:border-emerald-600"
              />

            </div>

            {/* RECURRING */}
            <div className="mt-8 flex items-center gap-3">

              <input type="checkbox" />

              <p className="text-gray-700">
                Make this a monthly donation
              </p>

            </div>

          </div>

          {/* RIGHT SIDE */}
          <div className="bg-emerald-600 text-white rounded-[40px] p-10 flex flex-col justify-between">

            <div>

              <h2 className="text-4xl font-bold leading-tight">
                Together We Can Build
                Better Futures
              </h2>

              <p className="mt-6 text-emerald-100 leading-relaxed">
                Your support enables life-changing programs
                for families and communities across the globe.
              </p>

            </div>

            {/* IMPACT LIST */}
            <div className="space-y-6 mt-10">

              <div className="bg-white/10 rounded-2xl p-5">
                📚 Provides education resources for children
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                🩺 Supports healthcare initiatives
              </div>

              <div className="bg-white/10 rounded-2xl p-5">
                🌱 Funds sustainable community projects
              </div>

            </div>

            {/* BUTTON */}
            <button className="mt-10 bg-white text-emerald-600 py-4 rounded-full font-semibold hover:bg-gray-100 transition">
              Complete Donation
            </button>

          </div>

        </div>

      </section>

    </main>
  );
}