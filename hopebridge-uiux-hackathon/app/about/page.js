export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="px-8 lg:px-20 py-24 text-center">

        <p className="text-emerald-600 font-semibold mb-4">
          About HopeBridge
        </p>

        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
          Creating Sustainable
          <span className="text-emerald-600"> Global Impact</span>
        </h1>

        <p className="text-gray-600 text-lg mt-6 max-w-3xl mx-auto leading-relaxed">
          HopeBridge is dedicated to empowering communities
          through education, healthcare, sustainability,
          and long-term social development initiatives.
        </p>

      </section>

      {/* MISSION */}
      <section className="px-8 lg:px-20 py-10">

        <div className="grid lg:grid-cols-2 gap-16 items-center">

          <div>

            <img
              src="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1200&auto=format&fit=crop"
              alt="mission"
              className="rounded-[40px] h-[500px] w-full object-cover"
            />

          </div>

          <div>

            <p className="text-emerald-600 font-semibold mb-4">
              Our Mission
            </p>

            <h2 className="text-5xl font-bold text-gray-900 leading-tight">
              Empowering Communities Through Action
            </h2>

            <p className="text-gray-600 mt-8 leading-relaxed text-lg">
              We believe every individual deserves access
              to opportunities, healthcare, education,
              and sustainable growth.
            </p>

            <p className="text-gray-600 mt-6 leading-relaxed text-lg">
              Through strategic partnerships and donor support,
              HopeBridge creates programs that deliver
              measurable and lasting impact worldwide.
            </p>

          </div>

        </div>

      </section>

      {/* IMPACT STATS */}
      <section className="px-8 lg:px-20 py-24">

        <div className="bg-emerald-600 rounded-[40px] p-12 text-white">

          <div className="text-center mb-14">

            <p className="font-semibold mb-4 text-emerald-100">
              Global Impact
            </p>

            <h2 className="text-5xl font-bold">
              Numbers That Matter
            </h2>

          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-10 text-center">

            <div>
              <h1 className="text-5xl font-bold">
                12K+
              </h1>

              <p className="mt-3 text-emerald-100">
                Students Supported
              </p>
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                85+
              </h1>

              <p className="mt-3 text-emerald-100">
                Active Programs
              </p>
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                40+
              </h1>

              <p className="mt-3 text-emerald-100">
                Global Partners
              </p>
            </div>

            <div>
              <h1 className="text-5xl font-bold">
                150K+
              </h1>

              <p className="mt-3 text-emerald-100">
                Lives Impacted
              </p>
            </div>

          </div>

        </div>

      </section>

      {/* VALUES */}
      <section className="px-8 lg:px-20 pb-24">

        <div className="text-center mb-16">

          <p className="text-emerald-600 font-semibold mb-4">
            Our Core Values
          </p>

          <h2 className="text-5xl font-bold text-gray-900">
            What Drives Us
          </h2>

        </div>

        <div className="grid lg:grid-cols-3 gap-10">

          <div className="bg-gray-50 p-10 rounded-[30px]">
            <h3 className="text-2xl font-bold text-gray-900">
              Transparency
            </h3>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We maintain accountability and openness
              across all programs and initiatives.
            </p>
          </div>

          <div className="bg-gray-50 p-10 rounded-[30px]">
            <h3 className="text-2xl font-bold text-gray-900">
              Sustainability
            </h3>

            <p className="text-gray-600 mt-5 leading-relaxed">
              We focus on long-term solutions that
              empower communities independently.
            </p>
          </div>

          <div className="bg-gray-50 p-10 rounded-[30px]">
            <h3 className="text-2xl font-bold text-gray-900">
              Compassion
            </h3>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Every initiative is driven by empathy,
              dignity, and meaningful human impact.
            </p>
          </div>

        </div>

      </section>

    </main>
  );
}