export default function Footer() {
  return (
    <footer className="w-full bg-white border-t border-black/[0.04] py-12 mt-auto">
      <div className="max-w-[1440px] mx-auto px-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 text-center">
        <div>© 2026 Eolmaji. All rights reserved.</div>
        <nav className="flex gap-6 mt-4 md:mt-0">
          <a href="#" className="hover:text-gray-900">이용약관</a>
          <a href="#" className="hover:text-gray-900">개인정보처리방침</a>
          <a href="#" className="hover:text-gray-900">고객센터</a>
        </nav>
      </div>
    </footer>
  );
}
