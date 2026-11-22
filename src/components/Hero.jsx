import contentData from '../CONTENT_DATA.json';

function Hero() {
  const { name, headline, location } = contentData.personal;

  return (
    <section id="top" aria-labelledby="hero-name" className="pt-10 lg:pt-20">
      {/* Desktop: name, role and headline on the left; who I'm looking for on the right.
          Phones: one column in the same order */}
      <div className="wrap grid-12 gap-y-6 lg:items-end">
        <div className="col-span-full lg:col-span-7">
          <h1 id="hero-name" className="display m-0 max-w-[11ch] text-[clamp(1.875rem,4.6vw,4rem)] text-text">
            {name}
          </h1>
          <p className="mt-3 mb-0 text-[1.25rem] font-medium text-anodised">IT support, {location}</p>
          <p className="mt-6 mb-0 max-w-[26ch] text-[clamp(1.375rem,2vw,1.75rem)] font-medium leading-snug text-text lg:mt-8">
            {headline}
          </p>
        </div>

        <div className="col-span-full border-l-[3px] border-anodised pl-6 lg:col-span-5">
          <p className="m-0 text-note text-text-2">
            <strong className="font-semibold text-text">Open to opportunities.</strong> IT support roles or freelance work, ideally remote.
          </p>
          <p className="mt-3 mb-0 max-w-[58ch] text-text-2">
            I did Tier 1‑2 support at VantageUAV and have run a home lab since 2022. I also have the Google IT
            Support certificate, and I&apos;ve studied for CompTIA A+ but haven&apos;t sat the exam yet.
          </p>
          <a className="inline-link mt-1" href="#contact">Get in touch</a>
        </div>
      </div>

      {/* Layered hills, abstract, for depth only. The front layer is the sage of the next section,
          so the hero flows straight into Projects */}
      <svg className="hills mt-10 lg:mt-12" viewBox="0 0 1440 170" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
        <path fill="#DFE3C9" d="M0 70 C 160 20, 300 30, 440 52 S 700 10, 860 34 S 1140 4, 1300 30 S 1410 38, 1440 30 V170 H0Z" />
        <path fill="#E6DBC0" d="M0 98 C 170 62, 320 68, 470 86 S 740 50, 900 66 S 1180 46, 1320 70 S 1420 76, 1440 72 V170 H0Z" />
        <path fill="#C3CCA5" d="M0 122 C 140 96, 300 98, 450 114 S 720 86, 880 100 S 1160 88, 1300 104 S 1410 110, 1440 106 V170 H0Z" />
        <path fill="#D6C7A2" d="M0 142 C 180 124, 360 128, 520 138 S 820 120, 1000 132 S 1300 126, 1440 134 V170 H0Z" />
        <path fill="#E1E6CF" d="M0 160 C 200 148, 400 152, 600 158 S 960 146, 1160 154 S 1360 152, 1440 156 V170 H0Z" />
      </svg>
    </section>
  );
}

export default Hero;
