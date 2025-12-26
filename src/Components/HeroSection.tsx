import { FaPhone, FaWhatsapp } from "react-icons/fa";

function HeroSection() {
  return (
    <section className="text-white">
      <div
        className="relative flex items-center bg-cover bg-no-repeat h-[72vh]"
        style={{
          backgroundImage:
            "url('https://pakistantravelplaces.com/wp-content/uploads/2025/12/new-banner.jpg')",
        }}
      >
        <div className=" w-full max-w-6xl mx-auto">
          <div className="justify-center text-center md:text-start md:justify-start md:max-w-3xl">
            <h3 className="uppercase tracking-widest text-sm md:text-2xl mb-3">
              Open your eyes to
            </h3>

            <h1 className="text-4xl uppercase md:text-6xl font-medium mb-3">
              Shangri La
            </h1>

            <h2 className="text-2xl md:text-5xl font-extrabold mb-8">
              The hidden World
            </h2>
            <div className="flex justify-center md:justify-start gap-4">
              <a
                href="tel:+923214106223"
                className="flex items-center gap-2 bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-full text-sm font-semibold"
              >
                <FaPhone className="rotate-100" /> Call Now
              </a>

              <a
                href="https://wa.me/+923214106223"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 bg-yellow-500 hover:bg-yellow-600 transition px-6 py-3 rounded-full text-sm font-semibold"
              >
                <FaWhatsapp /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className=" bg-blue-500">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6  p-4 max-w-6xl mx-auto">
          {[
            {
              title: "50+ Destinations",
              icon: "https://pakistantravelplaces.com/wp-content/uploads/2025/12/Destinations-1.png",
            },
            {
              title: "Best Price Guarantee",
              icon: "https://pakistantravelplaces.com/wp-content/uploads/2025/12/Best-Price-Guaranteed-1.png",
            },
            {
              title: "Eco Friendly Tourism",
              icon: "https://pakistantravelplaces.com/wp-content/uploads/2025/12/100-Customer-Satisfaction-1.png",
            },
            {
              title: "Super Fast Booking",
              icon: "https://pakistantravelplaces.com/wp-content/uploads/2025/12/Super-Fast-Booking-1.png",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <img src={item.icon} alt={item.title} className="w-12 h-12" />
              <p className="font-semibold text-sm">{item.title}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default HeroSection;
