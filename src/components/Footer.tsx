import { Newsletter } from "./Newsletter";
import Link from "next/link";
import { Brand } from "./Brand";
import { brandLinks, shopLinks, helpLinks, contact } from "@/lib/site";
export function Footer() {
  return (
    <footer className="foot">
      <div className="wrap">
        <div className="foot-grid">
          <div className="stack">
            <Link prefetch={false} href="/" aria-label="پوشاک حبیبی">
              <Brand bilingual />
            </Link>
            <Newsletter />
          </div>
          {[shopLinks, helpLinks, brandLinks].map((links, i) => (
            <nav
              key={i}
              aria-label={["خرید", "خدمات مشتریان", "پوشاک حبیبی"][i]}
            >
              <strong>{["خرید", "خدمات مشتریان", "پوشاک حبیبی"][i]}</strong>
              {links.map(([title, url]) => (
                <Link prefetch={false} href={url} key={url}>
                  {title}
                </Link>
              ))}
            </nav>
          ))}
        </div>
        <div className="spread foot-note">
          <span>
            نسخه نمایشی پوشاک حبیبی · محصولات، قیمت‌ها و سفارش‌ها آزمایشی‌اند.
          </span>
          <span className="row">
            {[
              ["اینستاگرام", contact.instagram],
              ["تلگرام", contact.telegram],
            ].map(([name, url]) => (
              <Link prefetch={false} key={name} href={url || "/contact#social"}>
                {name}
              </Link>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
