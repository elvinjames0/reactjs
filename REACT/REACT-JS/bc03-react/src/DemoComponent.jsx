import React, { useState, useEffect, useRef } from "react";
const stories = [
  { id: "create", label: "Create Story" },
  { id: "create", label: "Create Story" },
];
export default function DemoComponent() {
  const DemoComp = React.lazy(() => import("./"));

  const [isHover, setIsHover] = useState(false);

  const items = stories.slice(); // Clone the array
  items.push({ id: "create", label: "Create Story" });
  return (
    <ul
      onPointerEnter={() => setIsHover(true)}
      onPointerLeave={() => setIsHover(false)}
      style={{
        backgroundColor: isHover ? "#ddd" : "#fff",
      }}
    >
      {items.map((story) => (
        <li key={story.id}>{story.label}</li>
      ))}
    </ul>
  );
}
