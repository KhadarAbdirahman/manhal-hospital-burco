import React from 'react';

const About = () => {
  return (
    <div className="bg-white">
    
      <section className="py-20 px-6 max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-12">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-secondary mb-6 border-l-4 border-primary pl-4">
              Taariikhda Cisbitaalka 📜
            </h2>
            <p className="text-gray-700 text-lg leading-relaxed mb-4">
              Cisbitaalka Manhal waxaa la dhisay sanadkii <strong>2008</strong>. Tan iyo xilligaas, wuxuu si hagar la'aan ah ugu adeegayay bulshadiisa isagoo qayb weyn ka qaatay horumarinta caafimaadka gobolka.
            </p>
            <p className="text-gray-700 text-lg leading-relaxed">
              Waxaan si gaar ah ugu takhasusnay dhinaca <strong>Indhaha</strong> 👁️, annagoo fulinnay kumanaan qalliin iyo daawayn oo isugu jira kuwo jaban iyo kuwo <strong>bilaash ah</strong> oo loo fidiyo dadka tabaalaysan.
            </p>
          </div>
          <div className="md:w-1/2 bg-blue-50 p-8 rounded-2xl">
             <h3 className="text-2xl font-bold text-primary mb-4 text-center">Xarumaha Manhal</h3>
             <ul className="space-y-4">
                <li className="flex items-start gap-3">
                   <span className="text-2xl">📍</span>
                   <div>
                      <strong>Main Branch:</strong> Xaafadda Qasabka.
                   </div>
                </li>
                <li className="flex items-start gap-3">
                   <span className="text-2xl">📍</span>
                   <div>
                      <strong>Branch 2:</strong> Aagga Suuqa (Shirkadda HECO).
                   </div>
                </li>
             </ul>
          </div>
        </div>
      </section>

    
      <section className="py-20 bg-gray-50 px-6">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12">
          
        
          <div className="bg-white p-10 rounded-3xl shadow-sm border-t-4 border-primary">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Himilada (Mission)</h3>
            <p className="text-gray-600 leading-relaxed">
              Inaan bixino daryeel caafimaad oo tayo leh, gaar ahaan dhinaca indhaha, annagoo adeegsanayna qalab casri ah iyo koox khubaro ah si loo caawiyo qof kasta oo u baahan caafimaad naxariis leh.
            </p>
          </div>

         
          <div className="bg-white p-10 rounded-3xl shadow-sm border-t-4 border-secondary">
            <div className="text-4xl mb-4">🌟</div>
            <h3 className="text-2xl font-bold text-secondary mb-4">Hiigsiga (Vision)</h3>
            <p className="text-gray-600 leading-relaxed">
              Inaan noqono hormuudka daryeelka caafimaadka ee dalka, annagoo ballaarinayna adeegyada bilaashka ah iyo kuwa casriga ah si loo tirtiro xanuunada bulshada haysata.
            </p>
          </div>

        </div>
      </section>
    </div>
  );
};

export default About;