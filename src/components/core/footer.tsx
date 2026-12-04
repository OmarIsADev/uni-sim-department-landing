function Footer() {
  return (
    <footer className="border-t border-border bg-muted/20">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 py-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="flex flex-col gap-1">
          <p className="text-sm font-medium text-foreground">
            Alexandria National University — Faculty of Computers &amp; Data
            Science
          </p>
          <p className="text-xs text-muted-foreground">
            Software Industry &amp; Multimedia (SIM) Department • Abis Campus,
            Alexandria, Egypt
          </p>
        </div>

        <div className="flex items-center gap-6 font-mono text-xs text-muted-foreground">
          <a
            href="https://anu.edu.eg/en/programs/11"
            target="_blank"
            rel="noreferrer"
            className="underline underline-offset-4 hover:text-foreground transition-colors"
          >
            anu.edu.eg/en/programs/11
          </a>
          <p>
            Built by{" "}
            <a
              href="https://omarisadev.me"
              target="_blank"
              rel="noreferrer"
              className="underline underline-offset-4 hover:text-foreground transition-colors"
            >
              Omar
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
