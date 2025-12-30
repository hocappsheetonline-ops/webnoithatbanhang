
import React from 'react';

const About: React.FC = () => {
  return (
    <div className="flex flex-col items-center">
      {/* Hero */}
      <section className="w-full h-[400px] lg:h-[600px] relative flex items-center justify-center text-center p-8">
        <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuDouwCv4ooAxO9PbhtrgKZNFKibScb9SSf3MXiOTtLFytfJZ78riXy6a6TA_AUjB2hiE9u9YOWm9nV-mF90NiioEpgziD49RcF25zz7Q8bOP6Ttljbcs-pQ8_B_sRKpl1F_RYufFM-e3_3c6hx8-COv-88wpZPRTfeSh6gduQy2-kZRYiUHYnLkWatG9Va0WA0zMrlF4H53gm6pmF_l9dWD1r9rirKMMAXW5KIgXXQlN1ZHueFz5HocLLzQ4a1ph7xTY73phiHLVOKN" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 max-w-3xl space-y-6">
          <h1 className="text-5xl lg:text-7xl font-black text-white">Về chúng tôi</h1>
          <p className="text-xl text-gray-200">Hơn 10 năm kiến tạo không gian sống hoàn hảo với nội thất tinh tế và đẳng cấp.</p>
        </div>
      </section>

      {/* Values */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: 'flag', title: 'Sứ mệnh', desc: 'Nâng tầm không gian sống của người Việt bằng thiết kế hiện đại, tinh tế và tối ưu công năng.' },
            { icon: 'visibility', title: 'Tầm nhìn', desc: 'Trở thành thương hiệu nội thất thân thiện với môi trường hàng đầu khu vực vào năm 2030.' },
            { icon: 'verified_user', title: 'Chất lượng', desc: 'Cam kết sử dụng vật liệu cao cấp, bền bỉ, an toàn cho sức khỏe và nguồn gốc rõ ràng.' }
          ].map((v) => (
            <div key={v.title} className="flex flex-col gap-6 p-10 bg-surface-light dark:bg-surface-dark rounded-3xl border border-gray-100 dark:border-gray-800 shadow-sm text-center items-center">
              <div className="size-16 bg-primary/10 text-primary rounded-full flex items-center justify-center">
                <span className="material-symbols-outlined text-3xl">{v.icon}</span>
              </div>
              <h3 className="text-2xl font-black">{v.title}</h3>
              <p className="text-secondary dark:text-gray-400 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className="w-full max-w-[1440px] px-6 lg:px-20 py-24 bg-background-light dark:bg-[#1a2632]">
        <div className="mb-16 text-center space-y-4">
          <h2 className="text-4xl lg:text-5xl font-black">Đội ngũ sáng tạo</h2>
          <p className="text-secondary dark:text-gray-400">Những con người nhiệt huyết đứng sau từng sản phẩm tinh xảo.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {[1,2,3,4].map((i) => (
            <div key={i} className="group flex flex-col gap-4">
              <div className="aspect-[3/4] rounded-2xl overflow-hidden bg-gray-200">
                <img src={`https://picsum.photos/seed/person${i}/600/800`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="space-y-1">
                <h4 className="text-xl font-bold">Creative Member {i}</h4>
                <p className="text-primary font-bold">Designer</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
