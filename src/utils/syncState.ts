export type SyncStatus = "loading" | "synced" | "pending" | "offline";

export interface SyncInput {
    available: boolean;
    pending?: number;
    online: boolean;
}

/** Decide what the banner shows from the widget's Mendix values. */
export function syncStatus({ available, pending, online }: SyncInput): SyncStatus {
    if (!available) return "loading";
    if (!online) return "offline";
    return pending && pending > 0 ? "pending" : "synced";
}

/** Short label for the last successful sync, e.g. "just now", "5 min ago", "2 h ago". */
export function lastSyncLabel(last: Date | undefined, now: Date = new Date()): string {
    if (!last) return "never synced";
    const minutes = Math.floor((now.getTime() - last.getTime()) / 60000);
    if (minutes < 1) return "just now";
    if (minutes < 60) return `${minutes} min ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} h ago`;
    return `${Math.floor(hours / 24)} d ago`;
}

export function pendingLabel(count: number): string {
    return count === 1 ? "1 inspection waiting to sync" : `${count} inspections waiting to sync`;
}
