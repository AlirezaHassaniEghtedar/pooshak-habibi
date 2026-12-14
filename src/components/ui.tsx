import type { ReactNode, ComponentProps } from "react";
import { ChevronLeft, Plus } from "lucide-react";
import Link from "next/link";
import { fa } from "@/lib/format";
export function Button({
  variant = "primary",
  className = "",
  ...props
}: ComponentProps<"button"> & {
  variant?: "light" | "primary" | "outline-btn";
}) {
  return (
    <button
      type="button"
      className={"btn " + variant + " " + className}
      {...props}
    />
  );
}
export function IconButton({
  label,
  className = "",
  ...props
}: ComponentProps<"button"> & { label: string }) {
  return (
    <button
      type="button"
      className={"icon " + className}
      title={label}
      aria-label={label}
      {...props}
    />
  );
}
export function Field({
  label,
  error,
  id,
  name,
  ...props
}: ComponentProps<"input"> & { label: string; error?: string; name: string }) {
  const key = id ?? name;
  return (
    <label className="field">
      {label}
      <input
        id={key}
        name={name}
        aria-invalid={!!error}
        aria-describedby={error ? key + "-error" : undefined}
        {...props}
      />
      {error && (
        <span className="error" id={key + "-error"}>
          {error}
        </span>
      )}
    </label>
  );
}
export function Select({
  label,
  ...props
}: ComponentProps<"select"> & { label: string }) {
  return (
    <label className="field">
      {label}
      <select {...props} />
    </label>
  );
}
export function Check({
  label,
  type = "checkbox",
  ...props
}: ComponentProps<"input"> & { label: string }) {
  return (
    <label className="check">
      <input type={type} {...props} />
      {label}
    </label>
  );
}
export function Accordion({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <details>
      <summary>
        {title}
        <Plus aria-hidden />
      </summary>
      <div className="answer">{children}</div>
    </details>
  );
}
export function Notice({
  tone = "info",
  children,
}: {
  tone?: "info" | "success" | "error" | "warning";
  children: ReactNode;
}) {
  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      className={"notice " + tone}
    >
      {children}
    </div>
  );
}
export function Empty({
  title,
  children,
}: {
  title: string;
  children?: ReactNode;
}) {
  return (
    <div className="empty">
      <h2>{title}</h2>
      {children ?? (
        <Link href="/shop" className="btn">
          مشاهده همه محصولات
        </Link>
      )}
    </div>
  );
}
export function Skeleton() {
  return (
    <div className="stack" role="status">
      <span className="sr-only">در حال بارگذاری…</span>
      <div className="skeleton aspect-[4/5]" />
      <div className="skeleton w-2/3" />
    </div>
  );
}
export function Price({
  price,
  original,
}: {
  price: number;
  original?: number;
}) {
  return (
    <div className="price">
      {original && <del>{fa(original)}</del>}
      <span>
        {fa(price)} <small>تومان</small>
      </span>
    </div>
  );
}
export function Breadcrumbs({
  title,
  parents = [],
}: {
  title: string;
  parents?: [string, string][];
}) {
  return (
    <nav aria-label="مسیر صفحه" className="crumb">
      {[["خانه", "/"], ...parents].map(([text, href]) => (
        <span className="inline-flex items-center gap-2" key={href}>
          <Link prefetch={false} href={href}>
            {text}
          </Link>
          <ChevronLeft aria-hidden />
        </span>
      ))}
      <span aria-current="page">{title}</span>
    </nav>
  );
}
