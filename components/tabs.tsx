"use client";

import { useState } from "react";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState(0);

  const tabs = [
    {
      title: "Home",
      content: "Welcome to the Home tab.",
    },
    {
      title: "About",
      content: "This is the About tab.",
    },
    {
      title: "Contact",
      content: "This is the Contact tab.",
    },
  ];

  function handleKeyDown(
    event: React.KeyboardEvent<HTMLButtonElement>,
    index: number
  ) {
    if (event.key === "ArrowRight") {
      setActiveTab((index + 1) % tabs.length);
    }

    if (event.key === "ArrowLeft") {
      setActiveTab((index - 1 + tabs.length) % tabs.length);
    }
  }

  return (
    <div className="mt-8">
      <div role="tablist" className="flex gap-2">
        {tabs.map((tab, index) => (
          <button
            key={tab.title}
            role="tab"
            aria-selected={activeTab === index}
            aria-controls={`panel-${index}`}
            id={`tab-${index}`}
            tabIndex={activeTab === index ? 0 : -1}
            onClick={() => setActiveTab(index)}
            onKeyDown={(e) => handleKeyDown(e, index)}
            className={`px-4 py-2 rounded ${
              activeTab === index
                ? "bg-blue-600 text-white"
                : "bg-gray-200"
            }`}
          >
            {tab.title}
          </button>
        ))}
      </div>

      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="mt-4 border p-4 rounded"
      >
        {tabs[activeTab].content}
      </div>
    </div>
  );
}