function Contact() {
  return (
    <section className="min-h-screen bg-white px-6 py-32">
      <div className="mx-auto max-w-5xl">

        <div className="text-center">
          <p className="font-semibold text-blue-600">
            GET IN TOUCH
          </p>

          <h1 className="mt-3 text-4xl font-bold md:text-5xl">
            Contact Me
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-gray-600">
            Have a project in mind? Feel free to contact me.
          </p>
        </div>

        <form className="mx-auto mt-12 max-w-2xl space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          />

          <textarea
            rows="6"
            placeholder="Your Message"
            className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
          ></textarea>

          <button
            type="submit"
            className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Send Message
          </button>

        </form>
      </div>
    </section>
  );
}

export default Contact;