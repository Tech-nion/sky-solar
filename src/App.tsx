import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { useEffect, useState } from 'react';
import AboutSection from './components/AboutSection';
import CalculatorPage from './components/CalculatorPage';
import CertificationsSection from './components/CertificationsSection';
import EnergyFlowSection from './components/EnergyFlowSection';
import FaqSection from './components/FaqSection';
import FooterSection from './components/FooterSection';
import HeroSection from './components/HeroSection';
import { EASE_OUT_EXPO, FloatingWhatsAppButton } from './components/MotionPrimitives';
import Navbar, { PageView } from './components/Navbar';
import ProductsSection from './components/ProductsSection';
import ProjectGalleryPage from './components/ProjectGalleryPage';
import ProjectsSection from './components/ProjectsSection';
import SolarCalculatorSection from './components/SolarCalculatorSection';
import SolutionsSection from './components/SolutionsSection';
import TeamPage from './components/TeamPage';
import TestimonialsSection from './components/TestimonialsSection';
import { PropertyCategory } from './data/skyData';

function getPageFromLocation(): PageView {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
  if (path === '/team') return 'team';
  if (path === '/calculator') return 'calculator';
  if (path === '/projects') return 'projects';

  const hash = window.location.hash.toLowerCase();
  if (hash === '#/team') return 'team';
  if (hash === '#/calculator') return 'calculator';
  if (hash === '#/projects') return 'projects';
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>(() => getPageFromLocation());
  const [calcCategory, setCalcCategory] = useState<PropertyCategory>('Residential');
  const [calcBill, setCalcBill] = useState<number | null>(null);
  const [calcContext, setCalcContext] = useState<string | null>(null);

  useEffect(() => {
    const handleLocationChange = () => {
      setCurrentPage(getPageFromLocation());
    };
    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);
    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleNavigate = (page: PageView, sectionId?: string) => {
    const targetPath =
      page === 'team'
        ? '/team'
        : page === 'calculator'
          ? '/calculator'
          : page === 'projects'
            ? '/projects'
            : '/';

    const currentPath = window.location.pathname.toLowerCase().replace(/\/+$/, '') || '/';
    if (currentPath !== targetPath || window.location.hash) {
      window.history.pushState(null, '', targetPath);
    }
    setCurrentPage(page);

    if (sectionId) {
      window.setTimeout(() => {
        if (sectionId === 'top') {
          window.scrollTo({ top: 0, behavior: 'smooth' });
        } else {
          scrollToElement(sectionId);
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleOpenQuote = (
    category: PropertyCategory = 'Residential',
    suggestedBill: number | null = null,
    contextNote: string | null = null,
    openFullCalculatorPage = false,
  ) => {
    setCalcCategory(category);
    if (suggestedBill !== null) {
      setCalcBill(suggestedBill);
    }
    if (contextNote !== null) {
      setCalcContext(contextNote);
    }
    if (openFullCalculatorPage) {
      handleNavigate('calculator');
    } else if (currentPage !== 'home') {
      handleNavigate('calculator');
    } else {
      scrollToElement('calculator');
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0B1628]">
        <Navbar currentPage={currentPage} onNavigate={handleNavigate} />

        <main>
          <AnimatePresence mode="wait">
            {currentPage === 'team' && (
              <motion.div
                key="page-team"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <TeamPage
                  onBackHome={() => handleNavigate('home', 'top')}
                  onOpenCalculator={() => handleOpenQuote('Residential', null, null, true)}
                />
              </motion.div>
            )}

            {currentPage === 'calculator' && (
              <motion.div
                key="page-calculator"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <CalculatorPage
                  initialCategory={calcCategory}
                  initialBill={calcBill}
                  initialContext={calcContext}
                  onBackHome={() => handleNavigate('home', 'top')}
                />
              </motion.div>
            )}

            {currentPage === 'projects' && (
              <motion.div
                key="page-projects"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              >
                <ProjectGalleryPage
                  onBackHome={() => handleNavigate('home', 'top')}
                  onEstimateSimilar={(category, bill, title) =>
                    handleOpenQuote(category, bill, title, true)
                  }
                />
              </motion.div>
            )}

            {currentPage === 'home' && (
              <motion.div
                key="page-home"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.22 }}
              >
                <HeroSection
                  onExploreSolutions={() => scrollToElement('solutions')}
                  onRequestQuote={() => handleOpenQuote('Residential', null, null, true)}
                />

                <AboutSection
                  onContactTeam={() => handleOpenQuote('Residential', null, 'General Consultation')}
                  onOpenTeamPage={() => handleNavigate('team')}
                />

                <EnergyFlowSection />

                <SolutionsSection
                  onSelectSolutionForQuote={(category, bill, label) =>
                    handleOpenQuote(category, bill, label, true)
                  }
                />

                <ProductsSection
                  onInquireProduct={(productName) =>
                    handleOpenQuote('Commercial', null, `Product Inquiry: ${productName}`, true)
                  }
                />

                <CertificationsSection />

                <ProjectsSection
                  onSelectProjectSector={(sector, title) =>
                    handleOpenQuote(sector, null, `Similar to ${title} project`, true)
                  }
                  onAskMaintenance={() =>
                    handleOpenQuote(
                      'Commercial',
                      null,
                      'Operation, Maintenance & Panel Cleaning',
                      true,
                    )
                  }
                  onOpenGallery={() => handleNavigate('projects')}
                />

                <TestimonialsSection />

                <FaqSection
                  onAskQuestion={() =>
                    handleOpenQuote('Residential', null, 'FAQ Engineering Question')
                  }
                />

                <SolarCalculatorSection
                  preselectedCategory={calcCategory}
                  preselectedBill={calcBill}
                  preselectedContext={calcContext}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <FooterSection
          onTalkToTeam={() => handleOpenQuote('Residential', null, 'Direct Team Consultation', true)}
          onNavigate={handleNavigate}
        />

        <FloatingWhatsAppButton />
      </div>
    </MotionConfig>
  );
}
