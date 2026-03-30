import { create } from 'zustand';
import type { Admin } from '@lk68/types';

interface AdminState {
  admin: Admin | null;
  permissions: string[];
  setAdminInfo: (admin: Admin, permissions: string[]) => void;
  clearAdmin: () => void;
  hasPermission: (required: string) => boolean;
}

export const useAdminStore = create<AdminState>((set, get) => ({
  admin: null,
  permissions: [],

  setAdminInfo: (admin, permissions) => set({ admin, permissions }),

  clearAdmin: () => set({ admin: null, permissions: [] }),

  hasPermission: (required) => {
    const { permissions } = get();
    if (permissions.includes('all')) return true;
    return permissions.includes(required);
  },
}));

export function hasPermission(permissions: string[], required: string): boolean {
  if (permissions.includes('all')) return true;
  return permissions.includes(required);
}
