import React from 'react';

const doctorsData = [
  { id: 1, name: "Dr. Yasin Mohamed Hassan", specialty: "ENT", role: "Takhasuska Dhegaha, Sanka & Cunaha", image: "/dr.yasiin.jpg" },
  { id: 2, name: "Dr. Bement Tereda Multa", specialty: "Eye Specialist", role: "Takhasuska Indhaha", image: "/dr.bemnet.jpg" },
  { id: 3, name: "Dr. Malaz Naciim", specialty: "Dental Surgeon", role: "Takhasuska Ilkaha", image: "/dr.malaz.jpg" },
 
  { id: 5, name: "Dr. Amiir Nuuri", specialty: "Obs & Gynecology", role: "Takhasuska Haweenka & Umusha", image: "/dr.amiiiir.jpg" },
  { id: 6, name: "Dr. Mohamed Abdi Faarax", specialty: "Internal Medicine", role: "Takhasuska Xanuunada Gudaha", image: "/dr.maxamed abdi.png" },
  { id: 8, name: "Dr. Habtamu", specialty: "Pediatric", role: "Takhasuska Carruurta", image: "/dr.habtamu.jpg" },
];

const Doctors = () => {
  return (
    <div className="py-20 bg-gray-50 px-6">
      <h2 className="text-4xl font-bold text-center text-secondary mb-12">Dhakhaatiirtayada Takhasuska Leh</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
        {doctorsData.map((doc) => (
          <div key={doc.id} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 border border-gray-100">
        
            <div className="h-64 bg-gray-200">
              <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" />
            </div>

         
            <div className="p-6 text-center">
              <h3 className="text-xl font-bold text-secondary mb-1">{doc.name}</h3>
              <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">{doc.specialty}</p>
              <div className="text-gray-600 text-sm py-2 px-3 bg-blue-50 rounded-lg">
                {doc.role}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Doctors;