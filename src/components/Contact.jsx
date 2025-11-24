export default function Contact() {
  return (
    <section className="bg-gray-100 py-16 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-6">
          <h2 className="text-4xl font-heading font-bold text-primary">Contact Us</h2>
          <p className="text-lg text-gray-700">
            Reach out to MGM Management LLC for inquiries or support. We’re here to help!
          </p>
          <div className="space-y-4 text-gray-800">
            <div>
              <span className="font-bold">Address:</span> 123 Business St, Toronto, ON, Canada
            </div>
            <div>
              <span className="font-bold">Email:</span> info@mgmmanagement.com
            </div>
            <div>
              <span className="font-bold">Phone:</span> +1 (555) 123-4567
            </div>
          </div>
        </div>

        {/* Contact Form */}
        <form className="bg-white p-8 rounded-lg shadow-md space-y-6">
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Name</label>
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Email</label>
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div>
            <label className="block text-gray-700 font-semibold mb-2">Message</label>
            <textarea
              placeholder="Your Message"
              rows="5"
              className="w-full border border-gray-300 p-3 rounded-md focus:outline-none focus:ring-2 focus:ring-primary"
            ></textarea>
          </div>
          <button
            type="submit"
            className="bg-secondary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary transition"
          >
            Send Message
          </button>
        </form>
      </div>
    </section>
  );
}
