"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Field, Select, Notice } from "@/components/ui";
import { useAccount } from "../AccountShell";
import { profileSchema, sizes } from "../model";

export default function Profile() {
  const { account, save } = useAccount();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitSuccessful },
  } = useForm({
    resolver: zodResolver(profileSchema),
    defaultValues: { name: account.name, size: account.size },
  });
  return (
    <form
      noValidate
      autoComplete="off"
      className="stack account-form"
      onSubmit={handleSubmit((values) => {
        if (save({ ...account, ...values })) reset(values);
      })}
    >
      <Field
        label="شماره موبایل"
        name="phone"
        readOnly
        dir="ltr"
        value={account.phone}
      />
      <Field
        label="نام و نام خانوادگی"
        {...register("name")}
        required
        error={errors.name?.message}
      />
      <Select label="سایز دلخواه (اختیاری)" {...register("size")}>
        {sizes.map((s) => (
          <option key={s} value={s}>
            {s || "انتخاب نشده"}
          </option>
        ))}
      </Select>
      <Button type="submit">ذخیره تغییرات</Button>
      {isSubmitSuccessful && !isDirty && (
        <Notice tone="success">اطلاعات حساب ذخیره شد.</Notice>
      )}
    </form>
  );
}
