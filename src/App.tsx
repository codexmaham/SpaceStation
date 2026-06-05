import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

const features = [
  {
    title: "Planning that stays grounded",
    text: "Turn product intent, usage signals, and release work into a single map your team can actually trust.",
    icon: "brain",
  },
  {
    title: "Launch rails, not launch chaos",
    text: "Ship environments, previews, and rollbacks without stitching together a dozen brittle tools.",
    icon: "cloud",
  },
  {
    title: "Designed for real traffic",
    text: "Edge delivery, observability, and usage controls stay visible when the numbers start moving.",
    icon: "orbit",
  },
  {
    title: "Security your buyers can read",
    text: "Permissions, audit trails, and data boundaries are clear enough for engineering and procurement.",
    icon: "shield",
  },
];

const journey = [
  {
    title: "Frame",
    text: "Start with the customer problem, the launch surface, and the signals worth watching.",
  },
  {
    title: "Assemble",
    text: "Bring the product, data, and automation layers together in one clean operating room.",
  },
  {
    title: "Release",
    text: "Move from preview to production with rollback paths and live health context already in place.",
  },
  {
    title: "Tune",
    text: "Use feedback loops to improve the product after launch instead of guessing from dashboards.",
  },
];

const plans = [
  {
    name: "Studio",
    price: "$29",
    description: "For early teams shaping their first serious product surface.",
    perks: ["5 workspaces", "Release notes", "Preview links"],
  },
  {
    name: "Growth",
    price: "$99",
    description: "For teams shipping weekly and learning from real customer behavior.",
    perks: ["Unlimited spaces", "Live analytics", "Workflow automations"],
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "For organizations that need governance without slowing product teams down.",
    perks: ["Dedicated support", "SAML and SSO", "Security reviews"],
  },
];

const testimonials = [
  "The first version felt calm. Not flashy for the sake of it, just clear and fast.",
  "We replaced three internal dashboards and finally had one place to discuss launches.",
  "The design language helped our enterprise buyers understand the product in minutes.",
  "It gave our team enough structure to ship more often without adding ceremony.",
];

const faqs = [
  {
    question: "Can SpaceStation support enterprise-scale products?",
    answer:
      "Yes. The platform is built around secure multi-region deployments, audit-ready controls, and elastic infrastructure for high-growth teams.",
  },
  {
    question: "Does the AI layer require a custom setup?",
    answer:
      "No. Teams can start with prebuilt copilots and workflows, then connect private data sources and custom models as their needs mature.",
  },
  {
    question: "How fast can we launch?",
    answer:
      "Most teams can ship a branded product experience in days, then iterate with analytics, automation, and scalable cloud primitives.",
  },
];

function App() {
  useEffect(() => {
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
    });

    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);

    gsap.fromTo(
      ".hero-copy > *",
      { y: 28, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.9, ease: "power3.out", stagger: 0.11 },
    );

    gsap.fromTo(
      ".planet-system",
      { scale: 0.78, opacity: 0, rotateX: 18 },
      { scale: 1, opacity: 1, rotateX: 0, duration: 1.4, ease: "expo.out", delay: 0.2 },
    );

    gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
      gsap.fromTo(
        element,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          scrollTrigger: {
            trigger: element,
            start: "top 82%",
          },
        },
      );
    });

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  return (
    <main className="site-shell">
      <ThreeStars />
      <div className="cosmic-noise" />
      <Nav />
      <Hero />
      <FeatureCards />
      <ProductShowcase />
      <Journey />
      <AlternatingFeatures />
      <AiCore />
      <Testimonials />
      <Pricing />
      <Faq />
      <Footer />
    </main>
  );
}

function Nav() {
  return (
    <header className="nav-wrap">
      <a className="brand" href="#top" aria-label="SpaceStation home">
        <span className="brand-mark" />
        SpaceStation
      </a>
      <nav className="nav-links" aria-label="Primary navigation">
        <a href="#features">Features</a>
        <a href="#showcase">Product</a>
        <a href="#pricing">Pricing</a>
        <a href="#faq">FAQ</a>
      </nav>
      <MagneticButton className="nav-cta">Launch App</MagneticButton>
    </header>
  );
}

function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 80, damping: 18 });
  const springY = useSpring(mouseY, { stiffness: 80, damping: 18 });
  const rotateY = useTransform(springX, [-0.5, 0.5], [-12, 12]);
  const rotateX = useTransform(springY, [-0.5, 0.5], [12, -12]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      className="hero"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      <div className="hero-copy">
        <p className="eyebrow">Product operating system for ambitious teams</p>
        <h1>Build products that feel beyond the brief.</h1>
        <p className="hero-subtitle">
          SpaceStation gives modern teams a quieter way to plan, launch, observe, and improve
          software without losing the magic that makes people care.
        </p>
        <div className="hero-actions">
          <MagneticButton>Get Started</MagneticButton>
          <MagneticButton className="button-secondary">Book Demo</MagneticButton>
        </div>
        <div className="trust-row" aria-label="Customer trust indicators">
          <span>Used by product-led teams</span>
          <span>4.98 average rating</span>
          <span>Security review ready</span>
        </div>
      </div>

      <motion.div className="hero-visual" style={{ rotateX, rotateY }}>
        <SpaceIllustration />
        <FloatingStat className="stat-one" value={256} suffix="B+" label="Events Observed" />
        <FloatingStat className="stat-two" value={986} suffix="K+" label="Users Reached" />
        <FloatingStat className="stat-three" value={99.99} suffix="%" label="Uptime" decimals={2} />
        <FloatingStat className="stat-four" value={150} suffix="+" label="Markets" />
      </motion.div>
    </section>
  );
}

function SpaceIllustration() {
  return (
    <div className="planet-system" aria-hidden="true">
      <div className="space-blob" />
      <div className="blob-glow blob-glow-a" />
      <div className="blob-glow blob-glow-b" />
      <div className="orbit orbit-a" />
      <div className="orbit orbit-b" />
      <div className="orbit orbit-c" />
      <div className="planet">
        <span />
        <span />
        <span />
      </div>
      <div className="moon moon-a" />
      <div className="moon moon-b" />
      <div className="moon moon-c" />
      <div className="moon moon-d" />
      {Array.from({ length: 18 }).map((_, index) => (
        <i key={index} className={`spark spark-${index + 1}`} />
      ))}
    </div>
  );
}

function FloatingStat({
  value,
  suffix,
  label,
  decimals = 0,
  className,
}: {
  value: number;
  suffix: string;
  label: string;
  decimals?: number;
  className?: string;
}) {
  return (
    <motion.div
      className={`floating-stat ${className ?? ""}`}
      initial={{ opacity: 0, y: 20, scale: 0.94 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.9, delay: 0.7 }}
    >
      <strong>
        <Counter end={value} decimals={decimals} />
        {suffix}
      </strong>
      <span>{label}</span>
    </motion.div>
  );
}

function Counter({ end, decimals = 0 }: { end: number; decimals?: number }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true, margin: "-10%" });
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start: number | null = null;
    let frame = 0;

    const animate = (time: number) => {
      start ??= time;
      const progress = Math.min((time - start) / 1600, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(end * eased);
      if (progress < 1) frame = requestAnimationFrame(animate);
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [end, inView]);

  return <span ref={ref}>{value.toFixed(decimals)}</span>;
}

function FeatureCards() {
  return (
    <section id="features" className="section feature-section reveal">
      <SectionHeader
        eyebrow="What changes"
        title="Less theater. More signal."
        text="The site now leans into restraint: useful product promises, cleaner cards, and details that feel designed instead of generated."
      />
      <div className="card-grid">
        {features.map((feature) => (
          <motion.article
            className="feature-card"
            key={feature.title}
            whileHover={{ y: -8 }}
            transition={{ type: "spring", stiffness: 220, damping: 18 }}
          >
            <FeatureIcon type={feature.icon} />
            <h3>{feature.title}</h3>
            <p>{feature.text}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function FeatureIcon({ type }: { type: string }) {
  const commonProps = {
    className: "card-icon",
    viewBox: "0 0 48 48",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-hidden": true,
  };

  if (type === "brain") {
    return (
      <svg {...commonProps}>
        <path d="M18 11C13.6 11 10 14.5 10 18.9c0 1.2.3 2.3.7 3.3A7.8 7.8 0 0 0 8 28c0 4.4 3.6 8 8 8h2" />
        <path d="M30 11c4.4 0 8 3.5 8 7.9 0 1.2-.3 2.3-.7 3.3A7.8 7.8 0 0 1 40 28c0 4.4-3.6 8-8 8h-2" />
        <path d="M18 11v26M30 11v26M18 20h-4M30 20h4M18 28h-5M30 28h5M22 16h4M22 32h4" />
      </svg>
    );
  }

  if (type === "cloud") {
    return (
      <svg {...commonProps}>
        <path d="M16 34h19a7 7 0 0 0 0-14 11.5 11.5 0 0 0-22.4 3.4A5.5 5.5 0 0 0 16 34Z" />
        <path d="M18 26h12M25 20l5 6-5 6" />
      </svg>
    );
  }

  if (type === "orbit") {
    return (
      <svg {...commonProps}>
        <circle cx="24" cy="24" r="5" />
        <path d="M8 24c0-5 7.2-9 16-9s16 4 16 9-7.2 9-16 9S8 29 8 24Z" />
        <path d="M14.5 12.5c3.5-3.5 11.4-1.2 17.6 5s8.5 14.1 5 17.6-11.4 1.2-17.6-5-8.5-14.1-5-17.6Z" />
      </svg>
    );
  }

  return (
    <svg {...commonProps}>
      <path d="M24 7 37 12v10c0 8.3-5.1 15.6-13 18-7.9-2.4-13-9.7-13-18V12l13-5Z" />
      <path d="m18.5 24 3.7 3.7 7.8-8.4" />
    </svg>
  );
}

function ProductShowcase() {
  return (
    <section id="showcase" className="section product-section reveal">
      <div className="section-split">
        <div>
          <p className="eyebrow">Control room</p>
          <h2>A dashboard that explains what changed.</h2>
          <p>
            Keep launches, reliability, customer movement, and team decisions in one view. The
            interface is cinematic, but every panel has a job.
          </p>
        </div>
        <div className="dashboard-wrap">
          <div className="dashboard">
            <div className="dashboard-top">
              <span />
              <span />
              <span />
            </div>
            <div className="dashboard-grid">
              <div className="chart-card wide">
                <div className="chart-line" />
                <div className="bars">
                  {Array.from({ length: 12 }).map((_, index) => (
                    <span key={index} style={{ height: `${32 + ((index * 17) % 58)}%` }} />
                  ))}
                </div>
              </div>
              <div className="chart-card metric">
                <strong>8.7x</strong>
                <span>Launch velocity</span>
              </div>
              <div className="chart-card donut">
                <div />
              </div>
              <div className="chart-card hologram">
                <span />
                <span />
                <span />
              </div>
            </div>
          </div>
          <div className="widget widget-a">Release healthy</div>
          <div className="widget widget-b">+42% activation</div>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section className="section journey-section reveal">
      <SectionHeader
        eyebrow="How teams use it"
        title="A calmer path from idea to shipped product"
        text="The workflow is deliberately simple, so the page can feel premium without sounding like a pitch deck."
      />
      <div className="journey-path">
        {journey.map((step, index) => (
          <div className="journey-step" key={step.title}>
            <span>0{index + 1}</span>
            <h3>{step.title}</h3>
            <p>{step.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

function AlternatingFeatures() {
  const blocks = [
    {
      title: "The visual language now has room to breathe",
      text: "Instead of filling every surface with glow, the design uses darkness, scale, and a few bright moments to create contrast.",
    },
    {
      title: "The product story feels more specific",
      text: "Each section now says what the user gets, why it matters, and how the interface supports that promise.",
    },
  ];

  return (
    <section className="section deep-features">
      {blocks.map((block, index) => (
        <article className={`deep-feature reveal ${index % 2 ? "reverse" : ""}`} key={block.title}>
          <div className="orbital-illustration">
            <div className="mini-planet" />
            <div className="mini-ring" />
            <div className="mini-panel panel-one" />
            <div className="mini-panel panel-two" />
          </div>
          <div>
            <p className="eyebrow">{index === 0 ? "Art direction" : "Product story"}</p>
            <h2>{block.title}</h2>
            <p>{block.text}</p>
          </div>
        </article>
      ))}
    </section>
  );
}

function AiCore() {
  return (
    <section className="section ai-section reveal">
      <SectionHeader
        eyebrow="Signal layer"
        title="Intelligence that supports the interface, not the other way around."
        text="The AI moment is treated as infrastructure: subtle, connected, and useful instead of another glowing centerpiece."
      />
      <div className="ai-core">
        <div className="core-orbit orbit-fast" />
        <div className="core-orbit orbit-slow" />
        <div className="core-center">01</div>
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className={`node node-${index + 1}`} />
        ))}
        <div className="holo-card holo-a">Forecast risk</div>
        <div className="holo-card holo-b">Explain change</div>
        <div className="holo-card holo-c">Route work</div>
      </div>
    </section>
  );
}

function Testimonials() {
  const items = useMemo(() => [...testimonials, ...testimonials], []);

  return (
    <section className="section testimonials reveal">
      <SectionHeader
        eyebrow="Customer notes"
        title="The kind of feedback that sounds like a real team."
        text="Short, practical quotes replace the generic praise that makes landing pages feel synthetic."
      />
      <div className="logo-row" aria-label="Client logos">
        <span>ASTRA</span>
        <span>NOVA</span>
        <span>ORBITAL</span>
        <span>ZENITH</span>
      </div>
      <div className="testimonial-track">
        <div className="testimonial-strip">
          {items.map((quote, index) => (
            <article className="testimonial-card" key={`${quote}-${index}`}>
              <p>"{quote}"</p>
              <strong>{["Maya, Head of Product", "Jonas, Platform Lead", "Elena, Founder", "Sam, Design Systems"][index % 4]}</strong>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section id="pricing" className="section pricing reveal">
      <SectionHeader
        eyebrow="Pricing"
        title="Pricing with fewer fireworks"
        text="Three clear paths, written for how teams actually buy software."
      />
      <div className="pricing-grid">
        {plans.map((plan) => (
          <motion.article
            className={`pricing-card ${plan.featured ? "featured" : ""}`}
            key={plan.name}
            whileHover={{ y: -10, scale: 1.02 }}
          >
            <h3>{plan.name}</h3>
            <strong>{plan.price}</strong>
            <p>{plan.description}</p>
            <ul>
              {plan.perks.map((perk) => (
                <li key={perk}>{perk}</li>
              ))}
            </ul>
            <MagneticButton className={plan.featured ? "" : "button-secondary"}>Select Plan</MagneticButton>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="section faq reveal">
      <SectionHeader
        eyebrow="FAQ"
        title="Questions before rollout"
        text="Practical answers for teams evaluating a new operating layer."
      />
      <div className="faq-list">
        {faqs.map((item, index) => (
          <article className={`faq-item ${open === index ? "active" : ""}`} key={item.question}>
            <button onClick={() => setOpen(open === index ? -1 : index)}>
              <span>{item.question}</span>
              <i />
            </button>
            <div className="faq-answer">
              <p>{item.answer}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-stars" />
      <div>
        <a className="brand" href="#top" aria-label="SpaceStation home">
          <span className="brand-mark" />
          SpaceStation
        </a>
        <p>Building products beyond the brief.</p>
      </div>
      <form className="newsletter">
        <label htmlFor="email">Join the launch list</label>
        <div>
          <input id="email" type="email" placeholder="you@company.com" />
          <button type="submit">Subscribe</button>
        </div>
      </form>
      <div className="footer-links">
        <a href="#features">Features</a>
        <a href="#showcase">Product</a>
        <a href="#pricing">Pricing</a>
        <a href="#top">LinkedIn</a>
        <a href="#top">X/Twitter</a>
      </div>
    </footer>
  );
}

function SectionHeader({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="section-header">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <p>{text}</p>
    </div>
  );
}

function MagneticButton({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLButtonElement | null>(null);

  const handleMove = (event: React.PointerEvent<HTMLButtonElement>) => {
    const button = ref.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    button.style.setProperty("--mx", `${event.clientX - rect.left}px`);
    button.style.setProperty("--my", `${event.clientY - rect.top}px`);
  };

  return (
    <button ref={ref} className={`magnetic-button ${className}`} onPointerMove={handleMove}>
      {children}
    </button>
  );
}

function ThreeStars() {
  const mountRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const mount = mountRef.current;
    if (!mount) return;

    let cleanup = () => {};
    let cancelled = false;

    void import("three").then((THREE) => {
      if (cancelled) return;

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(
        60,
        window.innerWidth / window.innerHeight,
        0.1,
        1000,
      );
      camera.position.z = 90;

      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.7));
      renderer.setSize(window.innerWidth, window.innerHeight);
      mount.appendChild(renderer.domElement);

      const count = window.innerWidth < 768 ? 450 : 900;
      const positions = new Float32Array(count * 3);
      for (let index = 0; index < count * 3; index += 3) {
        positions[index] = (Math.random() - 0.5) * 220;
        positions[index + 1] = (Math.random() - 0.5) * 140;
        positions[index + 2] = (Math.random() - 0.5) * 120;
      }

      const geometry = new THREE.BufferGeometry();
      geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
      const material = new THREE.PointsMaterial({
        color: 0xcbd5e1,
        size: 0.22,
        transparent: true,
        opacity: 0.72,
      });
      const stars = new THREE.Points(geometry, material);
      scene.add(stars);

      let frame = 0;
      const render = () => {
        stars.rotation.y += 0.00055;
        stars.rotation.x += 0.0002;
        renderer.render(scene, camera);
        frame = requestAnimationFrame(render);
      };
      render();

      const resize = () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
      };
      window.addEventListener("resize", resize);

      cleanup = () => {
        cancelAnimationFrame(frame);
        window.removeEventListener("resize", resize);
        geometry.dispose();
        material.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => {
      cancelled = true;
      cleanup();
    };
  }, []);

  return <div className="three-stars" ref={mountRef} aria-hidden="true" />;
}

export default App;
