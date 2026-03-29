export default function AlleleWebsite() {
  const services = [
    {
      id: '01',
      title: 'General Contracting',
      desc: 'Complete contracting services with full coordination across all project phases, focused on quality execution, cost efficiency, and on-time delivery.',
    },
    {
      id: '02',
      title: 'Consultations',
      desc: 'Technical consultation to support decision-making, system optimization, and regulatory compliance.',
    },
    {
      id: '03',
      title: 'Engineering',
      desc: 'Integrated engineering services including system design, technical studies, and value-engineered solutions.',
    },
    {
      id: '04',
      title: 'Inspection',
      desc: 'Detailed inspections and assessments to ensure systems meet safety standards and performance requirements.',
    },
    {
      id: '05',
      title: 'Electromechanical Works',
      desc: 'Designing and executing integrated electromechanical systems for reliable and efficient facility operations.',
    },
    {
      id: '06',
      title: 'HVAC',
      desc: 'Supplying and installing high-performance HVAC systems for comfort, efficiency, and standards compliance.',
    },
    {
      id: '07',
      title: 'Fire & Gas Systems',
      desc: 'Advanced fire and gas detection and protection systems designed for maximum safety and risk management.',
    },
    {
      id: '08',
      title: 'Electrical Work',
      desc: 'Power distribution, cabling, and control systems executed for safe and reliable operation.',
    },
    {
      id: '09',
      title: 'Plumbing Works',
      desc: 'Water supply, drainage, and sanitary systems delivered with durability and operational efficiency in mind.',
    },
    {
      id: '10',
      title: 'CCTV',
      desc: 'Advanced surveillance systems to strengthen monitoring, security, and operational control.',
    },
    {
      id: '11',
      title: 'Access Control',
      desc: 'Secure access and door systems that regulate entry and support integrated security management.',
    },
    {
      id: '12',
      title: 'LED Lighting Solutions',
      desc: 'Energy-efficient lighting solutions to improve visibility, reduce consumption, and enhance aesthetics.',
    },
  ];

  const values = [
    'Focusing on people as the core of business success',
    'Commitment to safety, health, and environment',
    'Mutual trust and respect',
    'Continuous improvement',
    'Striving for excellence',
  ];

  const products = [
    'Firefighting systems',
    'Fire alarm systems',
    'CCTV and surveillance',
    'Access control and door systems',
    'HVAC systems',
    'Lighting solutions',
    'Electrical and electromechanical systems',
    'Plumbing and infrastructure solutions',
  ];

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      <section className="relative overflow-hidden border-b border-white/10">
        <div className="absolute inset-0 bg-gradient-to-br from-red-600/20 via-transparent to-transparent" />
        <div className="mx-auto grid max-w-7xl gap-12 px-6 py-20 md:grid-cols-2 md:px-10 lg:px-12 lg:py-28">
          <div className="relative z-10">
            <div className="mb-4 inline-flex items-center rounded-full border border-red-500/30 bg-red-500/10 px-4 py-1 text-sm text-red-300">
              Allele For Safety Solutions
            </div>
            <h1 className="max-w-xl text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Engineered safety solutions built for reliability.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
              Allele delivers end-to-end engineering, contracting, fire & gas, electro-mechanical, and security solutions with a strong focus on safety, operational excellence, and long-term trust.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#services"
                className="rounded-2xl bg-red-600 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-red-900/30 transition hover:bg-red-500"
              >
                Explore Services
              </a>
              <a
                href="#contact"
                className="rounded-2xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
              >
                Contact Us
              </a>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-center">
            <div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-white/5 p-8 shadow-2xl backdrop-blur">
              <div className="mb-6 flex items-center gap-3">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-white/30" />
                <div className="h-3 w-3 rounded-full bg-white/20" />
              </div>
              <div className="space-y-5">
                <div className="rounded-2xl bg-black/30 p-5">
                  <p className="text-sm text-neutral-400">Vision</p>
                  <p className="mt-2 text-lg font-semibold">
                    To be a trusted leader in delivering expertly engineered protection solutions.
                  </p>
                </div>
                <div className="rounded-2xl bg-black/30 p-5">
                  <p className="text-sm text-neutral-400">Mission</p>
                  <p className="mt-2 text-lg font-semibold">
                    Prevent serious accidents and operational risks through proactive safety engineering and strict standards compliance.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-red-600 p-5 text-white">
                    <p className="text-sm text-red-100">Focus</p>
                    <p className="mt-2 text-xl font-bold">Safety</p>
                  </div>
                  <div className="rounded-2xl bg-white/10 p-5">
                    <p className="text-sm text-neutral-400">Approach</p>
                    <p className="mt-2 text-xl font-bold">End-to-End</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
        <div className="grid gap-6 md:grid-cols-5">
          {values.map((value) => (
            <div
              key={value}
              className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 shadow-lg shadow-black/20"
            >
              <p className="text-sm leading-6 text-neutral-200">{value}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="border-y border-white/10 bg-white/[0.02]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="mb-10 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-red-400">Our Services</p>
              <h2 className="mt-2 text-3xl font-bold sm:text-4xl">What we do</h2>
            </div>
            <p className="max-w-2xl text-neutral-300">
              Integrated contracting, engineering, safety, security, and facility solutions designed to support modern industrial and commercial environments.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service) => (
              <div
                key={service.id}
                className="rounded-[1.75rem] border border-white/10 bg-neutral-900 p-6 transition hover:-translate-y-1 hover:border-red-500/40 hover:shadow-xl hover:shadow-red-950/20"
              >
                <div className="mb-4 flex items-center justify-between">
                  <span className="text-4xl font-bold text-red-500/80">{service.id}</span>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-neutral-400">
                    Service
                  </span>
                </div>
                <h3 className="text-xl font-semibold">{service.title}</h3>
                <p className="mt-3 text-sm leading-6 text-neutral-300">{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-6 py-16 md:grid-cols-2 md:px-10 lg:px-12">
        <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
          <p className="text-sm uppercase tracking-[0.2em] text-red-400">About</p>
          <h2 className="mt-3 text-3xl font-bold">Why clients choose Allele</h2>
          <p className="mt-5 leading-7 text-neutral-300">
            The company profile presents Allele as an integrated engineering services firm covering design, supply, installation, testing, and commissioning for fire & gas systems, electro-mechanical systems, and broader protection solutions.
          </p>
          <p className="mt-4 leading-7 text-neutral-300">
            The positioning is clear: coordinated delivery, reliability, safety, and operational excellence across every project phase.
          </p>
        </div>

        <div className="rounded-[2rem] border border-white/10 bg-gradient-to-br from-red-600 to-red-800 p-8 text-white shadow-2xl shadow-red-950/30">
          <p className="text-sm uppercase tracking-[0.2em] text-red-100">Products & Capabilities</p>
          <div className="mt-5 grid gap-3 sm:grid-cols-2">
            {products.map((item) => (
              <div key={item} className="rounded-2xl bg-white/10 p-4 text-sm leading-6 backdrop-blur-sm">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="border-t border-white/10 bg-black/30">
        <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 lg:px-12">
          <div className="grid gap-8 md:grid-cols-2">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-red-400">Contact</p>
              <h2 className="mt-3 text-3xl font-bold">Ready to build the company website?</h2>
              <p className="mt-4 max-w-xl leading-7 text-neutral-300">
                Replace the placeholders below with the real company phone number, email, office address, and social links.
              </p>
            </div>
            <div className="rounded-[2rem] border border-white/10 bg-white/[0.03] p-8">
              <div className="grid gap-4">
                <div>
                  <p className="text-sm text-neutral-400">Email</p>
                  <p className="mt-1 text-lg font-semibold">info@yourcompany.com</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-400">Phone</p>
                  <p className="mt-1 text-lg font-semibold">+20 xxx xxx xxxx</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-400">Location</p>
                  <p className="mt-1 text-lg font-semibold">Alexandria, Egypt</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}