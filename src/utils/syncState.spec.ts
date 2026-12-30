import { lastSyncLabel, pendingLabel, syncStatus } from "./syncState";

describe("syncStatus", () => {
    it("is loading until Mendix values are available", () => {
        expect(syncStatus({ available: false, pending: 3, online: true })).toBe("loading");
    });
    it("is offline when the device has no connection", () => {
        expect(syncStatus({ available: true, pending: 3, online: false })).toBe("offline");
    });
    it("is pending when objects wait to sync, synced otherwise", () => {
        expect(syncStatus({ available: true, pending: 2, online: true })).toBe("pending");
        expect(syncStatus({ available: true, pending: 0, online: true })).toBe("synced");
    });
});

describe("labels", () => {
    const now = new Date("2026-12-30T12:00:00Z");
    it("formats the last sync time", () => {
        expect(lastSyncLabel(undefined, now)).toBe("never synced");
        expect(lastSyncLabel(new Date("2026-12-30T11:59:40Z"), now)).toBe("just now");
        expect(lastSyncLabel(new Date("2026-12-30T11:55:00Z"), now)).toBe("5 min ago");
        expect(lastSyncLabel(new Date("2026-12-30T09:00:00Z"), now)).toBe("3 h ago");
        expect(lastSyncLabel(new Date("2026-12-28T12:00:00Z"), now)).toBe("2 d ago");
    });
    it("pluralises the pending count", () => {
        expect(pendingLabel(1)).toBe("1 inspection waiting to sync");
        expect(pendingLabel(4)).toBe("4 inspections waiting to sync");
    });
});
