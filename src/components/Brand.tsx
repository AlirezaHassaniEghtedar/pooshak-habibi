export function Brand({ bilingual = false }: { bilingual?: boolean }) {
  return (
    <span className="inline-flex flex-col items-center" translate="no">
      <svg
        width="160"
        height="32"
        viewBox="0 0 185 34"
        fill="currentColor"
        role="img"
        aria-label="HABIBI"
      >
        <path d="M0 1H14V2H10V16H26V2H22V1H36V2H32V32H36V33H22V32H26V17.5H10V32H14V33H0V32H4V2H0Z" />
        <path
          fillRule="evenodd"
          d="M40 33V32H43L56 0H57.5L71 32H74V33H60V32H64L60 22H48.7L44.8 32H49V33ZM49.3 20.5H59.4L54.3 7.8Z"
        />
        {[79, 135].map((x) => (
          <g key={x} transform={"translate(" + x + " 0)"}>
            <path
              fillRule="evenodd"
              d="M0 1H15Q27 1 27 8.5Q27 14.7 18 16Q29 16.6 29 24Q29 33 15 33H0V32H4V2H0ZM10 2.2V15.5H13Q21 15.5 21 8.5Q21 2.2 14 2.2ZM10 16.7V31.8H14Q22.5 31.8 22.5 24Q22.5 16.7 13 16.7Z"
            />
            <path d="M35 1H49V2H45V32H49V33H35V32H39V2H35Z" />
          </g>
        ))}
      </svg>
      {bilingual && <span className="display text-2xl">حبیبی</span>}
    </span>
  );
}
