import { useEffect, useState, useCallback } from 'react';
import Badge from '@/components/ui/Badge';
import DataTable from '@/components/ui/DataTable';
import * as usersService from '@/services/users.service';
import Avatar from '@/components/ui/Avatar';
import { ROLES, USER_STATUS } from '@/config/constants';

const COLUMNS = [
  {
    key: 'name',
    label: 'User',
    render: (v, row) => (
      <div className="flex items-center gap-2.5">
        <Avatar name={v} src={row.avatar} size="sm" />
        <div>
          <p className="text-xs font-semibold text-[#191c1e]">{v}</p>
          <p className="text-[10px] text-[#9ea5b0]">{row.email}</p>
        </div>
      </div>
    ),
  },
  { key: 'role',   label: 'Role',   render: (v) => <Badge variant={v} label={v} /> },
  { key: 'status', label: 'Status', render: (v) => <Badge variant={v} label={v} /> },
  {
    key: 'createdAt',
    label: 'Joined',
    render: (v) => new Date(v).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
  },
];

export default function UserManagementPage() {
  const [users, setUsers]       = useState([]);
  const [isLoading, setIsLoading] = useState(false);

  const load = useCallback(async () => {
    setIsLoading(true);
    const data = await usersService.fetchUsers();
    setUsers(data);
    setIsLoading(false);
  }, []);

  useEffect(() => { load(); }, [load]);

  return (
    <div className="flex flex-col gap-5">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-bold text-[#191c1e] tracking-tight">User Management</h2>
          <p className="text-sm text-[#9ea5b0]">{users.length} registered users</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: 'Total Users',  value: users.length },
          { label: 'Admins',       value: users.filter((u) => u.role === ROLES.ADMIN).length },
          { label: 'Active',       value: users.filter((u) => u.status === USER_STATUS.ACTIVE).length },
        ].map(({ label, value }) => (
          <div key={label} className="rounded-2xl bg-white px-5 py-4 shadow-[0_2px_16px_rgba(25,28,30,0.05)]">
            <p className="text-2xl font-bold text-[#191c1e]">{value}</p>
            <p className="mt-0.5 text-xs text-[#9ea5b0]">{label}</p>
          </div>
        ))}
      </div>

      <DataTable
        columns={COLUMNS}
        rows={users}
        isLoading={isLoading}
        emptyMessage="No users found."
      />
    </div>
  );
}
