
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, BrainCircuit, ChevronRight, Star, Quote, Library, Sparkles, Zap, MessageSquare } from 'lucide-react';
import { GoogleGenAI } from "@google/genai";

const FeatureCard = ({ icon: Icon, title, description, link }: any) => (
  <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl border border-gray-100 dark:border-slate-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 flex flex-col">
    <div className="w-12 h-12 bg-emerald-50 dark:bg-emerald-950/30 text-primary rounded-xl flex items-center justify-center mb-6">
      <Icon size={24} />
    </div>
    <h3 className="text-xl font-bold text-indigo-900 dark:text-white mb-3">{title}</h3>
    <p className="text-gray-600 dark:text-gray-400 text-sm leading-relaxed mb-6 flex-grow">{description}</p>
    <Link to={link} className="inline-flex items-center text-primary font-semibold text-sm hover:gap-2 transition-all">
      Explore Now <ChevronRight size={16} className="ml-1" />
    </Link>
  </div>
);

const Home: React.FC = () => {
  const [insight, setInsight] = useState<string>("");
  const [loadingInsight, setLoadingInsight] = useState(false);

  useEffect(() => {
    const fetchInsight = async () => {
      setLoadingInsight(true);
      try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const response = await ai.models.generateContent({
          model: 'gemini-3-flash-preview',
          contents: "Generate a short (max 20 words) motivational word of the day for a university freshman that combines academic focus with spiritual growth. No hashtags.",
        });
        setInsight(response.text || "Believe in your journey. Success is a blend of hard work and divine grace.");
      } catch (e) {
        setInsight("Strive for excellence in all things; for your efforts today are the seeds of your tomorrow.");
      } finally {
        setLoadingInsight(false);
      }
    };
    fetchInsight();
  }, []);

  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 bg-gradient-to-br from-indigo-900 via-indigo-800 to-blue-900 dark:from-slate-950 dark:via-indigo-950 dark:to-slate-900 text-white">
        <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-left">
              <span className="inline-block py-1 px-4 rounded-full bg-primary/20 text-emerald-100 text-sm font-medium mb-6 backdrop-blur-sm border border-emerald-400/30">
                🚀 Welcome Freshmen to FCS Futminna
              </span>
              <h1 className="text-4xl md:text-6xl font-poppins font-bold leading-tight mb-8">
                Welcome to <span className="text-primary">His Dwelling Place</span>
              </h1>
              <p className="text-indigo-100 text-lg md:text-xl mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Join the FCS Futminna family. Access curated study resources, christian literature, and our AI-powered test simulator designed to help you excel.
              </p>
              
              {/* Daily Insight Box */}
              <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-[2rem] mb-10 text-left relative overflow-hidden max-w-lg mx-auto lg:mx-0">
                <Sparkles className="absolute top-4 right-4 text-emerald-300 opacity-50" size={24} />
                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-300 mb-2">Daily Insight</p>
                <p className="text-sm md:text-base italic leading-relaxed">
                  {loadingInsight ? "Curating a word for you..." : insight}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/simulator" className="bg-primary text-white px-8 py-4 rounded-full font-bold hover:opacity-90 transition-all shadow-xl shadow-emerald-900/20">
                  Try Test Simulator
                </Link>
                <Link to="/study-buddy" className="bg-white dark:bg-slate-800 dark:text-white text-indigo-900 px-8 py-4 rounded-full font-bold hover:bg-indigo-50 dark:hover:bg-slate-700 transition-all flex items-center justify-center gap-2">
                  <MessageSquare size={18} /> Chat with AI Buddy
                </Link>
              </div>
            </div>
            <div className="hidden lg:block relative">
              <div className="relative z-10 animate-float">
                <img 
                  src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                  alt="Students Studying" 
                  className="rounded-3xl shadow-2xl border-4 border-indigo-500/30 dark:border-indigo-500/10"
                />
              </div>
              <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary/20 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-10 -left-10 w-48 h-48 bg-blue-500/20 blur-3xl rounded-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-white dark:bg-slate-900 py-12 border-b border-gray-100 dark:border-slate-800 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-3xl font-bold text-primary mb-1">5k+</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">Blog Readers</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">200+</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">Practice Tests</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">500+</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">E-Books</div>
            </div>
            <div>
              <div className="text-3xl font-bold text-primary mb-1">98%</div>
              <div className="text-gray-500 dark:text-gray-400 text-sm">Pass Rate</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 bg-gray-50 dark:bg-slate-900/50 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-poppins font-bold text-indigo-900 dark:text-white mb-4">How We Help You Excel</h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">Discover the tools and community support built specifically for the needs of college freshmen at Futminna.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <FeatureCard 
              icon={BookOpen}
              title="Knowledge Blog"
              description="Stay ahead with articles on time management and study techniques written by seniors."
              link="/blog"
            />
            <FeatureCard 
              icon={Library}
              title="E-Library"
              description="Access hundreds of Christian classics and academic resources to build your spiritual and mental life."
              link="/library"
            />
            <FeatureCard 
              icon={BrainCircuit}
              title="E-Test Simulator"
              description="Practice with AI-generated tests that mimic standard freshman curriculum for Futminna."
              link="/simulator"
            />
            <FeatureCard 
              icon={Sparkles}
              title="AI Study Buddy"
              description="Get instant answers to your academic questions and campus life queries from our smart AI."
              link="/study-buddy"
            />
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-white dark:bg-slate-900 transition-colors">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="bg-indigo-900 dark:bg-slate-800 rounded-[3rem] p-8 md:p-16 relative overflow-hidden">
             <div className="absolute top-0 right-0 p-8 text-indigo-800 dark:text-indigo-400 opacity-20">
               <Quote size={120} />
             </div>
             <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
               <div>
                  <h2 className="text-3xl md:text-4xl font-poppins font-bold text-white mb-8">What our members say</h2>
                  <div className="space-y-8">
                    {[
                      { name: "Sarah J.", role: "Computer Science Freshmen", text: "The test simulator was a game changer for my finals. The explanations actually help me understand the 'why' behind answers." },
                      { name: "Michael T.", role: "Engineering Junior", text: "FCS Futminna provided the community I needed when I felt lost in my first year. The mentorship program is top-notch." }
                    ].map((t, idx) => (
                      <div key={idx} className="bg-white/10 dark:bg-slate-900/30 backdrop-blur-sm p-6 rounded-2xl border border-white/10">
                        <div className="flex gap-1 text-primary mb-3">
                          {[1,2,3,4,5].map(s => <Star key={s} size={14} fill="currentColor" />)}
                        </div>
                        <p className="text-indigo-100 italic mb-4">"{t.text}"</p>
                        <div className="flex items-center gap-3">
                           <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                             <div className="w-6 h-6 rounded-full bg-primary"></div>
                           </div>
                           <div>
                              <div className="text-white font-bold text-sm">{t.name}</div>
                              <div className="text-emerald-300 text-xs font-medium uppercase tracking-wider">{t.role}</div>
                           </div>
                        </div>
                      </div>
                    ))}
                  </div>
               </div>
               <div className="hidden lg:block">
                  <img src="https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" className="rounded-2xl shadow-2xl" alt="Students collaborating" />
               </div>
             </div>
           </div>
        </div>
      </section>
      
      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-indigo-900 dark:text-white mb-6">Ready to join the fellowship?</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-10 text-lg">It's free to join, and you get instant access to all our resources.</p>
          <Link to="/about" className="inline-block bg-primary text-white px-10 py-4 rounded-full font-bold hover:scale-105 transition-transform shadow-xl shadow-emerald-100">
            Sign Up Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;