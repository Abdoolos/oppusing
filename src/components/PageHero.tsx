import Link from "next/link";

interface PageHeroProps {
  title: string;
  breadcrumbs: { label: string; href: string }[];
}

export default function PageHero({ title, breadcrumbs }: PageHeroProps) {
  return (
    <div className="bg-hero py-12 lg:py-20" style={{ backgroundColor: "var(--secondary)", marginBottom: "90px" }}>
      <div className="max-w-[1140px] mx-auto px-4 py-12">
        <div className="flex justify-start">
          <div className="w-full lg:w-2/3 text-center lg:text-left">
            <h1 className="text-5xl lg:text-7xl font-bold" style={{ color: "var(--dark)" }}>{title}</h1>
            <div className="pt-2 flex flex-wrap justify-center lg:justify-start gap-2">
              {breadcrumbs.map((bc, i) => (
                <Link key={i} href={bc.href} className="btn btn-secondary rounded-pill py-2 px-4 no-underline">
                  {bc.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
