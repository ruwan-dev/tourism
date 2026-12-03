"use client";

import { useEffect } from "react";

export default function ScrollSnapHandler() {
  useEffect(() => {
    // Enable snap scroll on html
    document.documentElement.classList.add("snap-page");

    let isWheeling = false;
    let wheelTimeout: NodeJS.Timeout;

    const onWheel = (e: WheelEvent) => {
      // If user is at or very close to top (Hero section) and scrolls down
      if (window.scrollY < 40 && e.deltaY > 15) {
        if (!isWheeling) {
          isWheeling = true;
          const secondPage = document.getElementById("multiday");
          if (secondPage) {
            e.preventDefault();
            secondPage.scrollIntoView({ behavior: "smooth" });
          }
          clearTimeout(wheelTimeout);
          wheelTimeout = setTimeout(() => {
            isWheeling = false;
          }, 900);
        }
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });

    return () => {
      document.documentElement.classList.remove("snap-page");
      window.removeEventListener("wheel", onWheel);
      clearTimeout(wheelTimeout);
    };
  }, []);

  return null;
}
