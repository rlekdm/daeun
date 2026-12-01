import { Search } from 'lucide-react';
import Modal, { inputClass, primaryButtonClass } from '../Modal';
import { useAuth } from '../../contexts/AuthContext';

export default function FindPasswordModal() {
  const { openModal, closeModal } = useAuth();

  return (
    <Modal onClose={closeModal} onBack={() => openModal('login')}>
      <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center mb-6">
        <Search className="w-6 h-6 text-black" />
      </div>
      <h2 className="text-2xl font-bold mb-3 text-center">비밀번호 찾기</h2>
      <p className="text-sm text-gray-500 text-center mb-8 leading-relaxed">
        가입하신 이메일 주소를 입력하시면<br />비밀번호 재설정 링크를 보내드립니다.
      </p>
      {/* TODO: 비밀번호 재설정 API 연결 */}
      <form className="w-full space-y-4" onSubmit={(e) => e.preventDefault()}>
        <input type="email" placeholder="이메일 주소 입력" className={inputClass} />
        <button className={`${primaryButtonClass} mt-4`}>재설정 링크 보내기</button>
      </form>
    </Modal>
  );
}
