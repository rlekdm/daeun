import { useAuth } from '../../contexts/AuthContext';
import LoginModal from './LoginModal';
import SignUpModal from './SignUpModal';
import FindPasswordModal from './FindPasswordModal';

// 현재 열린 인증 모달 하나만 그립니다.
export default function AuthModals() {
  const { modal } = useAuth();
  if (modal === 'login') return <LoginModal />;
  if (modal === 'signup') return <SignUpModal />;
  if (modal === 'findPassword') return <FindPasswordModal />;
  return null;
}
