import Link from "next/link";

export function GoldText({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <span className={`text-brand ${className}`}>{children}</span>;
}

export function GoldDivider({ className = "" }: { className?: string }) {
  return <span aria-hidden="true" className={`gold-divider block ${className}`} />;
}

export function PremiumCard({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return <div className={`surface-card rounded-card ${className}`}>{children}</div>;
}

export function PremiumBadge({
  children,
  tone = "light",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "gold";
  className?: string;
}) {
  const toneClass =
    tone === "gold"
      ? "bg-brand-soft text-brand"
      : tone === "dark"
        ? "border border-line bg-canvas text-ink-soft"
        : "border border-line bg-paper text-ink";

  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${toneClass} ${className}`}>
      {children}
    </span>
  );
}

export function GoldButton({
  href,
  children,
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link className={`btn-action ${className}`} href={href}>
      {children}
    </Link>
  );
}

export function PremiumSectionHeader({
  eyebrow,
  title,
  copy,
  align = "left",
  dark = false,
}: {
  eyebrow: string;
  title: string;
  copy?: string;
  align?: "left" | "center";
  dark?: boolean;
}) {
  return (
    <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
      <p className={`${dark ?"text-brand" : "text-brand"} text-xs font-semibold uppercase tracking-[0.22em]`}>
        {eyebrow}
      </p>
      <h2 className={`font-premium mt-4 text-4xl font-semibold leading-tight sm:text-5xl ${dark ?"text-ink" : "text-ink"}`}>
        {title}
      </h2>
      {copy ? (
        <p className={`mt-5 text-base leading-8 ${dark ?"text-ink-soft" : "text-ink-soft"}`}>{copy}</p>
      ) : null}
    </div>
  );
}

export function CoverageCard({
  title,
  copy,
  meta,
}: {
  title: string;
  copy: string;
  meta: string;
}) {
  return (
    <PremiumCard className="group overflow-hidden p-6 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
      <GoldDivider className="-mx-6 -mt-6 mb-6" />
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-brand">{meta}</p>
      <h3 className="font-premium mt-3 text-2xl font-semibold text-ink">{title}</h3>
      <p className="mt-4 text-sm leading-6 text-ink-soft">{copy}</p>
    </PremiumCard>
  );
}

export function StepCard({
  step,
  title,
  copy,
}: {
  step: string;
  title: string;
  copy: string;
}) {
  return (
    <div className="surface-card flex gap-4 rounded-card p-5 transition duration-300 hover:-translate-y-1 hover:border-line-strong">
      <span className="bg-brand-soft flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-brand">
        {step}
      </span>
      <span>
        <span className="block font-semibold text-ink">{title}</span>
        <span className="mt-2 block text-sm leading-6 text-ink-soft">{copy}</span>
      </span>
    </div>
  );
}

export function TrustBar({ items }: { items: string[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => (
        <PremiumBadge key={item} tone="dark">
          {item}
        </PremiumBadge>
      ))}
    </div>
  );
}
