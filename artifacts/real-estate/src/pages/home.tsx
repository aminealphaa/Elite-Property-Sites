import { Link } from "wouter";
import { ArrowRight, PhoneCall, MessageCircle, Calendar, Star, CheckCircle2 } from "lucide-react";

export default function Home() {
  return (
    <div className="w-full">
      {/* HERO SECTION */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        {/* Unsplash beautiful luxury modern home exterior */}
        <img
          src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?ixlib=rb-4.0.3&auto=format&fit=crop&w=2075&q=80"
          alt="Luxury home exterior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        {/* Dark overlay for text readability */}
        <div className="absolute inset-0 bg-black/50" />
        
        <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto mt-16">
          <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary-foreground border border-primary/30 backdrop-blur-md text-sm font-medium mb-6">
            Premium Real Estate Agency
          </span>
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-white tracking-tight mb-6 leading-tight">
            Find Your <span className="text-primary">Dream Home</span> Today
          </h1>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-200 mb-10 max-w-3xl mx-auto font-light">
            Expert real estate guidance for buyers, sellers & investors. We turn your property goals into reality.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6">
            <a 
              href="tel:+15551234567" 
              className="w-full sm:w-auto px-8 py-4 bg-primary hover:bg-primary/90 text-primary-foreground rounded-full font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <PhoneCall className="w-5 h-5" />
              Call Us Now
            </a>
            <a 
              href="https://wa.me/15551234567" 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full sm:w-auto px-8 py-4 bg-[#25D366] hover:bg-[#20bd5a] text-white rounded-full font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp Us
            </a>
            <Link 
              href="/contact" 
              className="w-full sm:w-auto px-8 py-4 bg-white hover:bg-gray-50 text-foreground rounded-full font-semibold text-lg flex items-center justify-center gap-2 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <Calendar className="w-5 h-5" />
              Book a Viewing
            </Link>
          </div>
        </div>
      </section>

      {/* SERVICES PREVIEW */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Services</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Comprehensive real estate solutions tailored to your unique needs.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "Buy a Home", desc: "Find your perfect place with our extensive listing of premium properties.", img: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=1073&q=80" },
              { title: "Sell a Property", desc: "Get the best value for your property with our expert marketing strategies.", img: "https://images.unsplash.com/photo-1582407947304-fd86f1f24ce8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1296&q=80" },
              { title: "Rentals", desc: "Discover beautiful rental homes and apartments in top neighborhoods.", img: "https://images.unsplash.com/photo-1502672260266-1c1de2d93688?ixlib=rb-4.0.3&auto=format&fit=crop&w=1080&q=80" }
            ].map((service, i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300 border border-border group">
                <div className="h-64 overflow-hidden">
                  <img src={service.img} alt={service.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-8">
                  <h3 className="text-xl font-bold mb-3">{service.title}</h3>
                  <p className="text-muted-foreground mb-6">{service.desc}</p>
                  <Link href="/services" className="text-primary font-semibold flex items-center gap-2 hover:gap-3 transition-all">
                    Learn more <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link href="/services" className="inline-flex items-center justify-center px-6 py-3 border-2 border-primary text-primary font-semibold rounded-full hover:bg-primary hover:text-primary-foreground transition-colors duration-300">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* ABOUT PREVIEW */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2 relative">
              {/* Unsplash diverse real estate agents in office */}
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&auto=format&fit=crop&w=1287&q=80" 
                  alt="Our Team" 
                  className="w-full h-auto object-cover aspect-[4/3]"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-primary/10 rounded-full blur-3xl z-0"></div>
              <div className="absolute top-1/2 -left-8 bg-white p-6 rounded-xl shadow-xl z-20 hidden md:block">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/10 p-3 rounded-full text-primary">
                    <Star className="w-8 h-8" />
                  </div>
                  <div>
                    <p className="text-3xl font-bold">15+</p>
                    <p className="text-sm text-muted-foreground font-medium">Years Experience</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Why Choose PrimeEstate?</h2>
              <p className="text-lg text-muted-foreground mb-8">
                We pride ourselves on providing exceptional service, deep market knowledge, and a commitment to achieving the best results for our clients. Whether you're buying your first home or expanding your investment portfolio, we're here to guide you every step of the way.
              </p>
              
              <ul className="space-y-4 mb-10">
                {[
                  "Unmatched local market expertise",
                  "Dedicated, personalized client service",
                  "Extensive network of industry professionals",
                  "Proven track record of successful transactions"
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                    <span className="text-foreground font-medium">{item}</span>
                  </li>
                ))}
              </ul>
              
              <Link href="/about" className="inline-flex items-center justify-center px-8 py-4 bg-foreground text-background font-semibold rounded-full hover:bg-foreground/90 transition-colors shadow-lg">
                Read Our Story
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">What Our Clients Say</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Don't just take our word for it. Hear from the people who found their dream homes with us.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Sarah Johnson", text: "The team at PrimeEstate made buying our first home an absolute breeze. Professional, responsive, and truly caring." },
              { name: "Michael Chen", text: "Sold my property above asking price within a week. Their marketing strategy and negotiation skills are unmatched." },
              { name: "Emily Rodriguez", text: "As an out-of-state investor, I needed a team I could trust. PrimeEstate exceeded all my expectations." }
            ].map((testimonial, i) => (
              <div key={i} className="bg-white p-8 rounded-2xl shadow-sm border border-border">
                <div className="flex text-primary mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-gray-600 mb-6 italic text-lg leading-relaxed">"{testimonial.text}"</p>
                <div className="font-bold text-foreground">- {testimonial.name}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-24 bg-primary relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pattern-grid-lg"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-primary-foreground mb-6">Ready to make a move?</h2>
          <p className="text-xl text-primary-foreground/90 mb-10 max-w-2xl mx-auto">
            Contact us today to schedule a consultation. Let's discuss your real estate goals.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a 
              href="tel:+15551234567" 
              className="px-8 py-4 bg-white text-primary rounded-full font-bold text-lg flex items-center justify-center gap-2 shadow-xl hover:scale-105 transition-transform"
            >
              <PhoneCall className="w-6 h-6" />
              +1 (555) 123-4567
            </a>
            <Link 
              href="/contact" 
              className="px-8 py-4 bg-transparent border-2 border-white text-white rounded-full font-bold text-lg flex items-center justify-center gap-2 hover:bg-white/10 transition-colors"
            >
              Contact Us Online
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
