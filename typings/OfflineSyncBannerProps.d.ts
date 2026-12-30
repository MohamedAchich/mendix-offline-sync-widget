/**
 * This file was generated from OfflineSyncBanner.xml
 * WARNING: All changes made to this file will be overwritten
 * @author Mendix Widgets Framework Team
 */
import { ActionValue, DynamicValue, EditableValue } from "mendix";
import { Big } from "big.js";
import { CSSProperties } from "react";

export interface OfflineSyncBannerProps<Style> {
    name: string;
    style: Style[];
    pendingCount: EditableValue<Big>;
    lastSync?: EditableValue<Date>;
    isOnline: DynamicValue<boolean>;
    syncedText?: DynamicValue<string>;
    onSync?: ActionValue;
}

export interface OfflineSyncBannerPreviewProps {
    /**
     * @deprecated Deprecated since version 9.18.0. Please use class property instead.
     */
    className: string;
    class: string;
    style: string;
    styleObject?: CSSProperties;
    readOnly: boolean;
    renderMode: "design" | "xray" | "structure";
    translate: (text: string) => string;
    pendingCount: string;
    lastSync: string;
    isOnline: string;
    syncedText: string;
    onSync: {} | null;
}
