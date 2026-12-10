
import { useEffect, useState } from 'react';
import { ClipboardList, MessageSquare } from 'lucide-react';

export default function Organiser() {
  const [requests, setRequests] = useState([]);

  function loadRequests() {
    setRequests(JSON.parse(localStorage.getItem('mentorshipRequests') || '[]'));
  }

  useEffect(() => {
    loadRequests();
  }, []);

  function updateStatus(id, status) {
    const updated = requests.map(request =>
      request.id === id ? { ...request, status } : request
    );

    localStorage.setItem('mentorshipRequests', JSON.stringify(updated));
    setRequests(updated);
  }

  return (
    <main className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex items-center gap-3">
        <ClipboardList className="text-purple-700" size={30} />
        <h1 className="text-4xl font-bold">Organiser Dashboard</h1>
      </div>

      <p className="text-stone-600 mt-3">
        Review mentorship requests and manage their status.
      </p>

      <div className="grid sm:grid-cols-3 gap-5 mt-9">
        {['Pending', 'Accepted', 'Rejected'].map(status => (
          <div key={status} className="bg-white border rounded-2xl p-6">
            <p className="text-stone-500">{status} Requests</p>
            <p className="text-3xl font-bold mt-2">
              {requests.filter(r => r.status === status).length}
            </p>
          </div>
        ))}
      </div>

      <section className="mt-12">
        <h2 className="text-2xl font-bold mb-5">All Mentorship Requests</h2>

        {requests.length === 0 ? (
          <div className="bg-white border rounded-2xl p-10 text-center">
            <MessageSquare className="mx-auto text-stone-400 mb-3" size={32} />
            <p className="text-stone-600">No mentorship requests received yet.</p>
          </div>
        ) : (
          <div className="space-y-5">
            {requests.map(request => (
              <article key={request.id} className="bg-white border rounded-2xl p-6">
                <div className="flex flex-wrap justify-between gap-4">
                  <div>
                    <h3 className="font-bold text-lg">{request.mentorName}</h3>
                    <p className="text-purple-700 font-medium mt-1">{request.topic}</p>
                    <p className="text-stone-600 mt-3">{request.message}</p>
                    <p className="text-sm text-stone-500 mt-3">
                      Submitted: {request.createdAt}
                    </p>
                  </div>

                  <div className="flex flex-col gap-2 min-w-36">
                    <label htmlFor={`status-${request.id}`} className="text-sm font-medium">
                      Update status
                    </label>
                    <select
                      id={`status-${request.id}`}
                      value={request.status}
                      onChange={e => updateStatus(request.id, e.target.value)}
                      className="border border-stone-300 rounded-lg p-3 bg-white"
                    >
                      <option value="Pending">Pending</option>
                      <option value="Accepted">Accepted</option>
                      <option value="Rejected">Rejected</option>
                    </select>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
