
import Link from "next/link";
import {
  ArrowLeft,
  ArrowUpRight,
} from "lucide-react";

const githubUrl =
  "https://github.com/indicgenous/Live-Plotting-of-Sensor-Data-Simulation";

export default function SensorProjectPage() {
  return (
    <main className="case-page">
      <nav className="case-nav">
        <Link href="/" className="case-logo">
          SM<span>.</span>
        </Link>

        <Link href="/#work" className="case-back">
          <ArrowLeft size={16} />
          Back to selected work
        </Link>
      </nav>

      <article className="case-container">
        <header className="case-hero">
          <p className="case-eyebrow">
            TECHNICAL PROJECT / 01
          </p>

          <h1>
            Live Plotting of
            <br />
            <span>Sensor Data</span>
          </h1>

          <p className="case-intro">
            A sensor-data simulation project focused on
            transmitting live data over Wi-Fi and visualising
            it through continuously updating graphs.
          </p>

          <div className="case-tags">
            {["Python", "ROS", "Matplotlib", "Wi-Fi", "Sockets"].map(
              (tag) => (
                <span key={tag}>{tag}</span>
              )
            )}
          </div>
        
        </header>

        {/* PROJECT IMAGE */}
        <div className="case-image">
          <img
            src="/live-plotting-image-sensor-project.png"
            alt="Live plotting of sensor data project"
          />
        </div>

        <section className="case-section">
          <p className="case-label">01 / OVERVIEW</p>
          <h2>Making sensor data visible in real time.</h2>
          <p>
            The project explores a system in which sensor data
            is transmitted wirelessly from a server and
            visualised on a client device through a live graph.
            The objective is to make incoming sensor readings
            easier to observe as they are received.
          </p>
        </section>

        <section className="case-section">
          <p className="case-label">02 / SYSTEM WORKFLOW</p>
          <h2>How the system works.</h2>

          <div className="workflow">
            <div className="workflow-card">
              <span>01</span>
              <h3>Server side</h3>
              <p>
                The server sends live sensor data over the
                Wi-Fi connection.
              </p>
            </div>

            <div className="workflow-arrow">→</div>

            <div className="workflow-card">
              <span>02</span>
              <h3>Data transfer</h3>
              <p>
                Socket-based communication is used to transfer
                the data.
              </p>
            </div>

            <div className="workflow-arrow">→</div>

            <div className="workflow-card">
              <span>03</span>
              <h3>Client side</h3>
              <p>
                The client fetches the incoming data and plots
                the graph live.
              </p>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-label">03 / TECHNOLOGY</p>
          <h2>Tools and technologies.</h2>

          <div className="tech-list">
            <div>
              <strong>Python</strong>
              <span>Programming</span>
            </div>
            <div>
              <strong>ROS</strong>
              <span>Robotics software framework</span>
            </div>
            <div>
              <strong>Matplotlib</strong>
              <span>Live graph visualisation</span>
            </div>
            <div>
              <strong>Socket programming</strong>
              <span>Data communication</span>
            </div>
            <div>
              <strong>Wi-Fi</strong>
              <span>Wireless connectivity</span>
            </div>
            <div>
              <strong>Ubuntu</strong>
              <span>Server environment</span>
            </div>
          </div>
        </section>

        <section className="case-section">
          <p className="case-label">04 / LIMITATION</p>
          <h2>A known constraint.</h2>
          <p>
            The documented implementation supports graph
            viewing on one device at a time. This is an
            important limitation to consider when thinking
            about expanding the system for multiple users.
          </p>
        </section>

        <section className="case-github">
          <div className="case-github-icon">
            <span className="github-mark">GH</span>
          </div>

          <div className="case-github-copy">
            <p className="case-label">EXPLORE THE SOURCE CODE</p>
            <h2>Want to see the implementation?</h2>
            <p>
              Explore the repository, project files and
              implementation details on GitHub.
            </p>
          </div>

          <a
            href={githubUrl}
            target="_blank"
            rel="noreferrer"
            className="case-github-button"
          >
            View on GitHub
            <ArrowUpRight size={17} />
          </a>
        </section>

        <footer className="case-footer">
          <Link href="/#work">
            <ArrowLeft size={15} />
            Back to all projects
          </Link>

          <span>© 2026 Siddharth Mishra</span>
        </footer>
      </article>
    </main>
  );
}
