export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white px-8 lg:px-20 py-16">

      <div className="grid lg:grid-cols-4 gap-10">

        <div>
          <h1 className="text-3xl font-bold text-emerald-400">
            HopeBridge
          </h1>

          <p className="text-gray-400 mt-4 leading-relaxed">
            Creating meaningful impact through education,
            healthcare, and community empowerment.
          </p>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">
            Programs
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>Education</li>
            <li>Healthcare</li>
            <li>Community</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">
            Company
          </h3>

          <ul className="space-y-3 text-gray-400">
            <li>About</li>
            <li>Impact</li>
            <li>Donate</li>
          </ul>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">
            Contact
          </h3>

          <p className="text-gray-400">
            support@hopebridge.org
          </p>
        </div>

      </div>

      <div className="border-t border-gray-700 mt-12 pt-6 text-gray-500 text-sm">
        © 2026 HopeBridge. All rights reserved.
      </div>

    </footer>
  );
}