"use client";

import { useEffect } from "react";
import { initGoaffpro } from "@/lib/goaffpro";

export default function GoaffproTracker() {
  useEffect(() => {
    // Initialize Goaffpro tracking on client side
    initGoaffpro();
  }, []);

  return null; // This component doesn't render anything
}