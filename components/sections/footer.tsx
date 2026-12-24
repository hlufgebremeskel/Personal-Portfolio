interface FooterProps {
  note: string;
  name: string;
}

export function Footer({ note, name }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="flex flex-col gap-1.5 border-t border-reed pt-8 font-sans text-[0.9375rem] leading-relaxed text-mist">
      <p>{note}</p>
      <p>
        Copyright {year} {name}.
      </p>
    </footer>
  );
}
