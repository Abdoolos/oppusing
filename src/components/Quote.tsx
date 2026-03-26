"use client";

export default function Quote() {
  return (
    <div className="bg-quote py-12 lg:py-20" style={{ backgroundColor: "var(--secondary)", margin: "90px 0" }}>
      <div className="max-w-[1140px] mx-auto px-4 py-8">
        <div className="flex justify-start">
          <div className="w-full lg:w-1/2">
            <div className="bg-white text-center p-8 lg:p-12">
              <h1 className="text-3xl font-bold mb-6" style={{ fontFamily: "'Roboto Condensed', sans-serif" }}>
                Få et tilbud
              </h1>
              <form>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    className="form-control border-0 p-3"
                    placeholder="Ditt navn"
                    style={{ height: "55px", backgroundColor: "var(--light)" }}
                  />
                  <input
                    type="email"
                    className="form-control border-0 p-3"
                    placeholder="Din e-post"
                    style={{ height: "55px", backgroundColor: "var(--light)" }}
                  />
                  <div className="sm:col-span-2">
                    <textarea
                      className="form-control border-0 py-3"
                      rows={2}
                      placeholder="Melding"
                      style={{ backgroundColor: "var(--light)" }}
                    ></textarea>
                  </div>
                  <div className="sm:col-span-2">
                    <button className="btn btn-secondary w-full py-3" type="submit">
                      Få et tilbud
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
