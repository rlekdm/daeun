import Modal, { inputClass, primaryButtonClass } from '../Modal';
import { useAuth } from '../../contexts/AuthContext';

export default function SignUpModal() {
  const { openModal, closeModal } = useAuth();

  return (
    <Modal onClose={closeModal}>
      <h2 className="text-2xl font-bold mb-6 text-center leading-tight">새로운 시작,<br />함께해 보세요!</h2>
      {/* TODO: 회원가입 API 연결 */}
      <form className="w-full space-y-4" onSubmit={(e) => e.preventDefault()}>
        <input type="text" placeholder="이름" className={inputClass} />
        <input type="email" placeholder="이메일 주소" className={inputClass} />
        <input type="password" placeholder="비밀번호" className={inputClass} />
        <button className={`${primaryButtonClass} mt-4`}>시작하기</button>
      </form>
      <div className="mt-8 text-sm text-gray-500">
        이미 회원이신가요?
        <button onClick={() => openModal('login')} className="ml-2 text-black font-bold underline">로그인</button>
      </div>
    </Modal>
  );
}
