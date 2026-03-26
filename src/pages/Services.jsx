import React from 'react';

const hospitalServices = [
  { id: 1, name: "EYE (Indhaha)", icon: "👁️", desc: "Baadhista iyo daawaynta xanuunada indhaha." },
  { id: 2, name: "ENT (Dhegaha, Sank iyo Cunaha)", icon: "👂", desc: "Daryeelka gaarka ah ee dhegaha, sanka iyo cunaha." },
  { id: 3, name: "Obs/Gynecology", icon: "🤰", desc: "Adeegyada hooyada iyo dhalmada." },
  { id: 4, name: "Dental (Ilkaha)", icon: "🦷", desc: "Daryeelka iyo qalliimada ilkaha." },
  { id: 5, name: "Pediatric (Carruurta)", icon: "👶", desc: "Daryeelka caafimaad ee carruurta." },
  { id: 6, name: "Internal Medicine", icon: "🩺", desc: "Daawaynta xanuunada gudaha ee guud." },
  { id: 7, name: "General Surgery", icon: "🔪", desc: "Qalliimada guud oo ay fulinayaan khubaro." },
  { id: 8, name: "Emergency", icon: "🚑", desc: "Gurmadka deg-dega ah oo 24-saac ah." },
  { id: 9, name: "Hooyada iyo Dhallaanka", icon: "👩‍👦", desc: "Daryeelka gaarka ah ee caafimaadka qoyska." },
  { id: 10, name: "Laboratory (Lab)", icon: "🔬", desc: "Baadhitaano casri ah oo lagu kalsoonaan karo." },
];

const Services = () => {
  return (
    <div className="py-20 bg-gray-50 px-6">
      <h2 className="text-4xl font-bold text-center text-secondary mb-12">
        Adeegyada aan <span className="text-primary">Bixino</span>
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {hospitalServices.map((service) => (
          <div key={service.id} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border-b-4 border-transparent hover:border-primary">
            <div className="text-5xl mb-4">{service.icon}</div>
            <h3 className="text-xl font-bold text-secondary mb-2">{service.name}</h3>
            <p className="text-gray-600 leading-relaxed">{service.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;