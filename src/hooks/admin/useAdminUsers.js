import { useState, useEffect, useCallback } from "react";

import { adminUserService } from "@/services/adminUsers";
import { useAuth } from "@/contexts/AuthContext";

export function useAdminUsers() {
  const [users, setUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [pages, setPages] = useState(1);
  const [search, setSearch] = useState("");
  const [planFilter, setPlanFilter] = useState("");
  const [statusFilter, setStatusFilter] = useState("");
  const [loading, setLoading] = useState(false);
  const { user, refreshUser } = useAuth();

  const fetchUsers = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await adminUserService.list({
        page,
        limit: 20,
        search,
        plan_id: planFilter,
        account_status: statusFilter,
      });
      setUsers(data.users);
      setTotal(data.total);
      setPages(data.pages);
    } finally {
      setLoading(false);
    }
  }, [page, search, planFilter, statusFilter]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  const updatePlan = async (
    userId,
    planId,
    durationDays,
    addonId,
    addonDurationDays,
  ) => {
    await adminUserService.updatePlan(userId, {
      plan_id: planId,
      duration_days: durationDays,
      addon_id: addonId || null,
      addon_duration_days: addonId ? addonDurationDays : null,
    });
    await fetchUsers();

    if (userId === user?.id) {
      await refreshUser();
    }
  };

  const updateStatus = async (userId, accountStatus, reason) => {
    await adminUserService.updateStatus(userId, {
      account_status: accountStatus,
      reason,
    });
    await fetchUsers();
  };

  const deleteAccount = async (userId) => {
    await adminUserService.destroy(userId);
    await fetchUsers();
  };

  return {
    users,
    total,
    page,
    pages,
    setPage,
    search,
    setSearch,
    planFilter,
    setPlanFilter,
    statusFilter,
    setStatusFilter,
    loading,
    updatePlan,
    updateStatus,
    deleteAccount,
  };
}
