
import { useMemo, useState } from 'react';
import { BookOpen, ExternalLink, Sparkles } from 'lucide-react';
import resources from '../data/resources';

export default function Resources() {
  const profile = JSON.parse(localStorage.getItem('learnerProfile') || '{}');

  const [category, setCategory] = useState('All');
  const [level, setLevel] = useState('All');

  const recommended = useMemo(() => {
    return resources.filter(resource =>
      profile.interests?.includes(resource.category)
    );
  }, []);

  const filtered = resources.filter(resource =>
    (category === 'All' || resource.category === category) &&
    (level === 'All' || resource.level === level)
  );

  const categories = ['All', ...new Set(resources.map(r => r.category))];

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">

      <div className="mb-10">
        <span className="text-purple-700 font-semibold text-sm">YOUR LEARNING SPACE</span>
        <h1 className="text-4xl font-bold mt-3">Explore Learning Resources</h1>
        <p className="text-stone-600 mt-3">
          Discover courses, tutorials and learning paths to develop your skills.
        </p>
      </div>

      {recommended.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-2 mb-5">
            <Sparkles className="text-purple-700" />
            <h2 className="text-2xl font-bold">Recommended for You</h2>
          </div>

          <div className="grid md:grid-cols-2 gap-5">
            {recommended.map(resource => (
              <ResourceCard key={resource.id} resource={resource} />
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="text-2xl font-bold mb-5">All Resources</h2>

        <div className="flex flex-wrap gap-4 mb-7">
          <label className="text-sm font-medium">
            Category
            <select value={category} onChange={e => setCategory(e.target.value)}
              className="block mt-2 border border-stone-300 rounded-lg p-3 bg-white">
              {categories.map(item => <option key={item}>{item}</option>)}
            </select>
          </label>

          <label className="text-sm font-medium">
            Experience level
            <select value={level} onChange={e => setLevel(e.target.value)}
              className="block mt-2 border border-stone-300 rounded-lg p-3 bg-white">
              {['All', 'Beginner', 'Intermediate', 'Advanced'].map(item =>
                <option key={item}>{item}</option>
              )}
            </select>
          </label>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map(resource => (
            <ResourceCard key={resource.id} resource={resource} />
          ))}
        </div>

        {filtered.length === 0 && (
          <p className="text-stone-500 py-10">No resources match these filters.</p>
        )}
      </section>
    </main>
  );
}

function ResourceCard({ resource }) {
  return (
    <article className="bg-white border border-stone-200 rounded-2xl p-6 hover:shadow-md transition-shadow">
      <div className="flex justify-between items-start gap-3">
        <BookOpen className="text-purple-700" size={26} />
        <span className="text-xs bg-purple-100 text-purple-800 px-3 py-1 rounded-full">
          {resource.level}
        </span>
      </div>

      <p className="text-sm text-purple-700 font-semibold mt-5">
        {resource.category}
      </p>

      <h3 className="text-xl font-bold mt-2">{resource.title}</h3>
      <p className="text-stone-600 text-sm mt-3 leading-relaxed">
        {resource.description}
      </p>

      <div className="mt-5 pt-4 border-t border-stone-100 flex justify-between items-center gap-3">
        <span className="text-xs text-stone-500">{resource.provider} · {resource.type}</span>
        <a href={resource.url} target="_blank" rel="noopener noreferrer"
          className="text-purple-700 font-semibold text-sm flex items-center gap-1">
          Explore <ExternalLink size={15} />
        </a>
      </div>
    </article>
  );
}
