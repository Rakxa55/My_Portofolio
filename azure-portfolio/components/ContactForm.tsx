"use client";

export default function ContactForm() {
  return (
    <form className="space-y-6">
      <div>
        <label
          htmlFor="name"
          className="block text-sm font-medium text-muted mb-2"
        >
          Nama
        </label>
        <input
          id="name"
          type="text"
          required
          className="w-full px-4 py-3 rounded-lg border border-border bg-surface/50 text-white focus:border-primary focus:outline-none transition-colors"
          placeholder="Masukkan nama Anda"
        />
      </div>

      <div>
        <label
          htmlFor="email"
          className="block text-sm font-medium text-muted mb-2"
        >
          Email
        </label>
        <input
          id="email"
          type="email"
          required
          className="w-full px-4 py-3 rounded-lg border border-border bg-surface/50 text-white focus:border-primary focus:outline-none transition-colors"
          placeholder="Masukkan email Anda"
        />
      </div>

      <div>
        <label
          htmlFor="message"
          className="block text-sm font-medium text-muted mb-2"
        >
          Pesan
        </label>
        <textarea
          id="message"
          rows={5}
          required
          className="w-full px-4 py-3 rounded-lg border border-border bg-surface/50 text-white focus:border-primary focus:outline-none transition-colors"
          placeholder="Tulis pesan Anda di sini..."
        />
      </div>

      <button
        type="submit"
        className="btn btn-primary w-full"
      >
        Kirim Pesan
      </button>
    </form>
  );
}
