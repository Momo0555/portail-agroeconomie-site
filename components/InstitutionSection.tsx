
import React from 'react';
import { Building2, GraduationCap, LineChart, CheckCircle2 } from 'lucide-react';

const InstitutionSection: React.FC = () => {
  return (
    <section id="institution" className="py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-24 max-w-3xl mx-auto">
          <span className="text-green-600 font-bold uppercase tracking-widest text-sm mb-4 block">Notre Institution</span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 leading-tight">
            Découvrez l'excellence académique qui forge les <span className="text-green-600">leaders de demain</span>
          </h2>
          <div className="w-24 h-2 bg-green-600 mx-auto mt-8 rounded-full"></div>
        </div>

        <div className="space-y-32">
          {/* INP-HB */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-6">
                <Building2 size={20} />
                <span className="text-sm font-bold uppercase tracking-wider">INP-HB</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Institut National Polytechnique Félix Houphouët-Boigny
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                L'INP-HB est un établissement public d'enseignement supérieur et de recherche de référence en Côte d'Ivoire, situé à Yamoussoukro, la capitale politique. Fondé en 1996, l'institut forme des ingénieurs et cadres de haut niveau dans divers domaines techniques et agricoles.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Excellence académique et recherche innovante",
                  "Infrastructure moderne et équipements de pointe",
                  "Partenariats nationaux et internationaux",
                  "Formation adaptée aux besoins du marché"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl hover:shadow-md transition-shadow">
                    <CheckCircle2 size={24} className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative group">
              <div className="absolute -inset-4 bg-green-100 rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&q=80&w=1200" 
                alt="INP-HB Campus" 
                className="relative rounded-[2rem] shadow-2xl object-cover h-[400px] w-full"
              />
            </div>
          </div>

          {/* ESA */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="relative group">
              <div className="absolute -inset-4 bg-green-100 rounded-[2.5rem] -rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&q=80&w=1200" 
                alt="ESA Training" 
                className="relative rounded-[2rem] shadow-2xl object-cover h-[400px] w-full"
              />
            </div>
            <div>
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-6">
                <GraduationCap size={20} />
                <span className="text-sm font-bold uppercase tracking-wider">ESA</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                École Supérieure d'Agronomie
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                L'École Supérieure d'Agronomie (ESA) de l'INP-HB est l'une des écoles les plus prestigieuses de l'institut. Elle forme des ingénieurs agronomes compétents, capables de contribuer au développement agricole durable de la Côte d'Ivoire et de l'Afrique.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Programme académique rigoureux et pratique",
                  "Corps professoral hautement qualifié",
                  "Stages professionnels en entreprises agricoles",
                  "Recherche appliquée aux défis agricoles"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl hover:shadow-md transition-shadow">
                    <CheckCircle2 size={24} className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Agroéconomie */}
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <div className="inline-flex items-center gap-3 px-4 py-2 bg-green-50 text-green-700 rounded-full mb-6">
                <LineChart size={20} />
                <span className="text-sm font-bold uppercase tracking-wider">Agroéconomie</span>
              </div>
              <h3 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-6 leading-tight">
                Expertise en économie des systèmes agricoles
              </h3>
              <p className="text-xl text-gray-600 leading-relaxed mb-8">
                La filière Agroéconomie forme des ingénieurs spécialisés dans l'analyse économique des systèmes agricoles. Les diplômés sont capables d'évaluer la rentabilité des exploitations, d'analyser les marchés agricoles, de concevoir des politiques de développement rural et de gérer des projets agricoles.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {[
                  "Analyse économique des exploitations agricoles",
                  "Étude de marché et commercialisation des produits",
                  "Gestion et évaluation de projets agricoles",
                  "Politiques de développement rural durable"
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3 p-4 bg-gray-50 rounded-2xl hover:shadow-md transition-shadow">
                    <CheckCircle2 size={24} className="text-green-500 flex-shrink-0" />
                    <span className="text-gray-700 font-medium leading-tight">{item}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="order-1 lg:order-2 relative group">
              <div className="absolute -inset-4 bg-green-100 rounded-[2.5rem] rotate-3 group-hover:rotate-0 transition-transform duration-500"></div>
              <img 
                src="https://images.unsplash.com/photo-1464226184884-fa280b87c399?auto=format&fit=crop&q=80&w=1200" 
                alt="Agroéconomie Focus" 
                className="relative rounded-[2rem] shadow-2xl object-cover h-[400px] w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InstitutionSection;
