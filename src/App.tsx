import { Header } from './components/Header';
import { ProfileSection } from './components/ProfileSection';
import { ResumeSection } from './components/ResumeSection';
import { ContactSection } from './components/ContactSection';

export default function App() {
  const year = new Date().getFullYear();
  return (
    <div className="min-h-screen bg-black">
      <Header />
      <main>
        <ProfileSection />
        <ResumeSection />
        <ContactSection />
      </main>
      <footer className="bg-black border-t border-gray-800 text-gray-400 py-8 text-center">
        <p>&copy; {year} Dhruvi Bhimani. All rights reserved.</p>
      </footer>
    </div>
  );
}
