export default function Testimonials() {
  return (
    <section className="px-8 lg:px-20 py-20 bg-gray-50">

      <div className="text-center mb-14">

        <p className="text-emerald-600 font-semibold mb-4">
          Success Stories
        </p>

        <h1 className="text-5xl font-bold text-gray-900">
          Voices of Impact
        </h1>

      </div>

      <div className="grid lg:grid-cols-3 gap-10">

        <div className="bg-white p-8 rounded-[30px] shadow-sm">
          <p className="text-gray-600 leading-relaxed">
            “HopeBridge helped our school provide digital education
            resources to over 300 students in rural communities.”
          </p>

          <div className="mt-6">
            <h3 className="font-bold text-gray-900">
              Sarah Johnson
            </h3>
            <p className="text-gray-500 text-sm">
              Education Coordinator
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[30px] shadow-sm">
          <p className="text-gray-600 leading-relaxed">
            “The healthcare initiatives transformed access to
            medical services for families in underserved regions.”
          </p>

          <div className="mt-6">
            <h3 className="font-bold text-gray-900">
              Michael Lee
            </h3>
            <p className="text-gray-500 text-sm">
              Community Volunteer
            </p>
          </div>
        </div>

        <div className="bg-white p-8 rounded-[30px] shadow-sm">
          <p className="text-gray-600 leading-relaxed">
            “Their community programs empowered local leaders
            and created sustainable long-term development.”
          </p>

          <div className="mt-6">
            <h3 className="font-bold text-gray-900">
              Amina Yusuf
            </h3>
            <p className="text-gray-500 text-sm">
              Program Partner
            </p>
          </div>
        </div>

      </div>

    </section>
  );
}