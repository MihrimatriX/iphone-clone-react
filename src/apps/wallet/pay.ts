import { haptic } from "../../lib/haptics";
import { chime } from "../../lib/sound";
import { useOS } from "../../os/store";

/** Same rhythm as unlocking: Face ID scans in the Dynamic Island, then confirms. */
const FACE_ID_MS = { scan: 650, ok: 700 };
const MERCHANTS = ["Köşe Kahvecisi", "Fırın", "Market", "Eczane", "Kitapçı"];

/** Simulated contactless payment: Face ID, then a confirmation and a new entry in the card's history. */
export function pay(cardId: string, onDone: () => void) {
  if (useOS.getState().faceId) return;
  useOS.setState({ faceId: "scan" });
  setTimeout(() => {
    haptic("success");
    chime();
    const payment = {
      id: crypto.randomUUID(),
      card: cardId,
      merchant: MERCHANTS[Math.floor(Math.random() * MERCHANTS.length)] ?? "Mağaza",
      amount: Math.round(20 + Math.random() * 180),
      at: Date.now(),
    };
    useOS.setState(st => ({ faceId: "ok", payments: [payment, ...st.payments].slice(0, 50) }));
    onDone();
    setTimeout(() => useOS.setState({ faceId: null }), FACE_ID_MS.ok);
  }, FACE_ID_MS.scan);
}
