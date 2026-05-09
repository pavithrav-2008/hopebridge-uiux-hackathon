import ProgramCard from "./ProgramCard";

export default function Programs() {
  return (
    <section className="px-8 lg:px-20 py-20">

      <div className="text-center mb-14">

        <p className="text-emerald-600 font-semibold mb-4">
          Our Programs
        </p>

        <h1 className="text-5xl font-bold text-gray-900">
          Creating Real Impact
        </h1>

        <p className="text-gray-600 mt-6 max-w-2xl mx-auto">
          Through education, healthcare, and sustainable
          development programs, we help communities
          build brighter futures.
        </p>

      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

        <ProgramCard
          image="https://images.unsplash.com/photo-1509099836639-18ba1795216d?q=80&w=1200&auto=format&fit=crop"
          title="Education Support"
          description="Providing school supplies, scholarships, and digital learning opportunities for underserved children."
        />

        <ProgramCard
          image="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1200&auto=format&fit=crop"
          title="Healthcare Access"
          description="Connecting families with medical camps, nutrition support, and essential healthcare resources."
        />

        <ProgramCard
          image="https://images.unsplash.com/photo-1529390079861-591de354faf5?q=80&w=1200&auto=format&fit=crop"
          title="Community Growth"
          description="Supporting sustainable development through local leadership and community empowerment initiatives."
        />

      </div>

    </section>
  );
}