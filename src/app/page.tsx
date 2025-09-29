// app/page.js
"use client"; // 👈 Tambahkan ini di baris paling atas

import Head from 'next/head';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-lg p-8 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
          Selamat Datang di Next.js!
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Dibuat dengan Next.js dan Tailwind CSS.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-4">
          <button
            onClick={() => alert('Halo dari Next.js!')}
            className="px-6 py-3 bg-indigo-600 text-white font-medium rounded-lg hover:bg-indigo-700 transition"
          >
            Klik Saya
          </button>
        </div>
      </div>
    </div>
  );
}