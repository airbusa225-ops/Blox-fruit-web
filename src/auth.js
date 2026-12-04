import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from 'firebase/auth';

const env = import.meta.env;
const firebaseConfig = {
  apiKey: env.VITE_FIREBASE_API_KEY,
  authDomain: env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: env.VITE_FIREBASE_PROJECT_ID,
  appId: env.VITE_FIREBASE_APP_ID,
};
const configured = Object.values(firebaseConfig).every(Boolean);

export function initAuth() {
  const widget = document.createElement('div');
  widget.id = 'account-widget';
  widget.innerHTML = '<button id="account-open" type="button">👤 Đăng nhập</button>';
  document.body.appendChild(widget);

  const modal = document.createElement('div');
  modal.id = 'account-modal';
  modal.innerHTML = `
    <section class="account-card" role="dialog" aria-modal="true" aria-labelledby="account-title">
      <h2 id="account-title">🏴‍☠️ Ocean Adventure</h2>
      <p>Đăng nhập để nhận diện tài khoản người chơi.</p>
      <button id="google-signin" type="button"><span style="font-size:19px">G</span> Tiếp tục với Google</button>
      <div id="account-message" role="status"></div>
      <button id="account-close" type="button">Đóng</button>
    </section>
  `;
  document.body.appendChild(modal);

  const open = widget.querySelector('#account-open');
  const close = modal.querySelector('#account-close');
  const google = modal.querySelector('#google-signin');
  const message = modal.querySelector('#account-message');
  const setMessage = (text) => { message.textContent = text; };
  open.addEventListener('click', () => modal.classList.add('visible'));
  close.addEventListener('click', () => modal.classList.remove('visible'));
  modal.addEventListener('click', (event) => { if (event.target === modal) modal.classList.remove('visible'); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') modal.classList.remove('visible'); });

  if (!configured) {
    google.disabled = true;
    setMessage('Chưa cấu hình Firebase. Chủ game cần thêm 4 biến VITE_FIREBASE_* trên Render.');
    return;
  }

  try {
    const app = initializeApp(firebaseConfig);
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });

    google.addEventListener('click', async () => {
      google.disabled = true;
      setMessage('Đang mở cửa sổ đăng nhập Google…');
      try {
        await signInWithPopup(auth, provider);
        modal.classList.remove('visible');
      } catch (error) {
        const messages = {
          'auth/popup-closed-by-user': 'Bạn đã đóng cửa sổ đăng nhập.',
          'auth/popup-blocked': 'Trình duyệt đã chặn cửa sổ bật lên. Hãy cho phép popup rồi thử lại.',
          'auth/unauthorized-domain': 'Tên miền hiện tại chưa được cho phép trong Firebase Authentication.',
          'auth/operation-not-allowed': 'Google provider chưa được bật trong Firebase Console.',
        };
        setMessage(messages[error.code] || 'Đăng nhập thất bại: ' + (error.message || error.code));
      } finally {
        google.disabled = false;
      }
    });

    onAuthStateChanged(auth, (user) => {
      if (!user) {
        widget.innerHTML = '<button id="account-open" type="button">👤 Đăng nhập</button>';
        widget.querySelector('#account-open').addEventListener('click', () => modal.classList.add('visible'));
        return;
      }
      const safeName = (user.displayName || user.email || 'Người chơi').replace(/[<>]/g, '');
      const safePhoto = user.photoURL ? user.photoURL.replace(/[\"<>]/g, '') : '';
      widget.innerHTML = `<div id="account-user">${safePhoto ? `<img src="${safePhoto}" alt="">` : ''}<span>${safeName}</span><button id="account-logout" type="button">Thoát</button></div>`;
      widget.querySelector('#account-logout').addEventListener('click', async () => {
        try { await signOut(auth); setMessage('Đã đăng xuất.'); }
        catch (error) { setMessage('Không thể đăng xuất: ' + error.message); modal.classList.add('visible'); }
      });
    });
  } catch (error) {
    google.disabled = true;
    setMessage('Không thể khởi tạo Firebase: ' + error.message);
  }
}
