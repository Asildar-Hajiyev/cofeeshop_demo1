import { useTranslation } from "../../i18n/useTranslation";

function FooterHours() {
  const { t } = useTranslation();

  return (
    <div>
      <h3 className="text-sm font-bold tracking-wide text-[#2c1810] uppercase dark:text-[#f5ebe0]">
        {t.footer.hoursTitle}
      </h3>
      <ul className="mt-4 flex flex-col gap-2.5 text-sm">
        {t.footer.hours.map((item) => (
          <li
            key={item.day}
            className="flex flex-col gap-0.5 text-[#5c4030] dark:text-[#c7b3a1]"
          >
            <span className="font-medium text-[#2c1810] dark:text-[#e6d5c3]">
              {item.day}
            </span>
            <span>{item.time}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default FooterHours;
