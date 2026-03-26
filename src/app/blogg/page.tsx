import PageHero from "@/components/PageHero";
import Image from "next/image";
import Link from "next/link";
import { FaCalendarAlt, FaEye, FaComment } from "react-icons/fa";
import CallToAction from "@/components/CallToAction";

const blogPosts = [
  { image: "/img/blog-1.jpg", date: "01. jan", year: "2025", title: "Slik velger du riktig farge til stuen din", author: "Erik Hansen", views: "12345", comments: "123" },
  { image: "/img/blog-2.jpg", date: "15. feb", year: "2025", title: "Fordeler med profesjonell utendørs maling", author: "Maria Olsen", views: "9876", comments: "89" },
  { image: "/img/blog-3.jpg", date: "01. mar", year: "2025", title: "Trender innen interiørmaling i 2025", author: "Lars Berg", views: "15432", comments: "201" },
  { image: "/img/blog-2.jpg", date: "10. apr", year: "2025", title: "Slik forbereder du veggene før maling", author: "Erik Hansen", views: "8765", comments: "56" },
  { image: "/img/blog-3.jpg", date: "20. mai", year: "2025", title: "Miljøvennlige malingsalternativer", author: "Maria Olsen", views: "11234", comments: "145" },
  { image: "/img/blog-1.jpg", date: "05. jun", year: "2025", title: "Fasademaling: Alt du trenger å vite", author: "Lars Berg", views: "7654", comments: "78" },
  { image: "/img/blog-3.jpg", date: "15. jul", year: "2025", title: "Fargepsykologi i hjemmet ditt", author: "Erik Hansen", views: "13456", comments: "167" },
  { image: "/img/blog-1.jpg", date: "01. aug", year: "2025", title: "Vedlikehold av malte overflater", author: "Maria Olsen", views: "6543", comments: "45" },
  { image: "/img/blog-2.jpg", date: "20. sep", year: "2025", title: "Beste maleteknikker for nybegynnere", author: "Lars Berg", views: "18765", comments: "234" },
];

export default function BlogPage() {
  return (
    <>
      <PageHero
        title="Siste blogg"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Blogg", href: "/blogg" },
        ]}
      />
      <div className="py-12 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="text-center mx-auto mb-10" style={{ maxWidth: "500px" }}>
            <h1 className="text-3xl lg:text-4xl font-bold" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
              Siste artikler fra malebloggen
            </h1>
            <hr className="w-1/4 mx-auto mt-3 border-2" style={{ borderColor: "var(--secondary)", opacity: 1 }} />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
            {blogPosts.map((post, i) => (
              <div key={i}>
                <div style={{ backgroundColor: "var(--primary)" }}>
                  <Image src={post.image} alt={post.title} width={600} height={400} className="w-full object-cover" />
                  <div className="flex items-center">
                    <div className="mt-n4 flex flex-col flex-shrink-0 justify-center text-center mr-4" style={{ width: "60px", height: "100px", backgroundColor: "var(--secondary)" }}>
                      <FaCalendarAlt className="mx-auto mb-2" style={{ color: "var(--primary)" }} />
                      <p className="m-0 text-white text-sm">{post.date}</p>
                      <small className="text-white text-xs">{post.year}</small>
                    </div>
                    <Link href="/blogg/detaljer" className="text-lg font-bold truncate mr-4 no-underline" style={{ color: "var(--dark)" }}>
                      {post.title}
                    </Link>
                  </div>
                  <div className="flex justify-between items-center p-4" style={{ borderTop: "1px solid var(--secondary)" }}>
                    <div className="flex items-center">
                      <Image src="/img/user.jpg" alt={post.author} width={30} height={30} className="rounded-full mr-2" />
                      <small className="uppercase">{post.author}</small>
                    </div>
                    <div className="flex items-center text-sm">
                      <small className="ml-3"><FaEye className="inline mr-1" style={{ color: "var(--secondary)" }} />{post.views}</small>
                      <small className="ml-3"><FaComment className="inline mr-1" style={{ color: "var(--secondary)" }} />{post.comments}</small>
                    </div>
                  </div>
                </div>
              </div>
            ))}
            <div className="col-span-full text-center">
              <button className="btn btn-secondary rounded-pill py-3 px-8 mt-4">Last inn flere</button>
            </div>
          </div>
        </div>
      </div>
      <CallToAction />
    </>
  );
}
