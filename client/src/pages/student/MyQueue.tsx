import {
  ArrowLeft,
  Clock3,
  Users,
  CheckCircle2,
  LogOut,
  Radio,
  Bell,
  Zap,
} from "lucide-react";

import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import "./my-queue.css";

interface QueueData {
  active: boolean;
  token: string;
  position: number;
  waitingBehind: number;
  estimatedWait: number;
  serviceId: string;
  serviceName: string;
  joinedAt: string;
  status: string;
}

function MyQueue() {
  const navigate = useNavigate();

  const [queue, setQueue] = useState<QueueData | null>(null);
  const [position, setPosition] = useState(0);
  const [estimatedWait, setEstimatedWait] = useState(0);

  useEffect(() => {
    const savedQueue = localStorage.getItem(
      "qflow-current-queue"
    );

    if (!savedQueue) {
      navigate("/");
      return;
    }

    try {
      const parsedQueue: QueueData =
        JSON.parse(savedQueue);

      if (!parsedQueue.active) {
        navigate("/");
        return;
      }

      setQueue(parsedQueue);
      setPosition(parsedQueue.position);
      setEstimatedWait(parsedQueue.estimatedWait);
    } catch (error) {
      console.error(
        "Unable to load queue data:",
        error
      );

      localStorage.removeItem(
        "qflow-current-queue"
      );

      navigate("/");
    }
  }, [navigate]);

  useEffect(() => {
    if (!queue) {
      return;
    }

    const interval = setInterval(() => {
      setPosition((currentPosition) => {
        if (currentPosition <= 1) {
          return 1;
        }

        const newPosition =
          currentPosition - 1;

        const originalPosition =
          Math.max(1, queue.position);

        const originalWait =
          Math.max(1, queue.estimatedWait);

        const newEstimatedWait =
          Math.max(
            1,
            Math.round(
              newPosition *
                (originalWait /
                  originalPosition)
            )
          );

        setEstimatedWait(
          newEstimatedWait
        );

        const updatedQueue: QueueData = {
          ...queue,
          position: newPosition,
          estimatedWait:
            newEstimatedWait,
        };

        localStorage.setItem(
          "qflow-current-queue",
          JSON.stringify(updatedQueue)
        );

        return newPosition;
      });
    }, 15000);

    return () => {
      clearInterval(interval);
    };
  }, [queue]);

  const handleLeaveQueue = () => {
    localStorage.removeItem(
      "qflow-current-queue"
    );

    navigate("/");
  };

  /*
   * IMPORTANT:
   * Do not use any hooks after this condition.
   */
  if (!queue) {
    return (
      <main className="my-queue-page">
        <div
          style={{
            minHeight: "100vh",
            display: "grid",
            placeItems: "center",
            color: "#9caac0",
            fontSize: "12px",
          }}
        >
          Loading your queue...
        </div>
      </main>
    );
  }

  const studentsAhead =
    Math.max(0, position - 1);

  const isNext = position === 1;

  const isApproaching =
    position > 1 && position <= 3;

  /*
   * Calculate progress without useMemo.
   * This is intentionally kept as a normal
   * calculation so there are no hook-order issues.
   */
  let progress = 0;

  if (queue.position <= 1) {
    progress = 100;
  } else {
    progress =
      ((queue.position - position) /
        (queue.position - 1)) *
      100;
  }

  progress = Math.min(
    100,
    Math.max(0, progress)
  );

  const queueStatus = isNext
    ? "You're next"
    : isApproaching
      ? "Almost your turn"
      : "You're in line";

  const queueMessage = isNext
    ? "Your turn is coming up now. Please be ready at the service counter."
    : isApproaching
      ? "You're getting close. Keep an eye on your queue and stay nearby."
      : `You're approximately ${estimatedWait} minutes away. We'll let you know when you're getting close.`;

  return (
    <main className="my-queue-page">

      {/* HEADER */}

      <header className="my-queue-header">

        <button
          className="queue-back-button"
          onClick={() => navigate("/")}
        >
          <ArrowLeft size={15} />

          <span>
            Back to home
          </span>
        </button>

      </header>


      {/* INTRO */}

      <section className="my-queue-intro">

        <span className="queue-eyebrow">
          YOUR QUEUE
        </span>

        <div className="queue-title-row">

          <div>

            <h1>
              {isNext
                ? "You're next."
                : isApproaching
                  ? "Almost there."
                  : "You're in line."}
            </h1>

            <p>
              {queueMessage}
            </p>

          </div>

          <div
            className={`queue-status-orb ${
              isNext
                ? "status-next"
                : isApproaching
                  ? "status-close"
                  : ""
            }`}
          >
            {isNext ? (
              <Zap size={19} />
            ) : (
              <Bell size={19} />
            )}
          </div>

        </div>

      </section>


      {/* MAIN QUEUE CARD */}

      <section className="queue-main-card">

        <div className="queue-card-top">

          {/* TOKEN */}

          <div className="queue-token-section">

            <span className="queue-small-label">
              YOUR TOKEN
            </span>

            <div className="queue-token-row">

              <h2>
                {queue.token}
              </h2>

              <span className="queue-active-badge">

                <span className="queue-active-dot" />

                Active

              </span>

            </div>

          </div>


          {/* STATUS */}

          <div
            className={`queue-live-state ${
              isNext
                ? "state-next"
                : isApproaching
                  ? "state-close"
                  : ""
            }`}
          >
            <span>
              {queueStatus}
            </span>
          </div>

        </div>


        {/* POSITION */}

        <div className="queue-position-section">

          <span className="queue-small-label">
            CURRENT POSITION
          </span>

          <strong>
            #{position}
          </strong>

          <span className="position-caption">

            {studentsAhead === 0
              ? "You're next"
              : `${studentsAhead} student${
                  studentsAhead === 1
                    ? ""
                    : "s"
                } ahead of you`}

          </span>

        </div>


        {/* PROGRESS */}

        <div className="queue-progress-section">

          <div className="queue-progress-header">

            <span>
              Queue progress
            </span>

            <strong>
              {Math.round(progress)}%
            </strong>

          </div>

          <div className="queue-progress-track">

            <div
              className="queue-progress-fill"
              style={{
                width: `${progress}%`,
              }}
            />

            <div
              className="queue-progress-glow"
              style={{
                left: `${progress}%`,
              }}
            />

          </div>

          <div className="queue-progress-labels">

            <span>
              Joined
            </span>

            <span>
              Your turn
            </span>

          </div>

        </div>


        {/* INFO */}

        <div className="queue-info-row">

          <div className="queue-info-item">

            <div className="queue-info-icon">
              <Clock3 size={17} />
            </div>

            <div>

              <span>
                Estimated wait
              </span>

              <strong>
                {isNext
                  ? "Now"
                  : `${estimatedWait} min`}
              </strong>

            </div>

          </div>


          <div className="queue-info-item">

            <div className="queue-info-icon">
              <Users size={17} />
            </div>

            <div>

              <span>
                Service
              </span>

              <strong>
                {queue.serviceName}
              </strong>

            </div>

          </div>

        </div>

      </section>


      {/* LIVE QUEUE */}

      <section className="live-queue-section">

        <div className="live-section-heading">

          <div>

            <span className="queue-eyebrow">
              LIVE QUEUE
            </span>

            <h2>
              Your place in line
            </h2>

          </div>

          <span className="live-badge">

            <Radio size={11} />

            Live

          </span>

        </div>


        <div className="queue-timeline">

          {/* NOW SERVING */}

          <div className="timeline-item">

            <div className="timeline-marker serving-marker">

              <CheckCircle2 size={14} />

            </div>

            <div className="timeline-content">

              <strong>
                Now serving
              </strong>

              <span>
                Token #C-038
              </span>

            </div>

          </div>


          {/* USER */}

          <div
            className={`timeline-item current-user ${
              isNext
                ? "user-is-next"
                : ""
            }`}
          >

            <div className="timeline-marker current-marker">

              {position}

            </div>

            <div className="timeline-content">

              <strong>
                {isNext
                  ? "You're next"
                  : "You're here"}
              </strong>

              <span>
                Token {queue.token}
              </span>

            </div>

            {isNext && (
              <span className="timeline-next-badge">
                NEXT
              </span>
            )}

          </div>


          {/* BEHIND */}

          <div className="timeline-item">

            <div className="timeline-marker behind-marker">

              {queue.waitingBehind}

            </div>

            <div className="timeline-content">

              <strong>
                Behind you
              </strong>

              <span>
                Students waiting
              </span>

            </div>

          </div>

        </div>

      </section>


      {/* MESSAGE */}

      <section
        className={`queue-message-card ${
          isNext
            ? "message-next"
            : isApproaching
              ? "message-close"
              : ""
        }`}
      >

        <div className="message-icon">

          {isNext ? (
            <Zap size={18} />
          ) : (
            <Clock3 size={18} />
          )}

        </div>

        <div>

          <strong>
            {isNext
              ? "Be ready for your turn"
              : isApproaching
                ? "Your turn is approaching"
                : "You have some time"}
          </strong>

          <p>
            {queueMessage}
          </p>

        </div>

      </section>


      {/* LEAVE QUEUE */}

      <button
        className="leave-queue-button"
        onClick={handleLeaveQueue}
      >

        <LogOut size={14} />

        <span>
          Leave queue
        </span>

      </button>

    </main>
  );
}

export default MyQueue;