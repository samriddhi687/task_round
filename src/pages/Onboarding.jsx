
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight } from 'lucide-react';

const interests = ['AI / ML', 'Web Development', 'Data Science', 'Cloud Computing', 'Cybersecurity', 'App Development'];

const goals = ['Build projects', 'Learn fundamentals', 'Prepare for internships', 'Career guidance', 'Explore research'];

export default function Onboarding() {
  const navigate = useNavigate();

  const [selectedInterests, setSelectedInterests] = useState([]);
  const [level, setLevel] = useState('Beginner');
  const [selectedGoals, setSelectedGoals] = useState([]);

  const toggle = (item, list, setList) => {
    setList(list.includes(item)
      ? list.filter(value => value !== item)
      : [...list, item]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedInterests.length || !selectedGoals.length) {
      alert('Please select at least one interest and one learning goal.');
      return;
    }

    const profile = {
      interests: selectedInterests,
      experience: level,
      goals: selectedGoals
    };

    localStorage.setItem('learnerProfile', JSON.stringify(profile));
    navigate('/resources');
  };

  return (
    <main className="max-w-3xl mx-auto px-6 py-14">
      <div className="text-center mb-10">
        <span className="inline-flex items-center gap-2 bg-purple-100 text-purple-800 px-4 py-2 rounded-full text-sm">
          <Sparkles size={16} /> Your journey starts here
        </span>
        <h1 className="text-4xl font-bold mt-5 text-stone-900">Let's get to know you.</h1>
        <p className="text-stone-600 mt-3">We'll use your preferences to suggest relevant learning opportunities.</p>
      </div>

      <form onSubmit={handleSubmit} className="bg-white rounded-3xl border border-stone-200 p-7 md:p-10 space-y-9 shadow-sm">

        <section>
          <h2 className="text-xl font-bold mb-4">1. What are you interested in?</h2>
          <p className="text-sm text-stone-500 mb-4">Choose one or more areas.</p>
          <div className="grid sm:grid-cols-2 gap-3">
            {interests.map(item => (
              <label key={item} className="flex items-center gap-3 border border-stone-200 rounded-xl p-4 cursor-pointer hover:border-purple-400">
                <input type="checkbox" checked={selectedInterests.includes(item)}
                  onChange={() => toggle(item, selectedInterests, setSelectedInterests)}
                  className="accent-purple-700 w-4 h-4" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">2. What's your experience level?</h2>
          <label htmlFor="experience" className="block text-sm text-stone-600 mb-2">Select your current level</label>
          <select id="experience" value={level} onChange={e => setLevel(e.target.value)}
            className="w-full border border-stone-300 rounded-xl p-4 bg-white">
            <option>Beginner</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
        </section>

        <section>
          <h2 className="text-xl font-bold mb-4">3. What would you like to achieve?</h2>
          <div className="grid sm:grid-cols-2 gap-3">
            {goals.map(item => (
              <label key={item} className="flex items-center gap-3 border border-stone-200 rounded-xl p-4 cursor-pointer hover:border-purple-400">
                <input type="checkbox" checked={selectedGoals.includes(item)}
                  onChange={() => toggle(item, selectedGoals, setSelectedGoals)}
                  className="accent-purple-700 w-4 h-4" />
                <span>{item}</span>
              </label>
            ))}
          </div>
        </section>

        <button type="submit" className="w-full bg-purple-700 hover:bg-purple-800 text-white rounded-xl p-4 font-semibold flex items-center justify-center gap-2">
          Save preferences and continue <ArrowRight size={18} />
        </button>
      </form>
    </main>
  );
}
