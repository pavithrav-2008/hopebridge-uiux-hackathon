export default function Stats() {
  return (
    <section className="px-8 lg:px-20 py-16">

      <div className="bg-gray-50 rounded-[40px] p-10 grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">

        <div>
          <h1 className="text-4xl font-bold text-emerald-600">
            12K+
          </h1>
          <p className="text-gray-600 mt-2">
            Children Supported
          </p>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-emerald-600">
            85+
          </h1>
          <p className="text-gray-600 mt-2">
            Community Programs
          </p>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-emerald-600">
            40+
          </h1>
          <p className="text-gray-600 mt-2">
            Partner Organizations
          </p>
        </div>

        <div>
          <h1 className="text-4xl font-bold text-emerald-600">
            150K+
          </h1>
          <p className="text-gray-600 mt-2">
            Donations Received
          </p>
        </div>

      </div>

    </section>
  );
}