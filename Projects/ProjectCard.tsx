import { ProjectItem } from './Projects.types';
import FadeIn from '@/components/Animations/FadeIn';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

const ProjectCard = ({ project, index }: ProjectCardProps) => {
  return (
    <FadeIn delay={index * 0.1} fullWidth> 
      <div className="h-full bg-slate-50 rounded-2xl overflow-hidden border border-slate-100 hover:border-indigo-100 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col group">
        
        {/* Placeholder Image */}
        <div className="h-48 bg-slate-200 flex items-center justify-center group-hover:bg-indigo-50 transition-colors">
          <span className="text-slate-400 font-medium group-hover:text-indigo-400">รูปตัวอย่าง</span>
        </div>

        <div className="p-6 flex flex-col flex-grow">
          <h3 className="text-xl font-bold text-slate-800 mb-2">{project.title}</h3>
          
          <p className="text-slate-600 text-sm mb-4 line-clamp-3 flex-grow">
            {project.description}
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {project.tech.map((t) => (
              // ปรับสี Tag เป็น Indigo อ่อนๆ
              <span key={t} className="px-3 py-1 bg-white border border-slate-200 text-slate-600 text-xs font-medium rounded-full">
                {t}
              </span>
            ))}
          </div>

          <div className="flex gap-4 mt-auto">
            {project.demoUrl && (
              <a href={project.demoUrl} target="_blank" rel="noreferrer" className="text-sm font-semibold text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
                ดูเว็บจริง →
              </a>
            )}
            {project.repoUrl && (
              <a href={project.repoUrl} target="_blank" rel="noreferrer" className="text-sm font-medium text-slate-500 hover:text-slate-800">
                GitHub
              </a>
            )}
          </div>
        </div>
      </div>
    </FadeIn>
  );
};

export default ProjectCard;