function FlagIcon({ code, className = "h-3.5 w-5" }) {
  if (code === "AZE") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[3px] ring-1 ring-black/10 dark:ring-white/15`}
        aria-hidden="true"
      >
        <rect width="24" height="5.33" y="0" fill="#00B5E2" />
        <rect width="24" height="5.34" y="5.33" fill="#EF3340" />
        <rect width="24" height="5.33" y="10.67" fill="#509E2F" />
        <circle cx="11.3" cy="8" r="2.1" fill="#FFFFFF" />
        <circle cx="11.9" cy="8" r="1.65" fill="#EF3340" />
        <circle cx="13.7" cy="8" r="0.8" fill="#FFFFFF" />
      </svg>
    );
  }

  if (code === "ENG") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[3px] ring-1 ring-black/10 dark:ring-white/15`}
        aria-hidden="true"
      >
        <rect width="24" height="16" fill="#012169" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#FFFFFF" strokeWidth="3.2" />
        <path d="M0 0L24 16M24 0L0 16" stroke="#C8102E" strokeWidth="1.4" />
        <path d="M12 0V16M0 8H24" stroke="#FFFFFF" strokeWidth="4.8" />
        <path d="M12 0V16M0 8H24" stroke="#C8102E" strokeWidth="2.8" />
      </svg>
    );
  }

  if (code === "РУС") {
    return (
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 16"
        className={`${className} shrink-0 rounded-[3px] ring-1 ring-black/10 dark:ring-white/15`}
        aria-hidden="true"
      >
        <rect width="24" height="5.33" y="0" fill="#FFFFFF" />
        <rect width="24" height="5.34" y="5.33" fill="#0039A6" />
        <rect width="24" height="5.33" y="10.67" fill="#D52B1E" />
      </svg>
    );
  }

  return null;
}

export default FlagIcon;
