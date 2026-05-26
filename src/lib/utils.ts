export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

export function statusLabel(status: "completed" | "running" | "queued") {
  return {
    completed: "Completed",
    running: "Running",
    queued: "Queued",
  }[status];
}
