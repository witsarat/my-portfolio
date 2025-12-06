const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 py-12">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Copyright */}
        <div className="text-gray-500 text-sm">
          © {new Date().getFullYear()} MyPortfolio. All rights reserved.
        </div>

        {/* Social Links (ตัวอย่าง) */}
        <div className="flex gap-6">
          <a href="#" className="text-gray-400 hover:text-gray-900 transition">GitHub</a>
          <a href="#" className="text-gray-400 hover:text-gray-900 transition">LinkedIn</a>
          <a href="#" className="text-gray-400 hover:text-gray-900 transition">Twitter</a>
        </div>

      </div>
    </footer>
  );
};

export default Footer;