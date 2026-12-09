import { StageProvider } from '@/presentation/animations/StageContext';
import { useStage } from '@/presentation/animations/stageStore';
import {
  About,
  Contact,
  Experience,
  Header,
  Hero,
  Projects,
  TechStack,
  WhyMe,
} from '@/presentation/sections';

function PortfolioStage() {
  const stage = useStage();
  const isStageEnabled = stage?.isStageEnabled ?? false;

  return (
    <>
      <Header />
      <main className={isStageEnabled ? 'stage-viewport' : undefined}>
        <Hero />
        <About />
        <TechStack />
        <WhyMe />
        <Experience />
        <Projects />
        <Contact />
      </main>
    </>
  );
}

function App() {
  return (
    <StageProvider>
      <PortfolioStage />
    </StageProvider>
  );
}

export default App;
