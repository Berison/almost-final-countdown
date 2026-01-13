import type { ComponentPropsWithoutRef } from "react";

type SectionProps = ComponentPropsWithoutRef<"section"> & { isList?: boolean };

export default function Section({
  isList = false,
  children,
  ...props
}: SectionProps) {
  return (
    <section className={isList ? "section-list" : "section"} {...props}>
      {children}
    </section>
  );
}
