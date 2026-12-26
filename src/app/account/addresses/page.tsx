"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { customerAutocomplete } from "@/lib/checkout";
import { Button, Field } from "@/components/ui";
import { Dialog } from "@/components/controls";
import { useStore } from "@/components/Store";
import { useAccount } from "../AccountShell";
import { addressSchema, type Address } from "../model";

function Editor({
  initial,
  submit,
  close,
}: {
  initial?: Address;
  submit: (a: Address) => void;
  close: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({ resolver: zodResolver(addressSchema), defaultValues: initial });
  return (
    <Dialog title={initial ? "ویرایش نشانی" : "افزودن نشانی"} onClose={close}>
      <form
        className="stack"
        onSubmit={handleSubmit(submit)}
        noValidate
      >
        <p className="muted text-sm">یک نشانی ساختگی وارد کنید.</p>
        <Field
          label="استان"
          {...register("province")}
          autoComplete={customerAutocomplete.province}
          error={errors.province?.message}
          required
        />
        <Field
          label="شهر"
          {...register("city")}
          autoComplete={customerAutocomplete.city}
          error={errors.city?.message}
          required
        />
        <Field
          label="نشانی کامل"
          {...register("address")}
          autoComplete={customerAutocomplete.address}
          error={errors.address?.message}
          required
        />
        <Field
          label="کد پستی"
          dir="ltr"
          inputMode="numeric"
          {...register("postal")}
          autoComplete={customerAutocomplete.postal}
          error={errors.postal?.message}
          required
        />
        <Button type="submit">ذخیره نشانی</Button>
      </form>
    </Dialog>
  );
}

export default function Addresses() {
  const { account, save } = useAccount(),
    { notify } = useStore();
  const { addresses } = account;
  const [edit, setEdit] = useState<number | null>(null);
  const [remove, setRemove] = useState<number | null>(null);
  function update(next: Address[], message: string) {
    if (save({ ...account, addresses: next })) {
      setEdit(null);
      setRemove(null);
      notify(message);
    }
  }
  return (
    <>
      {!addresses.length && <p>هنوز نشانی ثبت نکرده‌اید.</p>}
      {addresses.map((a, i) => (
        <article key={i} className="account-entry address-card">
          <h2>
            {a.province}، {a.city}
          </h2>
          <p>{a.address}</p>
          <div className="spread">
            <p className="muted text-sm">
              کد پستی <bdi>{a.postal}</bdi>
            </p>
            <div className="row">
              <button
                type="button"
                className="text-link"
                onClick={() => setEdit(i)}
              >
                ویرایش
              </button>
              <button
                type="button"
                className="text-link"
                onClick={() => setRemove(i)}
              >
                حذف
              </button>
            </div>
          </div>
        </article>
      ))}
      <div>
        <Button onClick={() => setEdit(addresses.length)}>افزودن نشانی</Button>
      </div>
      {edit !== null && (
        <Editor
          initial={addresses[edit]}
          close={() => setEdit(null)}
          submit={(value) => {
            const next = [...addresses];
            next[edit] = value;
            update(next, "نشانی ذخیره شد.");
          }}
        />
      )}
      {remove !== null && (
        <Dialog title="این نشانی حذف شود؟" onClose={() => setRemove(null)}>
          <div className="stack">
            <p>{addresses[remove].address}</p>
            <div className="row">
              <Button variant="outline-btn" onClick={() => setRemove(null)}>
                انصراف
              </Button>
              <Button
                onClick={() =>
                  update(
                    addresses.filter((_, i) => i !== remove),
                    "نشانی حذف شد.",
                  )
                }
              >
                حذف نشانی
              </Button>
            </div>
          </div>
        </Dialog>
      )}
    </>
  );
}
