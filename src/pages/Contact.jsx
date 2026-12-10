import { useState } from "react";
import { useTranslation } from "../i18n/useTranslation";

function Contact() {
  const { t } = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

  const contactCards = [
    { label: t.footer.addressLabel, value: t.footer.addressValue },
    {
      label: t.footer.phoneLabel,
      value: "+994 50 000 00 00",
      href: "tel:+994500000000",
    },
    {
      label: t.footer.emailLabel,
      value: "info@coffeehouse.az",
      href: "mailto:info@coffeehouse.az",
    },
    { label: t.footer.hoursTitle, value: t.contact.hoursValue },
  ];

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formData.name.trim() || !formData.message.trim()) return;
    setIsSent(true);
    setFormData({ name: "", contact: "", message: "" });
  };

  return (
    <section className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-12 lg:px-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold tracking-tight text-[#2c1810] sm:text-3xl dark:text-[#f5ebe0]">
          {t.contact.title}
        </h1>
        <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
          {t.contact.subtitle}
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {contactCards.map((item) => (
          <div
            key={item.label}
            className="rounded-md border border-[#dfd1c0] bg-[#fffdf9] p-5 dark:border-[#332219] dark:bg-[#1b120d]"
          >
            <span className="text-xs font-semibold text-[#9a582d] uppercase dark:text-[#d4a373]">
              {item.label}
            </span>
            {item.href ? (
              <a
                href={item.href}
                className="mt-2 block text-sm font-semibold text-[#2c1810] transition hover:text-[#9a582d] sm:text-base dark:text-[#f5ebe0] dark:hover:text-[#d4a373]"
              >
                {item.value}
              </a>
            ) : (
              <p className="mt-2 text-sm font-semibold text-[#2c1810] sm:text-base dark:text-[#f5ebe0]">
                {item.value}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Form + Location Block */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="rounded-md border border-[#d6c6b2] bg-[#eae0d2] p-5 sm:p-7 dark:border-[#332219] dark:bg-[#1b120d]"
        >
          <h2 className="text-lg font-bold text-[#2c1810] sm:text-xl dark:text-[#f5ebe0]">
            {t.contact.formTitle}
          </h2>
          <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
            {t.contact.formSubtitle}
          </p>

          {isSent && (
            <div className="mt-4 rounded-md border border-[#9a582d]/40 bg-[#fffdf9] px-4 py-3 text-sm font-medium text-[#2c1810] dark:border-[#d4a373]/40 dark:bg-[#261a13] dark:text-[#f5ebe0]">
              {t.contact.sentMessage}
            </div>
          )}

          <div className="mt-5 flex flex-col gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                {t.contact.nameLabel}
              </label>
              <input
                id="contact-name"
                type="text"
                required
                value={formData.name}
                onChange={(e) => {
                  setIsSent(false);
                  setFormData((prev) => ({ ...prev, name: e.target.value }));
                }}
                placeholder={t.contact.namePlaceholder}
                className="h-10.5 w-full rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-info"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                {t.contact.contactLabel}
              </label>
              <input
                id="contact-info"
                type="text"
                required
                value={formData.contact}
                onChange={(e) => {
                  setIsSent(false);
                  setFormData((prev) => ({ ...prev, contact: e.target.value }));
                }}
                placeholder={t.contact.contactPlaceholder}
                className="h-10.5 w-full rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                {t.contact.messageLabel}
              </label>
              <textarea
                id="contact-message"
                rows={4}
                required
                value={formData.message}
                onChange={(e) => {
                  setIsSent(false);
                  setFormData((prev) => ({ ...prev, message: e.target.value }));
                }}
                placeholder={t.contact.messagePlaceholder}
                className="w-full resize-none rounded-md border border-[#d6c6b2] bg-[#fffdf9] p-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <button
              type="submit"
              className="mt-1 cursor-pointer rounded-md bg-[#2c1810] px-6 py-2.5 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
            >
              {t.contact.submitBtn}
            </button>
          </div>
        </form>

        {/* Location Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-md border border-[#dfd1c0] bg-[#fffdf9] dark:border-[#332219] dark:bg-[#1b120d]">
          <div className="h-56 w-full bg-[#eae0d2] sm:h-64 dark:bg-[#261a13]">
            <img
              src="/images/latte.jpg"
              alt="Coffee House"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
            <div>
              <span className="inline-block rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-2.5 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
                {t.contact.branchBadge}
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#2c1810] sm:text-xl dark:text-[#f5ebe0]">
                {t.footer.addressValue}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
                {t.contact.branchText}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#efe5d8] pt-4 text-xs font-semibold dark:border-[#2e1e15]">
              {t.contact.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-3 py-1.5 text-[#6f4e37] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#c7b3a1]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
