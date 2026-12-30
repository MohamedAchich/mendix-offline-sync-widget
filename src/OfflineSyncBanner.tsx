import { ReactElement, useCallback } from "react";
import { ValueStatus } from "mendix";
import { OfflineSyncBannerProps } from "../typings/OfflineSyncBannerProps";
import { Banner } from "./components/Banner";
import { lastSyncLabel, pendingLabel, syncStatus } from "./utils/syncState";

export function OfflineSyncBanner(props: OfflineSyncBannerProps<undefined>): ReactElement {
    const { pendingCount, lastSync, isOnline, syncedText, onSync } = props;
    const available = pendingCount.status === ValueStatus.Available && isOnline.status === ValueStatus.Available;
    const pending = pendingCount.value ? Number(pendingCount.value.toString()) : 0;
    const status = syncStatus({ available, pending, online: isOnline.value === true });

    const message =
        status === "loading" ? "Checking sync status…"
        : status === "offline" ? "You are offline. Changes are saved on this device."
        : status === "pending" ? pendingLabel(pending)
        : syncedText?.value || "All inspections are synced";

    const runSync = useCallback(() => {
        if (onSync?.canExecute && !onSync.isExecuting) onSync.execute();
    }, [onSync]);

    return (
        <Banner status={status} message={message} detail={`Last sync: ${lastSyncLabel(lastSync?.value)}`}
            canSync={!!onSync?.canExecute && !onSync.isExecuting} onSync={runSync} />
    );
}
