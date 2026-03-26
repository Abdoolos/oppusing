import PageHero from "@/components/PageHero";
import Image from "next/image";
import Link from "next/link";
import { FaAngleRight, FaSearch } from "react-icons/fa";
import CallToAction from "@/components/CallToAction";

const categories = [
  "Interiørdesign",
  "Utendørs maling",
  "Fargevalg",
  "Vedlikehold",
  "Miljøvennlig maling",
];

const recentPosts = [
  { image: "/img/blog-1.jpg", title: "Slik velger du riktig farge til stuen" },
  { image: "/img/blog-2.jpg", title: "Fordeler med profesjonell utendørs maling" },
  { image: "/img/blog-3.jpg", title: "Trender innen interiørmaling i 2025" },
  { image: "/img/blog-1.jpg", title: "Slik forbereder du veggene før maling" },
  { image: "/img/blog-2.jpg", title: "Miljøvennlige malingsalternativer" },
  { image: "/img/blog-3.jpg", title: "Fasademaling: Alt du trenger å vite" },
];

const tags = ["Design", "Utvikling", "Markedsføring", "SEO", "Skriving", "Rådgivning", "Interiør", "Fasade", "Farge", "Vedlikehold", "Miljø", "Teknikk"];

const comments = [
  { name: "Anna Johansen", date: "01. jan 2025", text: "Flott artikkel! Vi brukte disse tipsene da vi malte stuen vår, og resultatet ble fantastisk." },
  { name: "Ole Nordmann", date: "05. jan 2025", text: "Takk for nyttige tips. Har dere noen anbefalinger for maling av bad?" },
  { name: "Kari Svendsen", date: "08. jan 2025", text: "Vi fikk Painter til å male hele huset etter å ha lest denne artikkelen. Veldig fornøyde med resultatet!", isReply: true },
];

export default function BlogDetailPage() {
  return (
    <>
      <PageHero
        title="Blogginnlegg"
        breadcrumbs={[
          { label: "Hjem", href: "/" },
          { label: "Blogginnlegg", href: "/blogg/detaljer" },
        ]}
      />
      <div className="py-12 lg:py-20">
        <div className="max-w-[1140px] mx-auto px-4">
          <div className="flex flex-wrap gap-6">
            {/* Main Content */}
            <div className="w-full lg:flex-1">
              {/* Blog Detail */}
              <div className="mb-10">
                <Image src="/img/blog-2.jpg" alt="Blogginnlegg" width={800} height={500} className="w-full mb-8 object-cover" />
                <h1 className="text-2xl lg:text-3xl font-bold mb-4">
                  Slik velger du den perfekte fargen for hvert rom i hjemmet ditt
                </h1>
                <p className="text-gray-600 mb-4">
                  Å velge riktig farge til et rom kan være utfordrende. Farger påvirker stemningen og atmosfæren i et rom, og det er viktig å ta hensyn til lysforhold, møblering og personlige preferanser. Her deler vi våre beste tips for å finne den perfekte fargen.
                </p>
                <p className="text-gray-600 mb-4">
                  Start med å vurdere rommets funksjon. Soverommet bør ha beroligende farger som dempet blå eller grønn, mens stuen kan ha varmere toner som beige eller terrakotta. Kjøkkenet egner seg godt for lyse og friske farger som hvit eller lysegrønn.
                </p>
                <p className="text-gray-600">
                  Husk å teste fargen før du bestemmer deg. Mal et lite område på veggen og observer hvordan fargen ser ut i forskjellig lys gjennom dagen. Naturlig lys og kunstig belysning kan endre hvordan en farge oppfattes betydelig.
                </p>
              </div>

              {/* Comments */}
              <div className="mb-10">
                <h3 className="text-xl font-bold mb-6">{comments.length} kommentarer</h3>
                {comments.map((c, i) => (
                  <div key={i} className={`flex mb-6 ${c.isReply ? "ml-12" : ""}`}>
                    <Image src="/img/user.jpg" alt={c.name} width={45} height={45} className="flex-shrink-0" style={{ width: 45, height: 45 }} />
                    <div className="pl-3">
                      <h6 className="font-bold">
                        <a href="#" className="no-underline" style={{ color: "var(--dark)" }}>{c.name}</a>{" "}
                        <small className="italic text-gray-500">{c.date}</small>
                      </h6>
                      <p className="text-gray-600">{c.text}</p>
                      <button className="btn btn-secondary btn-sm rounded-pill px-4 text-sm">Svar</button>
                    </div>
                  </div>
                ))}
              </div>

              {/* Comment Form */}
              <div className="p-8" style={{ backgroundColor: "var(--secondary)" }}>
                <h3 className="text-xl font-bold mb-4">Legg igjen en kommentar</h3>
                <form>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input type="text" className="form-control bg-white border-0 p-3" placeholder="Ditt navn" style={{ height: "55px" }} />
                    <input type="email" className="form-control bg-white border-0 p-3" placeholder="Din e-post" style={{ height: "55px" }} />
                    <div className="sm:col-span-2">
                      <input type="text" className="form-control bg-white border-0 p-3" placeholder="Nettside" style={{ height: "55px" }} />
                    </div>
                    <div className="sm:col-span-2">
                      <textarea className="form-control bg-white border-0" rows={5} placeholder="Kommentar"></textarea>
                    </div>
                    <div className="sm:col-span-2">
                      <button className="btn btn-secondary w-full py-3" type="submit">Legg igjen kommentar</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>

            {/* Sidebar */}
            <div className="w-full lg:w-80">
              {/* Search */}
              <div className="mb-8">
                <div className="flex">
                  <input type="text" className="form-control p-3 flex-1" placeholder="Søkeord" />
                  <button className="btn btn-primary px-4"><FaSearch /></button>
                </div>
              </div>

              {/* Categories */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Kategorier</h3>
                <div className="flex flex-col p-4" style={{ backgroundColor: "var(--secondary)" }}>
                  {categories.map((cat, i) => (
                    <a key={i} href="#" className="text-lg font-bold mb-4 last:mb-0 no-underline" style={{ color: "var(--dark)" }}>
                      <FaAngleRight className="inline mr-2" />{cat}
                    </a>
                  ))}
                </div>
              </div>

              {/* Recent Posts */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Nylige innlegg</h3>
                <div className="p-4" style={{ backgroundColor: "var(--secondary)" }}>
                  {recentPosts.map((post, i) => (
                    <div key={i} className={`flex ${i < recentPosts.length - 1 ? "mb-3" : ""}`}>
                      <Image src={post.image} alt={post.title} width={100} height={100} className="object-cover flex-shrink-0" style={{ width: 100, height: 100 }} />
                      <Link href="/blogg/detaljer" className="text-base font-bold flex items-center bg-white px-3 mb-0 no-underline flex-1" style={{ color: "var(--dark)" }}>
                        {post.title}
                      </Link>
                    </div>
                  ))}
                </div>
              </div>

              {/* Image */}
              <div className="mb-8">
                <Image src="/img/blog-1.jpg" alt="Sidebar" width={400} height={300} className="w-full object-cover" />
              </div>

              {/* Tags */}
              <div className="mb-8">
                <h3 className="text-xl font-bold mb-4">Emneord</h3>
                <div className="flex flex-wrap gap-1">
                  {tags.map((tag, i) => (
                    <a key={i} href="#" className="btn btn-outline-secondary rounded-pill px-3 text-sm no-underline">
                      {tag}
                    </a>
                  ))}
                </div>
              </div>

              {/* Plain Text */}
              <div>
                <h3 className="text-xl font-bold mb-4">Om oss</h3>
                <div className="text-center p-8" style={{ backgroundColor: "var(--secondary)" }}>
                  <p style={{ color: "var(--dark)" }}>
                    Painter er et profesjonelt malerfirma med lang erfaring i det norske markedet. Vi tilbyr kvalitetsarbeid til konkurransedyktige priser.
                  </p>
                  <Link href="/om-oss" className="btn btn-secondary rounded-pill py-2 px-4 no-underline">Les mer</Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <CallToAction />
    </>
  );
}
