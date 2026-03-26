import Image from "next/image";
import { FaTwitter, FaFacebookF, FaLinkedinIn } from "react-icons/fa";

interface TeamMember {
  name: string;
  role: string;
  image: string;
}

interface TeamProps {
  members?: TeamMember[];
}

const defaultMembers: TeamMember[] = [
  { name: "Giant", role: "Daglig Leder", image: "/img/team-1.jpg" },
];

export default function Team({ members = defaultMembers }: TeamProps) {
  return (
    <div className="py-12 lg:py-20">
      <div className="max-w-[1140px] mx-auto px-4">
        <div className="text-center mx-auto mb-10" style={{ maxWidth: "500px" }}>
          <h1 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
            Vårt dedikerte team
          </h1>
          <hr className="w-1/4 mx-auto mt-3 border-2" style={{ borderColor: "var(--accent)", opacity: 1 }} />
        </div>
        <div className="grid grid-cols-1 gap-4 max-w-sm mx-auto">
          {members.map((member, i) => (
            <div key={i}>
              <div className="team-item">
                <Image
                  src={member.image}
                  alt={member.name}
                  width={600}
                  height={500}
                  className="w-full object-cover"
                />
                <div className="team-text">
                  <div className="team-social flex gap-2">
                    {[FaTwitter, FaFacebookF, FaLinkedinIn].map((Icon, j) => (
                      <a
                        key={j}
                        href="#"
                        className="btn btn-secondary btn-lg-square rounded-full no-underline flex items-center justify-center"
                      >
                        <Icon />
                      </a>
                    ))}
                  </div>
                  <div className="mt-auto mb-3 text-center">
                    <h4 className="text-lg font-bold mb-1">{member.name}</h4>
                    <span className="uppercase text-sm">{member.role}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
