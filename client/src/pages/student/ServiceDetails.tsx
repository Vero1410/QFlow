import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  ShieldCheck,
  Users,
  Radio,
} from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import "./service-details.css";

type Service = {
  id: string;
  name: string;
  description: string;
  waiting: number;
  waitTime: number;
  averageTime: number;
  counters: number;
  status: string;
};

const services: Record<string, Service> = {
  certificates: {
    id: "certificates",
    name: "Certificates",
    description:
      "Request and collect academic certificates and documents.",
    waiting: 8,
    waitTime: 12,
    averageTime: 1.5,
    counters: 2,
    status: "Low wait",
  },

  accounts: {
    id: "accounts",
    name: "Accounts",
    description:
      "Get help with fees, payments, receipts and account-related requests.",
    waiting: 14,
    waitTime: 21,
    averageTime: 1.5,
    counters: 2,
    status: "Moderate",
  },

  examination: {
    id: "examination",
    name: "Examination Cell",
    description:
      "Handle examination forms, results, hall tickets and related requests.",
    waiting: 6,
    waitTime: 9,
    averageTime: 1.5,
    counters: 2,
    status: "Low wait",
  },

  "student-office": {
    id: "student-office",
    name: "Student Office",
    description:
      "Get assistance with student records, applications and office services.",
    waiting: 19,
    waitTime: 28,
    averageTime: 1.5,
    counters: 2,
    status: "Busy",
  },
};

function ServiceDetails() {
  const navigate = useNavigate();
  const { serviceId } = useParams();

  const service = serviceId
    ? services[serviceId]
    : undefined;

  if (!service) {
    return (
      <main className="service-details-page">
        <div className="service-details-error">
          <h1>Service not found</h1>
          <button onClick={() => navigate("/")}>
            <ArrowLeft size={16} />
            Back to services
          </button>
        </div>
      </main>
    );
  }

  const handleJoinQueue = () => {
    const existingQueue =
      localStorage.getItem("qflow-current-queue");

    if (existingQueue) {
      try {
        const parsedQueue = JSON.parse(existingQueue);

        if (parsedQueue.active) {
          navigate("/my-queue");
          return;
        }
      } catch {
        localStorage.removeItem("qflow-current-queue");
      }
    }

    const tokenNumber =
      Math.floor(Math.random() * 80) + 1;

    const token =
      `#${String(tokenNumber).padStart(3, "0")}`;

    const position =
      service.waiting + 1;

    const estimatedWait =
      service.waitTime + service.averageTime;

    const queueData = {
      active: true,
      token,
      position,
      waitingBehind: 0,
      estimatedWait: Math.round(estimatedWait),
      serviceId: service.id,
      serviceName: service.name,
      joinedAt: new Date().toISOString(),
      status: "Active",
    };

    localStorage.setItem(
      "qflow-current-queue",
      JSON.stringify(queueData)
    );

    navigate("/my-queue");
  };

  return (
    <main className="service-details-page">
      <div className="service-details-shell">

        {/* HEADER */}
        <header className="service-details-header">
          <button
            className="back-button"
            onClick={() => navigate("/")}
          >
            <ArrowLeft size={17} />
            <span>Back to services</span>
          </button>

          <div className="brand">
            <div className="brand-mark">
              <span>✦</span>
            </div>

            <span className="brand-name">
              QueueLess
            </span>
          </div>
        </header>

        {/* SERVICE INTRO */}
        <section className="service-intro">
          <div className="service-label">
            <span className="label-dot" />
            SERVICE
          </div>

          <h1>{service.name}</h1>

          <p>{service.description}</p>

          <div className="service-status-row">
            <div className="status-pill">
              <span />
              {service.status}
            </div>

            <div className="live-label">
              <Radio size={14} />
              Live queue
            </div>
          </div>
        </section>

        {/* MAIN QUEUE CARD */}
        <section className="queue-card">

          <div className="queue-card-top">
            <div>
              <div className="queue-eyebrow">
                LIVE QUEUE
              </div>

              <div className="queue-title">
                Current waiting line
              </div>
            </div>

            <div className="queue-live">
              <span />
              LIVE
            </div>
          </div>

          <div className="queue-main-number">
            <strong>{service.waiting}</strong>

            <span>
              students waiting
            </span>
          </div>

          <div className="queue-divider" />

          <div className="queue-stats">

            <div className="queue-stat">
              <div className="queue-stat-icon">
                <Clock3 size={17} />
              </div>

              <div>
                <span>Estimated wait</span>
                <strong>
                  {service.waitTime} min
                </strong>
              </div>
            </div>

            <div className="queue-stat">
              <div className="queue-stat-icon">
                <Clock3 size={17} />
              </div>

              <div>
                <span>Service time</span>
                <strong>
                  {service.averageTime} min
                </strong>
              </div>
            </div>

            <div className="queue-stat">
              <div className="queue-stat-icon">
                <Users size={17} />
              </div>

              <div>
                <span>Active counters</span>
                <strong>
                  {service.counters}
                </strong>
              </div>
            </div>

          </div>
        </section>

        {/* JOIN CARD */}
        <section className="join-card">

          <div className="join-content">
            <div className="join-label">
              READY TO JOIN?
            </div>

            <h2>
              Skip the physical line.
            </h2>

            <p>
              Get a digital token and keep track
              of your position without standing around.
            </p>
          </div>

          <button
            className="join-button"
            onClick={handleJoinQueue}
          >
            <span>Join this queue</span>
            <ArrowRight size={19} />
          </button>

          <div className="secure-note">
            <ShieldCheck size={15} />
            <span>
              Your position is saved securely
            </span>
          </div>
        </section>

        {/* SERVICE INFORMATION */}
        <section className="service-info-section">

          <div className="section-heading">
            <span>SERVICE INFORMATION</span>
            <div />
          </div>

          <div className="info-grid">

            <div className="info-item">
              <span>Queue status</span>

              <strong className="operational">
                <CheckCircle2 size={15} />
                Operational
              </strong>
            </div>

            <div className="info-item">
              <span>Students waiting</span>
              <strong>{service.waiting}</strong>
            </div>

            <div className="info-item">
              <span>Average service time</span>
              <strong>
                {service.averageTime} min
              </strong>
            </div>

            <div className="info-item">
              <span>Active counters</span>
              <strong>{service.counters}</strong>
            </div>

          </div>
        </section>

        {/* FOOTER */}
        <footer className="service-details-footer">
          QueueLess keeps you informed so you can
          spend your time where it matters.
        </footer>

      </div>
    </main>
  );
}

export default ServiceDetails;