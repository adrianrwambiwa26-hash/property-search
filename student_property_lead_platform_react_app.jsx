export default function StudentPropertyPlatform() {
  const properties = [
    {
      id: 1,
      title: "Modern Student Loft",
      location: "Observatory, Cape Town",
      price: "R4 500/month",
      type: "Student Housing",
      image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=1200&auto=format&fit=crop",
      featured: true,
      beds: 2,
      baths: 1,
    },
    {
      id: 2,
      title: "Shared Apartment Near UCT",
      location: "Rondebosch, Cape Town",
      price: "R3 200/month",
      type: "Shared Accommodation",
      image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1200&auto=format&fit=crop",
      featured: false,
      beds: 3,
      baths: 2,
    },
    {
      id: 3,
      title: "Luxury Short Stay Studio",
      location: "Sea Point, Cape Town",
      price: "R1 200/night",
      type: "Short Stay",
      image: "https://images.unsplash.com/photo-1494526585095-c41746248156?q=80&w=1200&auto=format&fit=crop",
      featured: true,
      beds: 1,
      baths: 1,
    },
  ];

  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 via-transparent to-purple-500/20"></div>

        <div className="relative max-w-7xl mx-auto px-6 py-24">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 rounded-full bg-cyan-500/20 text-cyan-300 text-sm mb-6">
                Property Listing & Tenant Lead Platform
              </div>

              <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
                Find Your <span className="text-cyan-400">Next Space</span> 🏙️
              </h1>

              <p className="text-gray-300 text-xl mb-10 max-w-2xl">
                A modern rental marketplace for student housing, shared apartments,
                and premium short stays in Cape Town.
              </p>

              <div className="flex flex-col md:flex-row gap-4">
                <button className="bg-cyan-400 text-black px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-all shadow-2xl">
                  Browse Listings
                </button>

                <button className="border border-white/20 px-8 py-4 rounded-2xl hover:border-cyan-400 transition-all">
                  List Your Property
                </button>
              </div>
            </div>

            <div className="bg-white/5 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
              <h2 className="text-3xl font-bold mb-6">Search Rentals</h2>

              <div className="space-y-4">
                <input
                  placeholder="Location"
                  className="w-full p-4 rounded-2xl bg-black border border-white/10"
                />

                <select className="w-full p-4 rounded-2xl bg-black border border-white/10">
                  <option>Property Type</option>
                  <option>Student Housing</option>
                  <option>Shared Accommodation</option>
                  <option>Short Stay</option>
                </select>

                <select className="w-full p-4 rounded-2xl bg-black border border-white/10">
                  <option>Budget</option>
                  <option>Under R3 000</option>
                  <option>R3 000 - R5 000</option>
                  <option>R5 000+</option>
                </select>

                <button className="w-full bg-purple-500 py-4 rounded-2xl font-bold hover:bg-purple-400 transition-all">
                  Search Properties
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STATS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid md:grid-cols-4 gap-6">
          {[
            ["2,000+", "Active Tenants"],
            ["450+", "Verified Listings"],
            ["98%", "Lead Response Rate"],
            ["24/7", "Booking Access"],
          ].map(([value, label], i) => (
            <div
              key={i}
              className="bg-white/5 border border-white/10 rounded-3xl p-8 text-center"
            >
              <div className="text-4xl font-black text-cyan-400 mb-2">{value}</div>
              <div className="text-gray-400">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURED LISTINGS */}
      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="flex items-center justify-between mb-10">
          <div>
            <h2 className="text-5xl font-black mb-3">Featured Listings</h2>
            <p className="text-gray-400">
              Premium placements for landlords and agents.
            </p>
          </div>

          <button className="hidden md:block border border-white/20 px-6 py-3 rounded-2xl hover:border-cyan-400 transition-all">
            View All
          </button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <div
              key={property.id}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all"
            >
              <div className="relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="h-72 w-full object-cover"
                />

                {property.featured && (
                  <div className="absolute top-4 left-4 bg-cyan-400 text-black px-4 py-2 rounded-full text-sm font-bold">
                    FEATURED
                  </div>
                )}
              </div>

              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="text-2xl font-bold">{property.title}</h3>
                    <p className="text-gray-400">{property.location}</p>
                  </div>

                  <div className="text-cyan-400 font-black text-xl">
                    {property.price}
                  </div>
                </div>

                <div className="flex gap-4 text-gray-300 mb-6">
                  <div>{property.beds} Beds</div>
                  <div>{property.baths} Baths</div>
                  <div>{property.type}</div>
                </div>

                <div className="flex gap-3">
                  <button className="flex-1 bg-cyan-400 text-black py-3 rounded-2xl font-bold hover:scale-105 transition-all">
                    View Details
                  </button>

                  <button className="flex-1 border border-white/20 py-3 rounded-2xl hover:border-purple-400 transition-all">
                    Contact Agent
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* LANDLORD CTA */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-cyan-500/20 to-purple-500/20 border border-white/10 rounded-[2rem] p-12 text-center">
          <h2 className="text-5xl font-black mb-6">
            Turn Empty Rooms Into Revenue 💸
          </h2>

          <p className="text-xl text-gray-300 max-w-3xl mx-auto mb-10">
            Promote your property with featured placement, verified tenant leads,
            inquiry forms, and premium visibility.
          </p>

          <div className="grid md:grid-cols-3 gap-6 mb-10">
            <div className="bg-black/30 rounded-3xl p-8 border border-white/10">
              <div className="text-4xl mb-4">🚀</div>
              <h3 className="text-2xl font-bold mb-2">Featured Listings</h3>
              <p className="text-gray-400">
                Appear at the top of search results.
              </p>
            </div>

            <div className="bg-black/30 rounded-3xl p-8 border border-white/10">
              <div className="text-4xl mb-4">📬</div>
              <h3 className="text-2xl font-bold mb-2">Lead Capture</h3>
              <p className="text-gray-400">
                Receive direct tenant enquiries instantly.
              </p>
            </div>

            <div className="bg-black/30 rounded-3xl p-8 border border-white/10">
              <div className="text-4xl mb-4">📈</div>
              <h3 className="text-2xl font-bold mb-2">Analytics</h3>
              <p className="text-gray-400">
                Track views, clicks, and tenant demand.
              </p>
            </div>
          </div>

          <button className="bg-purple-500 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-purple-400 transition-all">
            Start Listing Properties
          </button>
        </div>
      </section>

      {/* CONTACT FORM */}
      <section className="max-w-4xl mx-auto px-6 py-20">
        <div className="bg-white/5 border border-white/10 rounded-[2rem] p-10">
          <h2 className="text-4xl font-black mb-6">Get In Touch</h2>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-gray-300 text-lg mb-6">
                Want to advertise properties or access premium tenant leads?
                Reach out for partnerships and listing upgrades.
              </p>

              <div className="space-y-4 text-lg">
                <div>📧 adrianrwambiwa26@gmail.com</div>
                <div>💰 Bitcoin Accepted</div>
                <div className="break-all text-cyan-400">
                  112DDAzWkyFfqcq9uh4b4AewZeE7Wn
                </div>
              </div>
            </div>

            <form
              action="mailto:adrianrwambiwa26@gmail.com"
              method="POST"
              encType="text/plain"
              className="space-y-4"
            >
              <input
                type="text"
                placeholder="Your Name"
                className="w-full p-4 rounded-2xl bg-black border border-white/10"
              />

              <input
                type="email"
                placeholder="Your Email"
                className="w-full p-4 rounded-2xl bg-black border border-white/10"
              />

              <textarea
                rows="5"
                placeholder="Tell us about your property or requirements"
                className="w-full p-4 rounded-2xl bg-black border border-white/10"
              ></textarea>

              <button
                type="submit"
                className="w-full bg-cyan-400 text-black py-4 rounded-2xl font-bold hover:scale-105 transition-all"
              >
                Send Enquiry
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 py-10 text-center text-gray-500">
        © 2026 ZeeZ Property Platform • Intelligent Rental Ecosystem 🌍
      </footer>
    </div>
  );
}
