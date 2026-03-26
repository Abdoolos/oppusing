import { FaPaintBrush, FaPaintRoller, FaBrush, FaEraser, FaSprayCan, FaCity } from "react-icons/fa";
import { BsArrowRight } from "react-icons/bs";
import Link from "next/link";

const services = [
  { icon: FaPaintBrush, title: "Vanlig maling" },
  { icon: FaPaintRoller, title: "Veggmaling" },
  { icon: FaBrush, title: "Gulvbelegg" },
  { icon: FaEraser, title: "Graffitifjerning" },
  { icon: FaSprayCan, title: "Muggfjerning" },
  { icon: FaCity, title: "Vinduspuss" },
];

export default function Services() {
  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mx-auto mb-10" style={{ maxWidth: "500px" }}>
          <h1 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
            Profesjonelle maletjenester
          </h1>
          <hr className="w-1/4 mx-auto mt-3 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {services.map((service, i) => (
            <div key={i} className="pt-12">
              <div className="service-item flex flex-col items-center justify-center text-center p-8 pt-0">
                <div className="service-icon p-3">
                  <div>
                    <service.icon className="text-2xl" />
                  </div>
                </div>
                <h3 className="mt-10 text-xl font-bold">{service.title}</h3>
                <Link href="/tjenester" className="service-btn btn text-sm no-underline" style={{ color: "var(--secondary)" }}>
                  Se detaljer <BsArrowRight className="inline ml-1" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
