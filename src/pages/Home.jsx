import React from 'react';
import Hero from '../components/Hero'; 

const Home = () => {
  return (
    <main>
   
      <Hero />
      
      {/* Qaybta Gaaban ee Hordhaca (Introduction) */}
      <section className="py-16 bg-white text-center px-4">
        <h2 className="text-3xl font-bold text-secondary mb-4">Ku soo Dhawaada Manhal Hospital</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          Waxaan nahay cisbitaal bixiya adeegyo caafimaad oo dhamaystiran, annagoo adeegsanayna qalabka ugu dambeeyay ee caafimaadka[cite: 5, 11].
        </p>
      </section>

      
    </main>
  );
};

export default Home;