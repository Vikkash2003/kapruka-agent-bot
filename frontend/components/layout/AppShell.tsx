"use client";

// components/layout/AppShell.tsx
import { useEffect, useState } from "react";
import HeaderBar from "./HeaderBar";
import ChatTimeline from "@/components/chat/ChatTimeline";
import InputBar from "./InputBar";
import CartSidebar from "./CartSidebar";

const DESKTOP_BREAKPOINT = 1024;

export default function AppShell() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => {
      setIsMobile(window.innerWidth < DESKTOP_BREAKPOINT);
    };
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  return (
    <div
      style={{
        height: "100dvh",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        position: "relative",
      }}
    >
      {/* Fixed header */}
      <HeaderBar />

      {/* Chat + sidebar layout */}
      <div
        style={{
          flex: 1,
          display: "flex",
          overflow: "hidden",
          position: "relative",
        }}
      >
        {/* Chat timeline — takes all available width, with desktop right padding for sidebar */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            overflow: "hidden",
            paddingRight: isMobile ? "0" : "320px",
          }}
        >
          <ChatTimeline />
        </div>

        {/* Desktop cart sidebar (always rendered on desktop) */}
        {!isMobile && <CartSidebar isMobile={false} />}
      </div>

      {/* Fixed input bar */}
      <InputBar />

      {/* Mobile cart sidebar (drawer) */}
      {isMobile && <CartSidebar isMobile={true} />}
    </div>
  );
}
