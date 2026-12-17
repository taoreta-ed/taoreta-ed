import { LanguageProvider } from './i18n/LanguageContext';
import { Navbar, Hero, Experience, Education, Projects, Skills, Footer } from './components';

const App = () => (
    <LanguageProvider>
        <div className="misty-backdrop" aria-hidden="true" />
        <Navbar />
        <Hero />
        <main>
            <Experience />
            <Projects />
            <Skills />
            <Education />
        </main>
        <Footer />
    </LanguageProvider>
);

export default App;
