import Modal, { inputClass, primaryButtonClass } from '../Modal';
import { useAuth } from '../../contexts/AuthContext';

export default function LoginModal() {
  const { login, openModal, closeModal } = useAuth();

  return (
    <Modal onClose={closeModal}>
      <img src="/hamalogo.png" alt="Logo" className="h-10 mb-8" />
      <h2 className="text-2xl font-bold mb-8 text-center leading-tight">반가워요!<br />다시 로그인할까요?</h2>
      <form
        className="w-full space-y-4"
        onSubmit={(e) => { e.preventDefault(); login(); closeModal(); }}
      >
        <input type="email" placeholder="이메일 주소" className={inputClass} />
        <input type="password" placeholder="비밀번호" className={inputClass} />
        <div className="flex justify-end px-1">
          <button type="button" onClick={() => openModal('findPassword')} className="text-xs font-medium text-gray-400 hover:text-black">
            비밀번호를 잊으셨나요?
          </button>
        </div>
        <button className={`${primaryButtonClass} mt-2`}>로그인</button>
      </form>
      <div className="mt-8 text-sm text-gray-500">
        계정이 없으신가요?
        <button onClick={() => openModal('signup')} className="ml-2 text-black font-bold underline">회원가입</button>
      </div>
    </Modal>
  );
}
