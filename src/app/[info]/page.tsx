import { notFound } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { Accordion, Breadcrumbs, Notice } from "@/components/ui";
import { SizeGuide } from "@/components/SizeGuide";
import { contact } from "@/lib/site";
const content: Record<string, [string, string, React.ReactNode]> = {
  about: [
    "درباره حبیبی",
    "لباس‌هایی برای برگشتن به آن‌ها، بارها و بارها.",
    <div key="about" className="stack">
      <Image
        className="max-h-[68svh] object-cover" src="/images/studio-compact.webp"
        loading="eager"
        width={1200}
        height={600}
        sizes="(min-width:900px) 840px,92vw"
        alt="بارانی سبز زیر نور عصر"
      />
      <p>
        در حبیبی، نقطهٔ شروع یک استایل می‌تواند آستین تاخوردهٔ پیراهن یا افت یک
        شلوار آزاد باشد. در این مجموعه‌ها، رنگ‌های خاک، سنگ و برگ را کنار هم
        گذاشته‌ایم تا هر تکه را بتوانید به چند شکل بپوشید.
      </p>
      <Link className="text-link" href="/lookbook">
        ترکیب‌های پیشنهادی را ببینید
      </Link>
    </div>,
  ],
  contact: [
    "تماس با ما",
    "راه‌های ارتباطی پوشاک حبیبی",
    <div key="contact" className="stack">
      {contact.email ? (
        <a dir="ltr" href={"mailto:" + contact.email}>
          {contact.email}
        </a>
      ) : (
        <p>ایمیل پشتیبانی هنوز اعلام نشده است.</p>
      )}
      {contact.phone ? (
        <a dir="ltr" href={"tel:" + contact.phone}>
          {contact.phone}
        </a>
      ) : (
        <p>شماره تماس هنوز اعلام نشده است.</p>
      )}
      <h2 id="social">شبکه‌های اجتماعی</h2>
      {!contact.instagram && !contact.telegram && (
        <p>
          نشانی رسمی اینستاگرام و تلگرام حبیبی پس از تأیید برند در اینجا قرار
          می‌گیرد.
        </p>
      )}
      {contact.instagram && <a href={contact.instagram}>اینستاگرام</a>}
      {contact.telegram && <a href={contact.telegram}>تلگرام</a>}
      <Link href="/faq" className="text-link">
        پرسش‌های متداول
      </Link>
    </div>,
  ],
  "size-guide": [
    "راهنمای اندازه",
    "انتخاب سایز لباس",
    <SizeGuide key="sizes" />,
  ],
  shipping: [
    "روش‌های ارسال",
    "هزینه و زمان تحویل",
    <div className="stack" key="ship">
      <p>
        در مرحله تکمیل سفارش می‌توانید ارسال عادی یا سریع را انتخاب کنید. مبلغ
        نمونهٔ هر روش در خلاصه سفارش نمایش داده می‌شود.
      </p>
      <Notice>
        ارسال واقعی فعال نیست. شرکت حمل، محدوده پوشش، هزینه و زمان تحویل منتظر
        تأیید فروشگاه‌اند.
      </Notice>
      <Link className="text-link" href="/track">
        پیگیری سفارش آزمایشی
      </Link>
    </div>,
  ],
  returns: [
    "تعویض و بازگشت",
    "راهنمای بازگشت کالا",
    <div key="return" className="stack">
      <p>
        در نسخه نمایشی کالایی ارسال نمی‌شود. مهلت بازگشت، شرایط پذیرش، شیوه ثبت
        درخواست و بازپرداخت پس از تأیید فروشگاه در این صفحه اعلام می‌شوند.
      </p>
      <Link href="/contact" className="text-link">
        راه‌های ارتباط با پشتیبانی
      </Link>
    </div>,
  ],
  faq: [
    "پرسش‌های متداول",
    "راهنمای خرید از نسخه نمایشی",
    <div key="faq">
<Link className="text-link" href="/track">پیگیری سفارش</Link>
      {[
        [
          "چطور سایزم را پیدا کنم؟",
          "در صفحه هر محصول، راهنمای سایز کنار اندازه‌ها قرار دارد. سایز خط‌خورده در رنگ انتخابی موجود نیست.",
        ],
        [
          "چطور لباس دلخواهم را نگه دارم؟",
          "قلب کنار تصویر محصول را بزنید. علاقه‌مندی‌ها در همین مرورگر می‌مانند.",
        ],
        [
          "آیا پرداخت واقعی است؟",
          "خیر. از مشخصات ساختگی استفاده کنید. هیچ اطلاعات بانکی دریافت نمی‌شود.",
        ],
        [
          "سفارشم را کجا ببینم؟",
          "شمارهٔ رسید را در صفحهٔ پیگیری سفارش همین مرورگر وارد کنید. نیازی به ورود نیست.",
        ],
        [
          "شرایط ارسال و بازگشت چیست؟",
          "شرایط واقعی هنوز اعلام نشده‌اند. گزینه‌های ارسال در سبد، آزمایشی هستند.",
        ],
      ].map(([q, a]) => (
        <Accordion title={q} key={q}>
          {a}
        </Accordion>
      ))}
    </div>,
  ],
  privacy: [
    "حریم خصوصی",
    "پیش‌نویس برای بازبینی فروشگاه",
    <div key="privacy" className="stack">
      <Notice tone="warning">
        این متن تنها رفتار نسخه نمایشی را توضیح می‌دهد.
      </Notice>
      <h2>داده‌های مرورگر</h2>
      <p>
        سبد، علاقه‌مندی‌ها، جست‌وجوهای اخیر و رسیدهای آزمایشی در مرورگر ذخیره
        می‌شوند. کاربران همین مرورگر می‌توانند آن‌ها را ببینند. برای حذف،
        داده‌های این سایت را در مرورگر پاک کنید.
      </p>
      <p>
        مشخصات حساب و نشانی‌ها تا خروج یا بستن زبانه نگه داشته می‌شوند. از
        اطلاعات واقعی استفاده نکنید.
      </p>
      <h2>پیش از انتشار</h2>
      <p>
        مسئول پردازش، اهداف استفاده، مدت نگهداری، دریافت‌کنندگان داده و راه
        درخواست اصلاح یا حذف باید تعیین شوند.
      </p>
    </div>,
  ],
  terms: [
    "شرایط استفاده",
    "پیش‌نویس برای بازبینی فروشگاه",
    <div key="terms" className="stack">
      <Notice tone="warning">این نسخه صرفاً برای آزمایش خرید است.</Notice>
      <p>
        تصویرها، موجودی، قیمت‌ها و سفارش‌ها نمونه‌اند. ثبت سفارش در این نسخه به
        خرید، پرداخت یا ارسال منجر نمی‌شود.
      </p>
      <h2>موارد نیازمند تأیید</h2>
      <p>
        هویت فروشنده، نحوه پرداخت و پذیرش سفارش، تغییر قیمت، لغو، ارسال، بازگشت
        و شیوه رسیدگی به درخواست‌ها باید پیش از فروش واقعی تکمیل شوند.
      </p>
    </div>,
  ],
};
export const generateStaticParams = () =>
  Object.keys(content).map((info) => ({ info }));
type Props = { params: Promise<{ info: string }> };
async function entry({ params }: Props) {
  const { info } = await params;
  if (!Object.hasOwn(content, info)) notFound();
  return { info, data: content[info] };
}
export async function generateMetadata(props: Props) {
  const {
    info,
    data: [title, description],
  } = await entry(props);
  return { title, description, alternates: { canonical: "/" + info } };
}
export default async function Info(props: Props) {
  const {
    data: [title, lead, body],
  } = await entry(props);
  return (
    <div className="wrap page max-w-[840px]">
      <Breadcrumbs title={title} />
      <article className="stack">
        <h1>{title}</h1>
        <p className="text-lg muted mb-5">{lead}</p>
        {body}
      </article>
    </div>
  );
}
