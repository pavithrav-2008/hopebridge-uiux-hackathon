export default function ProgramCard({
  image,
  title,
  description,
}) {
  return (
    <div className="bg-white rounded-[30px] overflow-hidden shadow-sm hover:shadow-xl transition duration-300 border border-gray-100">

      <img
        src={image}
        alt={title}
        className="h-64 w-full object-cover"
      />

      <div className="p-6">

        <h2 className="text-2xl font-bold text-gray-900">
          {title}
        </h2>

        <p className="text-gray-600 mt-4 leading-relaxed">
          {description}
        </p>

        <button className="mt-6 bg-emerald-600 text-white px-5 py-3 rounded-full hover:bg-emerald-700 transition">
          Learn More
        </button>

      </div>

    </div>
  );
}