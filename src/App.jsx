import React from "react";
import { motion } from "framer-motion";

// Single-file React component (App.jsx) for ProjectMate landing page
// Assumes Tailwind CSS is configured in the project.
// Default export a React component.

const projects = [
  {
    id: 1,
    title: "Weather App with Login",
    category: "Web",
    price: 500,
    bullets: ["Auth & API integration", "Responsive UI", "README + walkthrough video"],
  },
  {
    id: 2,
    title: "To-Do List App",
    category: "Web",
    price: 500,
    bullets: ["Categories & deadlines", "Local storage", "Lightweight backend optional"],
  },
  {
    id: 3,
    title: "Habit Tracker",
    category: "Mobile",
    price: 500,
    bullets: ["Streaks & reminders", "Offline support", "Recorded demo"],
  },
  {
    id: 4,
    title: "Fake News Detection",
    category: "AI/ML",
    price: 500,
    bullets: ["NLP model", "Training notebook", "Deployable demo"],
  },
];

function Nav() {
  return (
    <nav className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-indigo-500 to-pink-500 flex items-center justify-center text-white font-bold">PM</div>
        <div>
          <h1 className="text-lg font-semibold">ProjectMate</h1>
          <p className="text-xs text-gray-500 -mt-1">Projects · Build · Explain</p>
        </div>
      </div>
      <div className="hidden md:flex items-center gap-6 text-sm text-gray-700">
        <a href="#features" className="hover:text-indigo-600">Features</a>
        <a href="#catalog" className="hover:text-indigo-600">Catalog</a>
        <a href="#pricing" className="hover:text-indigo-600">Pricing</a>
        <a href="#contact" className="hover:text-indigo-600">Contact</a>
      </div>
      <div className="flex items-center gap-3">
        <a href="#contact" className="px-4 py-2 bg-indigo-600 text-white rounded-md text-sm">Get Started</a>
      </div>
    </nav>
  );
}

function Hero() {
  return (
    <section className="bg-gradient-to-br from-white via-indigo-50 to-white py-20">
      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-extrabold leading-tight"
          >
            Projects that make your resume *stand out* — delivered fast at ₹500
          </motion.h2>
          <p className="mt-6 text-gray-600">Prebuilt, customizable, and interview-ready projects for college students. Get the code, a walkthrough video, and a 15-minute Q&A (paid add-on).</p>

          <div className="mt-8 flex gap-4">
            <a href="#catalog" className="px-5 py-3 bg-indigo-600 text-white rounded-md font-medium">Browse Catalog</a>
            <a href="#pricing" className="px-5 py-3 border border-gray-200 rounded-md text-gray-700">See Pricing</a>
          </div>

          <div className="mt-6 text-sm text-gray-500">Trusted by students across colleges — fast delivery, clear documentation, and interview-focused explanations.</div>
        </div>

        <motion.div
          initial={{ scale: 0.98, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.15 }}
          className="rounded-2xl shadow-lg p-6 bg-white"
        >
          <div className="text-sm text-gray-500">Sample quick-order</div>
          <div className="mt-4">
            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Project</div>
                <div className="font-medium">Weather App with Login</div>
              </div>
              <div className="text-right">
                <div className="text-xs text-gray-500">Base Price</div>
                <div className="text-lg font-bold">₹500</div>
              </div>
            </div>

            <ul className="mt-4 text-sm text-gray-600 space-y-2">
              <li>• Code repo + README</li>
              <li>• 10–15 min recorded walkthrough</li>
              <li>• Installation & run steps</li>
            </ul>

            <div className="mt-6 flex gap-3">
              <a href="#contact" className="px-4 py-2 bg-emerald-500 text-white rounded-md text-sm">Order Now</a>
              <a href="#catalog" className="px-4 py-2 border rounded-md text-sm">View More</a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function Features() {
  const items = [
    { title: "Interview-ready", desc: "We don't only give code — we make sure you can explain it in interviews." },
    { title: "Instant Delivery", desc: "Prebuilt projects are delivered instantly after payment." },
    { title: "Customizable", desc: "Add features, redesign UI, or request deployment." },
  ];
  return (
    <section id="features" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold">Why ProjectMate?</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {items.map((it, i) => (
            <motion.div key={i} whileHover={{ y: -6 }} className="p-6 bg-white rounded-xl shadow-sm">
              <h4 className="font-medium">{it.title}</h4>
              <p className="mt-2 text-sm text-gray-600">{it.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Catalog() {
  return (
    <section id="catalog" className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-semibold">Project Catalog</h3>
          <div className="text-sm text-gray-500">Base price: <span className="font-bold">₹500</span></div>
        </div>

        <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {projects.map((p) => (
            <motion.div key={p.id} whileHover={{ scale: 1.02 }} className="bg-white rounded-xl p-5 shadow">
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-sm text-gray-500">{p.category}</div>
                  <div className="font-semibold mt-1">{p.title}</div>
                </div>
                <div className="text-right">
                  <div className="text-xs text-gray-400">Base</div>
                  <div className="text-lg font-bold">₹{p.price}</div>
                </div>
              </div>

              <ul className="mt-4 text-sm text-gray-600 space-y-1">
                {p.bullets.map((b, idx) => (
                  <li key={idx}>• {b}</li>
                ))}
              </ul>

              <div className="mt-5 flex gap-2">
                <a href={`#contact`} className="flex-1 text-center px-3 py-2 rounded-md border">Order</a>
                <a href={`#contact"`} className="px-3 py-2 rounded-md bg-indigo-600 text-white">Customize</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  const tiers = [
    { name: "Basic", price: 500, features: ["Prebuilt project", "README & walkthrough video"] },
    { name: "Standard", price: 1200, features: ["Basic + minor customizations", "30-min live session"] },
    { name: "Premium", price: 3500, features: ["Full custom project", "Deep interview prep + deployment"] },
  ];

  return (
    <section id="pricing" className="py-16">
      <div className="max-w-6xl mx-auto px-6">
        <h3 className="text-2xl font-semibold">Pricing</h3>
        <div className="mt-6 grid md:grid-cols-3 gap-6">
          {tiers.map((t, i) => (
            <motion.div key={i} whileHover={{ y: -6 }} className="p-6 bg-white rounded-xl shadow-sm">
              <div className="flex items-baseline justify-between">
                <div>
                  <h4 className="text-lg font-semibold">{t.name}</h4>
                  <p className="text-sm text-gray-500 mt-1">Starting at</p>
                </div>
                <div className="text-2xl font-bold">₹{t.price}</div>
              </div>

              <ul className="mt-4 text-sm text-gray-600 space-y-2">
                {t.features.map((f, idx) => (
                  <li key={idx}>• {f}</li>
                ))}
              </ul>

              <div className="mt-6">
                <a href="#contact" className="block text-center px-4 py-2 bg-indigo-600 text-white rounded-md">Choose</a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Workflow() {
  const steps = [
    'Choose a project from the catalog',
    'Pay base price and receive immediate delivery',
    'Request customizations (optional) and pay add-ons',
    'Get final repo, README, and recorded walkthrough',
    'Optional live Q&A session before interviews'
  ];
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-2xl font-semibold">How it works</h3>
        <ol className="mt-6 space-y-4 list-decimal list-inside text-gray-700">
          {steps.map((s,i)=> (
            <li key={i} className="bg-white p-4 rounded-lg shadow-sm">{s}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-16">
      <div className="max-w-3xl mx-auto px-6 bg-white rounded-xl p-8 shadow">
        <h3 className="text-xl font-semibold">Contact & Order</h3>
        <p className="text-sm text-gray-600 mt-2">Fill the form or email us at <strong>hello@projectmate.dev</strong>. For faster response, message on WhatsApp.</p>

        <form className="mt-6 grid grid-cols-1 gap-4">
          <input placeholder="Your name" className="p-3 border rounded-md" />
          <input placeholder="College / Year" className="p-3 border rounded-md" />
          <input placeholder="Email" className="p-3 border rounded-md" />
          <select className="p-3 border rounded-md">
            <option>Choose project</option>
            {projects.map(p=> <option key={p.id}>{p.title}</option>)}
          </select>
          <textarea placeholder="Any extra requirements / features" className="p-3 border rounded-md h-28" />

          <div className="flex items-center gap-3">
            <button type="button" className="px-4 py-2 bg-indigo-600 text-white rounded-md">Request Quote</button>
            <a href={`mailto:hello@projectmate.dev?subject=Order%20Project&body=I%20want%20to%20order%20a%20project`} className="text-sm text-gray-500">Or email us</a>
          </div>
        </form>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="py-8">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
        <div>© {new Date().getFullYear()} ProjectMate — Projects for college students</div>
        <div className="flex items-center gap-4 mt-4 md:mt-0">
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="https://shivamcodes.vercel.app/"> Founder</a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-white text-gray-800 leading-relaxed">
      <Nav />
      <main>
        <Hero />
         <section className="py-12 px-4 max-w-4xl mx-auto text-center">
        <h2 className="text-2xl font-bold mb-4">About the Founder</h2>
        <p className="mb-4">Hi, I’m Shivam, the creator of Project Mate. I’m passionate about helping students get quality projects they can present confidently in interviews.</p>
        <a href="https://shivamcodes.vercel.app/" target="_blank" rel="noopener noreferrer" className="text-indigo-600 font-semibold hover:underline">View My Portfolio</a>
      </section>
        <Features />
        <Catalog />
        <Pricing />
        <Workflow />
        <Contact />
      </main>
    

          <Footer ></Footer>
    </div>
  );
}
