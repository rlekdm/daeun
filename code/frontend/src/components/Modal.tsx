import type { ReactNode } from 'react';
import { ArrowLeft, X } from 'lucide-react';

type ModalProps = {
  onClose: () => void;
  onBack?: () => void;
  children: ReactNode;
};

// 로그인/회원가입/비밀번호 찾기 모달이 공통으로 쓰는 껍데기
export default function Modal({ onClose, onBack, children }: ModalProps) {
  return (
    <>
      <div className="fixed inset-0 z-[100] bg-black/40 backdrop-blur-md transition-all" onClick={onClose} />
      <div className="fixed inset-0 z-[110] flex items-center justify-center p-4 pointer-events-none">
        <div className="relative w-full max-w-md bg-white rounded-[32px] shadow-2xl p-10 flex flex-col items-center animate-in fade-in zoom-in duration-300 pointer-events-auto">
          {onBack && (
            <button onClick={onBack} aria-label="뒤로" className="absolute top-6 left-6 p-2 hover:bg-gray-100 rounded-full">
              <ArrowLeft className="w-5 h-5 text-gray-400" />
            </button>
          )}
          <button onClick={onClose} aria-label="닫기" className="absolute top-6 right-6 p-2 hover:bg-gray-100 rounded-full">
            <X className="w-6 h-6 text-gray-400" />
          </button>
          {children}
        </div>
      </div>
    </>
  );
}

export const inputClass =
  'w-full px-5 py-4 bg-gray-50 border border-gray-100 rounded-2xl focus:ring-2 focus:ring-black outline-none transition-all';
export const primaryButtonClass =
  'w-full bg-black text-white py-4 rounded-2xl font-bold hover:bg-gray-800 transition-all';
