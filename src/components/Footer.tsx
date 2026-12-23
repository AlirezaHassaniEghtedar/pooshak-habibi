import {InstagramIcon,TelegramIcon} from "./icons";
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
              <Brand />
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
<span>© پوشاک حبیبی · نسخهٔ نمایشی فروشگاه</span>
<nav className="row social-links" aria-label="شبکه‌های اجتماعی">
<a href={contact.instagram||"/contact#social"} aria-label="اینستاگرام"><InstagramIcon/></a>
<a href={contact.telegram||"/contact#social"} aria-label="تلگرام"><TelegramIcon/></a>
</nav></div>
      </div>
    </footer>
  );
}
