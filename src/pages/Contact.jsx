import { useState } from "react";

const CONTACT_CARDS = [
  { label: "Ünvan", value: "Bakı ş., Nizami küç. 45" },
  { label: "Telefon", value: "+994 50 000 00 00", href: "tel:+994500000000" },
  {
    label: "E-poçt",
    value: "info@coffeehouse.az",
    href: "mailto:info@coffeehouse.az",
  },
  { label: "İş saatları", value: "Hər gün 08:00 – 23:00" },
];

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    contact: "",
    message: "",
  });
  const [isSent, setIsSent] = useState(false);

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
          Əlaqə
        </h1>
        <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
          Sual, təklif və ya əməkdaşlıq üçün bizimlə əlaqə saxlayın
        </p>
      </div>

      {/* Info Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {CONTACT_CARDS.map((item) => (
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
            Bizə yazın
          </h2>
          <p className="mt-1 text-xs text-[#6f4e37] sm:text-sm dark:text-[#c7b3a1]">
            Mesajınızı göndərin, ən qısa zamanda cavablandıraq.
          </p>

          {isSent && (
            <div className="mt-4 rounded-md border border-[#9a582d]/40 bg-[#fffdf9] px-4 py-3 text-sm font-medium text-[#2c1810] dark:border-[#d4a373]/40 dark:bg-[#261a13] dark:text-[#f5ebe0]">
              Mesajınız qəbul olundu. Təşəkkür edirik!
            </div>
          )}

          <div className="mt-5 flex flex-col gap-4">
            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                Adınız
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
                placeholder="Adınızı daxil edin"
                className="h-10.5 w-full rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-info"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                Telefon və ya E-poçt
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
                placeholder="+994 50 ... və ya email"
                className="h-10.5 w-full rounded-md border border-[#d6c6b2] bg-[#fffdf9] px-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[#2c1810] dark:text-[#e6d5c3]"
              >
                Mesajınız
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
                placeholder="Mesajınızı yazın..."
                className="w-full resize-none rounded-md border border-[#d6c6b2] bg-[#fffdf9] p-3.5 text-sm text-[#2c1810] placeholder-[#9c7e65] focus:border-[#9a582d] focus:outline-none dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#f5ebe0] dark:placeholder-[#8d7460] dark:focus:border-[#d4a373]"
              />
            </div>

            <button
              type="submit"
              className="mt-1 cursor-pointer rounded-md bg-[#2c1810] px-6 py-2.5 text-sm font-semibold text-[#fffdf9] transition hover:bg-[#46291d] dark:bg-[#d4a373] dark:text-[#1a100a] dark:hover:bg-[#e3b78b]"
            >
              Göndər
            </button>
          </div>
        </form>

        {/* Location Card */}
        <div className="flex flex-col justify-between overflow-hidden rounded-md border border-[#dfd1c0] bg-[#fffdf9] dark:border-[#332219] dark:bg-[#1b120d]">
          <div className="h-56 w-full bg-[#eae0d2] sm:h-64 dark:bg-[#261a13]">
            <img
              src="/images/latte.jpg"
              alt="Coffee House Məkan"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-1 flex-col justify-between p-5 sm:p-7">
            <div>
              <span className="inline-block rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-2.5 py-1 text-xs font-semibold text-[#9a582d] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#d4a373]">
                Mərkəzi filial
              </span>
              <h2 className="mt-3 text-lg font-bold text-[#2c1810] sm:text-xl dark:text-[#f5ebe0]">
                Bakı ş., Nizami küç. 45
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#5c4030] dark:text-[#c7b3a1]">
                Sahil metro stansiyasından piyada 3 dəqiqəlik məsafədə yerləşir.
                Hər gün səhər 08:00-dan gecə 23:00-dək xidmətinizdəyik.
              </p>
            </div>

            <div className="mt-5 flex flex-wrap gap-2.5 border-t border-[#efe5d8] pt-4 text-xs font-semibold dark:border-[#2e1e15]">
              <span className="rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-3 py-1.5 text-[#6f4e37] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#c7b3a1]">
                Sürətli Wi-Fi
              </span>
              <span className="rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-3 py-1.5 text-[#6f4e37] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#c7b3a1]">
                İş masaları
              </span>
              <span className="rounded-sm border border-[#dfd1c0] bg-[#f4ede4] px-3 py-1.5 text-[#6f4e37] dark:border-[#3d291e] dark:bg-[#261a13] dark:text-[#c7b3a1]">
                Takeaway
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
