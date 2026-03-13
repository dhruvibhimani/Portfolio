export function Header() {
  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-50 bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-white">Dhruvi Bhimani</h1>
            <a
              className="hidden sm:inline-flex items-center rounded-md border border-gray-800 bg-gray-950 px-3 py-1.5 text-sm text-gray-200 hover:border-blue-500 hover:text-white transition-colors"
              href="/Dhruvi_Bhimani_Resume.pdf"
            >
              View Resume
            </a>
          </div>
          <nav className="hidden md:flex gap-8">
            <button
              type="button"
              onClick={() => scrollToSection('profile')}
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('resume')}
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-blue-400 transition-colors"
            >
              Contact
            </button>
          </nav>
          <nav className="flex md:hidden gap-6">
            <button
              type="button"
              onClick={() => scrollToSection('profile')}
              className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
            >
              Profile
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('resume')}
              className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
            >
              Resume
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
            >
              Contact
            </button>
            <a
              className="text-gray-300 hover:text-blue-400 transition-colors text-sm"
              href="/Dhruvi_Bhimani_Resume.pdf"
            >
              PDF
            </a>
          </nav>
        </div>
      </div>
    </header>
  );
}
