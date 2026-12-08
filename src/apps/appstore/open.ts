import { type Point, useOS } from "../../os/store";

/** Opens App Store on one app's product page. */
export function openStoreApp(id: string, origin?: Point) {
  useOS.setState({ storeAppId: id });
  useOS.getState().launch("appstore", origin);
}
