import { useEffect } from "react";

export function useFontLoader(family) {
  useEffect(() => {
    if (!family) return;

    // Replace spaces with '+' for Google Fonts URL
    const fontName = family.replace(/ /g, "+");
    const linkId = `font-${fontName}`;

    // Prevent duplicate links
    if (document.getElementById(linkId)) return;

    const link = document.createElement("link");
    link.id = linkId;
    link.href = `https://fonts.googleapis.com/css2?family=${fontName}&display=swap`;
    link.rel = "stylesheet";

    document.head.appendChild(link);

    // Cleanup when unmounts
    return () => {
      document.head.removeChild(link);
    };
  }, [family]);
}
