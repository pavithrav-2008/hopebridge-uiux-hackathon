import Link from "next/link";

const programs = [
  {
    id: 1,
    title: "Education Support",
    category: "Education",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    description:
      "Providing scholarships, school supplies, and digital learning opportunities for children.",
  },

  {
    id: 2,
    title: "Healthcare Access",
    category: "Healthcare",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",
    description:
      "Helping underserved communities gain access to medical care and health resources.",
  },

  {
    id: 3,
    title: "Women Empowerment",
    category: "Community",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",
    description:
      "Supporting women through education, leadership, and entrepreneurship initiatives.",
  },

  {
    id: 4,
    title: "Food Relief Program",
    category: "Relief",
    image:
      "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop",
    description:
      "Delivering meals and nutrition support to families facing food insecurity.",
  },

  {
    id: 5,
    title: "Clean Water Initiative",
    category: "Environment",
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",
    description:
      "Building sustainable clean water systems for rural communities worldwide.",
  },

  {
    id: 6,
    title: "Youth Skill Development",
    category: "Career",
    image:
      "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",
    description:
      "Preparing young adults with practical skills and career opportunities.",
  },
];

export default function ProgramsPage() {
  return (
    <main className="min-h-screen bg-white">

      {/* HERO */}
      <section className="px-8 lg:px-20 py-20 text-center">

        <p className="text-emerald-600 font-semibold mb-4">
          Explore Our Initiatives
        </p>

        <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight">
          Programs Creating
          <span className="text-emerald-600"> Lasting Change</span>
        </h1>

        <p className="text-gray-600 text-lg mt-6 max-w-2xl mx-auto">
          Discover impactful programs focused on education,
          healthcare, sustainability, and community empowerment.
        </p>

      </section>

      {/* PROGRAM GRID */}
      <section className="px-8 lg:px-20 pb-20">

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">

          {programs.map((program) => (
            <div
              key={program.id}
              className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-2xl transition duration-300 border border-gray-100"
            >

              <img
                src={program.image}
                alt={program.title}
                className="h-64 w-full object-cover"
              />

              <div className="p-6">

                <span className="bg-emerald-100 text-emerald-700 text-sm px-4 py-2 rounded-full">
                  {program.category}
                </span>

                <h2 className="text-2xl font-bold text-gray-900 mt-5">
                  {program.title}
                </h2>

                <p className="text-gray-600 mt-4 leading-relaxed">
                  {program.description}
                </p>

                <Link href={`/programs/${program.id}`}>
                  <button className="mt-6 bg-emerald-600 text-white px-5 py-3 rounded-full hover:bg-emerald-700 transition">
                    View Program
                  </button>
                </Link>

              </div>

            </div>
          ))}

        </div>

      </section>

    </main>
  );
}