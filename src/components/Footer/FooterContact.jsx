import { useTranslation } from "../../i18n/useTranslation";

function FooterContact() {
  const { t } = useTranslation();

  const items = [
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
  ];

  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide text-[#2c1810] uppercase dark:text-[#f5ebe0]">
        {t.footer.contactTitle}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5 text-sm">
        {items.map((item) => (
          <li key={item.label} className="flex flex-col gap-0.5">
            <span className="text-xs font-medium text-[#9a582d] dark:text-[#d4a373]">
              {item.label}
            </span>
            {item.href ? (
              <a
                href={item.href}
                className="text-[#5c4030] transition-colors hover:text-[#9a582d] dark:text-[#c7b3a1] dark:hover:text-[#d4a373]"
              >
                {item.value}
              </a>
            ) : (
              <span className="text-[#5c4030] dark:text-[#c7b3a1]">
                {item.value}
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterContact;
