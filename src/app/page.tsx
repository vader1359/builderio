import Header from "@/components/Header";
import ContactBar from "@/components/ContactBar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <ContactBar />
      <Hero />

      {/* Placeholder sections for future content */}
      <main className="min-h-screen">
        {/* About Section */}
        <section className="py-20 bg-white">
          <div className="max-w-[1320px] mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Về <span className="text-[#f8ae0f]">Global Energy</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Đơn vị tiên phong trong ngành năng lượng mặt trời tại Việt Nam, cam kết mang đến giải pháp năng lượng sạch và bền vững.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { number: "500+", label: "Dự án hoàn thành", icon: "🏗️" },
                { number: "100MW+", label: "Tổng công suất", icon: "⚡" },
                { number: "10+", label: "Năm kinh nghiệm", icon: "📅" },
              ].map((stat, index) => (
                <div
                  key={index}
                  className="text-center p-8 bg-gradient-to-br from-gray-50 to-white rounded-2xl shadow-lg hover:shadow-xl transition-shadow border border-gray-100"
                >
                  <div className="text-4xl mb-4">{stat.icon}</div>
                  <div className="text-4xl font-bold text-[#f8ae0f] mb-2">{stat.number}</div>
                  <div className="text-gray-600 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services Section */}
        <section className="py-20 bg-gray-50">
          <div className="max-w-[1320px] mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                Dịch vụ của <span className="text-[#f8ae0f]">chúng tôi</span>
              </h2>
              <p className="text-gray-600 max-w-2xl mx-auto">
                Giải pháp toàn diện cho nhu cầu năng lượng mặt trời của bạn
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Tư vấn thiết kế",
                  description: "Phân tích nhu cầu và thiết kế hệ thống phù hợp nhất",
                  icon: "📋",
                },
                {
                  title: "Cung cấp thiết bị",
                  description: "Thiết bị chính hãng từ các thương hiệu hàng đầu",
                  icon: "📦",
                },
                {
                  title: "Thi công lắp đặt",
                  description: "Đội ngũ kỹ thuật chuyên nghiệp, giàu kinh nghiệm",
                  icon: "🔧",
                },
                {
                  title: "Bảo hành bảo trì",
                  description: "Hỗ trợ kỹ thuật và bảo trì lâu dài",
                  icon: "🛡️",
                },
              ].map((service, index) => (
                <div
                  key={index}
                  className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all hover:-translate-y-1 border border-gray-100 group"
                >
                  <div className="text-4xl mb-4 group-hover:scale-110 transition-transform">
                    {service.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-[#f8ae0f] transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-gray-600 text-sm">{service.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Partners Section */}
        <section className="py-16 bg-white">
          <div className="max-w-[1320px] mx-auto px-4">
            <div className="text-center mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                Đối tác <span className="text-[#f8ae0f]">chiến lược</span>
              </h2>
              <p className="text-gray-600">
                Hợp tác với các thương hiệu hàng đầu thế giới
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-8 md:gap-12 opacity-70">
              {["Jinko Solar", "Huawei", "Fronius", "Sungrow", "Longi"].map(
                (partner, index) => (
                  <div
                    key={index}
                    className="text-2xl font-bold text-gray-400 hover:text-[#f8ae0f] transition-colors cursor-pointer"
                  >
                    {partner}
                  </div>
                )
              )}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-r from-[#f8ae0f] to-[#f58b16]">
          <div className="max-w-[1320px] mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
              Sẵn sàng chuyển đổi sang năng lượng sạch?
            </h2>
            <p className="text-white/90 max-w-2xl mx-auto mb-8">
              Liên hệ ngay với chúng tôi để được tư vấn miễn phí về giải pháp năng lượng mặt trời phù hợp nhất cho bạn.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+842871027779"
                className="inline-block bg-white text-[#f58b16] font-bold px-8 py-4 rounded-full hover:bg-gray-100 transition-all hover:-translate-y-0.5"
              >
                Gọi ngay: (028) 7102 7779
              </a>
              <a
                href="/lien-he"
                className="inline-block border-2 border-white text-white font-bold px-8 py-4 rounded-full hover:bg-white hover:text-[#f58b16] transition-all"
              >
                Gửi yêu cầu tư vấn
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
