import Hero from '../components/recruiter/Hero'
import Reel from '../components/recruiter/Reel'
import Moves from '../components/recruiter/Moves'
import PathSentence from '../components/recruiter/PathSentence'
import { FloatingBar, TopBar } from '../components/recruiter/TopBar'
import { FlowDivider, Section } from '../components/recruiter/ui'
import {
  Certifications,
  Contact,
  Education,
  Experience,
  Glance,
  ImpactWork,
  Playground,
  Skills,
  Thinking,
} from '../components/recruiter/Sections'
import { impactSentence, pathSentence } from '../data/recruiterData'

/** /recruiter — the one-minute version, laid out as one long scroll story. */
export default function RecruiterPage() {
  return (
    <main className="relative overflow-x-clip bg-white text-ink">
      <TopBar />
      <Hero />
      <FlowDivider />
      <div id="reel">
        <Reel />
      </div>
      <Glance />
      <FlowDivider />
      <div className="bg-white">
        <Section id="experience" label="Experience" title="Where I’ve worked" tag="Newest first" tone="lime" tagTone="leaf">
          <Experience />
        </Section>
        <PathSentence label="The path" parts={pathSentence} />
        <div id="moves">
          <Moves />
        </div>
      </div>
      <Thinking />
      <div className="bg-white">
        <Section id="skills" label="Skills" title="What I bring" tag="AI-native" tone="mint" tagTone="lime">
          <Skills />
        </Section>
        <Section id="education" label="Education" title="Education" tag="Graduated" tone="mint" tagTone="leaf">
          <Education />
        </Section>
        <Section id="certifications" label="Credentials" title="Certifications" tag="Google" tone="lime" tagTone="forest">
          <Certifications />
        </Section>
        <PathSentence label="Impact" parts={impactSentence} />
        <Section id="impact" label="Impact" title="The work" tag="What changed" tone="lime" tagTone="leaf">
          <ImpactWork />
        </Section>
      </div>
      <FlowDivider />
      <Playground />
      <FlowDivider />
      <Contact />
      <FloatingBar />
    </main>
  )
}
