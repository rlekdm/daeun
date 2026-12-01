import { createContext, useContext, useState, type ReactNode } from 'react';

// 어떤 인증 모달이 열려 있는지 (null = 닫힘)
export type AuthModal = 'login' | 'signup' | 'findPassword' | null;

type AuthContextValue = {
  isLoggedIn: boolean;
  login: () => void;
  logout: () => void;
  modal: AuthModal;
  openModal: (modal: Exclude<AuthModal, null>) => void;
  closeModal: () => void;
};

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [modal, setModal] = useState<AuthModal>(null);

  const value: AuthContextValue = {
    isLoggedIn,
    // TODO: 백엔드 로그인 API(api_spec.md) 연결 후 실제 인증으로 교체
    login: () => setIsLoggedIn(true),
    logout: () => setIsLoggedIn(false),
    modal,
    openModal: setModal,
    closeModal: () => setModal(null),
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth는 AuthProvider 안에서만 사용할 수 있습니다.');
  return ctx;
}
