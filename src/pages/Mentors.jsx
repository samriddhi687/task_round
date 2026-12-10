
import { useState } from 'react';
import { Users, Send, Clock } from 'lucide-react';
import mentors from '../data/mentors';

export default function Mentors() {
  const [skill, setSkill] = useState('All');
  const [availability, setAvailability] = useState('All');
  const [selectedMentor, setSelectedMentor] = useState(null);
  const [topic, setTopic] = useState('');
  const [message, setMessage] = useState('');

  const skills = ['All', ...new Set(mentors.flatMap(m => m.skills))];

  const filtered = mentors.filter(mentor =>
    (skill === 'All' || mentor.skills.includes(skill)) &&
    (availability === 'All' || mentor.availability === availability)
  );

  function submitRequest(e) {
    e.preventDefault();

    const requests = JSON.parse(
      localStorage.getItem('mentorshipRequests') || '[]'
    );

    const newRequest = {
      id: Date.now(),
      mentorId: selectedMentor.id,
      mentorName: selectedMentor.name,
      topic,
      message,
      status: 'Pending',
      createdAt: new Date().toLocaleDateString()
    };

    localStorage.setItem(
      'mentorshipRequests',
      JSON.stringify([...requests, newRequest])
    );

    alert('Mentorship request submitted successfully!');

    setSelectedMentor(null);
    setTopic('');
    setMessage('');
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="mb-10">
        <span className="text-purple-700 font-semibold text-sm">YOUR SUPPORT NETWORK</span>
        <h1 className="text-4xl font-bold mt-3">Find Your Mentor</h1>
        <p className="text-stone-600 mt-3">
          Learn from experienced professionals and take your next step in tech.
        </p>
      </div>

      <div className="flex flex-wrap gap-4 mb-8">
        <label>
          <span className="block text-sm font-medium mb-2">Filter by skill</span>
          <select value={skill} onChange={e => setSkill(e.target.value)}
            className="border border-stone-300 rounded-lg p-3 bg-white">
            {skills.map(s => <option key={s}>{s}</option>)}
          </select>
        </label>

        <label>
          <span className="block text-sm font-medium mb-2">Availability</span>
          <select value={availability} onChange={e => setAvailability(e.target.value)}
            className="border border-stone-300 rounded-lg p-3 bg-white">
            {['All', 'Available', 'Limited'].map(a => <option key={a}>{a}</option>)}
          </select>
        </label>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(mentor => (
          <article key={mentor.id}
            className="bg-white border border-stone-200 rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-purple-100 text-purple-800 flex items-center justify-center font-bold">
                {mentor.name.split(' ').map(n => n[0]).join('')}
              </div>
              <div>
                <h2 className="font-bold text-lg">{mentor.name}</h2>
                <p className="text-sm text-stone-500">{mentor.role}</p>
              </div>
            </div>

            <p className="text-stone-600 text-sm mt-5">{mentor.bio}</p>

            <p className="text-sm text-stone-500 mt-4">
              Experience: {mentor.experience}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {mentor.skills.map(s => (
                <span key={s} className="bg-purple-50 text-purple-800 text-xs px-3 py-2 rounded-full">
                  {s}
                </span>
              ))}
            </div>

            <div className="flex items-center gap-2 mt-5 text-sm">
              <Clock size={16} />
              <span className={mentor.availability === 'Available' ? 'text-green-700' : 'text-amber-700'}>
                {mentor.availability}
              </span>
            </div>

            <button
              onClick={() => setSelectedMentor(mentor)}
              className="w-full mt-5 bg-purple-700 hover:bg-purple-800 text-white rounded-xl py-3 font-semibold flex items-center justify-center gap-2">
              <Send size={16} /> Request Mentorship
            </button>
          </article>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-stone-500 py-10">No mentors match your filters.</p>
      )}

      {selectedMentor && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <form onSubmit={submitRequest}
            className="bg-white rounded-2xl p-7 w-full max-w-lg space-y-5">
            <h2 className="text-2xl font-bold">Request Mentorship</h2>
            <p className="text-stone-600">
              Sending a request to {selectedMentor.name}
            </p>

            <div>
              <label htmlFor="topic" className="block font-medium mb-2">
                What would you like help with?
              </label>
              <input id="topic" required value={topic}
                onChange={e => setTopic(e.target.value)}
                placeholder="e.g. Getting started with machine learning"
                className="w-full border border-stone-300 rounded-lg p-3" />
            </div>

            <div>
              <label htmlFor="message" className="block font-medium mb-2">
                Message to mentor
              </label>
              <textarea id="message" required value={message}
                onChange={e => setMessage(e.target.value)}
                rows="4" placeholder="Briefly describe your learning goals..."
                className="w-full border border-stone-300 rounded-lg p-3" />
            </div>

            <div className="flex gap-3">
              <button type="button" onClick={() => setSelectedMentor(null)}
                className="flex-1 border border-stone-300 rounded-xl py-3">
                Cancel
              </button>
              <button type="submit"
                className="flex-1 bg-purple-700 text-white rounded-xl py-3">
                Submit Request
              </button>
            </div>
          </form>
        </div>
      )}
    </main>
  );
}
