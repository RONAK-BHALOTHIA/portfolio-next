"use client";

import { useState } from "react";

export default function Disclosure() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="mt-8 max-w-xl">
      <h2 className="text-2xl font-bold mb-4">Disclosure (Accordion)</h2>

      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-expanded={isOpen}
        aria-controls="disclosure-panel"
        id="disclosure-button"
        className="w-full bg-blue-600 text-white px-4 py-3 rounded text-left"
      >
        {isOpen ? "Hide Details ▲" : "Show Details ▼"}
      </button>

      {isOpen && (
        <div
          id="disclosure-panel"
          role="region"
          aria-labelledby="disclosure-button"
          className="border p-4 rounded-b bg-gray-100"
        >
          <p>
            This is an accessible disclosure component built with React,
            TypeScript, and ARIA attributes.
          </p>

          <p className="mt-2">
            Click the button again to collapse this section.
          </p>
        </div>
      )}
    </div>
  );
}