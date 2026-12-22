import EditTransactionForm from '../EditTransactionForm/EditTransactionForm.jsx';
import Modal from '../Modal/Modal.jsx';

export default function ModalEditTransaction({ transaction, onClose }) {
  return (
    <Modal onClose={onClose} title="Edit transaction">
      <EditTransactionForm transaction={transaction} onClose={onClose} />
    </Modal>
  );
}
