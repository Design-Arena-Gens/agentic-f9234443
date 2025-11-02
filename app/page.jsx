import Link from 'next/link';

const featureList = [
  {
    title: 'Rapid Ideation',
    description:
      'Spin up launch-ready landing pages in minutes with an agentic creative partner that designs, iterates, and publishes autonomously.'
  },
  {
    title: 'Production Ready',
    description:
      'Next.js foundation deploys clean, accessible UI ready for Vercel. Automated deployments keep your site live with zero friction.'
  },
  {
    title: 'AI Native Workflows',
    description:
      'Enrich every project with intelligent defaults, component templates, and copywriting suggestions tuned for modern teams.'
  }
];

export default function HomePage() {
  return (
    <main>
      <div className="container">
        <h1 className="hero-title">Launch ideas instantly with your autonomous web copilot.</h1>
        <p className="hero-subtitle">
          This starter experience showcases a clean, production-ready baseline. Tweak the copy, swap the visuals, and ship in minutes—no friction, no waiting.
        </p>
        <div className="actions">
          <Link className="button primary" href="#features">
            Get Started
          </Link>
          <Link className="button secondary" href="https://vercel.com" target="_blank" rel="noreferrer">
            View Deployment Guide
          </Link>
        </div>
        <section id="features" className="features">
          {featureList.map((feature) => (
            <article key={feature.title} className="feature">
              <h3>{feature.title}</h3>
              <p>{feature.description}</p>
            </article>
          ))}
        </section>
      </div>
    </main>
  );
}
