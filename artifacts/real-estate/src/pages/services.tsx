import { Link } from "wouter";
import { Home, Key, DollarSign, Briefcase, TrendingUp, Building, ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      id: "buying",
      icon: <Home className="w-8 h-8" />,
      title: "Property Buying",
      description: "Find your perfect home with our comprehensive buyer representation. We handle the search, negotiations, and closing process to ensure you get the best deal on your dream property."
    },
    {
      id: "selling",
      icon: <Key className="w-8 h-8" />,
      title: "Property Selling",
      description: "Maximize your property's value with our aggressive marketing strategies, professional staging advice, and expert negotiation skills to sell quickly and profitably."
    },
    {
      id: "renting",
      icon: <Building className="w-8 h-8" />,
      title: "Rentals & Leases",
      description: "Whether you're looking for a luxury apartment or a spacious family home, our rental team helps you find the perfect lease that fits your lifestyle and budget."
    },
    {
      id: "management",
      icon: <Briefcase className="w-8 h-8" />,
      title: "Property Management",
      description: "Hassle-free landlord experience. We handle tenant screening, rent collection, maintenance requests, and legal compliance to protect your investment."
    },
    {
      id: "valuation",
      icon: <DollarSign className="w-8 h-8" />,
      title: "Market Valuations",
      description: "Accurate, data-driven property valuations. We analyze current market trends, comparable sales, and property conditions to determine the true value of your asset."
    },
    {
      id: "investment",
      icon: <TrendingUp className="w-8 h-8" />,
      title: "Investment Consulting",
      description: "Strategic advice for real estate investors. Identify high-yield opportunities, analyze cap rates, and build a profitable portfolio with our expert insights."
    }
  ];

  return (
    <div className="w-full">
      {/* PAGE HEADER */}
      <section className="bg-gray-50 py-20 border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Comprehensive real estate solutions designed to meet your specific needs and exceed your expectations.
          </p>
        </div>
      </section>

      {/* SERVICES GRID */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => (
              <div 
                key={service.id} 
                className="bg-white rounded-2xl p-8 shadow-lg shadow-black/5 border border-border/50 hover:shadow-xl hover:border-primary/30 transition-all duration-300 group flex flex-col h-full"
              >
                <div className="bg-primary/10 text-primary w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-4">{service.title}</h3>
                <p className="text-muted-foreground mb-8 flex-grow leading-relaxed">
                  {service.description}
                </p>
                <Link href="/contact" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all mt-auto inline-flex w-fit">
                  Inquire Now <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS SECTION */}
      <section className="py-24 bg-foreground text-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-16">How We Work</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Consultation", desc: "We discuss your goals, timeline, and budget." },
              { step: "02", title: "Strategy", desc: "We develop a tailored plan to achieve your objectives." },
              { step: "03", title: "Execution", desc: "We handle the legwork, viewings, and negotiations." },
              { step: "04", title: "Closing", desc: "Seamless paperwork and a successful transaction." }
            ].map((item, i) => (
              <div key={i} className="relative">
                <div className="text-6xl font-bold text-primary/20 mb-4">{item.step}</div>
                <h3 className="text-xl font-bold text-white mb-2">{item.title}</h3>
                <p className="text-gray-400">{item.desc}</p>
                {i < 3 && (
                  <div className="hidden md:block absolute top-8 right-0 w-full h-0.5 bg-primary/20 -z-10 translate-x-1/2"></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* BOTTOM CTA */}
      <section className="py-20 bg-gray-50 text-center border-t border-border">
        <div className="max-w-3xl mx-auto px-4">
          <h2 className="text-3xl font-bold mb-6">Need a custom solution?</h2>
          <p className="text-lg text-muted-foreground mb-8">
            Every client is unique. Contact us to discuss how we can tailor our services to your specific situation.
          </p>
          <Link href="/contact" className="inline-flex px-8 py-4 bg-primary text-primary-foreground font-bold rounded-full shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all">
            Get in Touch
          </Link>
        </div>
      </section>
    </div>
  );
}
