import { Link, useNavigate } from 'react-router-dom';
import { User } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

export default function Header() {
  const navigate = useNavigate();
  const { isLoggedIn, openModal } = useAuth();

  return (
    <header className="sticky top-0 z-[65] w-full bg-white/80 backdrop-blur-lg border-b border-black/[0.04]">
      <div className="max-w-[1440px] mx-auto flex items-center justify-between h-20 px-4 md:px-8">
        <Link to="/"><img src="/hamalogo.png" className="h-10" alt="얼마지 로고" /></Link>
        <nav className="flex items-center gap-2 md:gap-4">
          {isLoggedIn ? (
            <button onClick={() => navigate('/mypage')} className="flex items-center gap-2 px-5 py-2.5 font-bold text-gray-700 bg-gray-100 rounded-xl hover:bg-gray-200 transition-all">
              <User className="w-5 h-5" /> 마이페이지
            </button>
          ) : (
            <>
              <button onClick={() => openModal('signup')} className="px-4 md:px-5 py-2.5 font-bold text-gray-700 hover:text-black">회원가입</button>
              <button onClick={() => openModal('login')} className="px-4 md:px-5 py-2.5 font-bold text-white bg-black rounded-xl hover:bg-gray-800 transition-all">로그인</button>
            </>
          )}
        </nav>
      </div>
    </header>
  );
}
