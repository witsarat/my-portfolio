import { ProjectItem } from './Projects.types';
import ProjectCard from './ProjectCard';
import FadeIn from '@/components/Animations/FadeIn';

// 🇹🇭 ข้อมูลตัวอย่างภาษาไทย
const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 1,
    title: "Portfolio ส่วนตัว",
    description: "เว็บไซต์แนะนำตัวที่ออกแบบด้วย Next.js และ Tailwind CSS เน้นความเรียบหรูและ Animation ที่ลื่นไหล",
    tech: ["Next.js", "Tailwind", "TypeScript"],
    repoUrl: "https://github.com",
    demoUrl: "https://vercel.com",
  },
  {
    id: 2,
    title: "ระบบร้านค้าออนไลน์ (E-Commerce)",
    description: "เว็บขายของที่มีระบบตะกร้าสินค้า, ระบบสมาชิก และ Dashboard หลังบ้านสำหรับจัดการออเดอร์",
    tech: ["React", "Node.js", "MongoDB"],
    repoUrl: "https://github.com",
  },
  {
    id: 3,
    title: "แอปพยากรณ์อากาศ",
    description: "เว็บเช็คสภาพอากาศทั่วโลกแบบ Real-time เชื่อมต่อ API ภายนอก แสดงผลกราฟิกสวยงาม",
    tech: ["Vue.js", "OpenWeather API"],
    repoUrl: "https://github.com",
  },
  {
    id: 4,
    title: "ระบบจัดการงาน (Task Manager)",
    description: "แอปจดบันทึกสิ่งที่ต้องทำ รองรับการลากวาง (Drag & Drop) ช่วยจัดระเบียบชีวิตการทำงาน",
    tech: ["React", "Redux", "Framer Motion"],
    repoUrl: "https://github.com",
  },
];

const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <FadeIn direction="up">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">
              ผลงานที่ผ่านมา
            </h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              นี่คือโปรเจกต์บางส่วนที่ผมได้พัฒนาเพื่อฝึกฝนทักษะและแก้ปัญหาจริง
            </p>
          </div>
        </FadeIn>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>

      </div>
    </section>
  );
};

export default Projects;