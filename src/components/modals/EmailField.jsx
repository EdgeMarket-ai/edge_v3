import { useState } from "react";
import { CONNECT_EMAIL_MODAL_COPY as COPY } from "@/constants/connect";

const FIELD =
  "flex h-11 items-center rounded-full border border-divider/50 bg-page/60 text-sm text-primary transition focus-within:border-blue md:h-12 md:text-lg";

/** One pill input: an icon, a divider, the field and (for passwords) Show / Hide. */
export default function EmailField({ icon, type = "text", reveal = false, inputClassName = "", ...inputProps }) {
  const [shown, setShown] = useState(false);
  return (
    <label className={FIELD}>
      <span aria-hidden="true" className="flex w-11 shrink-0 justify-center md:w-14">
        {icon}
      </span>
      <span aria-hidden="true" className="h-6 w-px shrink-0 bg-divider/40" />
      <input
        type={reveal && shown ? "text" : type}
        className={`h-full min-w-0 flex-1 bg-transparent px-3 outline-none placeholder:text-body/60 md:px-4 ${inputClassName}`}
        {...inputProps}
      />
      {reveal ? (
        // Text stand-in until the design's eye icon is provided
        <button
          type="button"
          onClick={() => setShown((value) => !value)}
          aria-label={shown ? COPY.hidePassword : COPY.showPassword}
          aria-pressed={shown}
          className="mr-1.5 shrink-0 cursor-pointer rounded-full px-3 text-xs font-semibold text-body/80 transition hover:text-primary md:text-sm"
        >
          {shown ? COPY.hideLabel : COPY.showLabel}
        </button>
      ) : null}
    </label>
  );
}
