import type { QueueEntry } from "../types/queue";

const QUEUE_STORAGE_KEY = "qflow_active_queue";

const TOKEN_PREFIXES: Record<string, string> = {
  certificates: "C",
  accounts: "A",
  examination: "E",
  "student-office": "S",
};

export function getActiveQueue(): QueueEntry | null {
  const storedQueue = localStorage.getItem(QUEUE_STORAGE_KEY);

  if (!storedQueue) {
    return null;
  }

  try {
    return JSON.parse(storedQueue) as QueueEntry;
  } catch {
    localStorage.removeItem(QUEUE_STORAGE_KEY);
    return null;
  }
}

export function joinQueue(
  serviceId: string,
  serviceName: string
): QueueEntry {
  const existingQueue = getActiveQueue();

  if (existingQueue) {
    return existingQueue;
  }

  const position = 9;
  const peopleAhead = position - 1;
  const averageServiceTime = 2;

  const estimatedWait =
    peopleAhead * averageServiceTime;

  const prefix =
    TOKEN_PREFIXES[serviceId] ?? "Q";

  const tokenNumber =
    Math.floor(100 + Math.random() * 900);

  const queueEntry: QueueEntry = {
    token: `${prefix}-${tokenNumber}`,
    serviceId,
    serviceName,
    position,
    peopleAhead,
    estimatedWait,
    status: "active",
    joinedAt: new Date().toISOString(),
  };

  localStorage.setItem(
    QUEUE_STORAGE_KEY,
    JSON.stringify(queueEntry)
  );

  return queueEntry;
}

export function leaveQueue(): void {
  localStorage.removeItem(QUEUE_STORAGE_KEY);
}