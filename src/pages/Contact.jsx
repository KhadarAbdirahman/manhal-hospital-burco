import React from 'react';

const Contact = () => {
  const branches = [
    {
      id: 1,
      title: "Main Branch (Xarunta Guud)",
      location: "Xaafadda Qasabka",
      phone: "716446",
      hours: "24/7 (Maalin iyo Habeen)",
      icon: "🏥"
    },
    {
      id: 2,
      title: "Branch 2 (Laanta Suuqa)",
      location: "Aagga Shirkadda HECO",
      phone: "3330987",
      hours: "12/7 (7 subaxnimo ilaa 7 habeenimo)",
      icon: "🏢"
    }
  ];

  return (
    <div className="py-20 bg-gray-50 px-6">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold text-center text-secondary mb-12">Nala Soo Xiriir (Contact Us)</h2>
        
        <div className="grid md:grid-cols-2 gap-8">
          {branches.map((branch) => (
            <div key={branch.id} className="bg-white p-8 rounded-3xl shadow-md border-t-4 border-primary">
              <div className="text-4xl mb-4">{branch.icon}</div>
              <h3 className="text-2xl font-bold text-secondary mb-4">{branch.title}</h3>
              
              <div className="space-y-4">
                <p className="flex items-center gap-3 text-gray-700">
                  <span className="font-bold text-primary">📍 Goobta:</span> {branch.location}
                </p>
                <p className="flex items-center gap-3 text-gray-700">
                  <span className="font-bold text-primary">📞 Tel:</span> {branch.phone}
                </p>
                <p className="flex items-center gap-3 text-gray-700">
                  <span className="font-bold text-primary">⏰ Saacadaha:</span> {branch.hours}
                </p>
              </div>
            </div>
          ))}
        </div>

      
        <div className="mt-16 bg-white p-10 rounded-3xl shadow-sm text-center">
          <h3 className="text-2xl font-bold text-secondary mb-4">Ma u baahan tahay caawimo?</h3>
          <p className="text-gray-600 mb-6">Wixii faahfaahin dheeraad ah ama ballan qabasho ah, fadlan nala soo xiriir lambarada kore.</p>
          <button className="bg-primary text-white px-8 py-3 rounded-full font-bold hover:bg-opacity-90 transition">
            Wac Hadda
          </button>
        </div>
      </div>
    </div>
  );
};

export default Contact;