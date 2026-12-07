export default function Footer() {
  return (
    <footer className="bg-[#1c1c1c] px-6 pb-10 text-white lg:px-8">
      <div className="mx-auto max-w-7xl border-t border-white/10 pt-8">
        <div className="flex flex-col justify-between gap-5 text-sm text-white/50 sm:flex-row">
          <p>
            © {new Date().getFullYear()} MHK. All rights reserved.
          </p>

          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-white"
            >
              Instagram
            </a>

            <a
              href="#"
              className="hover:text-white"
            >
              WhatsApp
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}