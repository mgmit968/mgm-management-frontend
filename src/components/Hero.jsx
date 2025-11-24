export default function Hero() {
  return (
    <section className="relative bg-primary text-white h-screen flex items-center justify-center">
      {/* Background overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1593642634367-d91a135587b5?auto=format&fit=crop&w=1950&q=80"
          alt="Office Background"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
      </div>

      {/* Content */}
      <div className="relative text-center px-4 max-w-3xl">
        <h1 className="text-5xl md:text-6xl font-heading font-bold mb-6">
          Professional Management Solutions
        </h1>
        <p className="text-xl md:text-2xl mb-8">
          Elevate your business with MGM Management LLC – expert guidance, reliable support, and growth strategies tailored for you.
        </p>
        <div className="flex justify-center gap-4 flex-wrap">
          <button className="bg-accent text-dark font-bold px-6 py-3 rounded-lg hover:brightness-105 transition">
            Get Started
          </button>
          <button className="border-2 border-white text-white font-bold px-6 py-3 rounded-lg hover:bg-white hover:text-dark transition">
            Learn More
          </button>
        </div>
      </div>
    </section>
  );
}
