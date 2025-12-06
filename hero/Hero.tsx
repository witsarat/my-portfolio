import { HeroProps } from './Hero.types';
import FadeIn from '@/components/Animations/FadeIn'; 

const Hero = ({ name, role }: HeroProps) => {
  return (
    <section id="about" className="min-h-screen flex items-center justify-center bg-slate-50 relative overflow-hidden">
      
      {/* Background Decoration (เปลี่ยนเป็นสีม่วง/คราม จางๆ) */}
      <div className="absolute top-20 left-0 w-72 h-72 bg-indigo-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute top-20 right-0 w-72 h-72 bg-violet-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>

      <div className="text-center px-4 max-w-4xl mx-auto z-10">
        
        {/* Role Badge */}
        <FadeIn delay={0.2} direction="down">
          <span className="inline-block py-1.5 px-4 rounded-full bg-indigo-50 text-indigo-700 text-sm font-semibold tracking-wide mb-6 border border-indigo-100">
            {role}
          </span>
        </FadeIn>

        {/* ชื่อภาษาไทย */}
        <FadeIn delay={0.4}>
          <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 tracking-tight mb-6 leading-tight">
            สวัสดีครับ ผมชื่อ <br className="md:hidden" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-violet-600">
              {name}
            </span>
          </h1>
        </FadeIn>

        {/* คำอธิบาย */}
        <FadeIn delay={0.6}>
          <p className="text-lg md:text-xl text-slate-600 mb-10 max-w-2xl mx-auto leading-relaxed">
            ผมชอบสร้างสรรค์เว็บไซต์ที่สวยงาม ใช้งานง่าย และตอบโจทย์ธุรกิจ
            ด้วยเทคโนโลยีใหม่ล่าสุด เปลี่ยนไอเดียที่ซับซ้อนให้กลายเป็นความจริง
          </p>
        </FadeIn>

        {/* ปุ่ม */}
        <FadeIn delay={0.8}>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a 
              href="#projects" 
              className="px-8 py-3.5 bg-indigo-600 text-white font-medium rounded-full hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 w-full sm:w-auto"
            >
              ดูผลงานของผม
            </a>
            <a 
              href="#contact" 
              className="px-8 py-3.5 bg-white text-slate-700 border border-slate-200 font-medium rounded-full hover:bg-slate-50 hover:border-slate-300 transition-all w-full sm:w-auto"
            >
              ติดต่อร่วมงาน
            </a>
          </div>
        </FadeIn>

      </div>
    </section>
  );
};

export default Hero;