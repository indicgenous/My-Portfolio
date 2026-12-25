
"use client";
import Image from "next/image";
import treeImage from "./tree.png";
import Link from "next/link";
import { motion } from "motion/react";
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
} from "lucide-react";

const experiences = [
   {
    period: "Lead Student Coordinator",
    title: "Hackathon Operations — Smart India Hackathon (SIH) Grand Finale 2023 ",
    description:
      "Managed on-ground event operations at O.P. Jindal University, including venue setup, interior arrangements, seating, logistics and coordination of people. Resolved participant queries and operational issues to ensure smooth execution.",
  },
  {
    period: "INTERNSHIP",
    title: "TiHAN, IIT Hyderabad",
    description:
      "Worked with autonomous vehicle data and gained exposure to hardware, research environments and technical operations.",
  },
  {
    period: "ENTREPRENEURSHIP",
    title: "Independent Chocolate Venture",
    description:
      "Explored a small chocolate manufacturing venture, working on product development, vendors and sales.",
  },
];

const projects = [
  {
    number: "01",
    category: "PRODUCT CONCEPT",
    title: "WhatsApp Customer Operations",
    description:
      "Exploring how small businesses can manage customer conversations and everyday operations through WhatsApp and AI.",
    tags: ["Product Thinking", "WhatsApp", "AI"],
    status: "Concept",
  },
  {
    number: "02",
    category: "BUSINESS PROJECT",
    title: "Chocolate Business Project",
    description:
      "A hands-on business experiment involving product development, vendor coordination, pricing and sales.",
    tags: ["Entrepreneurship", "Business", "Sales"],
    status: "Business Project",
    href: "#",
  },
  {
    number: "03",
    category: "TECHNICAL PROJECT",
    title: "Live Plotting of Sensor Data",
    description:
      "A system for streaming sensor data over Wi-Fi and visualising it through live graphs using Python and Matplotlib.",
    tags: ["Python", "ROS", "Matplotlib", "Sockets"],
    status: "Technical Project",
    href: "/work/live-sensor-plotting",
  },
];





const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: "easeOut" as const },
  },
};

export default function Home() {
  return (
    <main>
      {/* NAVIGATION */}
      <nav className="navbar">
        <div className="container nav-inner">
          <a href="#" className="logo">
            SM<span>.</span>
          </a>

          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </div>

          <a href="#contact" className="nav-contact">
            Let's talk <ArrowUpRight size={15} />
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="hero container">
        <div className="hero-art" aria-hidden="true">
          <Image
            src={treeImage}
            alt=""
            fill
            priority
            sizes="75vw"
            className="hero-tree"
          />
        </div>
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.14 },
            },
          }}
        >
          <motion.div variants={fadeUp} className="availability">
            <span className="status-dot" />
            OPEN TO OPPORTUNITIES
          </motion.div>

          <motion.p variants={fadeUp} className="eyebrow hero-intro">
            HELLO, I'M SIDDHARTH
          </motion.p>

          <motion.h1 variants={fadeUp} className="hero-title">
            Curious mind.
            <br />
            <span>Problem solver.</span>
            <br />
            Builder at heart.
          </motion.h1>

          <motion.p variants={fadeUp} className="hero-description">
            A B.Tech graduate interested in the intersection of
            technology, business and product thinking. I enjoy
            understanding problems, exploring ideas and turning
            them into practical solutions.
          </motion.p>

          <motion.div variants={fadeUp} className="hero-actions">
            <a href="#work" className="button-primary">
              Explore my work <ArrowDown size={16} />
            </a>

            <a href="#about" className="button-secondary">
              A little about me
            </a>
          </motion.div>
        </motion.div>

        <div className="hero-footer">
          <span>TECHNOLOGY · BUSINESS · CURIOSITY</span>
          <span>BASED IN INDIA</span>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="container">
          <SectionHeading
            number="01"
            subtitle="BEYOND THE RESUME"
            title="A little about me."
          />

          <div className="about-grid">
            <h3>
              I like figuring out how things work, why problems
              exist and what can be done to make them better.
            </h3>

            <div className="about-copy">
              <p>
                My background is in engineering, but my interests
                extend beyond technology. I'm particularly drawn
                to product development, business operations and
                understanding how technology can solve practical
                problems.
              </p>

              <p>
                From working in a research environment to
                experimenting with an entrepreneurial venture,
                I've had opportunities to learn by taking
                responsibility and figuring things out along
                the way.
              </p>

              <p>
                Currently, I'm exploring ideas, developing my
                skills and looking for opportunities to learn,
                contribute and build.
              </p>
            </div>
          </div>
        </div>
      </section>


{/* EXPERIENCE */}
      <section id="experience" className="section">
        <div className="container">
          <SectionHeading
            number="04"
            subtitle="EXPERIENCE & LEARNING"
            title="Where I've been."
          />

          <div className="experience-list">
            {experiences.map((item) => (
              <div className="experience-row" key={item.title}>
                <span className="experience-period">
                  {item.period}
                </span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* PROJECTS */}
<section id="work" className="section">
  <div className="container">
    <SectionHeading
      number="02"
      subtitle="THINGS I'VE WORKED ON"
      title="Selected work."
    />

    <div className="projects-grid">
      {projects.map((project, index) => (
        <Link
          key={project.number}
          href={project.href || "#"}
          className="project-card-link"
        >
          <motion.article
            className="project-card"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
          >
            <div className="project-top">
              <span>{project.number}</span>
              <span className="project-status">
                {project.status}
              </span>
            </div>

            <div>
              <p className="eyebrow">{project.category}</p>
              <h3>{project.title}</h3>
              <p className="project-description">
                {project.description}
              </p>
            </div>

            <div className="tags">
              {project.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </motion.article>
        </Link>
      ))}
    </div>
  </div>
</section>



      {/* EDUCATION */}
      <section id="education" className="section">
        <div className="container">
          <SectionHeading
            number="03"
            subtitle="ACADEMIC BACKGROUND"
            title="Where I learned."
          />

          <div className="experience-list">
            <div className="experience-row">
              <span className="experience-period">2021 — 2025</span>
              <div>
                <h3>B.Tech — Computer Science & Engineering</h3>
                <p>O.P. Jindal University</p>
                <p>
                  Undergraduate degree in Computer Science and Engineering.
                </p>
              </div>
            </div>

            <div className="experience-row">
              <span className="experience-period">2019 — 2021</span>
              <div>
                <h3>Higher Secondary — Class XII</h3>
                <p>O.P. Jindal School, Raigarh</p>
                <p>
                  Science stream — Physics, Chemistry and Mathematics (PCM).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="container">
          <p className="eyebrow">05 / GET IN TOUCH</p>

          <h2 className="contact-title">
            Have something
            <br />
            interesting in mind?
          </h2>

          <p className="contact-description">
            I'm open to interesting opportunities, conversations
            and collaborations. Feel free to reach out.
          </p>

          <a
            href="mailto:YOUR_EMAIL@example.com"
            className="button-primary contact-button"
          >
            <Mail size={17} /> Say hello
          </a>

          <footer className="footer">
            <span>© 2026 Siddharth Mishra</span>

            <div className="social-links">
              <a
                href="https://github.com/"
                target="_blank"
                rel="noreferrer"
              >
                GitHub ↗
              </a>
              <a
                href="https://linkedin.com/"
                target="_blank"
                rel="noreferrer"
              >
                LinkedIn ↗
              </a>
            </div>

            <span>BUILT WITH CURIOSITY</span>
          </footer>
        </div>
      </section>
    </main>
  );
}

function SectionHeading({
  number,
  subtitle,
  title,
}: {
  number: string;
  subtitle: string;
  title: string;
}) {
  return (
    <div className="section-heading">
      <p className="eyebrow">
        {number} / {subtitle}
      </p>
      <h2>{title}</h2>
    </div>
  );
}
