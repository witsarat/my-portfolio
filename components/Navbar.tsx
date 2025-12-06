'use client'; // 👈 สำคัญมาก! ต้องใส่บรรทัดนี้

import { motion } from 'framer-motion'; // เรียกใช้ Framer Motion
import { NavbarProps } from './Navbar.type';

const Navbar = ({}: NavbarProps) => {
  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Project', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <nav className="fixed top-6 inset-x-0 z-50 flex justify-center px-4">
      
      {/* Container */}
      <div className="bg-white/70 backdrop-blur-lg border border-white/40 shadow-lg shadow-indigo-500/5 rounded-full px-8 py-3 flex items-center gap-6 sm:gap-8">
        
        {navLinks.map((link) => (
          <motion.a 
            key={link.name} 
            href={link.href}
            // 🎬 Animation เริ่มตรงนี้
            whileHover={{ scale: 1.1 }} // ชี้แล้วขยาย 10%
            whileTap={{ scale: 0.9 }}   // กดแล้วยุบเหลือ 90%
            transition={{ type: "spring", stiffness: 400, damping: 10 }} // เด้งดึ๋งๆ
            className="text-sm font-medium text-slate-600 hover:text-indigo-600 cursor-pointer relative"
          >
            {link.name}
          </motion.a>
        ))}

      </div>
    </nav>
  );
};

export default Navbar;