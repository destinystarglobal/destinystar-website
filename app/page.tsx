import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import BusinessSectors from '@/components/BusinessSectors'
import About from '@/components/About'
import ProjectForm from '@/components/ProjectForm'

export default function Home() {
  return (
    <>
      <main className="min-h-screen bg-black">
        <Navbar />
        <Hero />
        <Services />
        <BusinessSectors />
        <About />
        <ProjectForm />
      </main>
    </>
  )
}
