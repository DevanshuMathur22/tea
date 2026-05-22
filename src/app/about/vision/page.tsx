import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { Target, Lightbulb, Heart } from "lucide-react";

export default function VisionMissionPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-[110px]">
        {/* Banner */}
        <section className="bg-primary py-12 text-white">
          <div className="container-custom">
            <h1 className="text-white mb-2">VISION & MISSION</h1>
            <p className="text-gray-300 text-sm font-bold uppercase tracking-widest">The Foundations That Drive Our Brand Forward</p>
          </div>
        </section>

        {/* Vision & Mission Content */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
              <div className="flex flex-col gap-8">
                <div className="flex gap-6 items-start">
                  <div className="w-16 h-16 bg-muted flex items-center justify-center text-primary shrink-0 border border-border">
                    <Target size={32} />
                  </div>
                  <div>
                    <h2 className="text-primary mb-6">OUR CULMINATING VISION</h2>
                    <p className="text-gray-600 leading-relaxed italic text-lg border-l-4 border-accent pl-6">
                      &quot;To be a globally recognized tea brand — delivering certified quality teas, innovative bio-solutions, and unwavering grower support that transforms lives from the ground up.&quot;
                    </p>
                  </div>
                </div>

                <div className="flex gap-6 items-start mt-12">
                  <div className="w-16 h-16 bg-muted flex items-center justify-center text-primary shrink-0 border border-border">
                    <Lightbulb size={32} />
                  </div>
                  <div>
                    <h2 className="text-primary mb-6">OUR ESSENTIAL STRATEGIC GOALS
</h2>
                    <ul className="space-y-6 text-gray-600">
                      <li className="flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        <div>
                          <h4 className="text-sm mb-1">UNCOMPROMISED BLENDS</h4>
                          <p className="text-xs">To supply premium, certified fresh teas that consistently fulfill the color, body, and flavor expectations of tea connoisseurs every single season.</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        <div>
                          <h4 className="text-sm mb-1">SUSTAINABLE HARVESTS</h4>
                          <p className="text-xs">To stand alongside farm and tea garden communities with fair trade practices, helping improve local livelihoods while ensuring a better harvest every single season.</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        <div>
                          <h4 className="text-sm mb-1"> A COMPLETE INFUSION PALETTE</h4>
                          <p className="text-xs">To offer consumers everything they need under one single roof—from high-density robust milk chais to refreshing green leaves and modern convenient tea bag formats.</p>
                        </div>
                      </li>
                      <li className="flex gap-3">
                        <span className="text-accent font-bold">•</span>
                        <div>
                          <h4 className="text-sm mb-1">CARRYING IT TO THE WORLD</h4>
                          <p className="text-xs">To expand from our strong foundation in Rajasthan into every corner of the country, and ultimately introduce the pure taste of Indian heritage to international markets.</p>
                        </div>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* Core Values & Upcoming Initiatives Column */}
              <div className="flex flex-col gap-8">
                <div className="bg-muted p-10 border border-border">
                  <div className="flex gap-4 items-center mb-10">
                    <Heart size={28} className="text-accent" />
                    <h3 className="text-primary m-0">GUIDING LAWS OF OUR BLENDING ROOM</h3>
                  </div>
                  <div className="space-y-10">
                    <div className="standard-card bg-white">
                      <h4 className="text-sm mb-2 uppercase">GENUINE SUSTAINABILITY</h4>
                      <p className="text-xs text-gray-500">We're committed to sustainable farming practices and carbon-neutral operations to protect the earth that gives us our tea leaves.</p>
                    </div>
                    <div className="standard-card bg-white">
                      <h4 className="text-sm mb-2 uppercase"> PREMIUM STANDARDS</h4>
                      <p className="text-xs text-gray-500">Every tea is carefully sourced from the finest gardens and processed with love to retain pristine freshness.</p>
                    </div>
                    <div className="standard-card bg-white">
                      <h4 className="text-sm mb-2 uppercase"> GLOBAL EXCELLENCE</h4>
                      <p className="text-xs text-gray-500">Award-winning teas recognized by Oprah, Ellen, and tea connoisseurs globally for their superior taste profiles. </p>
                    </div>
                  </div>
                </div>

                <div className="bg-primary/5 p-10 border border-primary/10">
                  <h3 className="text-primary mb-6 text-xl">OUR HISTORICAL PATHWAY</h3>
                  <p className="text-sm text-gray-600 mb-6">2015 — PUSHAAN founded by Bala Sarda with a direct-to-consumer vision.</p>
                  <ul className="space-y-4 text-sm text-gray-600">
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>2016 — First international shipment successfully delivered to the USA.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>2019 — Successfully reached 1 million tea-loving customers globally.</span>
                    </li>
                    <li className="flex gap-3">
                      <span className="text-accent font-bold">•</span>
                      <span>2020 — Launched our official carbon-neutral initiative across international distribution networks.</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
