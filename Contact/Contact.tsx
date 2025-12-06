const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-slate-50">
      <div className="max-w-4xl mx-auto px-4 text-center">
        
        <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">
          สนใจร่วมงานด้วยกันไหมครับ?
        </h2>
        
        <p className="text-lg text-slate-600 mb-10 max-w-2xl mx-auto">
          ตอนนี้ผมกำลังมองหาโอกาสใหม่ๆ หรือถ้าคุณต้องการปรึกษาเรื่องโปรเจกต์ 
          สามารถทักมาพูดคุยแลกเปลี่ยนกันได้เลยครับ
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a 
            href="mailto:your.email@example.com"
            className="flex items-center gap-2 px-8 py-4 bg-slate-900 text-white font-medium rounded-full hover:bg-slate-800 transition shadow-lg hover:shadow-xl hover:-translate-y-1"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            ส่งอีเมลหาผม
          </a>
        </div>

      </div>
    </section>
  );
};

export default Contact;