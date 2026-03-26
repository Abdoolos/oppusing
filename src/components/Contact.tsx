"use client";

import { FaMapMarkerAlt, FaPhone, FaEnvelopeOpen } from "react-icons/fa";

const contactItems = [
  { icon: FaMapMarkerAlt, text: "Karl Johans gate 1, Oslo" },
  { icon: FaPhone, text: "+47 123 45 678" },
  { icon: FaEnvelopeOpen, text: "info@painter.no" },
];

export default function Contact() {
  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mx-auto mb-10" style={{ maxWidth: "500px" }}>
          <h1 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
            Ta gjerne kontakt med oss
          </h1>
          <hr className="w-1/4 mx-auto mt-3 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mb-10">
          {contactItems.map((item, i) => (
            <div key={i} className="pt-12">
              <div className="contact-item flex flex-col items-center justify-center text-center pb-10">
                <div className="contact-icon p-3">
                  <div>
                    <item.icon className="text-2xl" />
                  </div>
                </div>
                <h4 className="mt-10 text-lg font-bold">{item.text}</h4>
              </div>
            </div>
          ))}
        </div>

        {/* Map */}
        <div className="w-full" style={{ height: "500px" }}>
          <iframe
            className="w-full h-full"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2000.0163784498836!2d10.7461!3d59.9139!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x46416e61f267f039%3A0x7e92605fd3231e9a!2sOslo%2C%20Norway!5e0!3m2!1sen!2sno!4v1603794290143!5m2!1sen!2sno"
            frameBorder="0"
            style={{ border: 0 }}
            allowFullScreen
            aria-hidden="false"
            tabIndex={0}
          ></iframe>
        </div>

        {/* Contact Form */}
        <div className="flex justify-center" style={{ marginTop: "-200px", position: "relative", zIndex: 1 }}>
          <div className="w-full lg:w-2/3">
            <div className="p-8 lg:p-12 m-4 mb-0" style={{ backgroundColor: "var(--primary)" }}>
              <form>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    className="form-control border-0 bg-white p-3"
                    placeholder="Ditt navn"
                    style={{ height: "55px" }}
                  />
                  <input
                    type="email"
                    className="form-control border-0 bg-white p-3"
                    placeholder="Din e-post"
                    style={{ height: "55px" }}
                  />
                  <div className="sm:col-span-2">
                    <input
                      type="text"
                      className="form-control border-0 bg-white p-3"
                      placeholder="Emne"
                      style={{ height: "55px" }}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <textarea
                      className="form-control border-0 bg-white"
                      rows={5}
                      placeholder="Melding"
                    ></textarea>
                  </div>
                  <div className="sm:col-span-2">
                    <button className="btn btn-secondary w-full py-3" type="submit">
                      Send melding
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
