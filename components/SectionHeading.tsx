import type { ReactNode } from "react";

export default function SectionHeading({
  index,
  eyebrow,
  children,
  aside,
}: {
  index: string;
  eyebrow: string;
  children: ReactNode;
  aside?: ReactNode;
}) {
  return (
    <div className="section-heading">
      <div className="section-heading-top">
        <span className="section-index mono">
          <i />
          {index}
        </span>
        <span className="section-eyebrow mono">{eyebrow}</span>
        {aside ? <div className="section-aside mono">{aside}</div> : null}
      </div>
      <h2 className="section-title">{children}</h2>
    </div>
  );
}
