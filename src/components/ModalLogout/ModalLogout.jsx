import { useDispatch } from 'react-redux';
import { logOut } from '../../redux/auth/operations.js';
import { persistor } from '../../redux/store.js';
import Modal from '../Modal/Modal.jsx';
import css from './ModalLogout.module.css';

export default function ModalLogout({ onClose }) {
  const dispatch = useDispatch();

  // The client is logged out whatever the backend answers:
  // logOut.fulfilled / logOut.rejected reset the store, then localStorage is cleared.
  const handleLogout = async () => {
    await dispatch(logOut());
    await persistor.purge();
  };

  return (
    <Modal onClose={onClose}>
      <div className={css.content}>
        <p className={css.question}>Are you sure you want to log out?</p>
        <button className={css.primary} type="button" onClick={handleLogout}>
          Log out
        </button>
        <button className={css.secondary} type="button" onClick={onClose}>
          Cancel
        </button>
      </div>
    </Modal>
  );
}
