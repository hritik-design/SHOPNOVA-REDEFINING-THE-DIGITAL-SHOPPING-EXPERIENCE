import { useApp } from '../context/AppContext';

export default function Toast() {
  const { toast } = useApp();
  if (!toast) return null;
  return (
    <div className={`toast show ${toast.type === 'error' ? 'error' : ''}`}>
      <span className="toast-icon">{toast.type === 'error' ? '⚠' : '✓'}</span>
      <span>{toast.message}</span>
    </div>
  );
}
