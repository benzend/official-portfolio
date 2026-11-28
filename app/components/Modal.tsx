import { ReactNode } from 'react';

interface IModalProps {
  children: ReactNode;
  show: boolean;
}

export const Modal = ({ children, show = false }: IModalProps) => {
  if (!show) return <></>;

  return (
    <div className="bs-modal">
      <div className="bs-modal-panel">
        {children}
      </div>
    </div>
  );
};
