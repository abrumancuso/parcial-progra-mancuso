"use client";
import { useState } from "react";
import Link from "next/link";

export default function AboutPage() {
  const [showImage, setShowImage] = useState(false);

  const hobbies = [
    { name: "Música", level: 80 },
    { name: "Danza", level: 100 },
    { name: "Salir a bailar", level: 200 },
    { name: "Diseño", level: 100 },
  ];

  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-900 to-black text-white">
      <div className="max-w-5xl mx-auto px-6 py-12">
        <div className="rounded-2xl border border-white/10 bg-white/5 backdrop-blur shadow-2xl overflow-hidden">
          <div className="p-8 md:p-10">
            <header className="mb-8">
              <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
                Sobre mí
              </h1>
              <p className="mt-3 text-slate-300 leading-relaxed">
                Soy <span className="font-semibold">Abru Mancuso</span>, tengo 21 años y estudio Tecnología Multimedial. 
                Amo los perros, el sushi y la hamburguesa.
              </p>
            </header>

            <section className="grid md:grid-cols-2 gap-10 items-center">
              <div>
                {!showImage ? (
                  <button
                    onClick={() => setShowImage(true)}
                    className="inline-flex items-center justify-center rounded-xl bg-blue-500/90 hover:bg-blue-500 px-5 py-3 font-medium transition focus:outline-none focus:ring-2 focus:ring-blue-400"
                  >
                    Ver imagen
                  </button>
                ) : (
                  <img
                    src="/IMG_8189.jpeg"
                    alt="Foto de Abru Mancuso"
                    className="w-full max-w-sm aspect-square object-cover rounded-2xl ring-1 ring-white/15 shadow-lg"
                  />
                )}

                <div className="mt-6">
                  <Link
                    href="https://www.instagram.com/abru.mancuso/"
                    target="_blank"
                    className="inline-flex items-center gap-2 text-blue-300 hover:text-blue-200 font-medium"
                  >
                    <span className="underline-offset-4 hover:underline">
                      Mi Instagram
                    </span>
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="h-4 w-4"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                    >
                      <path d="M14 3h7v7h-2V6.41l-9.29 9.3-1.42-1.42 9.3-9.29H14V3z" />
                      <path d="M5 5h5V3H3v7h2V5z" />
                    </svg>
                  </Link>
                </div>
              </div>

              <div>
                <h2 className="text-2xl md:text-3xl font-bold mb-4">Mis hobbies</h2>
                <ul className="space-y-3">
                  {hobbies.map((h, i) => (
                    <li
                      key={i}
                      className="flex justify-between items-center bg-white/5 px-4 py-2 rounded-lg border border-white/10 hover:bg-white/10 transition"
                    >
                      <span>{h.name}</span>
                      <span className="text-blue-400 font-semibold">
                        {h.level}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </section>
          </div>

          <div className="px-8 md:px-10 py-5 bg-white/5 border-t border-white/10">
          </div>
        </div>
      </div>
    </main>
  );
}

