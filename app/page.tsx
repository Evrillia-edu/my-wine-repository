import React from 'react';

export default function Portfolio() {
  return (
    // Background Cream Lembut agar warna Merah Wine tidak terlalu berat
    <div className="min-h-screen bg-[#FFFBFB] text-[#4A0E0E] pb-20">
      
      {/* Navigation */}
      <nav className="p-6 flex justify-between items-center bg-white/80 backdrop-blur-sm sticky top-0 z-50 border-b border-[#800020]/10">
        <h1 className="text-xl font-serif font-bold text-[#800020] tracking-widest">WINE.DEV</h1>
        <div className="space-x-8 text-sm font-medium uppercase tracking-wider text-[#4A0E0E]">
          <a href="#" className="hover:text-[#B22222] transition">Works</a>
          {/* Tombol Merah Wine */}
          <a href="#" className="px-6 py-2 bg-[#800020] text-white rounded-md hover:bg-[#4A0E0E] transition shadow-md">
            Contact Me
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="py-24 px-6 max-w-5xl mx-auto flex flex-col md:flex-row items-center gap-16">
        <div className="flex-1 space-y-8">
          <h2 className="text-6xl md:text-7xl font-serif font-medium leading-tight text-[#2D0909]">
            Crafting <span className="text-[#800020] italic text-5xl md:text-6xl">Elegant</span> <br/>Web Experiences. ✨
          </h2>
          <div className="text-lg text-[#5C4033] leading-relaxed max-w-md">
            <p className="text-gray-600 italic">
              Saya adalah mahasiswa semester 4 program studi Informatika di 
              <strong> UPN "Veteran" Jawa Timur</strong> dan merupakan seorang 
              <strong> Junior Data Analyst</strong> (yang saat ini terus bersemangat mengeksplorasi pengolahan data).
            </p>
          </div>
          
          {/* Social Icons */}
          <div className="flex gap-4">
            {['ig', 'gh', 'li'].map((id) => (
              <div key={id} className="w-12 h-12 rounded-full border border-[#800020]/20 flex items-center justify-center hover:bg-[#800020] hover:text-white transition-all cursor-pointer font-serif italic text-sm">
                {id}
              </div>
            ))}
          </div>
        </div>

        {/* Profile Image with Wine Border */}
        <div className="relative">
          <div className="w-72 h-72 rounded-full border-[12px] border-[#800020] overflow-hidden shadow-2xl transform hover:scale-105 transition duration-500">
            <img 
              src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=800020" 
              alt="Profile" 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="absolute -bottom-4 -right-4 bg-white p-4 rounded-lg shadow-xl border border-[#800020]/10">
              <p className="text-[#800020] font-bold text-xs uppercase tracking-tighter">Based in Indonesia 🇮🇩</p>
          </div>
        </div>
      </header>

      {/* --- NEW SECTION: ORGANISASI & SERTIFIKAT --- */}
      <main className="px-6 max-w-5xl mx-auto grid md

      <main className="px-6 max-w-5xl mx-auto grid md:grid-cols-2 gap-12 mt-10">
        
        {/* Pengalaman Organisasi */}
        <section className="space-y-6">
          <h3 className="text-2xl font-serif font-bold text-[#800020] border-b-2 border-[#800020]/10 pb-2">
            Experience & Org
          </h3>
          <div className="space-y-6">
            <div className="border-l-2 border-[#800020]/20 pl-4">
              <h4 className="font-bold text-[#2D0909]">Himpunan Mahasiswa Informatika (HIMATIFA) UPN "Veteran" Jawa Timur</h4>
              <p className="text-sm text-[#800020] italic mb-2">Anggota Komisi Pendidikan | 2025 - Present</p>
              <p className="text-sm text-gray-600 leading-relaxed">
                Berkontribusi dalam pengembangan program kerja dan aktif dalam kegiatan internal UPN Veteran Jawa Timur.
              </p>
            </div>
          </div>
        </section>

        {/* Sertifikat & Skills */}
        <section className="space-y-6">
          <h3 className="text-2xl font-serif font-bold text-[#800020] border-b-2 border-[#800020]/10 pb-2">
            Certifications
          </h3>
          <div className="grid gap-4">
            <div className="bg-white p-4 rounded-lg border border-[#800020]/10 shadow-sm hover:shadow-md transition">
              <h4 className="font-bold text-sm text-[#2D0909]">Junior Data Analyst Certificate</h4>
              <p className="text-xs text-[#800020]">Platform Belajar / Provider • 2025</p>
            </div>
            <div className="bg-white p-4 rounded-lg border border-[#800020]/10 shadow-sm hover:shadow-md transition">
              <h4 className="font-bold text-sm text-[#2D0909]">Web Development Bootcamp</h4>
              <p className="text-xs text-[#800020]">Platform Belajar • 2024</p>
            </div>
          </div>
        </section>

      </main>

      {/* Simple Footer */}
      <footer className="py-20 text-center opacity-43 text-xs tracking-[0.2em] font-medium">
        © 2026 DESIGNED WITH PASSION BY EVRILLIA KURNIAWATI
      </footer>
    </div>
  );
}