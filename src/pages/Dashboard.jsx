
import { useEffect, useState } from 'react';
import { BookOpen, Users, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Dashboard() {
  const [profile, setProfile] = useState({});
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    setProfile(JSON.parse(localStorage.getItem('learnerProfile') || '{}'));
    setRequests(JSON.parse(localStorage.getItem('mentorshipRequests') || '[]'));
  }, []);

  const statusStyle = {
    Pending: 'bg-amber-100 text-amber-800',
    Accepted: 'bg-green-100 text-green-800',
    Rejected: 'bg-red-100 text-red-800'
  };

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold text-stone-900">Your Dashboard</h1>
      <p className="text-stone-600 mt-3">Your learning journey, all in one place.</p>

      <section className="grid md:grid-cols-3 gap-5 mt-9">
        <div className="bg-white border rounded-2xl p-6">
          <BookOpen className="text-purple-700 mb-3" />
          <h2 className="font-bold">Your Interests</h2>
          <p className="text-stone-600 mt-2">{profile.interests?.join(', ') || 'Not set yet'}</p>
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <Users className="text-purple-700 mb-3" />
          <h2 className="font-bold">Experience Level</h2>
          <p className="text-stone-600 mt-2">{profile.experience || 'Not set yet'}</p>
        </div>

        <div className="bg-white border rounded-2xl p-6">
          <Clock className="text-purple-700 mb-3" />
          <h2 className="font-bold">Mentorship Requests</h2>
          <p className="text-stone-600 mt-2">{requests.length} submitted</p>
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-5">Your Learning Goals</h2>
        <div className="flex flex-wrap gap-3">
          {profile.goals?.length ? profile.goals.map(goal => (
            <span key={goal} className="bg-purple-100 text-purple-800 px-4 py-2 rounded-full">
              {goal}
            </span>
          )) : <p className="text-stone-500">Complete onboarding to set your goals.</p>}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-5">My Mentorship Requests</h2>

        {requests.length === 0 ? (
          <div className="bg-white border rounded-2xl p-8 text-center">
            <p className="text-stone-600">You haven't submitted any requests yet.</p>
            <Link to="/mentors" className="inline-block mt-4 text-purple-700 font-semibold">
              Explore mentors →
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {requests.map(request => (
              <article key={request.id} className="bg-white border rounded-2xl p-6">
                <div className="flex flex-wrap justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-lg">{request.mentorName}</h3>
                    <p className="text-stone-600 mt-1">{request.topic}</p>
                    <p className="text-sm text-stone-500 mt-2">Submitted: {request.createdAt}</p>
                  </div>
                  <span className={`h-fit px-4 py-2 rounded-full text-sm font-semibold ${statusStyle[request.status] || statusStyle.Pending}`}>
                    {request.status}
                  </span>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <div className="mt-10">
        <Link to="/resources" className="text-purple-700 font-semibold">
          Continue exploring resources →
        </Link>
      </div>
    </main>
  );
}
