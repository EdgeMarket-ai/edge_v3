import { ChevronIcon } from "@/components/icons";

// First three pages, a gap, then the last page (all pages when there are 3 or fewer)
function pageItems(totalPages) {
  if (totalPages <= 3) return Array.from({ length: totalPages }, (_, i) => i + 1);
  return [1, 2, 3, "gap", totalPages];
}

/**
 * Pager: previous, page numbers (‹ 1 2 3 … N ›), next. `activeClassName` styles
 * the current page's ring; `labels` = { nav, previous, next } for screen readers.
 */
export default function Pagination({
  page,
  totalPages,
  onPageChange,
  labels,
  activeClassName = "border-2 border-yellow",
  className = "",
}) {
  const arrowClass =
    "grid size-8 cursor-pointer place-items-center rounded-full transition hover:bg-control/60 disabled:cursor-default disabled:opacity-40";

  return (
    <nav aria-label={labels.nav} className={`flex items-center justify-center gap-1 text-primary ${className}`}>
      <button
        type="button"
        aria-label={labels.previous}
        disabled={page === 1}
        onClick={() => onPageChange(page - 1)}
        className={arrowClass}
      >
        <ChevronIcon direction="left" size={12} />
      </button>
      {pageItems(totalPages).map((item) =>
        item === "gap" ? (
          <span key={item} aria-hidden="true" className="px-1">
            …
          </span>
        ) : (
          <button
            key={item}
            type="button"
            aria-current={item === page ? "page" : undefined}
            onClick={() => onPageChange(item)}
            className={`grid size-8 cursor-pointer place-items-center rounded-full font-semibold transition ${
              item === page ? activeClassName : "hover:bg-control/60"
            }`}
          >
            {item}
          </button>
        ),
      )}
      <button
        type="button"
        aria-label={labels.next}
        disabled={page === totalPages}
        onClick={() => onPageChange(page + 1)}
        className={arrowClass}
      >
        <ChevronIcon direction="right" size={12} />
      </button>
    </nav>
  );
}
