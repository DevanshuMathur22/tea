import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Image from "next/image";

export default function CompanyProfilePage() {
  return (
    <main className="min-h-screen bg-white">
      <Header />
      
      <div className="pt-[110px]">
        {/* Banner */}
        <section className="bg-primary py-12 text-white">
          <div className="container-custom">
            <h1 className="text-white mb-2">Green Header Banner</h1>
            <p className="text-gray-300 text-sm font-bold uppercase tracking-widest">Our Legacy, Sourcing & Operational Footprint</p>
          </div>
        </section>

        {/* Profile Content */}
        <section className="section-padding">
          <div className="container-custom">
            <div className="flex flex-col md:flex-row gap-12 items-center">
              <div className="md:w-1/2">
                <h2 className="mb-6">A CLOSER LOOK AT OUR NARRATIVE</h2>
                <div className="w-16 h-1 bg-accent mb-8"></div>
                <div className="space-y-6 text-gray-600 leading-relaxed">
                  <p>
                    Pushaan Tea is a certified, premium direct-to-consumer beverage brand proudly headquartered at A12, Road No 3, near evening news, Sudarshanpura, Bais Godam, Jaipur, Rajasthan 302006. We specialize in sourcing, expert blending, and preserving high-quality estate teas, herbal infusions, premium wellness green teas, and curated collections for a global community of tea lovers.

                  </p>
                  <p>
                   Our story begins with a simple, beautiful purpose—to eliminate the traditional, inefficient supply chain layers and bring better, unadulterated tea and honest pricing to households worldwide. Over the years, this deep-rooted commitment to quality has shaped our products, our core company values, and our deep understanding of a great tea experience.

                  </p>
                  <p>
                    Our strict adherence to global food safety and quality standards ensures that everything from sorting to outer packaging leaves no room for compromise. Our facilities cater to preserving the delicate, natural aromatic oils of the leaf from the moment it is plucked until it reaches your doorstep.

                  </p>
                  {/* <p>
                    Our ISO 9001:2015 certification, issued by Integral Certification Ltd., covers the retail and wholesale of agricultural products — including seeds, fertilizers, pesticides, herbicides, insecticides, crop protection products, organic inputs, and related agricultural products.
                  </p> */}
                </div>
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

        {/* Achievements Section */}
        <section className="section-padding bg-muted/30">
          <div className="container-custom">
            <div className="section-title">
              <h2>MILESTONES WE ARE PROUD OF</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="standard-card">
                <h4 className="text-primary mb-4 uppercase text-sm tracking-wider">GLOBAL ECO-RECOGNITION</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Successfully launched carbon-neutral initiatives across our operational footprints, protecting the environment that nurtures our crops.

                </p>
              </div>
              <div className="standard-card">
                <h4 className="text-primary mb-4 uppercase text-sm tracking-wider">GLOBAL FLAVOR ACCOLADES</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                 Celebrated globally and featured prominently in Oprah's Favorite Things in 2018 as a top-tier premium tea choice.

                </p>
              </div>
              <div className="standard-card">
                <h4 className="text-primary mb-4 uppercase text-sm tracking-wider">6 MILLION TRUSTED HOMES</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                 Built on an undeniable foundation of customer trust, comforting over 6+ million tea lovers worldwide with consistent flavor profiles.

                </p>
              </div>
              <div className="standard-card">
                <h4 className="text-primary mb-4 uppercase text-sm tracking-wider">INTERNATIONAL DISTRIBUTION</h4>
                <p className="text-xs text-gray-500 leading-relaxed">
                  Actively operating a massive international distribution model, bringing fresh premium Indian teas to kitchens around the world.

                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
