import { Camera, HeartHandshake, MonitorPlay, Sparkles, UsersRound, Flower2 } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Stagger, StaggerItem } from "@/components/ui/Reveal";

const reasons = [
  { icon: UsersRound, title: "Limited class strength", body: "Small classes so every teacher knows each child's strengths and gaps." },
  { icon: MonitorPlay, title: "Smart-class teaching", body: "Lessons explained through smart boards, visuals and activities." },
  { icon: Flower2, title: "Yoga, meditation & shlokas", body: "Daily practices that build calm, focus and good habits." },
  { icon: Camera, title: "24×7 CCTV security", body: "A secured gate, CCTV coverage and verified staff keep children safe." },
  { icon: Sparkles, title: "Clean, cheerful premises", body: "Bright classrooms, hygienic toilets and a campus children love." },
  { icon: HeartHandshake, title: "Parents as partners", body: "Regular parent meets, diaries and open communication with teachers." },
];

export function WhyChoose() {
  return (
    <section className="section relative overflow-hidden bg-navy-950 text-white">
      <div className="pointer-events-none absolute inset-0 bg-grid-light [background-size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_70%)]" aria-hidden />
      <div className="container relative">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.4fr] lg:gap-20">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionHeading tone="dark" kicker="Why parents choose us" title="Complete development of every child"
              intro="Strong academics matter — and so do confidence, character and health. Here is what makes a day at Shanthinikethana different." />
          </div>
          <Stagger className="grid gap-px overflow-hidden rounded-3xl bg-white/10 sm:grid-cols-2">
            {reasons.map(({ icon: Icon, title, body }) => (
              <StaggerItem key={title} className="group bg-navy-950 p-8 transition-colors duration-500 hover:bg-navy-900">
                <Icon className="h-8 w-8 text-gold-400 transition-transform duration-500 group-hover:-translate-y-1" strokeWidth={1.5} aria-hidden />
                <h3 className="mt-6 font-display text-xl">{title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-navy-200/75">{body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}
