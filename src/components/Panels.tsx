"use client";
import { useStore } from "./Store";
import { Dialog } from "./controls";
import { SearchContent } from "./SearchContent";
import { Cart } from "./Cart";

export function Panels() {
  const { panel, open } = useStore();
  const close = () => open(null);
  if (panel === "search")
    return (
      <Dialog
        title="جست‌وجو در پوشاک حبیبی"
        onClose={close}
        className="search-dialog"
      >
        <SearchContent close={close} />
      </Dialog>
    );
  if (panel === "bag")
    return (
      <Dialog title="سبد خرید" onClose={close} side="left">
        <Cart mini />
      </Dialog>
    );
  return null;
}
