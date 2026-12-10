
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Users, Sparkles } from 'lucide-react';

export default function Home() {
  return (
    <main>
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm font-semibold">
            <Sparkles size={16} /> Learn. Connect. Grow.
          </span>

          <h1 className="text-5xl md:text-6xl font-bold leading-tight mt-7 text-stone-900">
            Your journey in tech starts <span className="text-purple-700">here.</span>
          </h1>

          <p className="mt-6 text-lg text-stone-600 leading-relaxed">
            Discover learning resources, connect with inspiring mentors,
            and find a supportive community to help you grow in technology.
          </p>

          <div className="flex flex-wrap gap-4 mt-9">
            <Link to="/onboarding" className="bg-purple-700 text-white px-7 py-4 rounded-xl font-semibold flex items-center gap-2 hover:bg-purple-800">
              Start Learning <ArrowRight size={18} />
            </Link>
            <Link to="/mentors" className="border border-stone-300 px-7 py-4 rounded-xl font-semibold hover:bg-white">
              Explore Mentors
            </Link>
          </div>
        </div>

        <div className="bg-purple-100 rounded-3xl p-12 min-h-80 flex flex-col justify-center gap-7">
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <BookOpen className="text-purple-700" size={34} />
            <div>
              <h3 className="font-bold text-lg">Curated Learning</h3>
              <p className="text-stone-500 text-sm">Resources for every skill level</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <Users className="text-purple-700" size={34} />
            <div>
              <h3 className="font-bold text-lg">Mentorship</h3>
              <p className="text-stone-500 text-sm">Learn from experienced professionals</p>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm flex items-center gap-5">
            <Sparkles className="text-purple-700" size={34} />
            <div>
              <h3 className="font-bold text-lg">Supportive Community</h3>
              <p className="text-stone-500 text-sm">Grow with confidence</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
