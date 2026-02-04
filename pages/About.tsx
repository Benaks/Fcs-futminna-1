
import React from 'react';
import { Users, Target, Shield, Mail, Phone, MapPin } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-poppins font-bold text-indigo-900 mb-6">More Than Just a Study Group</h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed">
            FCS Futminna was founded with a single mission: to ensure no freshman feels overwhelmed by the transition to higher education. We build the support system you need to succeed.
          </p>
        </div>
      </section>

      {/* Values */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div className="text-center">
              <div className="w-16 h-16 bg-indigo-100 text-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Target size={32} />
              </div>
              <h3 className="text-xl font-bold text-indigo-900 mb-4">Academic Excellence</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                We believe in rigorous preparation. Our AI test simulator and study guides are designed to push your boundaries.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-green-100 text-green-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Users size={32} />
              </div>
              <h3 className="text-xl font-bold text-indigo-900 mb-4">Strong Community</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Loneliness is the biggest barrier to success. We foster connections that turn classmates into lifelong friends.
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                <Shield size={32} />
              </div>
              <h3 className="text-xl font-bold text-indigo-900 mb-4">Safe Environment</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                A judgment-free zone where questions are welcomed and mistakes are seen as stepping stones to mastery.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 bg-indigo-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-indigo-900">The Hearts Behind FCS Futminna</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "Dr. Elena Vance", role: "Academic Director", img: "https://picsum.photos/seed/elena/300" },
              { name: "Julian Thorne", role: "Student President", img: "https://picsum.photos/seed/julian/300" },
              { name: "Sophia Martinez", role: "Tech Lead (AI Lab)", img: "https://picsum.photos/seed/sophia/300" },
              { name: "Marcus Reed", role: "Community Manager", img: "https://picsum.photos/seed/marcus/300" }
            ].map((member, idx) => (
              <div key={idx} className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100 text-center group">
                <div className="mb-4 overflow-hidden rounded-xl">
                   <img src={member.img} alt={member.name} className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110" />
                </div>
                <h4 className="font-bold text-indigo-900">{member.name}</h4>
                <p className="text-indigo-500 text-xs font-medium">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-[3rem] border border-gray-100 shadow-2xl overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 lg:p-20">
               <h2 className="text-3xl font-bold text-indigo-900 mb-6">Get In Touch</h2>
               <p className="text-gray-600 mb-10">Have questions about membership or the e-test simulator? Our team is here to help you.</p>
               <div className="space-y-6">
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                     <Mail size={20} />
                   </div>
                   <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Email Us</div>
                      <div className="text-indigo-900 font-semibold">hello@fcsfutminna.edu</div>
                   </div>
                 </div>
                 <div className="flex items-center gap-4">
                   <div className="w-12 h-12 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                     <MapPin size={20} />
                   </div>
                   <div>
                      <div className="text-xs text-gray-400 font-bold uppercase">Visit Us</div>
                      <div className="text-indigo-900 font-semibold">Student Center, Level 4, Futminna Campus</div>
                   </div>
                 </div>
               </div>
            </div>
            <div className="bg-indigo-900 p-12 lg:p-20 text-white flex flex-col justify-center">
               <h3 className="text-2xl font-bold mb-8">Send us a message</h3>
               <form className="space-y-4" onSubmit={e => e.preventDefault()}>
                 <input 
                   type="text" 
                   placeholder="Your Name" 
                   className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                 />
                 <input 
                   type="email" 
                   placeholder="Email Address" 
                   className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                 />
                 <textarea 
                   placeholder="Your Message" 
                   rows={4}
                   className="w-full bg-white/10 border border-white/20 rounded-xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400"
                 ></textarea>
                 <button className="w-full bg-white text-indigo-900 font-bold py-4 rounded-xl hover:bg-indigo-50 transition-colors">
                   Send Message
                 </button>
               </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
