import FadeIn from '../components/FadeIn';
import Magnet from '../components/Magnet';
import ContactButton from '../components/ContactButton';
import portraitImg from '../assets/image.png';

export default function HeroSection() {
  return (
    <section
      id="home"
      className="relative flex h-screen flex-col justify-end px-6 pb-8 pt-28 sm:px-10 sm:pb-10 sm:pt-32 md:pb-12"
      style={{ overflowX: 'clip' }}
    >
      <div className="relative flex flex-1 items-center justify-center">
        <div className="relative z-10 w-full overflow-hidden pointer-events-none">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading w-full text-left whitespace-nowrap text-[12vw] font-black uppercase leading-none tracking-tight sm:text-[12.5vw] md:text-[13vw] lg:text-[14vw]">
              Hi,
            </h1>
            <h1 className="hero-heading w-full text-center whitespace-nowrap text-[12vw] font-black uppercase leading-none tracking-tight sm:text-[12.5vw] md:text-[13vw] lg:text-[14vw]">
            i&apos;m sudheer
            </h1>
          </FadeIn>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div className="group relative z-20 hover:z-0 pointer-events-auto w-[320px] translate-y-6 sm:w-[420px] sm:translate-y-8 md:w-[520px] md:translate-y-10 lg:w-[620px]">
            <FadeIn delay={0.6} y={30}>
              <Magnet
                padding={150}
                strength={3}
                activeTransition="transform 0.3s ease-out"
                inactiveTransition="transform 0.6s ease-in-out"
              >
                <img
                  src={portraitImg}
                  alt="Sudheer Kumar R portrait"
                  className="w-full opacity-100 transition-all duration-700 ease-in-out group-hover:scale-95 group-hover:opacity-30"
                />
              </Magnet>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="mt-12 flex items-end justify-between sm:mt-16 md:mt-20">
  <FadeIn delay={0.35} y={20}>
    <p
      className="max-w-[320px] sm:max-w-[450px] md:max-w-[600px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA]"
      style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.5rem)' }}
    >
      a full stack &amp; ai engineer driven by building thoughtful, production-grade software
    </p>
  </FadeIn>

  <FadeIn delay={0.5} y={20}>
    <ContactButton />
  </FadeIn>
</div>
    </section>
  );
}