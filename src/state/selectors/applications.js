function compareValues(a, b, dir = "asc") {
  if (a === b) return 0;

  if (a == null) return dir === "asc" ? -1 : 1;
  if (b == null) return dir === "asc" ? 1 : -1;

  if (typeof a === "string" && typeof b === "string") {
    const result = a.localeCompare(b);
    return dir === "asc" ? result : -result;
  }

  const result = a > b ? 1 : -1;
  return dir === "asc" ? result : -result;
}

export function selectApplicationsState(state) {
  return state.entities.applications;
}

export function selectApplicationById(state, id) {
  return state.entities.applications.byId[id] || null;
}

export function selectAllApplications(state) {
  const { byId, allIds } = selectApplicationsState(state);
  return allIds.map((id) => byId[id]);
}

export function selectActiveApplication(state) {
  const activeId = state.ui.selection.activeApplicationId;
  if (!activeId) return null;
  return selectApplicationById(state, activeId);
}

export function selectFilteredApplications(state) {
  const applications = selectAllApplications(state);
  const query = state.ui.filters.query.trim().toLowerCase();
  const status = state.ui.filters.status;

  return applications.filter((app) => {
    const matchesStatus = status === "all" ? true : app.status === status;

    const matchesQuery =
      query === ""
        ? true
        : app.company.toLowerCase().includes(query) ||
          app.role.toLowerCase().includes(query);

    return matchesStatus && matchesQuery;
  });
}

export function selectVisibleApplications(state) {
  const apps = [...selectFilteredApplications(state)];
  const { key, dir } = state.ui.sort;

  apps.sort((a, b) => {
    switch (key) {
      case "company":
        return compareValues(a.company, b.company, dir);

      case "status":
        return compareValues(a.status, b.status, dir);

      case "updatedAt":
      default:
        return compareValues(a.updatedAt, b.updatedAt, dir);
    }
  });

  return apps;
}

export function selectApplicationCountsByStatus(state) {
  const applications = selectAllApplications(state);

  return applications.reduce(
    (acc, app) => {
      if (acc[app.status] !== undefined) {
        acc[app.status] += 1;
      }
      acc.total += 1;
      return acc;
    },
    {
      wishlist: 0,
      applied: 0,
      interview: 0,
      offer: 0,
      rejected: 0,
      total: 0,
    },
  );
}

export function selectHasApplications(state) {
  return state.entities.applications.allIds.length > 0;
}
