import React, { useState } from 'react';
import { X, Linkedin, Mail } from 'lucide-react';

const Team = () => {
  const [selectedMember, setSelectedMember] = useState(null);

  const teamMembers = [
    {
      name:"Vikas Bhati",
      role:"Founder & CEO",
      image:"/teams/vikas.jpeg",
      bio: "As the Founder and CEO of TechKrishiv, I specialize in leading digital transformation initiatives and delivering innovative software solutions tailored to evolving business needs. I am responsible for shaping and executing the company’s strategic vision, with a strong focus on the development of advanced technologies and comprehensive digital marketing services. My goal is to empower businesses to strengthen their online presence and achieve long-term, sustainable growth through smart, scalable, and impactful digital solutions.",
      skills:["Digital Transformation", "Software Development & Innovation", "Leadership", "Innovation"],
      email:"john@techkrishiv.com",
      linkedin:"linkedin.com/in/johndoe"
    },
    {
      name: "Aditya Narayan Singh",
      role: "Co-Founder",
      image: "/teams/aaditya.jpeg",
      bio: "As Co-Founder of TechKrishiv, I am responsible for leading the company’s operations, strategic initiatives, and global client engagement. Operating from Canada, I oversee all facets of the organization—from streamlining internal processes to securing and managing international partnerships. My focus lies in fostering long-term business relationships, driving innovation, and ensuring excellence across our service offerings. I lead cross-functional teams, negotiate high-value contracts, and align organizational objectives with client expectations. With a strong commitment to growth and technological advancement, I strive to position TechKrishiv as a globally recognized provider of intelligent, scalable solutions that deliver measurable impact.",
      skills: ["Operational Leadership", "Strategic Planning", "Technology & Innovation", "Contract Negotiation"],
      email: "jane@techkrishiv.com",
      linkedin: "linkedin.com/in/janesmith"
    },
    {
      name: "Harsh Chhindre",
      role: "Managing Director",
      image: "/teams/harsh.jpeg",
      bio: "As the Managing Director of Techkrishiv, I am responsible for steering the overall vision, strategic direction, and sustained growth of the organization. My role encompasses overseeing critical business decisions, managing operational frameworks, and ensuring that all initiatives are aligned with our core mission of delivering innovation and quality. I work collaboratively with cross-functional teams to design and implement technology-driven solutions, strengthen our market presence, and cultivate enduring client partnerships.",
      skills: ["Leadership & Strategic Planning", "Business Development", "Team Collaboration ",],
      email: "mike@techkrishiv.com",
      linkedin: "linkedin.com/in/mikejohnson"
    }
  ];

  const handleMemberClick = (index) => {
    setSelectedMember(index === selectedMember ? null : index);
  };

  const closeModal = () => {
    setSelectedMember(null);
  };

  return (
    <section className="py-24 bg-black relative">
      <div className="container mx-auto px-4 max-w-7xl">
        {/* Background elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-20 pointer-events-none">
          <div className="absolute top-1/3 left-1/4 w-64 h-64 rounded-full bg-amber-700 blur-3xl"></div>
          <div className="absolute bottom-1/4 right-1/3 w-80 h-80 rounded-full bg-yellow-700 blur-3xl"></div>
        </div>
        
        <div className="relative z-10">
          <div className="flex flex-col items-center mb-16">
            <h2 className="text-5xl font-bold text-white mb-4">
              Our Team
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-amber-400 to-yellow-600 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {teamMembers.map((member, index) => (
              <div 
                key={index} 
                className="group cursor-pointer"
                onClick={() => handleMemberClick(index)}
              >
                <div className="relative p-6 bg-gradient-to-b from-zinc-900 to-black rounded-2xl border border-zinc-800 overflow-hidden h-full hover:border-amber-500 transition-all duration-500 hover:shadow-lg hover:shadow-amber-500/20">
                  {/* Glowing effect on hover */}
                  <div className="absolute inset-0 bg-gradient-to-r from-amber-600/10 to-yellow-600/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  
                  <div className="relative z-10 flex flex-col items-center">
                    <div className="w-32 h-32 rounded-full overflow-hidden mb-6 border-4 border-zinc-800 group-hover:border-amber-500 transition-colors duration-500 group-hover:shadow-lg group-hover:shadow-amber-500/30">
                      <img
                        src={member.image}
                        alt={member.name}
                        width={128}
                        height={128}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <h3 className="text-xl font-bold text-white mb-1 group-hover:text-amber-300 transition-colors duration-300">{member.name}</h3>
                    <p className="text-amber-500 font-medium mb-4 opacity-80">{member.role}</p>
                    
                    <div className="w-16 h-0.5 bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full mb-4 transform scale-0 group-hover:scale-100 transition-transform duration-300"></div>
                    
                    <button className="px-5 py-2 bg-gradient-to-r from-amber-600 to-yellow-500 rounded-full text-sm font-medium text-black font-bold opacity-0 group-hover:opacity-100 transition-all duration-500 hover:shadow-lg hover:shadow-amber-500/50 transform translate-y-4 group-hover:translate-y-0">
                      View Profile
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Modal for displaying team member details */}
      {selectedMember !== null && (
        <div className="fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
          <div 
            className="bg-gradient-to-b from-zinc-900 to-black rounded-2xl p-8 max-w-4xl w-full relative border border-zinc-800 shadow-2xl shadow-amber-500/10 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal decorative elements */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-amber-600/10 rounded-full blur-3xl pointer-events-none"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-yellow-600/10 rounded-full blur-3xl pointer-events-none"></div>
            
            <button 
              onClick={closeModal}
              className="absolute top-4 right-4 p-2 bg-zinc-800 rounded-full hover:bg-amber-500 hover:text-black transition-colors duration-300 z-10"
            >
              <X className="w-5 h-5" />
            </button>
            
            <div className="flex flex-col md:flex-row gap-8 items-center md:items-start relative z-10">
              <div className="w-40 h-40 rounded-full overflow-hidden relative flex-shrink-0 border-4 border-amber-500/30 shadow-lg shadow-amber-500/20">
                <img
                  src={teamMembers[selectedMember].image}
                  alt={teamMembers[selectedMember].name}
                  width={160}
                  height={160}
                  decoding="async"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="flex-1">
                <h3 className="text-3xl font-bold text-white mb-1">
                  {teamMembers[selectedMember].name}
                </h3>
                <p className="text-amber-500 font-medium mb-6">{teamMembers[selectedMember].role}</p>
                
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="w-6 h-0.5 bg-amber-500 mr-3"></span>
                    About
                  </h4>
                  <p className="text-zinc-300 leading-relaxed">{teamMembers[selectedMember].bio}</p>
                </div>
                
                <div className="mb-8">
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="w-6 h-0.5 bg-amber-500 mr-3"></span>
                    Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {teamMembers[selectedMember].skills.map((skill, i) => (
                      <span key={i} className="bg-gradient-to-r from-amber-900/40 to-yellow-900/40 text-amber-300 px-4 py-2 rounded-full text-sm border border-amber-500/20">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                
                {/* <div>
                  <h4 className="text-lg font-semibold text-white mb-3 flex items-center">
                    <span className="w-6 h-0.5 bg-amber-500 mr-3"></span>
                    Connect
                  </h4>
                  <div className="flex gap-4">
                    <a 
                      href={`mailto:${teamMembers[selectedMember].email}`} 
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 hover:border-amber-500 rounded-xl transition-colors duration-300 text-zinc-300 hover:text-amber-300"
                    >
                      <Mail className="w-4 h-4" />
                      <span>Email</span>
                    </a>
                    <a 
                      href={`https://${teamMembers[selectedMember].linkedin}`} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-zinc-900 to-black border border-zinc-800 hover:border-amber-500 rounded-xl transition-colors duration-300 text-zinc-300 hover:text-amber-300"
                    >
                      <Linkedin className="w-4 h-4" />
                      <span>LinkedIn</span>
                    </a>
                  </div>
                </div> */}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Team;