import { ReactElement } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { SyncStatus } from "../utils/syncState";

export interface BannerProps {
    status: SyncStatus;
    message: string;
    detail: string;
    canSync: boolean;
    onSync?: () => void;
}

const COLORS: Record<SyncStatus, string> = { loading: "#9e9e9e", synced: "#2e7d32", pending: "#ef6c00", offline: "#c62828" };

export function Banner({ status, message, detail, canSync, onSync }: BannerProps): ReactElement {
    return (
        <View style={[styles.container, { borderLeftColor: COLORS[status] }]} testID="sync-banner" accessibilityRole="summary">
            <View style={styles.texts}>
                <Text style={styles.message} testID="sync-message">{message}</Text>
                <Text style={styles.detail}>{detail}</Text>
            </View>
            {status === "pending" && (
                <Pressable onPress={onSync} disabled={!canSync} testID="sync-button" accessibilityRole="button"
                    style={[styles.button, !canSync && styles.disabled]}>
                    <Text style={styles.buttonText}>Sync now</Text>
                </Pressable>
            )}
        </View>
    );
}

const styles = StyleSheet.create({
    container: { flexDirection: "row", alignItems: "center", padding: 12, borderLeftWidth: 4, backgroundColor: "#fafafa" },
    texts: { flex: 1 },
    message: { fontSize: 15, fontWeight: "600", color: "#212121" },
    detail: { fontSize: 12, color: "#616161", marginTop: 2 },
    button: { paddingHorizontal: 12, paddingVertical: 8, borderRadius: 6, backgroundColor: "#ef6c00" },
    disabled: { opacity: 0.5 },
    buttonText: { color: "#fff", fontWeight: "600" }
});
