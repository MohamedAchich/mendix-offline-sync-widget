import { fireEvent, render } from "@testing-library/react-native";
import { Big } from "big.js";
import { ActionValue, DynamicValue, EditableValue, ValueStatus } from "mendix";
import { OfflineSyncBanner } from "./OfflineSyncBanner";
import { OfflineSyncBannerProps } from "../typings/OfflineSyncBannerProps";

const editable = <T,>(value: T | undefined): EditableValue<any> =>
    ({ status: ValueStatus.Available, value, readOnly: false, setValue: jest.fn() } as unknown as EditableValue<any>);
const dynamic = <T,>(value: T, status = ValueStatus.Available): DynamicValue<T> => ({ status, value } as DynamicValue<T>);
const action = (): ActionValue => ({ canExecute: true, isExecuting: false, execute: jest.fn() } as unknown as ActionValue);

function props(overrides: Partial<OfflineSyncBannerProps<undefined>> = {}): OfflineSyncBannerProps<undefined> {
    return {
        name: "syncBanner", style: [],
        pendingCount: editable(new Big(0)),
        isOnline: dynamic(true),
        ...overrides
    };
}

describe("OfflineSyncBanner", () => {
    it("shows the synced text when nothing is pending", () => {
        const { getByTestId, queryByTestId } = render(<OfflineSyncBanner {...props({ syncedText: dynamic("Up to date") })} />);
        expect(getByTestId("sync-message").props.children).toBe("Up to date");
        expect(queryByTestId("sync-button")).toBeNull();
    });

    it("shows the pending count and runs the sync nanoflow on tap", () => {
        const onSync = action();
        const { getByTestId } = render(<OfflineSyncBanner {...props({ pendingCount: editable(new Big(3)), onSync })} />);
        expect(getByTestId("sync-message").props.children).toBe("3 inspections waiting to sync");
        fireEvent.press(getByTestId("sync-button"));
        expect(onSync.execute).toHaveBeenCalledTimes(1);
    });

    it("warns when the device is offline", () => {
        const { getByTestId } = render(<OfflineSyncBanner {...props({ pendingCount: editable(new Big(2)), isOnline: dynamic(false) })} />);
        expect(getByTestId("sync-message").props.children).toMatch(/offline/);
    });

    it("waits while Mendix values are loading", () => {
        const { getByTestId } = render(<OfflineSyncBanner {...props({ isOnline: dynamic(true, ValueStatus.Loading) })} />);
        expect(getByTestId("sync-message").props.children).toBe("Checking sync status…");
    });
});
