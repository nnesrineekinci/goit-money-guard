import AddTransactionForm from '../AddTransactionForm/AddTransactionForm.jsx';
import Modal from '../Modal/Modal.jsx';

export default function ModalAddTransaction({ onClose }) {
  return (
    <Modal onClose={onClose} title="Add transaction">
      <AddTransactionForm onClose={onClose} />
    </Modal>
  );
}
