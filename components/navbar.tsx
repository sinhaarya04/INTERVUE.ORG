"use client"

import { useState } from "react"
import Link from "next/link"
import { ComingSoonModal } from "./coming-soon-modal"

export function Navbar() {
  const [showComingSoonModal, setShowComingSoonModal] = useState(false)
  const [modalType, setModalType] = useState<"demo" | "pricing">("demo")

  const handleComingSoonClick = (type: "demo" | "pricing") => {
    setModalType(type)
    setShowComingSoonModal(true)
  }

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-slate-700">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-white">
              Intervue.org
            </Link>

            <div className="flex items-center space-x-8">
              <button
                onClick={() => handleComingSoonClick("demo")}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Demo
              </button>
              <button
                onClick={() => handleComingSoonClick("pricing")}
                className="text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                Pricing
              </button>
            </div>
          </div>
        </div>
      </nav>

      <ComingSoonModal isOpen={showComingSoonModal} onClose={() => setShowComingSoonModal(false)} type={modalType} />
    </>
  )
}
