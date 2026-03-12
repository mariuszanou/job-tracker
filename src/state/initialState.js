const now = Date.now();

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
      byId: {
        app_1: {
          id: "app_1",
          company: "Target",
          role: "Front-end Engineer",
          status: "applied",
          url: "https://example.com/target-role",
          location: "Remote",
          appliedDate: "2026-03-01",
          notes: "Strong fit for front-end and UI architecture work.",
          createdAt: now - 100000,
          updatedAt: now - 100000,
        },
        app_2: {
          id: "app_2",
          company: "Accenture",
          role: "UI Developer",
          status: "interview",
          url: "https://example.com/accenture-role",
          location: "Austin, TX",
          appliedDate: "2026-02-25",
          notes: "Need to review interview prep notes.",
          createdAt: now - 80000,
          updatedAt: now - 80000,
        },
        app_3: {
          id: "app_3",
          company: "Shopify",
          role: "JavaScript Engineer",
          status: "wishlist",
          url: "https://example.com/shopify-role",
          location: "Remote",
          appliedDate: "",
          notes: "Interesting role. Tailor resume before applying.",
          createdAt: now - 60000,
          updatedAt: now - 60000,
        },
      },
      allIds: ["app_1", "app_2", "app_3"],
    },
  },
};

export default initialState;
