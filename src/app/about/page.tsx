import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />

      <div className="pt-24 md:pt-[110px]">
        {/* Banner */}
        <section className="bg-primary py-12 text-white">
          <div className="container-custom">
            <h1 className="text-white mb-2">About Us</h1>
            <p className="text-gray-300 text-sm font-bold uppercase tracking-widest">Our Heritage, Vision & Commitment</p>
          </div>
        </section>

        {/* Corporate Profile */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <h2 className="mb-6">THE HEART OF EVERY CUP</h2>
                <div className="w-16 h-1 bg-accent mb-8"></div>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  PUSHAAN was founded in 2015 by Bala Sarda, a 4th generation tea entrepreneur, with a revolutionary vision: to make India's finest teas accessible to the world while ensuring freshness and quality at every step. Coming from a family deeply rooted in the tea industry, Bala witnessed the disconnect between tea gardens and consumers. His mission was to bridge this gap by creating a direct-to-consumer brand that celebrates India's rich tea heritage.
                  </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  By focusing on absolute freshness, we ensure that the natural richness of the leaves remains untouched. We don't believe in chemical additives or artificial enhancements; instead, we let the true essence of traditional harvesting tell its own story in your cup. Every package we seal is a testament to honest sourcing and meticulous curation.

                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                Today, PUSHAAN is a globally recognized, premium tea brand delivering a direct-to-consumer lifestyle experience. From full-bodied loose leaves to soothing green chai and curated wellness infusions, we make your daily tea ritual something to truly look forward to.

                </p>
              </div>
              <div className="md:w-1/2">
                <div className="border border-border p-2 bg-muted">
                  <Image
                    src="/row-crops.png"
                    alt="Corporate Profile"
                    width={600}
                    height={400}
                    className="w-full h-auto"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Vision & Mission */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              <div className="standard-card">
                <h3 className="mb-6 text-primary">REIMAGINING THE TEA EXPERIENCE</h3>
                <p className="text-gray-600 leading-relaxed italic">
                  &quot;To be a nationally trusted and globally recognized tea company — delivering certified quality leaves, innovative wellness infusions, and unwavering partner support that transforms lives from the ground up.&quot;
                </p>
              </div>
              <div className="standard-card">
                <h3 className="mb-6 text-primary">WHAT WE STRIVE FOR EVERY DAY</h3>
                <ul className="space-y-4 text-gray-600 text-sm">
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span> To supply premium, garden-fresh teas directly from India's iconic tea estates straight to consumers globally, removing unnecessary middle steps.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>To offer tea lovers a complete, authentic selection of blends—from robust traditional milk chai to refreshing whole leaf green teas—under one trusted name.</span>
                  </li>
                  <li className="flex gap-3">
                    <span className="text-accent font-bold">•</span>
                    <span>To expand our global tea-loving community across 100+ countries, ensuring exceptional quality control, freshness, and value at every single stage.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Management Team */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="section-title">
              <h2>THE MINDS BEHIND THE BLENDS</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <div className="standard-card text-center flex flex-col items-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full mb-6 flex items-center justify-center text-gray-400 font-bold text-2xl uppercase">
                  BS
                </div>
                <h4 className="mb-2">BALA SARDA</h4>
                <p className="text-xs text-primary font-bold uppercase tracking-widest mb-4">FOUNDER & CEO</p>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  A 4th generation tea entrepreneur who founded the brand to revolutionize the tea supply chain by bringing premium Indian teas directly from gardens to global consumers.
                </p>
                <div className="text-xs text-gray-500 font-medium">
                  <p>Contact:+91 97999 98662</p>
                  {/* <p>rohit135@gmail.com (Personal)</p> */}
                  <p>pushaan@greenleaftea.com(Company)</p>
                </div>
              </div>

              {/* <div className="standard-card text-center flex flex-col items-center">
                <div className="w-32 h-32 bg-gray-200 rounded-full mb-6 flex items-center justify-center text-gray-400 font-bold text-2xl uppercase">
                  SJ
                </div>
                <h4 className="mb-2">Santosh Jaiswal</h4>
                <p className="text-xs text-primary font-bold uppercase tracking-widest mb-4">Co-Founder & Director</p>
                <p className="text-sm text-gray-600 mb-4 leading-relaxed">
                  An equal driving force behind Parth Seeds, Santosh brings operational strength and strong farmer relationships that have helped build a trusted network across central India.
                </p>
                <div className="text-xs text-gray-500 font-medium">
                  <p>Contact: +91 98933 32398</p>
                </div>
              </div> */}
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
