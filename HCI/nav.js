// Shared nav helpers
function farmerNav(active) {
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-icon">🌾</div>
      <span>AGRI<em>Trend</em></span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Main</div>
      <a href="farmer-dashboard.html" class="nav-link ${active==='dashboard'?'active':''}">
        <span class="nav-icon">📊</span> Dashboard
      </a>
      <a href="price-explorer.html" class="nav-link ${active==='prices'?'active':''}">
        <span class="nav-icon">📈</span> Price Explorer
      </a>
      <a href="my-harvest.html" class="nav-link ${active==='listings'?'active':''}">
        <span class="nav-icon">🌿</span> My Listings
      </a>
      <a href="create-listing.html" class="nav-link ${active==='create'?'active':''}">
        <span class="nav-icon">➕</span> Create Listing
      </a>
      <div class="nav-section-label">Trade</div>
      <a href="buyer-requests.html" class="nav-link ${active==='requests'?'active':''}">
        <span class="nav-icon">📩</span> Buyer Requests
      </a>
      <a href="chat.html" class="nav-link ${active==='chat'?'active':''}">
        <span class="nav-icon">💬</span> Messages
      </a>
      <a href="sales-history.html" class="nav-link ${active==='sales'?'active':''}">
        <span class="nav-icon">🧾</span> Sales History
      </a>
      <div class="nav-section-label">Account</div>
      <a href="#" class="nav-link ${active==='notifs'?'active':''}">
        <span class="nav-icon">🔔</span> Notifications
      </a>
      <a href="profile-setup.html" class="nav-link ${active==='profile'?'active':''}">
        <span class="nav-icon">👤</span> Profile & Settings
      </a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar">JD</div>
      <div class="user-info">
        <div class="user-name">Juan Dela Cruz</div>
        <div class="user-role">Farmer · Quezon</div>
      </div>
    </div>
  </aside>`;
}

function vendorNav(active) {
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-icon">🌾</div>
      <span>AGRI<em>Trend</em></span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Main</div>
      <a href="vendor-side.html" class="nav-link ${active==='dashboard'?'active':''}">
        <span class="nav-icon">🏪</span> Dashboard
      </a>
      <a href="price-explorer.html" class="nav-link ${active==='browse'?'active':''}">
        <span class="nav-icon">🔍</span> Browse Harvests
      </a>
      <a href="#" class="nav-link ${active==='farmers'?'active':''}">
        <span class="nav-icon">🧑‍🌾</span> Farmer Profiles
      </a>
      <div class="nav-section-label">Orders</div>
      <a href="#" class="nav-link ${active==='offer'?'active':''}">
        <span class="nav-icon">💼</span> Make Offer
      </a>
      <a href="sales-history.html" class="nav-link ${active==='orders'?'active':''}">
        <span class="nav-icon">📦</span> My Orders
      </a>
      <a href="profile-setup.html" class="nav-link ${active==='suppliers'?'active':''}">
        <span class="nav-icon">⭐</span> My Suppliers
      </a>
      <a href="sales-history.html" class="nav-link ${active==='history'?'active':''}">
        <span class="nav-icon">📋</span> Purchase History
      </a>
      <div class="nav-section-label">Account</div>
      <a href="#" class="nav-link ${active==='notifs'?'active':''}">
        <span class="nav-icon">🔔</span> Notifications
      </a>
      <a href="profile-setup.html" class="nav-link ${active==='profile'?'active':''}">
        <span class="nav-icon">👤</span> Profile & Settings
      </a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar">MA</div>
      <div class="user-info">
        <div class="user-name">Maria Andrada</div>
        <div class="user-role">Vendor · Lucena</div>
      </div>
    </div>
  </aside>`;
}

function adminNav(active) {
  return `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <div class="logo-icon">🌾</div>
      <span>AGRI<em>Trend</em></span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section-label">Admin Panel</div>
      <a href="A1-admin-dashboard.html" class="nav-link ${active==='dashboard'?'active':''}">
        <span class="nav-icon">📊</span> Dashboard
      </a>
      <a href="A2-verification-queue.html" class="nav-link ${active==='queue'?'active':''}">
        <span class="nav-icon">✅</span> Verification Queue
      </a>
      <a href="A3-listing-moderation.html" class="nav-link ${active==='moderation'?'active':''}">
        <span class="nav-icon">🛡️</span> Listing Moderation
      </a>
      <div class="nav-section-label">Manage</div>
      <a href="#" class="nav-link"><span class="nav-icon">👥</span> Users</a>
      <a href="#" class="nav-link"><span class="nav-icon">📈</span> Reports</a>
      <a href="#" class="nav-link"><span class="nav-icon">⚙️</span> Settings</a>
    </nav>
    <div class="sidebar-user">
      <div class="avatar">AD</div>
      <div class="user-info">
        <div class="user-name">Admin</div>
        <div class="user-role">Super Admin</div>
      </div>
    </div>
  </aside>`;
}
