export interface ProjectItem {
  id: number;
  title: string;
  description: string;
  tech: string[];      // เช่น ['Next.js', 'Tailwind']
  repoUrl?: string;    // ลิงก์ GitHub (ใส่ ? แปลว่ามีหรือไม่มีก็ได้)
  demoUrl?: string;    // ลิงก์เว็บจริง
}