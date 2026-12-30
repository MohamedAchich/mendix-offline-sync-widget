# Offline sync banner – Mendix native pluggable widget

A **Mendix native mobile** pluggable widget (React Native + TypeScript) for an offline-first field-inspection app.
It shows how many inspections were changed on the device and are still waiting to sync, warns the user when the
device is offline, and runs the **Synchronize nanoflow** from a "Sync now" button.

The repository also contains a **JavaScript action** (`JS_InspectionScore`) used in a nanoflow to compute the
inspection score on the device, so it keeps working offline.

## What is inside

| Path | What it is |
|---|---|
| `src/OfflineSyncBanner.xml` | Widget definition: `attribute`, `expression`, `textTemplate` and `action` properties shown in Studio Pro |
| `src/OfflineSyncBanner.tsx` | Widget entry: reads Mendix `EditableValue`, `DynamicValue` and `ActionValue`, handles `ValueStatus` |
| `src/components/Banner.tsx` | React Native view (`View`, `Text`, `Pressable`, `StyleSheet`) |
| `src/utils/syncState.ts` | Pure logic: sync status and labels |
| `typings/` | Props typings generated from the XML by the Mendix widget tools |
| `javascriptsource/fieldinspection/actions/` | Nanoflow JavaScript action (Mendix `Big` return type) |

## Build and test

```bash
npm install
npm test        # Jest + React Native Testing Library (pluggable-widgets-tools test:unit:native)
npm run build   # produces dist/1.0.0/com.mohamedachich.OfflineSyncBanner.mpk
```

Import the `.mpk` into a Mendix project (`widgets/` folder), place the widget on a native page whose data view
holds a non-persistable `SyncInfo` object, and bind:

- **Pending items** → `SyncInfo/PendingCount` (Integer)
- **Last sync** → `SyncInfo/LastSync` (Date and time)
- **Device online** → result of the *Is connected* nanoflow action
- **On sync** → a nanoflow that calls *Synchronize* and refreshes `SyncInfo`

Built with `@mendix/pluggable-widgets-tools` 11.
