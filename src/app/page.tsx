import Navbar from '@/components/Navbar'
import Hero from '@/components/Hero'
import Overview from '@/components/Overview'
import Framework from '@/components/Framework'
import Architecture from '@/components/Architecture'
import DatasetSetup from '@/components/DatasetSetup'
import Results from '@/components/Results'
import RegenerationResults from '@/components/RegenerationResults'
import QualitativeResults from '@/components/QualitativeResults'
import AttackVisualization from '@/components/AttackVisualization'
import Analysis from '@/components/Analysis'
import Conclusion from '@/components/Conclusion'
import BibTeX from '@/components/BibTeX'
import Footer from '@/components/Footer'

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Overview />
        <Framework />
        <Architecture />
        <DatasetSetup />
        <Results />
        <RegenerationResults />
        <QualitativeResults />
        <AttackVisualization />
        <Analysis />
        <Conclusion />
        <BibTeX />
      </main>
      <Footer />
    </>
  )
}
