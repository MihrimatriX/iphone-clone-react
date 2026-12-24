import { type ComponentType, type LazyExoticComponent, lazy } from "react";
import { isoDate } from "../lib/util";
import type { OS } from "../os/store";
import { FACES } from "../ui/AppFaces";
import type { IconName } from "../ui/icons";
import { CalendarFace } from "./calendar/Face";
import { unreadCount } from "./mail/mail";

export type AppDef = {
  id: string;
  name: string;
  icon: IconName;
  accent: string;
  /** Always dark UI (status bar turns white). */
  dark?: boolean;
  /** Home screen artwork; `icon` is the plain glyph for lists and search. */
  Face?: ComponentType<{ size: number }>;
  /** The App Switcher shows its icon instead of a live preview: mounting it turns on the camera or asks for the location. */
  noPreview?: boolean;
  /** Red badge count shown on the home screen. */
  badge?: (os: OS) => number;
  Component: LazyExoticComponent<ComponentType>;
};

/** Open reminders due today or earlier. */
const dueReminders = (os: OS) => os.reminders.filter(r => !r.done && r.due !== null && r.due <= isoDate(new Date())).length;

/** New app = one folder + one line here. */
export const apps: AppDef[] = [
  {
    id: "phone",
    name: "Telefon",
    icon: "phone",
    accent: "linear-gradient(#6af58a, #12b83a)",
    Face: FACES.phone,
    Component: lazy(() => import("./phone")),
  },
  {
    id: "messages",
    name: "Mesajlar",
    icon: "message",
    accent: "linear-gradient(#74f88c, #0fbf35)",
    Face: FACES.messages,
    Component: lazy(() => import("./messages")),
  },
  {
    id: "camera",
    name: "Kamera",
    icon: "camera",
    accent: "linear-gradient(#ececf0, #a4a4aa)",
    Face: FACES.camera,
    dark: true,
    noPreview: true,
    Component: lazy(() => import("./camera")),
  },
  {
    id: "photos",
    name: "Fotoğraflar",
    icon: "photo",
    accent: "linear-gradient(#ffffff, #f1f1f4)",
    Face: FACES.photos,
    Component: lazy(() => import("./photos")),
  },
  {
    id: "calculator",
    name: "Hesap Makinesi",
    icon: "calculator",
    accent: "linear-gradient(#4a4a4e, #1c1c1e)",
    Face: FACES.calculator,
    dark: true,
    Component: lazy(() => import("./calculator")),
  },
  { id: "calendar", name: "Takvim", icon: "calendar", accent: "#fff", Face: CalendarFace, Component: lazy(() => import("./calendar")) },
  {
    id: "reminders",
    name: "Hatırlatıcılar",
    icon: "list",
    accent: "linear-gradient(#ffffff, #e9e9ee)",
    Face: FACES.reminders,
    badge: dueReminders,
    Component: lazy(() => import("./reminders")),
  },
  {
    id: "contacts",
    name: "Kişiler",
    icon: "person",
    accent: "linear-gradient(#e3dcd3, #bfb6ab)",
    Face: FACES.contacts,
    Component: lazy(() => import("./contacts")),
  },
  {
    id: "clock",
    name: "Saat",
    icon: "clock",
    accent: "linear-gradient(#2c2c2e, #0b0b0c)",
    Face: FACES.clock,
    dark: true,
    Component: lazy(() => import("./clock")),
  },
  {
    id: "weather",
    name: "Hava Durumu",
    icon: "sunCloud",
    accent: "linear-gradient(#5db5ff, #1468d8)",
    Face: FACES.weather,
    dark: true,
    noPreview: true,
    Component: lazy(() => import("./weather")),
  },
  {
    id: "notes",
    name: "Notlar",
    icon: "note",
    accent: "linear-gradient(#fffef9, #f7f4ea)",
    Face: FACES.notes,
    Component: lazy(() => import("./notes")),
  },
  {
    id: "music",
    name: "Müzik",
    icon: "music",
    accent: "linear-gradient(#ff7088, #f5223c)",
    Face: FACES.music,
    Component: lazy(() => import("./music")),
  },
  {
    id: "maps",
    name: "Haritalar",
    icon: "map",
    accent: "#eee9dd",
    Face: FACES.maps,
    Component: lazy(() => import("./maps")),
  },
  {
    id: "mail",
    name: "Mail",
    icon: "envelope",
    accent: "linear-gradient(#63c7ff, #0a6cff)",
    Face: FACES.mail,
    badge: os => unreadCount(os.mails),
    Component: lazy(() => import("./mail")),
  },
  {
    id: "wallet",
    name: "Cüzdan",
    icon: "wallet",
    accent: "linear-gradient(#3f3f43, #0d0d0f)",
    Face: FACES.wallet,
    Component: lazy(() => import("./wallet")),
  },
  {
    id: "settings",
    name: "Ayarlar",
    icon: "gear",
    accent: "linear-gradient(#e6e6ea, #a9a9b1)",
    Face: FACES.settings,
    Component: lazy(() => import("./settings")),
  },
  {
    id: "safari",
    name: "Safari",
    icon: "compass",
    accent: "linear-gradient(#35c3ff, #0f62ea)",
    Face: FACES.safari,
    Component: lazy(() => import("./safari")),
  },
  {
    id: "appstore",
    name: "App Store",
    icon: "appStore",
    accent: "linear-gradient(#1ecbff, #1673f0)",
    Face: FACES.appstore,
    Component: lazy(() => import("./appstore")),
  },
];

/** The props every AppIcon of this app needs. */
export const iconProps = ({ icon, accent, Face }: AppDef) => ({ icon, accent, Face });

export const appById = (id: string | null) => apps.find(app => app.id === id);
