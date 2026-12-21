import { MotionConfig } from 'framer-motion'
import { lazy, Suspense } from 'react'
import { About } from '@/components/site/about'
import { Certifications } from '@/components/site/certifications'
import { Contact } from '@/components/site/contact'
import { Faq } from '@/components/site/faq'
import { Footer } from '@/components/site/footer'
import { Hero } from '@/components/site/hero'
import { Journey } from '@/components/site/journey'
import { Nav } from '@/components/site/nav'
import { PortraitStage } from '@/components/site/portrait'
import { Process } from '@/components/site/process'
import { Projects } from '@/components/site/projects'
import { Services } from '@/components/site/services'
import { useSmoothScroll } from '@/hooks/use-smooth-scroll'
import { useTheme } from '@/hooks/use-theme'
import { usePath, useRouter } from '@/lib/router'

// loaded only when a case study is opened
const ProjectPage = lazy(() => import('@/components/site/project-page'))

const Home = () => (
  <main className="relative z-10 overflow-x-clip">
    <Hero />
    {/* the portrait card stays pinned beside these two */}
    <PortraitStage>
      <Services />
      <About />
    </PortraitStage>
    <Projects />
    <Certifications />
    <Journey />
    <Process />
    <Faq />
    <Contact />
  </main>
)

function App() {
  const { theme, toggleTheme } = useTheme()
  useSmoothScroll()
  useRouter()
  const slug = usePath().match(/^\/projects\/([^/]+)\/?$/)?.[1]

  return (
    <MotionConfig reducedMotion="user">
      <Nav theme={theme} onToggleTheme={toggleTheme} />
      {slug ? (
        <Suspense fallback={<div className="min-h-svh" />}>
          <ProjectPage slug={decodeURIComponent(slug)} />
        </Suspense>
      ) : (
        <Home />
      )}
      <Footer />
    </MotionConfig>
  )
}

export default App
// Built by N.M. Riflan Mohamed · GitHub: https://github.com/RizAhd · LinkedIn: https://www.linkedin.com/in/riflan/
