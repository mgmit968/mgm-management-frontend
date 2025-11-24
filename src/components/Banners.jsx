export default function Banners() {
  const features = [
    { title: "Consulting Services", description: "Expert guidance for growth." },
    { title: "Career Planning", description: "Smart career solutions for your business." },
    { title: "Customer Support", description: "We are here for you 24/7." },
  ];

  return (
    <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-white">
      {features.map((f, idx) => (
        <div key={idx} className="bg-gray-100 p-6 rounded-lg shadow hover:shadow-lg transition">
          <h3 className="text-xl font-bold mb-2">{f.title}</h3>
          <p>{f.description}</p>
        </div>
      ))}
    </section>
  );
}
