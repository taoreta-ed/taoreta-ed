import { LanguageProvider } from './i18n/LanguageContext';
import { ThemeProvider } from './theme/ThemeContext';
import { Backdrop, Navbar, Hero, Experience, Education, Projects, Skills, Footer } from './components';

const App = () => (
    <ThemeProvider>
        <LanguageProvider>
            <Backdrop />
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
    </ThemeProvider>
);

export default App;
