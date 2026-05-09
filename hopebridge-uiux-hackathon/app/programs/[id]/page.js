import Link from "next/link";
const programs = [
  {
    id: "1",
    title: "Education Support",
    image:
      "https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=1200&auto=format&fit=crop",
    description:
      "Providing scholarships, school supplies, and digital learning opportunities for underserved children worldwide.",

    impact:
      "Over 12,000 children received educational support through this initiative.",

    details:
      "Our Education Support program focuses on improving access to quality learning resources, digital literacy, and scholarships for children from low-income communities.",
  },

  {
    id: "2",
    title: "Healthcare Access",
    image:
      "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=1200&auto=format&fit=crop",

    description:
      "Connecting underserved communities with healthcare and wellness programs.",

    impact:
      "More than 50 rural healthcare camps organized successfully.",

    details:
      "The Healthcare Access initiative delivers medical assistance, preventive care, nutrition programs, and wellness awareness campaigns.",
  },

  {
    id: "3",
    title: "Women Empowerment",
    image:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=1200&auto=format&fit=crop",

    description:
      "Supporting women through education and entrepreneurship opportunities.",

    impact:
      "Helped 4,000+ women build sustainable income opportunities.",

    details:
      "This initiative empowers women with leadership training, skill development, mentorship, and business opportunities.",
  },

  {
  id: "4",
  title: "Food Relief Program",
  image:
    "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?q=80&w=1200&auto=format&fit=crop",

  description:
    "Providing food assistance and nutrition support to families in crisis.",

  impact:
    "Distributed over 500,000 meals across vulnerable communities.",

  details:
    "The Food Relief Program focuses on reducing hunger through meal distribution, nutrition initiatives, and emergency food support.",
},

{
  id: "5",
  title: "Clean Water Initiative",
  image:
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1200&auto=format&fit=crop",

  description:
    "Building sustainable water access systems for rural communities.",

  impact:
    "Installed clean water systems benefiting over 20,000 people.",

  details:
    "This initiative develops sustainable water infrastructure and sanitation programs in underserved areas.",
},

{
  id: "6",
  title: "Youth Skill Development",
  image:
    "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop",

  description:
    "Preparing young adults with career and leadership skills.",

  impact:
    "Trained more than 7,500 youth through workshops and mentorship.",

  details:
    "The Youth Skill Development program equips young adults with practical career training and entrepreneurial opportunities.",
},

];

export default async function ProgramDetailPage({ params }) {

  const { id } = await params;

  const program = programs.find((item) => item.id === id);

  if (!program) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <h1 className="text-4xl font-bold">
          Program Not Found
        </h1>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-white">

      {/* HERO IMAGE */}
      <section className="relative h-[500px]">

        <img
          src={program.image}
          alt={program.title}
          className="w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40 flex items-center">

          <div className="px-8 lg:px-20 text-white">

            <p className="text-emerald-300 font-semibold mb-4">
              Program Details
            </p>

            <h1 className="text-5xl lg:text-7xl font-bold max-w-4xl leading-tight">
              {program.title}
            </h1>

          </div>

        </div>

      </section>

      {/* CONTENT */}
      <section className="px-8 lg:px-20 py-20">

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT */}
          <div>

            <h2 className="text-4xl font-bold text-gray-900">
              About This Initiative
            </h2>

            <p className="text-gray-600 mt-6 leading-relaxed text-lg">
              {program.details}
            </p>

            <div className="mt-10 bg-emerald-50 rounded-[30px] p-8">

              <h3 className="text-2xl font-bold text-emerald-700">
                Program Impact
              </h3>

              <p className="mt-4 text-gray-700 leading-relaxed">
                {program.impact}
              </p>

            </div>

          </div>

          {/* RIGHT */}
          <div className="bg-gray-50 rounded-[40px] p-10">

            <h2 className="text-3xl font-bold text-gray-900">
              Support This Program
            </h2>

            <p className="text-gray-600 mt-5 leading-relaxed">
              Your contribution helps expand this initiative
              and reach more communities in need.
            </p>

            <Link href="/donate">
            <button className="mt-10 bg-emerald-600 text-white px-8 py-4 rounded-full hover:bg-emerald-700 transition">
                Donate to This Program
            </button>
            </Link>

            <div className="mt-12 space-y-5">

              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                📚 Educational resources
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                🌍 Community outreach
              </div>

              <div className="bg-white rounded-2xl p-5 border border-gray-200">
                ❤️ Long-term sustainability
              </div>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}