const initialState = {
  meta: {
    version: 1,
    lastSavedAt: 0,
  },

  ui: {
    route: {
      name: "applications",
      params: {},
    },

    modals: {
      appFormOpen: false,
      confirmDeleteOpen: false,
    },

    selection: {
      activeApplicationId: null,
    },

    filters: {
      query: "",
      status: "all",
    },

    sort: {
      key: "updatedAt",
      dir: "desc",
    },
  },

  entities: {
    applications: {
      byId: {},
      allIds: [],
    },
  },
};

export default initialState;
