
"use client";

import dynamic from "next/dynamic";

const HandbagScene = dynamic(
  () => import("@/components/three/HandbagScene"),
  {
    ssr: false,
    loading: () => (
      <div className="scene-loading">
        Entering the universe...
      </div>
    ),
  }
);

export default function HandbagExperience() {
  return (
    <div className="handbag-experience">
      <HandbagScene />
    </div>
  );
}
