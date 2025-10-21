"use client";

import * as React from "react";

export default function Footer() {
  const [currentYear, setCurrentYear] = React.useState(new Date().getFullYear());

  React.useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="w-full border-t border-black bg-background/80 py-6 backdrop-blur-sm">
      <div className="container mx-auto max-w-7xl px-4 text-center text-muted-foreground">
        <p>&copy; {currentYear} Aman Tamboli. All Rights Reserved.</p>
      </div>
    </footer>
  );
}
