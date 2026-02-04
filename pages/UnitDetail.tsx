
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  CheckCircle2, 
  Clock, 
  Info, 
  Send,
  Calendar,
  Zap
} from 'lucide-react';
import { unitsData } from './Units';

const UnitDetail: React.FC = () => {
  const { unitId } = useParams<{ unitId: string }>();
  const navigate = useNavigate();
  const unit = unitsData.find(u => u.id === unitId);

  if (!unit) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center">
        <h2 className="text-2xl font-bold text-indigo-900 mb-4">Unit not found</h2>
        <Link to="/units" className="text-primary font-bold hover:underline">Back to Units</Link>
      </div>
    );
  }

  const Icon = unit.icon;

  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Hero - Keeps Blue Secondary */}
      <div className="bg-indigo-900 py-20 text-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <button 
            onClick={() => navigate('/units')}
            className="flex items-center text-indigo-200 hover:text-white transition mb-8 group"
          >
            <ArrowLeft size={18} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Units
          </button>
          
          <div className="flex flex-col md:flex-row items-center md:items-start gap-8">
            <div className={`w-24 h-24 ${unit.color} rounded-[2rem] flex items-center justify-center shadow-xl`}>
              <Icon size={48} />
            </div>
            <div className="text-center md:text-left">
              <h1 className="text-4xl md:text-5xl font-poppins font-bold mb-4">{unit.name}</h1>
              <p className="text-indigo-200 text-lg max-w-2xl leading-relaxed">
                {unit.description}
              </p>
            </div>
          </div>
        </div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 blur-[100px] rounded-full -mr-48 -mb-48"></div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-10 pb-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center border-b border-gray-100 pb-4">
                <Info size={24} className="mr-3 text-primary" /> About the Unit
              </h2>
              <p className="text-gray-600 leading-relaxed text-lg mb-8">
                {unit.longDescription}
              </p>
              
              <h3 className="text-xl font-bold text-indigo-900 mb-6 uppercase tracking-wider text-sm">Activities & Impact</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {unit.activities.map((activity, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-emerald-50/30 rounded-2xl border border-emerald-50 hover:bg-emerald-50 transition-colors">
                    <CheckCircle2 size={18} className="text-primary mt-1 flex-shrink-0" />
                    <span className="text-gray-700 text-sm font-medium">{activity}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="bg-white p-8 md:p-12 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h2 className="text-2xl font-bold text-indigo-900 mb-6 flex items-center">
                <Clock size={24} className="mr-3 text-primary" /> Meeting Schedule
              </h2>
              <div className="flex items-center gap-4 bg-emerald-50/50 p-6 rounded-2xl border border-emerald-100 shadow-sm">
                <Calendar className="text-primary" size={32} />
                <div>
                  <p className="text-indigo-900 font-bold text-lg">{unit.meetings}</p>
                  <p className="text-emerald-700 text-sm font-medium">Spiritual growth through service.</p>
                </div>
              </div>
            </section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <div className="bg-primary text-white p-8 rounded-[2.5rem] shadow-xl relative overflow-hidden shadow-emerald-900/20">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4">How to Register</h3>
                <p className="text-emerald-50 text-sm mb-6 leading-relaxed">
                  {unit.requirements}
                </p>
                <button className="w-full bg-white text-primary font-bold py-4 rounded-2xl hover:scale-[1.02] transition shadow-lg flex items-center justify-center gap-2">
                  <Send size={18} /> Register for this Unit
                </button>
                <p className="text-xs text-emerald-100 mt-6 text-center italic">
                  *New members go through a brief orientation period.
                </p>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 blur-2xl rounded-full -mr-16 -mt-16"></div>
            </div>

            <div className="bg-white p-8 rounded-[2.5rem] shadow-sm border border-gray-100">
              <h3 className="text-lg font-bold text-indigo-900 mb-6">Unit Leaders</h3>
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-gray-100 rounded-xl overflow-hidden border border-gray-200">
                    <img src={`https://picsum.photos/seed/${unit.id}lead/100`} alt="leader" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-indigo-900">Unit Coordinator</p>
                    <p className="text-xs text-gray-500 font-medium">Connect via fellowship app</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-emerald-50 to-green-50 p-8 rounded-[2.5rem] border border-emerald-100 text-center">
              <Zap className="mx-auto text-primary mb-4" size={32} />
              <h3 className="font-bold text-indigo-900 mb-2">Not sure yet?</h3>
              <p className="text-sm text-gray-500 mb-6">You can visit any of our unit meetings as an observer before deciding.</p>
              <button className="text-primary font-bold text-sm hover:underline">Chat with a Mentor</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitDetail;
