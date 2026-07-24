// Home in Hands Application Logic
// Stored in c:/Users/Sesu/Desktop/Real Estate Website/app.js

// --- 1. SEED DATA ---
const DEFAULT_LISTINGS = [
  {
    id: "lst-1",
    title: "Elegant 3 Bedroom Flat, High-Level",
    price: 650000,
    type: "Apartment",
    town: "Makurdi",
    area: "High-Level, near Food Basket Roundabout",
    bedrooms: 3,
    bathrooms: 3,
    image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80",
    video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "Spacious 3 bedroom apartment located in the prime residential zone of High-Level, Makurdi. Features 24/7 borehole water supply, completely tiled floors, dedicated compound parking, and electric fencing for secure living.",
    phone: "08031112233",
    email: "gbengeragent@gmail.com",
    agentId: "agent-1",
    agentName: "Gbenger & Sons Ltd",
    status: "Approved", // Pending, Approved, Rejected
    availability: "Available" // Available, Taken
  },
  {
    id: "lst-2",
    title: "Modern Bungalow at Gboko GRA",
    price: 1200000,
    type: "House",
    town: "Gboko",
    area: "GRA, near Bem Hotels",
    bedrooms: 4,
    bathrooms: 4,
    image: "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?auto=format&fit=crop&w=800&q=80",
    video: "",
    description: "Premium 4 bedroom bungalow within Gboko GRA. Built to international standards, very large compound space ideal for kids and outdoor events, serene neighborhood, secure gate, and fully serviced generator backups.",
    phone: "08054445566",
    email: "swem_agencies@yahoo.com",
    agentId: "agent-2",
    agentName: "Swem Agencies",
    status: "Approved",
    availability: "Available"
  },
  {
    id: "lst-3",
    title: "Commercial Office Suite, Wurukum",
    price: 350000,
    type: "Office",
    town: "Makurdi",
    area: "Wurukum Commercial Hub",
    bedrooms: 0,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    video: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
    description: "Perfect suite for startup offices, consulting firms, or clinics. Located right at the heart of Wurukum, Makurdi. Reliable power connection, water supply, and high foot traffic to boost your enterprise.",
    phone: "08031112233",
    email: "gbengeragent@gmail.com",
    agentId: "agent-1",
    agentName: "Gbenger & Sons Ltd",
    status: "Approved",
    availability: "Available"
  },
  {
    id: "lst-4",
    title: "Commercial Acre of Land in Otukpo",
    price: 2500000,
    type: "Land",
    town: "Otukpo",
    area: "Along Enugu Road, Otukpo",
    bedrooms: 0,
    bathrooms: 0,
    image: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=800&q=80",
    video: "",
    description: "Highly valuable dry land along the express road, Otukpo. Ideal for filing stations, warehouses, agricultural depots, or building hotels. Complete documentation with survey plan and C of O ready.",
    phone: "07068889900",
    email: "ochimana.realtor@outlook.com",
    agentId: "agent-3",
    agentName: "Ochimana Real Estate",
    status: "Approved",
    availability: "Taken" // Already taken/sold
  },
  {
    id: "lst-5",
    title: "Affordable 1 Bedroom Self-Con, Wurukum",
    price: 130000,
    type: "Apartment",
    town: "Makurdi",
    area: "Wurukum, near Benue State University Gate 1",
    bedrooms: 1,
    bathrooms: 1,
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80",
    video: "",
    description: "Perfect room for university students or single professionals. Walking distance to BSU Gate 1. Fenced compound, running tap water, prepay electricity meter.",
    phone: "08031112233",
    email: "gbengeragent@gmail.com",
    agentId: "agent-1",
    agentName: "Gbenger & Sons Ltd",
    status: "Pending", // Needs admin approval
    availability: "Available"
  }
];

const DEFAULT_AGENTS = [
  { id: "agent-1", name: "Gbenger & Sons Ltd", email: "gbenger@gmail.com", status: "Active" },
  { id: "agent-2", name: "Swem Agencies", email: "swem@gmail.com", status: "Active" },
  { id: "agent-3", name: "Ochimana Real Estate", email: "ochimana@gmail.com", status: "Active" }
];

// --- 2. APP STATE ---
let state = {
  listings: [],
  agents: [],
  currentUser: null, // { name, email, role: 'Seeker' | 'Agent' | 'Admin', id }
  favorites: [],
  agreedToTerms: false,
  activeView: "explore", // explore, favorites, dashboard
  activeDashboardTab: "agent-add", // agent-add, agent-manage, admin-moderate, admin-agents
  currentDetailProperty: null
};

// Initialize State from LocalStorage or Seed Defaults
function initAppState() {
  if (!localStorage.getItem("te_listings")) {
    localStorage.setItem("te_listings", JSON.stringify(DEFAULT_LISTINGS));
  }
  if (!localStorage.getItem("te_agents")) {
    localStorage.setItem("te_agents", JSON.stringify(DEFAULT_AGENTS));
  }
  if (!localStorage.getItem("te_favorites")) {
    localStorage.setItem("te_favorites", JSON.stringify([]));
  }

  state.listings = JSON.parse(localStorage.getItem("te_listings"));
  state.agents = JSON.parse(localStorage.getItem("te_agents"));
  state.favorites = JSON.parse(localStorage.getItem("te_favorites"));
  
  const savedUser = localStorage.getItem("te_current_user");
  if (savedUser) {
    state.currentUser = JSON.parse(savedUser);
  }

  const savedTheme = localStorage.getItem("te_theme") || "light";
  document.documentElement.setAttribute("data-theme", savedTheme);
  updateThemeToggleIcon(savedTheme);

  updateUI();
}

// Save state helpers
function saveListings() { localStorage.setItem("te_listings", JSON.stringify(state.listings)); }
function saveAgents() { localStorage.setItem("te_agents", JSON.stringify(state.agents)); }
function saveFavorites() { localStorage.setItem("te_favorites", JSON.stringify(state.favorites)); }
function saveUserSession() {
  if (state.currentUser) {
    localStorage.setItem("te_current_user", JSON.stringify(state.currentUser));
  } else {
    localStorage.removeItem("te_current_user");
  }
}

// --- 3. UI RENDERING & VIEW ROUTING ---
function updateUI() {
  // Update header navigation links
  document.querySelectorAll(".nav-links a").forEach(link => {
    link.classList.remove("active");
  });
  const activeLink = document.getElementById(`link-${state.activeView}`);
  if (activeLink) activeLink.classList.add("active");

  // Show/Hide role indicators and greetings
  const roleIndicator = document.getElementById("role-indicator");
  const authActions = document.getElementById("auth-actions");
  const userActions = document.getElementById("user-actions");
  const navDashboardLi = document.getElementById("nav-dashboard-li");

  if (state.currentUser) {
    authActions.style.display = "none";
    userActions.style.display = "flex";
    document.getElementById("nav-user-greeting").innerText = `Hi, ${state.currentUser.name.split(' ')[0]}`;
    
    // Display dashboard link for Agent or Admin
    if (state.currentUser.role === "Agent" || state.currentUser.role === "Admin") {
      navDashboardLi.style.display = "block";
    } else {
      navDashboardLi.style.display = "none";
    }

    // Role banner
    roleIndicator.style.display = "flex";
    document.getElementById("role-indicator-badge").innerText = state.currentUser.role;
    document.getElementById("role-indicator-text").innerText = state.currentUser.name;
    
    // Customize help text based on role
    const hintText = document.getElementById("role-action-hint");
    if (state.currentUser.role === "Seeker") {
      hintText.innerText = "You can save properties to Favorites and click to agree terms & reveal contacts.";
    } else if (state.currentUser.role === "Agent") {
      hintText.innerText = "Use the Dashboard link to upload properties and toggle their availability.";
    } else if (state.currentUser.role === "Admin") {
      hintText.innerText = "You have full super-user rights: approve properties and moderate agents.";
    }
  } else {
    authActions.style.display = "flex";
    userActions.style.display = "none";
    navDashboardLi.style.display = "none";
    roleIndicator.style.display = "none";
  }

  // Handle section views active state
  document.querySelectorAll(".view-section").forEach(sec => {
    sec.classList.remove("active");
  });
  document.getElementById(`view-${state.activeView}`).classList.add("active");

  // Load active view content
  if (state.activeView === "explore") {
    renderExploreListings();
  } else if (state.activeView === "favorites") {
    renderFavorites();
  } else if (state.activeView === "dashboard") {
    renderDashboard();
  }
}

// Render Listings on Main Grid
function renderExploreListings() {
  const grid = document.getElementById("explore-grid");
  grid.innerHTML = "";

  // Get search filters
  const locationFilter = document.getElementById("search-location").value;
  const typeFilter = document.getElementById("search-type").value;
  const maxPriceFilter = document.getElementById("search-maxprice").value;

  // Filter listings
  // Rule: Listings must be approved (or belongs to current logged in agent)
  // Banned agents' listings must be filtered out
  const bannedAgentIds = state.agents.filter(a => a.status === "Banned").map(a => a.id);

  const filteredListings = state.listings.filter(lst => {
    // Hide properties of banned agents
    if (bannedAgentIds.includes(lst.agentId)) return false;

    // Must be Approved to be seen publicly. Or if current user is the owner agent/admin, they can preview it.
    const isPubliclyVisible = lst.status === "Approved";
    const isOwner = state.currentUser && state.currentUser.id === lst.agentId;
    const isAdmin = state.currentUser && state.currentUser.role === "Admin";
    if (!isPubliclyVisible && !isOwner && !isAdmin) return false;

    // Filters
    if (locationFilter && lst.town !== locationFilter) return false;
    if (typeFilter && lst.type !== typeFilter) return false;
    if (maxPriceFilter && lst.price > parseInt(maxPriceFilter)) return false;

    return true;
  });

  document.getElementById("listings-count").innerText = `Showing ${filteredListings.length} properties`;

  if (filteredListings.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No homes here yet!</h3>
        <p>Try modifying your search filter or check back later.</p>
      </div>
    `;
    return;
  }

  filteredListings.forEach(lst => {
    const isFav = state.favorites.includes(lst.id);
    const card = document.createElement("div");
    card.className = "property-card";
    card.innerHTML = `
      <div class="card-image-container">
        <div class="badges-row">
          <span class="card-badge ${lst.availability === 'Available' ? 'badge-available' : 'badge-taken'}">${lst.availability}</span>
          ${lst.status !== 'Approved' ? `<span class="card-badge badge-pending">${lst.status}</span>` : ''}
        </div>
        <button class="favorite-btn ${isFav ? 'active' : ''}" data-id="${lst.id}" aria-label="Add to favorites">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
        </button>
        <img src="${lst.image}" alt="${lst.title}" onerror="this.src='https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'">
      </div>
      <div class="card-content">
        <div class="card-price">₦ ${lst.price.toLocaleString()}</div>
        <h3 class="card-title">${lst.title}</h3>
        <div class="card-location">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${lst.area}, ${lst.town}</span>
        </div>
        <div class="card-features">
          <span>${lst.bedrooms} Beds</span>
          <span>${lst.bathrooms} Baths</span>
          <span>${lst.type}</span>
        </div>
        <button class="btn btn-secondary btn-view-details" data-id="${lst.id}" style="margin-top: 16px; justify-content: center;">View Details</button>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach card event listeners
  grid.querySelectorAll(".favorite-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
    });
  });

  grid.querySelectorAll(".btn-view-details").forEach(btn => {
    btn.addEventListener("click", () => {
      openDetailModal(btn.dataset.id);
    });
  });
}

// Render Favorites Grid
function renderFavorites() {
  const grid = document.getElementById("favorites-grid");
  grid.innerHTML = "";

  if (state.favorites.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No favorites saved yet!</h3>
        <p>Tap the heart icon on any listing to store it here.</p>
      </div>
    `;
    return;
  }

  const favListings = state.listings.filter(lst => state.favorites.includes(lst.id));

  favListings.forEach(lst => {
    const card = document.createElement("div");
    card.className = "property-card";
    card.innerHTML = `
      <div class="card-image-container">
        <div class="badges-row">
          <span class="card-badge ${lst.availability === 'Available' ? 'badge-available' : 'badge-taken'}">${lst.availability}</span>
        </div>
        <button class="favorite-btn active" data-id="${lst.id}">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"></path></svg>
        </button>
        <img src="${lst.image}" alt="${lst.title}" onerror="this.src='https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=800&q=80'">
      </div>
      <div class="card-content">
        <div class="card-price">₦ ${lst.price.toLocaleString()}</div>
        <h3 class="card-title">${lst.title}</h3>
        <div class="card-location">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
          <span>${lst.area}, ${lst.town}</span>
        </div>
        <button class="btn btn-secondary btn-view-details" data-id="${lst.id}" style="margin-top: 16px; justify-content: center;">View Details</button>
      </div>
    `;
    grid.appendChild(card);
  });

  // Attach card event listeners
  grid.querySelectorAll(".favorite-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      toggleFavorite(btn.dataset.id);
    });
  });

  grid.querySelectorAll(".btn-view-details").forEach(btn => {
    btn.addEventListener("click", () => {
      openDetailModal(btn.dataset.id);
    });
  });
}

// Render Dashboard View based on user role
function renderDashboard() {
  if (!state.currentUser) {
    state.activeView = "explore";
    updateUI();
    return;
  }

  const dTitle = document.getElementById("dashboard-title");
  const dSubtitle = document.getElementById("dashboard-subtitle");
  const dMenu = document.getElementById("dashboard-menu");

  dMenu.innerHTML = "";

  // Hide all panels initially
  document.querySelectorAll(".dashboard-panel").forEach(p => p.style.display = "none");

  if (state.currentUser.role === "Agent") {
    dTitle.innerText = "Agent Portal";
    dSubtitle.innerText = `Portal for ${state.currentUser.name}`;

    dMenu.innerHTML = `
      <li><button id="tab-agent-add" class="${state.activeDashboardTab === 'agent-add' ? 'active' : ''}">Add Property</button></li>
      <li><button id="tab-agent-manage" class="${state.activeDashboardTab === 'agent-manage' ? 'active' : ''}">My Listings</button></li>
    `;

    document.getElementById(`panel-${state.activeDashboardTab}`).style.display = "block";

    // Setup tab clicks
    document.getElementById("tab-agent-add").onclick = () => switchDashboardTab("agent-add");
    document.getElementById("tab-agent-manage").onclick = () => switchDashboardTab("agent-manage");

    if (state.activeDashboardTab === "agent-manage") {
      renderAgentListingsTable();
    }
  } else if (state.currentUser.role === "Admin") {
    dTitle.innerText = "Admin Console";
    dSubtitle.innerText = "Moderation Panel & Agent Controls";

    dMenu.innerHTML = `
      <li><button id="tab-admin-moderate" class="${state.activeDashboardTab === 'admin-moderate' ? 'active' : ''}">Moderate Listings</button></li>
      <li><button id="tab-admin-agents" class="${state.activeDashboardTab === 'admin-agents' ? 'active' : ''}">Manage Agents</button></li>
    `;

    document.getElementById(`panel-${state.activeDashboardTab}`).style.display = "block";

    document.getElementById("tab-admin-moderate").onclick = () => switchDashboardTab("admin-moderate");
    document.getElementById("tab-admin-agents").onclick = () => switchDashboardTab("admin-agents");

    if (state.activeDashboardTab === "admin-moderate") {
      renderAdminListingsTable();
    } else if (state.activeDashboardTab === "admin-agents") {
      renderAdminAgentsTable();
    }
  }
}

function switchDashboardTab(tabName) {
  state.activeDashboardTab = tabName;
  renderDashboard();
}

// Render Agent Listings Table
function renderAgentListingsTable() {
  const tbody = document.getElementById("agent-listings-table-body");
  tbody.innerHTML = "";

  const agentListings = state.listings.filter(l => l.agentId === state.currentUser.id);

  if (agentListings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="5" style="text-align: center; color: var(--text-secondary);">You have not uploaded any properties yet.</td></tr>`;
    return;
  }

  agentListings.forEach(lst => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${lst.title}</strong><br><small>${lst.area}, ${lst.town}</small></td>
      <td>₦ ${lst.price.toLocaleString()}</td>
      <td><span class="agent-status-badge ${lst.status === 'Approved' ? 'agent-active' : lst.status === 'Pending' ? 'agent-warned' : 'agent-banned'}">${lst.status}</span></td>
      <td><span class="agent-status-badge ${lst.availability === 'Available' ? 'agent-active' : 'agent-banned'}">${lst.availability}</span></td>
      <td>
        <div class="actions-cell">
          <button class="btn btn-secondary btn-sm toggle-avail-btn" data-id="${lst.id}" style="padding: 6px 12px; font-size: 0.8rem;">
            Mark as ${lst.availability === 'Available' ? 'Taken' : 'Available'}
          </button>
          <button class="btn btn-danger btn-sm delete-listing-btn" data-id="${lst.id}" style="padding: 6px 12px; font-size: 0.8rem;">
            Delete
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  // Attach button event listeners
  tbody.querySelectorAll(".toggle-avail-btn").forEach(btn => {
    btn.onclick = () => {
      toggleListingAvailability(btn.dataset.id);
    };
  });

  tbody.querySelectorAll(".delete-listing-btn").forEach(btn => {
    btn.onclick = () => {
      if (confirm("Are you sure you want to delete this listing?")) {
        deleteListing(btn.dataset.id);
      }
    };
  });
}

// Render Admin Moderation Table
function renderAdminListingsTable() {
  const tbody = document.getElementById("admin-listings-table-body");
  tbody.innerHTML = "";

  if (state.listings.length === 0) {
    tbody.innerHTML = `<tr><td colspan="6" style="text-align: center; color: var(--text-secondary);">No listings present.</td></tr>`;
    return;
  }

  state.listings.forEach(lst => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${lst.agentName}</strong><br><small>${lst.email}</small></td>
      <td><strong>${lst.title}</strong><br><small>${lst.area}, ${lst.town}</small></td>
      <td>₦ ${lst.price.toLocaleString()}</td>
      <td><span class="agent-status-badge ${lst.status === 'Approved' ? 'agent-active' : lst.status === 'Pending' ? 'agent-warned' : 'agent-banned'}">${lst.status}</span></td>
      <td><span class="agent-status-badge ${lst.availability === 'Available' ? 'agent-active' : 'agent-banned'}">${lst.availability}</span></td>
      <td>
        <div class="actions-cell">
          ${lst.status !== 'Approved' ? `<button class="btn btn-success btn-sm approve-btn" data-id="${lst.id}" style="padding: 6px 12px; font-size: 0.8rem;">Approve</button>` : ''}
          ${lst.status !== 'Rejected' ? `<button class="btn btn-danger btn-sm reject-btn" data-id="${lst.id}" style="padding: 6px 12px; font-size: 0.8rem;">Reject</button>` : ''}
          <button class="btn btn-secondary btn-sm toggle-avail-btn" data-id="${lst.id}" style="padding: 6px 12px; font-size: 0.8rem;">
            Mark as ${lst.availability === 'Available' ? 'Taken' : 'Available'}
          </button>
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".approve-btn").forEach(btn => {
    btn.onclick = () => {
      updateListingStatus(btn.dataset.id, "Approved");
    };
  });

  tbody.querySelectorAll(".reject-btn").forEach(btn => {
    btn.onclick = () => {
      updateListingStatus(btn.dataset.id, "Rejected");
    };
  });

  tbody.querySelectorAll(".toggle-avail-btn").forEach(btn => {
    btn.onclick = () => {
      toggleListingAvailability(btn.dataset.id);
    };
  });
}

// Render Admin Agents Table
function renderAdminAgentsTable() {
  const tbody = document.getElementById("admin-agents-table-body");
  tbody.innerHTML = "";

  state.agents.forEach(ag => {
    const activePostsCount = state.listings.filter(l => l.agentId === ag.id && l.status === "Approved").length;
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td><strong>${ag.name}</strong></td>
      <td>${ag.email}</td>
      <td><span class="agent-status-badge ${ag.status === 'Active' ? 'agent-active' : ag.status === 'Warned' ? 'agent-warned' : 'agent-banned'}">${ag.status}</span></td>
      <td>${activePostsCount}</td>
      <td>
        <div class="actions-cell">
          ${ag.status !== 'Warned' ? `<button class="btn btn-secondary btn-sm warn-agent-btn" data-id="${ag.id}" style="padding: 6px 12px; font-size: 0.8rem;">Warn</button>` : ''}
          ${ag.status !== 'Banned' ? `<button class="btn btn-danger btn-sm ban-agent-btn" data-id="${ag.id}" style="padding: 6px 12px; font-size: 0.8rem;">Ban Agent</button>` : ''}
          ${ag.status !== 'Active' ? `<button class="btn btn-success btn-sm activate-agent-btn" data-id="${ag.id}" style="padding: 6px 12px; font-size: 0.8rem;">Activate</button>` : ''}
        </div>
      </td>
    `;
    tbody.appendChild(tr);
  });

  tbody.querySelectorAll(".warn-agent-btn").forEach(btn => {
    btn.onclick = () => {
      updateAgentStatus(btn.dataset.id, "Warned");
    };
  });

  tbody.querySelectorAll(".ban-agent-btn").forEach(btn => {
    btn.onclick = () => {
      if (confirm("Banning this agent will instantly hide all their active posts from the explore board. Proceed?")) {
        updateAgentStatus(btn.dataset.id, "Banned");
      }
    };
  });

  tbody.querySelectorAll(".activate-agent-btn").forEach(btn => {
    btn.onclick = () => {
      updateAgentStatus(btn.dataset.id, "Active");
    };
  });
}

// --- 4. DATA MUTATION ACTIONS ---

function toggleFavorite(id) {
  const index = state.favorites.indexOf(id);
  if (index === -1) {
    state.favorites.push(id);
  } else {
    state.favorites.splice(index, 1);
  }
  saveFavorites();
  updateUI();
}

function toggleListingAvailability(id) {
  const lst = state.listings.find(l => l.id === id);
  if (lst) {
    lst.availability = lst.availability === "Available" ? "Taken" : "Available";
    saveListings();
    if (state.activeView === "dashboard") {
      renderDashboard();
    } else {
      updateUI();
    }
  }
}

function deleteListing(id) {
  state.listings = state.listings.filter(l => l.id !== id);
  saveListings();
  renderDashboard();
}

function updateListingStatus(id, newStatus) {
  const lst = state.listings.find(l => l.id === id);
  if (lst) {
    lst.status = newStatus;
    saveListings();
    renderDashboard();
  }
}

function updateAgentStatus(agentId, newStatus) {
  const ag = state.agents.find(a => a.id === agentId);
  if (ag) {
    ag.status = newStatus;
    saveAgents();
    renderDashboard();
  }
}

// --- 5. MODAL LOGIC & ACTIONS ---

function openDetailModal(id) {
  const lst = state.listings.find(l => l.id === id);
  if (!lst) return;

  state.currentDetailProperty = lst;

  // Header Title
  document.getElementById("detail-title").innerText = lst.title;

  // Media (simulating video or rendering image)
  const mediaContainer = document.getElementById("detail-gallery-container");
  if (lst.video) {
    // If we have a video link, render a simulated YouTube preview card
    mediaContainer.innerHTML = `
      <div style="position: relative; width: 100%; height: 100%; display: flex; flex-direction: column; justify-content: center; align-items: center; background: #000; color: white;">
        <img src="${lst.image}" style="position: absolute; top:0; left:0; width:100%; height:100%; object-fit:cover; opacity: 0.55;">
        <div style="position: relative; z-index: 1; text-align: center; padding: 20px;">
          <h4 style="margin-bottom: 12px; font-family:'Outfit';">Video Tour Available</h4>
          <a href="${lst.video}" target="_blank" class="btn btn-success" style="border-radius: 30px;">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><polygon points="5 3 19 12 5 21 5 3"></polygon></svg>
            Play Video Walkthrough
          </a>
        </div>
      </div>
    `;
  } else {
    mediaContainer.innerHTML = `<img src="${lst.image}" alt="${lst.title}">`;
  }

  // Badges (Available/Taken + Status)
  const badgesContainer = document.getElementById("detail-badges");
  badgesContainer.innerHTML = `
    <span class="card-badge ${lst.availability === 'Available' ? 'badge-available' : 'badge-taken'}">${lst.availability}</span>
    ${lst.status !== 'Approved' ? `<span class="card-badge badge-pending">${lst.status}</span>` : ''}
  `;

  // Info details
  document.getElementById("detail-modal-price").innerText = `₦ ${lst.price.toLocaleString()}`;
  document.getElementById("detail-modal-location").innerHTML = `
    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>
    <span>${lst.area}, ${lst.town} State Town</span>
  `;

  document.getElementById("detail-modal-features").innerHTML = `
    <span style="margin-right:16px;"><strong>Type:</strong> ${lst.type}</span>
    <span style="margin-right:16px;"><strong>Bedrooms:</strong> ${lst.bedrooms}</span>
    <span><strong>Bathrooms:</strong> ${lst.bathrooms}</span>
  `;

  document.getElementById("detail-modal-desc").innerText = lst.description;

  // Reveal block initialization
  const revealBtnWrap = document.getElementById("reveal-button-wrap");
  const contactBlock = document.getElementById("contact-info-block");

  revealBtnWrap.style.display = "block";
  contactBlock.classList.remove("active");

  document.getElementById("modal-detail").classList.add("active");
}

function closeDetailModal() {
  document.getElementById("modal-detail").classList.remove("active");
  state.currentDetailProperty = null;
}

// --- 6. AUTHENTICATION & LOGIN FORM HANDLERS ---
let authTabRole = "Seeker"; // Seeker vs Agent
let authMode = "Login"; // Login vs Register

function toggleAuthMode() {
  const submitBtn = document.getElementById("btn-auth-submit");
  const title = document.getElementById("auth-modal-title");
  const hint = document.getElementById("auth-mode-hint");
  const link = document.getElementById("auth-mode-link");
  const regFields = document.getElementById("register-fields");

  if (authMode === "Login") {
    authMode = "Register";
    title.innerText = "Register Account";
    submitBtn.innerText = "Create Account";
    hint.innerText = "Already have an account?";
    link.innerText = "Sign In";
    regFields.style.display = "block";
    document.getElementById("auth-name").required = true;
  } else {
    authMode = "Login";
    title.innerText = "Sign In";
    submitBtn.innerText = "Sign In";
    hint.innerText = "Don't have an account?";
    link.innerText = "Sign Up";
    regFields.style.display = "none";
    document.getElementById("auth-name").required = false;
  }
}

// --- 7. EVENT LISTENERS ---
document.addEventListener("DOMContentLoaded", () => {
  // Initialize state
  initAppState();

  // Navigation handlers
  document.getElementById("nav-logo").onclick = (e) => {
    e.preventDefault();
    state.activeView = "explore";
    updateUI();
  };

  document.getElementById("link-explore").onclick = () => {
    state.activeView = "explore";
    updateUI();
  };

  document.getElementById("link-favorites").onclick = () => {
    state.activeView = "favorites";
    updateUI();
  };

  document.getElementById("link-dashboard").onclick = () => {
    state.activeView = "dashboard";
    // Default tab based on role
    if (state.currentUser) {
      state.activeDashboardTab = state.currentUser.role === "Admin" ? "admin-moderate" : "agent-add";
    }
    updateUI();
  };

  // Search filter clicks
  document.getElementById("btn-search").onclick = () => {
    renderExploreListings();
  };

  // Dark mode toggle
  document.getElementById("theme-toggle").onclick = () => {
    const currentTheme = document.documentElement.getAttribute("data-theme");
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", nextTheme);
    localStorage.setItem("te_theme", nextTheme);
    updateThemeToggleIcon(nextTheme);
  };

  // Modal closers
  document.getElementById("btn-close-detail-modal").onclick = closeDetailModal;
  document.getElementById("btn-close-auth-modal").onclick = () => {
    document.getElementById("modal-auth").classList.remove("active");
  };
  document.getElementById("btn-close-agreement-modal").onclick = () => {
    document.getElementById("modal-agreement").classList.remove("active");
  };

  // Open auth modal
  document.getElementById("btn-login-trigger").onclick = () => {
    authMode = "Register"; // Force toggle to trigger clean "Login" initial view
    toggleAuthMode();
    document.getElementById("modal-auth").classList.add("active");
  };

  document.getElementById("btn-register-trigger").onclick = () => {
    authMode = "Login"; // Force toggle to trigger clean "Register" initial view
    toggleAuthMode();
    document.getElementById("modal-auth").classList.add("active");
  };

  // Auth tabs Seeker vs Agent
  document.getElementById("auth-tab-seeker").onclick = () => {
    authTabRole = "Seeker";
    document.getElementById("auth-tab-seeker").classList.add("active");
    document.getElementById("auth-tab-agent").classList.remove("active");
  };

  document.getElementById("auth-tab-agent").onclick = () => {
    authTabRole = "Agent";
    document.getElementById("auth-tab-agent").classList.add("active");
    document.getElementById("auth-tab-seeker").classList.remove("active");
  };

  document.getElementById("auth-mode-link").onclick = (e) => {
    e.preventDefault();
    toggleAuthMode();
  };

  // Logout
  document.getElementById("btn-logout").onclick = () => {
    state.currentUser = null;
    saveUserSession();
    state.activeView = "explore";
    updateUI();
  };

  // Admin Fast Bypass
  document.getElementById("btn-admin-bypass").onclick = () => {
    state.currentUser = {
      id: "admin-superuser",
      name: "Platform Owner Admin",
      email: "admin@homeinhands.gov.ng",
      role: "Admin"
    };
    saveUserSession();
    document.getElementById("modal-auth").classList.remove("active");
    state.activeView = "explore";
    updateUI();
  };

  // Handle Auth submission
  document.getElementById("form-auth").onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById("auth-email").value;
    const name = document.getElementById("auth-name").value || email.split('@')[0];

    // Simulating authentication
    if (authMode === "Register") {
      if (authTabRole === "Agent") {
        const newAgentId = `agent-${Date.now()}`;
        // Create Agent Profile
        const newAgent = { id: newAgentId, name: name, email: email, status: "Active" };
        state.agents.push(newAgent);
        saveAgents();
        
        state.currentUser = { id: newAgentId, name: name, email: email, role: "Agent" };
      } else {
        state.currentUser = { id: `seeker-${Date.now()}`, name: name, email: email, role: "Seeker" };
      }
    } else {
      // Login simulation - look up existing agent first
      const existingAgent = state.agents.find(a => a.email.toLowerCase() === email.toLowerCase());
      if (existingAgent) {
        if (existingAgent.status === "Banned") {
          alert("Your Agent account has been banned due to violation of platform terms.");
          return;
        }
        state.currentUser = { id: existingAgent.id, name: existingAgent.name, email: existingAgent.email, role: "Agent" };
      } else {
        // Fallback or Seeker login
        state.currentUser = { id: `seeker-${Date.now()}`, name: name, email: email, role: "Seeker" };
      }
    }

    saveUserSession();
    document.getElementById("modal-auth").classList.remove("active");
    updateUI();
  };

  // Handle Agent Upload Property submission
  document.getElementById("form-add-property").onsubmit = (e) => {
    e.preventDefault();

    if (!state.currentUser || state.currentUser.role !== "Agent") {
      alert("Only registered Agents can upload listings.");
      return;
    }

    // Check if agent is currently banned
    const agentProfile = state.agents.find(a => a.id === state.currentUser.id);
    if (agentProfile && agentProfile.status === "Banned") {
      alert("Cannot post listings. Your agent account is Banned.");
      return;
    }

    const title = document.getElementById("prop-title").value;
    const price = parseInt(document.getElementById("prop-price").value);
    const type = document.getElementById("prop-type").value;
    const town = document.getElementById("prop-town").value;
    const area = document.getElementById("prop-area").value;
    const bedrooms = parseInt(document.getElementById("prop-bedrooms").value) || 0;
    const bathrooms = parseInt(document.getElementById("prop-bathrooms").value) || 0;
    const image = document.getElementById("prop-image").value;
    const video = document.getElementById("prop-video").value;
    const description = document.getElementById("prop-description").value;
    const phone = document.getElementById("prop-phone").value;
    const email = document.getElementById("prop-email").value;

    const newListing = {
      id: `lst-${Date.now()}`,
      title,
      price,
      type,
      town,
      area,
      bedrooms,
      bathrooms,
      image,
      video,
      description,
      phone,
      email,
      agentId: state.currentUser.id,
      agentName: state.currentUser.name,
      status: "Pending", // Needs Admin approval
      availability: "Available"
    };

    state.listings.push(newListing);
    saveListings();

    alert("Property submitted successfully! It is now pending admin verification.");
    document.getElementById("form-add-property").reset();
    
    // Switch to My Listings management panel
    switchDashboardTab("agent-manage");
  };

  // Contact Reveal protection system
  document.getElementById("btn-reveal-contact").onclick = () => {
    // 1. Must be registered/logged-in
    if (!state.currentUser) {
      alert("Please login or create a free account to agree to terms and reveal contact details.");
      document.getElementById("modal-detail").classList.remove("active");
      
      authMode = "Register";
      toggleAuthMode();
      document.getElementById("modal-auth").classList.add("active");
      return;
    }

    // 2. Open terms agreement modal
    document.getElementById("checkbox-agree").checked = false;
    document.getElementById("btn-agreement-submit").disabled = true;
    document.getElementById("modal-agreement").classList.add("active");
  };

  document.getElementById("checkbox-agree").onchange = (e) => {
    document.getElementById("btn-agreement-submit").disabled = !e.target.checked;
  };

  document.getElementById("btn-agreement-cancel").onclick = () => {
    document.getElementById("modal-agreement").classList.remove("active");
  };

  document.getElementById("btn-agreement-submit").onclick = () => {
    document.getElementById("modal-agreement").classList.remove("active");
    
    if (state.currentDetailProperty) {
      // Reveal details inside detail modal
      document.getElementById("revealed-phone").innerText = state.currentDetailProperty.phone;
      document.getElementById("revealed-email").innerText = state.currentDetailProperty.email;

      document.getElementById("reveal-button-wrap").style.display = "none";
      document.getElementById("contact-info-block").classList.add("active");
    }
  };
});

function updateThemeToggleIcon(theme) {
  const moon = document.getElementById("theme-icon-moon");
  const sun = document.getElementById("theme-icon-sun");
  if (theme === "dark") {
    moon.style.display = "none";
    sun.style.display = "block";
  } else {
    moon.style.display = "block";
    sun.style.display = "none";
  }
}
