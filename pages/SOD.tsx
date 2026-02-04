
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Compass, 
  Map, 
  BookOpen, 
  Users, 
  Award, 
  Calendar, 
  CheckCircle, 
  Zap,
  ArrowRight,
  Target,
  Quote,
  Star
} from 'lucide-react';

const SOD: React.FC = () => {
  const curriculum = [
    { title: "Day 1-3: Foundations of Faith", desc: "Understanding the core tenets of Christian living and establishing a firm spiritual base." },
    { title: "Day 4-6: Purpose Discovery", desc: "Interactive sessions to help you identify your unique gifts and God-given assignment." },
    { title: "Day 7-9: Character Development", desc: "Focusing on integrity, discipline, and building a Christ-like nature." },
    { title: "Day 10-12: Leadership & Impact", desc: "Practical training on leading others and making a positive difference on campus." },
    { title: "Day 13-14: Consecration & Commissioning", desc: "A period of deep prayer and dedication as you prepare to step into your destiny." },
  ];

  const testimonials = [
    {
      name: "David Adeleke",
      role: "Class of 2022 Alumni",
      text: "SOD wasn't just a 2-week course; it was a re-definition of my life's trajectory. I came in confused about my future and left with a clear vision for my career and ministry.",
      img: "https://picsum.photos/seed/sod1/100"
    },
    {
      name: "Sarah Omotayo",
      role: "400L Microbiology",
      text: "The character development sessions were exactly what I needed. I learned that true leadership starts with self-discipline and a deep connection with God.",
      img: "https://picsum.photos/seed/sod2/100"
    },
    {
      name: "Emmanuel Kolawole",
      role: "300L Civil Engineering",
      text: "I finally understood my unique gifts. Before SOD, I felt like a spectator in the fellowship. Now, I'm leading a study group and seeing lives changed daily.",
      img: "https://picsum.photos/seed/sod3/100"
    }
  ];

  return (
    <div className="bg-white min-h-screen pb-20">
      {/* Hero Section */}
      <section className="relative py-24 bg-gradient-to-br from-secondary via-indigo-800 to-indigo-950 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-block px-4 py-1.5 rounded-full bg-primary/20 text-emerald-300 text-sm font-bold tracking-widest uppercase mb-8 border border-emerald-500/30">
            Intensive 2-Week Discipleship Program
          </div>
          <h1 className="text-5xl md:text-7xl font-poppins font-bold mb-8">
            School of <span className="text-primary">Destiny</span>
          </h1>
          <p className="text-indigo-100 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed mb-12">
            Transform your life, discover your purpose, and become a leader worth following. SOD is where your true journey begins.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link to="/sod/register" className="bg-primary text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-all shadow-xl shadow-emerald-900/20">
              Register for Next Cohort
            </Link>
            <button className="bg-white/10 backdrop-blur-md border border-white/20 px-10 py-4 rounded-full font-bold hover:bg-white/20 transition-all">
              Download Syllabus
            </button>
          </div>
        </div>
        {/* Decorative elements */}
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/20 blur-3xl rounded-full"></div>
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-blue-500/20 blur-3xl rounded-full"></div>
      </section>

      {/* Program Stats */}
      <div className="max-w-5xl mx-auto px-4 -mt-10 relative z-20">
        <div className="bg-white rounded-3xl shadow-2xl p-8 grid grid-cols-2 md:grid-cols-4 gap-8 border border-gray-100">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">14</div>
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Intense Days</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">12+</div>
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Expert Mentors</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">500+</div>
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Alumni</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">100%</div>
            <div className="text-gray-400 text-xs font-bold uppercase tracking-wider">Transformation</div>
          </div>
        </div>
      </div>

      {/* Core Pillars */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-poppins font-bold text-secondary mb-4">Why School of Destiny?</h2>
          <p className="text-gray-500 max-w-xl mx-auto">SOD is more than just a course; it's a spiritual furnace where potential is refined into purpose.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: Compass, title: "Identity", desc: "Stop living in the shadows of expectations. Discover who God says you really are." },
            { icon: Map, title: "Clarity", desc: "Gain a clear vision for your academic career and your future after university." },
            { icon: Award, title: "Leadership", desc: "Learn to influence your peers positively and lead with integrity and skill." }
          ].map((item, idx) => (
            <div key={idx} className="bg-gray-50 p-10 rounded-[2.5rem] border border-gray-100 hover:bg-white hover:shadow-xl transition-all duration-300">
              <div className="w-14 h-14 bg-white text-primary rounded-2xl flex items-center justify-center mb-8 shadow-sm">
                <item.icon size={28} />
              </div>
              <h3 className="text-xl font-bold text-secondary mb-4">{item.title}</h3>
              <p className="text-gray-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Curriculum Timeline */}
      <section className="py-24 bg-secondary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-20">
            <div className="lg:w-1/3">
              <h2 className="text-3xl md:text-4xl font-poppins font-bold mb-6">The SOD Journey</h2>
              <p className="text-indigo-200 mb-8 leading-relaxed">
                Our two-week curriculum is designed to systematically deconstruct old mindsets and build a new, purpose-driven foundation.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-primary" size={20} />
                  <span className="text-sm font-medium">Certification upon completion</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-primary" size={20} />
                  <span className="text-sm font-medium">One-on-one mentorship sessions</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="text-primary" size={20} />
                  <span className="text-sm font-medium">Access to SOD Alumni Network</span>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 space-y-6">
              {curriculum.map((item, idx) => (
                <div key={idx} className="group flex gap-6 p-6 rounded-3xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-default">
                  <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-xl group-hover:scale-110 transition-transform">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="text-xl font-bold mb-2 text-white">{item.title}</h4>
                    <p className="text-indigo-100/70 text-sm leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 bg-gray-50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-secondary mb-4">Stories of Transformation</h2>
            <p className="text-gray-500 max-w-xl mx-auto">Hear from those who have walked this path and discovered their true north.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-gray-100 relative group hover:shadow-xl transition-all duration-300">
                <div className="absolute top-8 right-8 text-emerald-50 opacity-50 group-hover:text-primary/10 transition-colors">
                  <Quote size={60} fill="currentColor" />
                </div>
                <div className="flex gap-1 text-primary mb-6">
                  {[1, 2, 3, 4, 5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                </div>
                <p className="text-gray-600 italic mb-8 relative z-10 leading-relaxed">"{t.text}"</p>
                <div className="flex items-center gap-4 border-t border-gray-50 pt-6">
                  <img src={t.img} alt={t.name} className="w-12 h-12 rounded-2xl object-cover shadow-sm" />
                  <div>
                    <h4 className="font-bold text-secondary text-sm">{t.name}</h4>
                    <p className="text-primary text-xs font-bold uppercase tracking-wider">{t.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Registration & Dates */}
      <section className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-[3rem] p-8 md:p-16 border border-gray-100 flex flex-col lg:flex-row items-center gap-16 shadow-2xl shadow-gray-100">
          <div className="lg:w-1/2">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-secondary mb-6">Join the Next Cohort</h2>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Registrations for the harmattan semester SOD are now open. Limited slots available to ensure personalized mentorship.
            </p>
            <div className="space-y-6 mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <Calendar size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Program Start</div>
                  <div className="text-secondary font-bold">November 10th, 2024</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-50 rounded-xl flex items-center justify-center text-primary shadow-sm">
                  <Zap size={20} />
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Mode</div>
                  <div className="text-secondary font-bold">Physical & Intensive</div>
                </div>
              </div>
            </div>
            <Link to="/sod/register" className="bg-secondary text-white px-10 py-4 rounded-full font-bold hover:bg-indigo-950 transition-all flex items-center gap-2">
              Register Now <ArrowRight size={20} />
            </Link>
          </div>
          <div className="lg:w-1/2 relative">
             <img 
               src="https://images.unsplash.com/photo-1544531585-9847b68c8c86?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
               alt="Group collaboration" 
               className="rounded-3xl shadow-2xl relative z-10" 
             />
             <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-primary flex items-center justify-center rounded-[2rem] text-white font-bold text-center p-4 z-20 shadow-xl rotate-12">
               Limited Slots!
             </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SOD;
