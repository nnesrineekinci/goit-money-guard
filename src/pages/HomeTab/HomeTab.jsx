import { useCallback, useState } from 'react';
import ButtonAddTransactions from '../../components/ButtonAddTransactions/ButtonAddTransactions.jsx';
import ModalAddTransaction from '../../components/ModalAddTransaction/ModalAddTransaction.jsx';
import ModalEditTransaction from '../../components/ModalEditTransaction/ModalEditTransaction.jsx';
import TransactionsList from '../../components/TransactionsList/TransactionsList.jsx';

export default function HomeTab() {
  const [isAddOpen, setIsAddOpen] = useState(false);
  const [editing, setEditing] = useState(null);

  const closeAdd = useCallback(() => setIsAddOpen(false), []);
  const closeEdit = useCallback(() => setEditing(null), []);

  return (
    <>
      <TransactionsList onEdit={setEditing} />
      <ButtonAddTransactions onClick={() => setIsAddOpen(true)} />
      {isAddOpen && <ModalAddTransaction onClose={closeAdd} />}
      {editing && <ModalEditTransaction transaction={editing} onClose={closeEdit} />}
    </>
  );
}
