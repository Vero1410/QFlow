import {
  ArrowRight,
  Clock3,
  MapPin,
  Users,
  Sparkles,
} from "lucide-react";

import { useNavigate } from "react-router-dom";

import "./student-home.css";

interface Service {
  id: string;
  name: string;
  description: string;
  waiting: number;
  waitTime: number;
  status: "Low wait" | "Moderate" | "Busy";
}

const services: Service[] = [
  {
    id: "certificates",
    name: "Certificates",
    description:
      "Request and collect academic certificates and documents.",
    waiting: 8,
    waitTime: 12,
    status: "Low wait",
  },
  {
    id: "accounts",
    name: "Accounts",
    description:
      "Fees, payments and account-related student services.",
    waiting: 14,
    waitTime: 21,
    status: "Moderate",
  },
  {
    id: "examination",
    name: "Examination Cell",
    description:
      "Exam forms, hall tickets and academic queries.",
    waiting: 6,
    waitTime: 9,
    status: "Low wait",
  },
  {
    id: "student-office",
    name: "Student Office",
    description:
      "General student administration and support.",
    waiting: 19,
    waitTime: 28,
    status: "Busy",
  },
];

function StudentHome() {
  const navigate = useNavigate();

  const handleViewQueue = (serviceId: string) => {
    navigate(`/service/${serviceId}`);
  };

  return (
    <main className="student-home">

      {/* =========================================
          HEADER
      ========================================= */}

      <header className="student-header">

        <div
          className="brand"
          onClick={() => navigate("/")}
        >
          <div className="brand-icon">
            <Sparkles size={17} />
          </div>

          <span className="brand-name">
            QueueLess
          </span>
        </div>

        <div className="header-right">

          <div className="campus-selector">
            <MapPin size={15} />

            <span>
              Main Campus
            </span>

            <span className="campus-arrow">
              V
            </span>
          </div>

        </div>

      </header>


      {/* =========================================
          HERO
      ========================================= */}

      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-eyebrow">
            SMARTER WAITING
          </span>

          <h1>
            Your time matters.
            <br />
            <span>
              Don't wait blindly.
            </span>
          </h1>

          <p>
            Join a queue digitally, track your position in
            real time, and know when it's your turn.
          </p>

        </div>

        <div className="operational-status">

          <span className="operational-dot" />

          <span>
            All services operational
          </span>

        </div>

      </section>


      {/* =========================================
          SERVICES
      ========================================= */}

      <section className="services-section">

        <div className="services-heading">

          <div>

            <span className="section-label">
              SERVICES
            </span>

            <h2>
              What do you need today?
            </h2>

          </div>

          <span className="services-count">
            4 available
          </span>

        </div>


        <div className="services-grid">

          {services.map((service) => (

            <article
              className="service-card"
              key={service.id}
            >

              {/* CARD TOP */}

              <div className="service-card-top">

                <div className="service-icon">
                  <Clock3 size={18} />
                </div>

                <span
                  className={`service-status ${service.status
                    .toLowerCase()
                    .replace(" ", "-")}`}
                >
                  {service.status}
                </span>

              </div>


              {/* CARD CONTENT */}

              <div className="service-card-content">

                <h3>
                  {service.name}
                </h3>

                <p>
                  {service.description}
                </p>

              </div>


              {/* DIVIDER */}

              <div className="service-card-divider" />


              {/* CARD META */}

              <div className="service-card-meta">

                <div className="waiting-info">

                  <Users size={15} />

                  <span>
                    {service.waiting} waiting
                  </span>

                </div>

                <strong>
                  {service.waitTime} min
                </strong>

              </div>


              {/* BUTTON */}

              <button
                className="view-queue-button"
                onClick={() =>
                  handleViewQueue(service.id)
                }
              >

                <span>
                  View queue
                </span>

                <ArrowRight size={17} />

              </button>

            </article>

          ))}

        </div>

      </section>


      {/* =========================================
          HOW IT WORKS
      ========================================= */}

      <section className="queue-flow-section">

        <div className="queue-flow-card">

          <div className="flow-step">

            <span className="flow-number">
              01
            </span>

            <span className="flow-text">
              Choose a service
            </span>

          </div>


          <div className="flow-step">

            <span className="flow-number">
              02
            </span>

            <span className="flow-text">
              Join digitally
            </span>

          </div>


          <div className="flow-step">

            <span className="flow-number">
              03
            </span>

            <span className="flow-text">
              Come when you're close
            </span>

          </div>

        </div>

      </section>

    </main>
  );
}

export default StudentHome;