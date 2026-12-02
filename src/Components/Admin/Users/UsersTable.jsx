// pages/admin/users/UsersTable.jsx
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Pencil, ShieldCheck, ShieldOff, ShieldAlert, Wallet, Snowflake, Sun, CheckCircle2 } from 'lucide-react';
import DataTable from '../../../Components/Shared/DataTable';
import DropdownMenu from '../../../Components/Shared/DropdownMenu';
import StatusBadge, { statusTone, verifiedTone } from '../../../Components/Shared/StatusBadge';
import ConfirmModal from '../../../Components/Shared/ConfirmModal';
import EditUserModal from './EditUserModal';
import WalletActionModal from './WalletActionModal';
import { formatCurrency, formatDate } from '../../../utils/formatters';
import {
  suspendUser,
  activateUser,
  verifyUser,
  freezeWallet,
  unfreezeWallet,
} from '../../../services/admin/users';
import { useToast } from '../../../Context/ToastContext';

/**
 * Renders the users table itself plus every row-level action and the
 * modals those actions open. `onChanged` should trigger a refetch of the
 * users list (passed down from UsersPage, backed by useUsers().refresh).
 */
export default function UsersTable({ users, loading, error, onRetry, onChanged }) {
  const navigate = useNavigate();
  const toast = useToast();

  const [editingUser, setEditingUser] = useState(null);
  const [walletModal, setWalletModal] = useState(null); // { user, mode: 'credit' | 'debit' }
  const [confirmAction, setConfirmAction] = useState(null); // { user, type, ... }

  const runConfirmAction = async () => {
    if (!confirmAction) return;
    const { user, type } = confirmAction;

    const actions = {
      suspend: () => suspendUser(user._id),
      activate: () => activateUser(user._id),
      verify: () => verifyUser(user._id),
      freeze: () => freezeWallet(user._id),
      unfreeze: () => unfreezeWallet(user._id),
    };
    const successMessages = {
      suspend: 'User suspended.',
      activate: 'User activated.',
      verify: 'User verified.',
      freeze: 'Wallet frozen.',
      unfreeze: 'Wallet unfrozen.',
    };

    try {
      await actions[type]();
      toast.success(successMessages[type]);
      setConfirmAction(null);
      onChanged?.();
    } catch (err) {
      toast.error(err.message || 'Action failed.');
      // Keep the modal open so the admin can see the error / retry, but
      // stop the spinner by letting ConfirmModal's own submitting state
      // resolve naturally (it awaits this function).
      throw err;
    }
  };

  const columns = [
    {
      key: 'name',
      header: 'Name',
      render: (u) => (
        <button
          type="button"
          onClick={() => navigate(`/admin/users/${u._id}`)}
          className="font-medium text-slate-100 hover:text-teal-400 hover:underline"
        >
          {u.fullname || u.firstName + ' ' + u.lastName || '-'}
        </button>
      ),
    },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone', render: (u) => u.phoneNumber || '-' },
    {
      key: 'walletBalance',
      header: 'Wallet Balance',
      render: (u) => <span className="font-mono">{formatCurrency(u.walletBalance)}</span>,
    },
    // {
    //   key: 'verified',
    //   header: 'Verified',
    //   render: (u) => <StatusBadge label={u.verified ? 'Verified' : 'Unverified'} tone={verifiedTone(u.verified)} />,
    // },
    {
      key: 'status',
      header: 'Status',
      render: (u) => <StatusBadge label={u.status || 'Unknown'} tone={statusTone(u.status)} />,
    },
    {
      key: 'createdAt',
      header: 'Date Joined',
      render: (u) => formatDate(u.createdAt),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (u) => {
        const isSuspended = (u.status || '').toLowerCase() === 'suspended';
        const isWalletFrozen = (u.walletStatus || '').toLowerCase() === 'frozen';

        const items = [
          { label: 'Edit', icon: <Pencil size={15} />, onClick: () => setEditingUser(u) },
          !u.verified && {
            label: 'Verify',
            icon: <CheckCircle2 size={15} />,
            onClick: () => setConfirmAction({ user: u, type: 'verify' }),
          },
          isSuspended
            ? {
                label: 'Activate',
                icon: <ShieldCheck size={15} />,
                onClick: () => setConfirmAction({ user: u, type: 'activate' }),
              }
            : {
                label: 'Suspend',
                icon: <ShieldOff size={15} />,
                onClick: () => setConfirmAction({ user: u, type: 'suspend' }),
                tone: 'danger',
              },
          {
            label: 'Credit Wallet',
            icon: <Wallet size={15} />,
            onClick: () => setWalletModal({ user: u, mode: 'credit' }),
          },
          {
            label: 'Debit Wallet',
            icon: <Wallet size={15} />,
            onClick: () => setWalletModal({ user: u, mode: 'debit' }),
          },
          isWalletFrozen
            ? {
                label: 'Unfreeze Wallet',
                icon: <Sun size={15} />,
                onClick: () => setConfirmAction({ user: u, type: 'unfreeze' }),
              }
            : {
                label: 'Freeze Wallet',
                icon: <Snowflake size={15} />,
                onClick: () => setConfirmAction({ user: u, type: 'freeze' }),
                tone: 'danger',
              },
        ].filter(Boolean);

        return <DropdownMenu items={items} />;
      },
    },
  ];

  return (
    <>
      <DataTable
        columns={columns}
        rows={users}
        loading={loading}
        error={error}
        onRetry={onRetry}
        emptyMessage="No users found."
      />

      <EditUserModal
        open={!!editingUser}
        onClose={() => setEditingUser(null)}
        user={editingUser}
        onSuccess={onChanged}
      />

      <WalletActionModal
        open={!!walletModal}
        onClose={() => setWalletModal(null)}
        user={walletModal?.user}
        mode={walletModal?.mode}
        onSuccess={onChanged}
      />

      <ConfirmModal
        open={!!confirmAction}
        onClose={() => setConfirmAction(null)}
        onConfirm={runConfirmAction}
        title={CONFIRM_COPY[confirmAction?.type]?.title}
        message={CONFIRM_COPY[confirmAction?.type]?.message}
        confirmLabel={CONFIRM_COPY[confirmAction?.type]?.confirmLabel}
        tone={CONFIRM_COPY[confirmAction?.type]?.tone}
      />
    </>
  );
}

const CONFIRM_COPY = {
  suspend: {
    title: 'Suspend user',
    message: 'Are you sure you want to suspend this user?',
    confirmLabel: 'Suspend',
    tone: 'danger',
  },
  activate: {
    title: 'Activate user',
    message: 'Are you sure you want to activate this user?',
    confirmLabel: 'Activate',
    tone: 'default',
  },
  verify: {
    title: 'Verify user',
    message: 'Are you sure you want to mark this user as verified?',
    confirmLabel: 'Verify',
    tone: 'default',
  },
  freeze: {
    title: 'Freeze wallet',
    message: "Are you sure you want to freeze this user's wallet? They won't be able to transact until it's unfrozen.",
    confirmLabel: 'Freeze',
    tone: 'danger',
  },
  unfreeze: {
    title: 'Unfreeze wallet',
    message: "Are you sure you want to unfreeze this user's wallet?",
    confirmLabel: 'Unfreeze',
    tone: 'default',
  },
};
