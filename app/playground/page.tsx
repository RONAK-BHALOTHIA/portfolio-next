"use client";

import { useState } from "react";
import Modal from "@/components/modal";
import Tabs from "@/components/tabs";
import Disclosure from "@/components/disclosure";

export default function PlaygroundPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <main className="min-h-screen p-8">
      <h1 className="text-4xl font-bold mb-8">
        Accessibility Playground
      </h1>

      {/* Modal */}
      <section className="mb-12">
        <h2 className="text-2xl font-semibold mb-4">Modal Dialog</h2>

        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Open Modal
        </button>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        />
      </section>

      {/* Tabs */}
      <section className="mb-12">
        <Tabs />
      </section>

      {/* Disclosure */}
      <section>
        <Disclosure />
      </section>
    </main>
  );
}