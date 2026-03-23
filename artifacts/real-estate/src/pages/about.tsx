import { Link } from "wouter";
import { Users, Award, Shield, Target } from "lucide-react";

export default function About() {
  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-gray-50 py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">About PrimeEstate</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your trusted partners in navigating the real estate market with integrity and excellence.
          </p>
        </div>
      </section>

      {/* MISSION & VALUES */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                At PrimeEstate, our mission is to simplify the real estate process while delivering exceptional value. We believe that buying or selling a property should be an exciting, rewarding experience, not a stressful one.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Founded on the principles of transparency, expertise, and relentless dedication, we treat every client's goals as if they were our own.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <Shield className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Integrity</h3>
                    <p className="text-muted-foreground text-sm">Honest advice and transparent processes.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="bg-primary/10 p-3 rounded-lg text-primary">
                    <Target className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg mb-1">Results</h3>
                    <p className="text-muted-foreground text-sm">Focused on achieving your specific goals.</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              {/* Unsplash office meeting */}
              <img 
                src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1632&q=80" 
                alt="Team working" 
                className="rounded-2xl shadow-xl w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="py-16 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { number: "15+", label: "Years Experience" },
              { number: "2.5B+", label: "Sales Volume" },
              { number: "1,200+", label: "Happy Clients" },
              { number: "45", label: "Expert Agents" }
            ].map((stat, i) => (
              <div key={i} className="p-4">
                <div className="text-4xl md:text-5xl font-bold text-primary mb-2">{stat.number}</div>
                <div className="text-gray-400 font-medium text-lg">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TEAM */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold mb-4">Meet Our Leadership</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              The experienced professionals driving our success.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              { name: "David Sterling", role: "Founder & CEO", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80" },
              { name: "Amanda Pierce", role: "Head of Sales", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&auto=format&fit=crop&w=688&q=80" },
              { name: "Marcus Chen", role: "Investment Director", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?ixlib=rb-4.0.3&auto=format&fit=crop&w=687&q=80" }
            ].map((member, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md group">
                <div className="h-80 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 grayscale hover:grayscale-0" />
                </div>
                <div className="p-6 text-center border-t border-border">
                  <h3 className="text-xl font-bold mb-1">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Work With The Best</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Our team is ready to help you achieve your real estate goals. Get in touch with us today to start the conversation.
          </p>
          <Link href="/contact" className="inline-flex px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
            Contact Our Team
          </Link>
        </div>
      </section>
    </div>
  );
}
