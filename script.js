
const DEMO_DATA = {
  investors: [
    {
      id: "demo_investor",
      name: "Alex Johnson",
      email: "alex@example.com",
      avatar: "https://randomuser.me/api/portraits/men/32.jpg",
      bio: "Angel investor focused on tech startups",
      password: "test123"
    },
    {
      id: "investor2",
      name: "Sarah Williams",
      email: "sarah@example.com",
      avatar: "https://randomuser.me/api/portraits/women/44.jpg",
      bio: "VC partner specializing in healthcare",
      password: "test123"
    }
  ],
  startups: [
      {
      id: "demo_startup",
      name: "Tech Innovators",
      description: "Revolutionizing AI for small businesses",
      industry: "tech",
      logo: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=200&q=80",
      location: "San Francisco",
      website: "https://techinnovators.example.com",
      password: "test123"
    },
    {
      id: "greenenergy",
      name: "Green Energy Solutions",
      description: "Sustainable energy solutions for urban areas",
      industry: "energy",
      logo: "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=crop&w=200&q=80",
      location: "New York",
      website: "https://greenenergy.example.com",
      password: "test123"
    },
    {
      id: "healthplus",
      name: "HealthPlus",
      description: "AI-powered telemedicine platform",
      industry: "health",
      logo: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=200&q=80",
      location: "Boston",
      website: "https://healthplus.example.com",
      password: "test123"
    },
    {
      id: "edutech",
      name: "EduTech Labs",
      description: "VR-based education solutions for schools",
      industry: "education",
      logo: "https://images.unsplash.com/photo-1589466725882-f47191476e8c?auto=format&fit=crop&w=200&q=80",
      location: "Austin",
      website: "https://edutech.example.com",
      password: "test123"
    },
    {
      id: "fintechx",
      name: "FinTech X",
      description: "Mobile banking for the unbanked",
      industry: "finance",
      logo: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=200&q=80",
      location: "Chicago",
      website: "https://fintechx.example.com",
      password: "test123"
    },
  
    {
      id: "travelmate",
      name: "TravelMate",
      description: "Personalized travel planning platform",
      industry: "travel",
      logo: "https://images.unsplash.com/photo-1503917988258-f87a78e3c995?auto=format&fit=crop&w=200&q=80",
      location: "Miami",
      website: "https://travelmate.example.com",
      password: "test123"
    },
    {
      id: "solartech",
      name: "SolarTech",
      description: "Affordable solar solutions for homes",
      industry: "energy",
      logo: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=200&q=80",
      location: "Phoenix",
      website: "https://solartech.example.com",
      password: "test123"
    }
  ],
  investments: [],
  messages: [
    {
      id: "msg1",
      senderType: "investor",
      senderId: "demo_investor",
      receiverId: "demo_startup",
      text: "Hi there, I'm interested in learning more about your AI solution.",
      timestamp: "2023-05-10T10:30:00",
      read: true
    },
    {
      id: "msg2",
      senderType: "startup",
      senderId: "demo_startup",
      receiverId: "demo_investor",
      text: "Hello Alex! Thanks for reaching out. What would you like to know?",
      timestamp: "2023-05-10T11:45:00",
      read: true
    }
  ]
};

// Initialize localStorage with demo data
function initializeData() {
  if (!localStorage.getItem("investors") || 
      !localStorage.getItem("startups") || 
      !localStorage.getItem("investments")) {
    // Reset all data to ensure fresh demo data loads
    localStorage.setItem("investors", JSON.stringify(DEMO_DATA.investors));
    localStorage.setItem("startups", JSON.stringify(DEMO_DATA.startups));
    localStorage.setItem("investments", JSON.stringify(DEMO_DATA.investments));
    localStorage.setItem("messages", JSON.stringify(DEMO_DATA.messages));
    console.log("Fresh demo data loaded with", DEMO_DATA.startups.length, "startups");
  }
}

// Auth Functions
function login(userType) {
  const idField = userType === "investor" ? "investor-id" : "startup-id";
  const passwordField = userType === "investor" ? "investor-password" : "startup-password";
  
  const id = document.getElementById(idField).value.trim();
  const password = document.getElementById(passwordField).value;
  
  const users = JSON.parse(localStorage.getItem(userType === "investor" ? "investors" : "startups"));
  const user = users.find(u => u.id === id && u.password === password);
  
  if (user) {
    localStorage.setItem("currentUser", JSON.stringify({
      type: userType,
      id: user.id,
      name: user.name
    }));
    window.location.href = `${userType}-dashboard.html`;
  } else {
    document.getElementById("login-msg").textContent = "Invalid credentials. Please try again.";
  }
}

function logout() {
  localStorage.removeItem("currentUser");
  window.location.href = "index.html";
}

function checkAuth() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) {
    window.location.href = "index.html";
  }
  return currentUser;
}

// Dashboard Functions
function loadInvestorDashboard() {
  const currentUser = checkAuth();
  if (currentUser.type !== "investor") return;
  
  document.getElementById("username").textContent = currentUser.name;
  
  // Load all data
  const allStartups = JSON.parse(localStorage.getItem("startups")) || [];
  const allInvestments = JSON.parse(localStorage.getItem("investments")) || [];
  
  console.log("Loaded", allStartups.length, "startups from storage");
  
  // Filter investments for current user
  const userInvestments = allInvestments.filter(i => i.investorId === currentUser.id);
  const investedStartupIds = userInvestments.map(i => i.startupId);
  
  // Available startups are those not invested in yet
  const availableStartups = allStartups.filter(s => !investedStartupIds.includes(s.id));
  
  console.log("Available startups:", availableStartups.map(s => s.name));
  
  // Calculate stats
  const totalInvested = userInvestments.reduce((sum, inv) => sum + inv.amount, 0);
  const startupCount = new Set(userInvestments.map(i => i.startupId)).size;
  
  document.getElementById("total-invested").textContent = `₹${totalInvested.toLocaleString()}`;
  document.getElementById("startup-count").textContent = startupCount;
  
  // Render the data
  renderStartups(availableStartups);
  renderInvestments(userInvestments, allStartups);
  updateUnreadCounts();
  setupSearch();
}

function loadStartupDashboard() {
  const currentUser = checkAuth();
  if (currentUser.type !== "startup") return;
  
  const startup = JSON.parse(localStorage.getItem("startups")).find(s => s.id === currentUser.id);
  if (!startup) return;
  
  // Update profile display
  document.getElementById("startup-name").textContent = startup.name;
  document.getElementById("startup-name-display").textContent = startup.name;
  document.getElementById("startup-description").textContent = startup.description;
  document.getElementById("startup-industry").textContent = startup.industry;
  document.getElementById("startup-location").textContent = startup.location;
  document.getElementById("startup-website").textContent = startup.website;
  document.getElementById("startup-website").href = startup.website;
  document.getElementById("startup-logo").src = startup.logo;
  
  // Calculate funding stats
  const investments = JSON.parse(localStorage.getItem("investments")).filter(i => i.startupId === currentUser.id);
  const investors = JSON.parse(localStorage.getItem("investors"));
  
  const totalRaised = investments.reduce((sum, inv) => sum + inv.amount, 0);
  const investorCount = new Set(investments.map(i => i.investorId)).size;
  
  document.getElementById("total-raised").textContent = `₹${totalRaised.toLocaleString()}`;
  document.getElementById("investor-count").textContent = investorCount;
  
  // Load investors (grouped by investor with total amount)
  const investorMap = new Map();
  investments.forEach(inv => {
    const investor = investors.find(i => i.id === inv.investorId);
    if (investor) {
      if (!investorMap.has(inv.investorId)) {
        investorMap.set(inv.investorId, {
          ...investor,
          totalAmount: 0,
          investments: []
        });
      }
      const investorData = investorMap.get(inv.investorId);
      investorData.totalAmount += inv.amount;
      investorData.investments.push(inv);
    }
  });
  
  renderInvestors(Array.from(investorMap.values()));
  loadRecentMessages(currentUser.id, "startup");
  updateUnreadCounts();
}

// Search Functionality
function setupSearch() {
  const searchInput = document.getElementById("search-input");
  const searchBtn = document.getElementById("search-btn");
  const industryFilter = document.getElementById("industry-filter");
  
  const performSearch = () => {
    const searchTerm = searchInput.value.toLowerCase();
    const industry = industryFilter.value;
    
    const startups = JSON.parse(localStorage.getItem("startups"));
    const investments = JSON.parse(localStorage.getItem("investments"));
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
    
    const investedStartupIds = investments
      .filter(i => i.investorId === currentUser.id)
      .map(i => i.startupId);
    
    const availableStartups = startups.filter(s => !investedStartupIds.includes(s.id));
    
    const filteredStartups = availableStartups.filter(startup => {
      const matchesSearch = startup.name.toLowerCase().includes(searchTerm) || 
                          startup.description.toLowerCase().includes(searchTerm) ||
                          startup.industry.toLowerCase().includes(searchTerm);
      const matchesIndustry = industry === "" || startup.industry === industry;
      return matchesSearch && matchesIndustry;
    });
    
    renderStartups(filteredStartups);
  };
  
  searchInput.addEventListener("input", performSearch);
  searchBtn.addEventListener("click", performSearch);
  industryFilter.addEventListener("change", performSearch);
}

// Rendering Functions
function renderStartups(startups) {
  const container = document.getElementById("startup-grid");
  if (!container) return;
  
  container.innerHTML = startups.map(startup => `
    <div class="startup-card" data-id="${startup.id}">
      <img src="${startup.logo}" alt="${startup.name}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="startup-info">
        <h3>${startup.name}</h3>
        <span class="industry ${startup.industry}">${startup.industry}</span>
        <p>${startup.description}</p>
      </div>
      <div class="startup-actions">
        <button class="btn primary invest-btn" data-id="${startup.id}">Invest</button>
        <button class="btn outline message-btn" data-id="${startup.id}">Message</button>
      </div>
    </div>
  `).join("");
  
  // Add event listeners
  document.querySelectorAll(".invest-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const startupId = this.getAttribute("data-id");
      openInvestmentModal(startupId);
    });
  });
  
  document.querySelectorAll(".message-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const startupId = this.getAttribute("data-id");
      startNewConversation(startupId);
    });
  });
}

function renderInvestments(investments, startups) {
  const container = document.getElementById("investments-grid");
  if (!container) return;
  
  // Group investments by startup
  const investmentMap = new Map();
  investments.forEach(inv => {
    if (!investmentMap.has(inv.startupId)) {
      investmentMap.set(inv.startupId, {
        startup: startups.find(s => s.id === inv.startupId),
        totalAmount: 0,
        investments: []
      });
    }
    const startupData = investmentMap.get(inv.startupId);
    startupData.totalAmount += inv.amount;
    startupData.investments.push(inv);
  });
  
  const groupedInvestments = Array.from(investmentMap.values());
  
  container.innerHTML = groupedInvestments.map(data => {
    const startup = data.startup;
    if (!startup) return "";
    
    // Get most recent investment date
    const latestDate = data.investments.reduce((latest, inv) => {
      return new Date(inv.date) > new Date(latest) ? inv.date : latest;
    }, data.investments[0].date);
    
    return `
      <div class="investment-card">
        <img src="${startup.logo}" alt="${startup.name}" onerror="this.src='https://via.placeholder.com/200'">
        <div class="investment-info">
          <h3>${startup.name}</h3>
          <div class="investment-details">
            <div>
              <span>Total Invested</span>
              <strong>₹${data.totalAmount.toLocaleString()}</strong>
            </div>
            <div>
              <span>Investments</span>
              <strong>${data.investments.length}</strong>
            </div>
            <div>
              <span>Last Date</span>
              <strong>${formatDate(latestDate)}</strong>
            </div>
          </div>
        </div>
        <div class="investment-actions">
          <button class="btn primary add-investment-btn" data-id="${startup.id}">Add More</button>
          <button class="btn outline message-btn" data-id="${startup.id}">Message</button>
        </div>
      </div>
    `;
  }).join("");
  
  // Add event listeners to message buttons
  document.querySelectorAll(".message-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const startupId = this.getAttribute("data-id");
      startNewConversation(startupId);
    });
  });
  
  // Add event listeners to add investment buttons
  document.querySelectorAll(".add-investment-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const startupId = this.getAttribute("data-id");
      openAddInvestmentModal(startupId);
    });
  });
}

function renderInvestors(investors) {
  const container = document.getElementById("investors-grid");
  if (!container) return;
  
  container.innerHTML = investors.map(inv => `
    <div class="investor-card">
      <img src="${inv.avatar}" alt="${inv.name}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="investor-info">
        <h3>${inv.name}</h3>
        <div class="investor-details">
          <div>
            <span>Total Invested</span>
            <strong>₹${inv.totalAmount.toLocaleString()}</strong>
          </div>
          <div>
            <span>Investments</span>
            <strong>${inv.investments.length}</strong>
          </div>
        </div>
      </div>
      <div class="investor-actions">
        <button class="btn primary message-btn" data-id="${inv.id}">Message</button>
      </div>
    </div>
  `).join("");
  
  // Add event listeners to message buttons
  document.querySelectorAll(".message-btn").forEach(btn => {
    btn.addEventListener("click", function() {
      const investorId = this.getAttribute("data-id");
      startNewConversation(investorId);
    });
  });
}

// Investment Modal Functions
function openInvestmentModal(startupId) {
  const startups = JSON.parse(localStorage.getItem("startups"));
  const startup = startups.find(s => s.id === startupId);
  
  if (!startup) return;
  
  document.getElementById("modal-startup-info").innerHTML = `
    <div class="startup-card" data-id="${startup.id}">
      <img src="${startup.logo}" alt="${startup.name}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="startup-info">
        <h3>${startup.name}</h3>
        <span class="industry ${startup.industry}">${startup.industry}</span>
        <p>${startup.description}</p>
      </div>
    </div>
  `;
  
  document.getElementById("investment-modal").style.display = "flex";
}

function openAddInvestmentModal(startupId) {
  const startups = JSON.parse(localStorage.getItem("startups"));
  const startup = startups.find(s => s.id === startupId);
  
  if (!startup) return;
  
  document.getElementById("add-investment-startup-info").innerHTML = `
    <div class="startup-card" data-id="${startup.id}">
      <img src="${startup.logo}" alt="${startup.name}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="startup-info">
        <h3>${startup.name}</h3>
        <span class="industry ${startup.industry}">${startup.industry}</span>
        <p>${startup.description}</p>
      </div>
    </div>
  `;
  
  document.getElementById("add-investment-modal").style.display = "flex";
}

function closeInvestmentModal() {
  document.getElementById("investment-modal").style.display = "none";
  document.getElementById("add-investment-modal").style.display = "none";
}

function initInvestmentModal() {
  const modals = document.querySelectorAll(".modal");
  const closeBtns = document.querySelectorAll(".close-modal");
  const cancelBtns = document.querySelectorAll(".cancel-btn");
  
  closeBtns.forEach(btn => {
    btn.addEventListener("click", closeInvestmentModal);
  });
  
  cancelBtns.forEach(btn => {
    btn.addEventListener("click", closeInvestmentModal);
  });
  
  window.addEventListener("click", (e) => {
    if (Array.from(modals).some(modal => e.target === modal)) {
      closeInvestmentModal();
    }
  });
  
  const investmentForm = document.getElementById("investment-form");
  if (investmentForm) {
    investmentForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const startupId = document.querySelector("#modal-startup-info .startup-card").getAttribute("data-id");
      const amount = parseInt(document.getElementById("investment-amount").value);
      const notes = document.getElementById("investment-notes").value;
      
      const investments = JSON.parse(localStorage.getItem("investments"));
      const newInvestment = {
        investorId: currentUser.id,
        startupId: startupId,
        amount: amount,
        date: new Date().toISOString().split('T')[0],
        notes: notes
      };
      
      investments.push(newInvestment);
      localStorage.setItem("investments", JSON.stringify(investments));
      
      // Send automatic message
      const messages = JSON.parse(localStorage.getItem("messages"));
      const newMessage = {
        id: `msg${Date.now()}`,
        senderType: "investor",
        senderId: currentUser.id,
        receiverId: startupId,
        text: `I've invested ₹${amount.toLocaleString()} in your startup! ${notes ? 'Note: ' + notes : ''}`,
        timestamp: new Date().toISOString(),
        read: false
      };
      
      messages.push(newMessage);
      localStorage.setItem("messages", JSON.stringify(messages));
      
      closeInvestmentModal();
      loadInvestorDashboard();
      updateUnreadCounts();
    });
  }
  
  const addInvestmentForm = document.getElementById("add-investment-form");
  if (addInvestmentForm) {
    addInvestmentForm.addEventListener("submit", function(e) {
      e.preventDefault();
      
      const currentUser = JSON.parse(localStorage.getItem("currentUser"));
      const startupId = document.querySelector("#add-investment-startup-info .startup-card").getAttribute("data-id");
      const amount = parseInt(document.getElementById("add-investment-amount").value);
      const notes = document.getElementById("add-investment-notes").value;
      
      const investments = JSON.parse(localStorage.getItem("investments"));
      const newInvestment = {
        investorId: currentUser.id,
        startupId: startupId,
        amount: amount,
        date: new Date().toISOString().split('T')[0],
        notes: notes
      };
      
      investments.push(newInvestment);
      localStorage.setItem("investments", JSON.stringify(investments));
      
      // Send automatic message
      const messages = JSON.parse(localStorage.getItem("messages"));
      const newMessage = {
        id: `msg${Date.now()}`,
        senderType: "investor",
        senderId: currentUser.id,
        receiverId: startupId,
        text: `I've added ₹${amount.toLocaleString()} more to my investment! ${notes ? 'Note: ' + notes : ''}`,
        timestamp: new Date().toISOString(),
        read: false
      };
      
      messages.push(newMessage);
      localStorage.setItem("messages", JSON.stringify(messages));
      
      closeInvestmentModal();
      loadInvestorDashboard();
      updateUnreadCounts();
    });
  }
}

function loadConversations() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;
  
  const messages = JSON.parse(localStorage.getItem("messages"));
  const partners = currentUser.type === "investor" ? 
    JSON.parse(localStorage.getItem("startups")) : 
    JSON.parse(localStorage.getItem("investors"));
  
  // Get unique conversation partners
  const partnersMap = new Map();
  messages.forEach(msg => {
    if (msg.senderId === currentUser.id || msg.receiverId === currentUser.id) {
      const partnerId = msg.senderId === currentUser.id ? msg.receiverId : msg.senderId;
      if (!partnersMap.has(partnerId) || 
          new Date(msg.timestamp) > new Date(partnersMap.get(partnerId).timestamp)) {
        const partner = partners.find(p => p.id === partnerId);
        if (partner) {
          partnersMap.set(partnerId, {
            ...msg,
            partnerName: partner.name,
            partnerAvatar: partner.logo || partner.avatar
          });
        }
      }
    }
  });
  
  // Convert to array and sort by timestamp
  const conversations = Array.from(partnersMap.values())
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));
  
  // Render conversations
  const container = document.getElementById("conversations");
  if (!container) return;
  
  container.innerHTML = conversations.map(conv => `
    <div class="conversation" data-id="${conv.senderId === currentUser.id ? conv.receiverId : conv.senderId}">
      <img src="${conv.partnerAvatar}" alt="${conv.partnerName}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="conversation-info">
        <h4>${conv.partnerName}</h4>
        <p class="last-message">${conv.text}</p>
        <span class="timestamp">${formatDate(conv.timestamp)}</span>
      </div>
    </div>
  `).join("");
  
  // Add click event to conversations
  document.querySelectorAll(".conversation").forEach(conv => {
    conv.addEventListener("click", function() {
      const partnerId = this.getAttribute("data-id");
      loadMessages(partnerId);
    });
  });
  
  // Check for partner ID in URL
  const urlParams = new URLSearchParams(window.location.search);
  const partnerId = urlParams.get('partner');
  if (partnerId) {
    loadMessages(partnerId);
  }
}

function loadMessages(partnerId) {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;
  
  const messages = JSON.parse(localStorage.getItem("messages"));
  const partners = currentUser.type === "investor" ? 
    JSON.parse(localStorage.getItem("startups")) : 
    JSON.parse(localStorage.getItem("investors"));
  
  const partner = partners.find(u => u.id === partnerId);
  if (!partner) return;
  
  // Update partner info
  document.getElementById("partner-name").textContent = partner.name;
  document.getElementById("partner-avatar").src = partner.logo || partner.avatar;
  
  // Filter and sort messages
  const conversationMessages = messages.filter(msg => 
    (msg.senderId === currentUser.id && msg.receiverId === partnerId) ||
    (msg.receiverId === currentUser.id && msg.senderId === partnerId)
  ).sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
  
  // Mark messages as read
  conversationMessages.forEach(msg => {
    if (msg.receiverId === currentUser.id && !msg.read) {
      msg.read = true;
    }
  });
  localStorage.setItem("messages", JSON.stringify(messages));
  
  // Render messages
  const container = document.getElementById("messages");
  container.innerHTML = conversationMessages.map(msg => `
    <div class="message ${msg.senderId === currentUser.id ? "sent" : "received"}">
      <div class="message-content">${msg.text}</div>
      <div class="message-time">${formatTime(msg.timestamp)}</div>
    </div>
  `).join("");
  
  // Scroll to bottom
  container.scrollTop = container.scrollHeight;
  updateUnreadCounts();
}

function sendMessage() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;
  
  const partnerId = document.querySelector(".conversation.active")?.getAttribute("data-id") || 
                   new URLSearchParams(window.location.search).get('partner');
  const messageInput = document.getElementById("message-input");
  const text = messageInput.value.trim();
  
  if (!partnerId || !text) return;
  
  const messages = JSON.parse(localStorage.getItem("messages"));
  const newMessage = {
    id: `msg${Date.now()}`,
    senderType: currentUser.type,
    senderId: currentUser.id,
    receiverId: partnerId,
    text,
    timestamp: new Date().toISOString(),
    read: false
  };
  
  messages.push(newMessage);
  localStorage.setItem("messages", JSON.stringify(messages));
  
  messageInput.value = "";
  loadMessages(partnerId);
}

function loadRecentMessages(userId, userType) {
  const messages = JSON.parse(localStorage.getItem("messages"));
  const partners = userType === "startup" ? 
    JSON.parse(localStorage.getItem("investors")) : 
    JSON.parse(localStorage.getItem("startups"));
  
  // Get last message with each partner
  const recentMessages = [];
  const seenPartners = new Set();
  
  messages
    .filter(msg => 
      (msg.senderId === userId || msg.receiverId === userId)
    )
    .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
    .forEach(msg => {
      const partnerId = msg.senderId === userId ? msg.receiverId : msg.senderId;
      if (!seenPartners.has(partnerId)) {
        const partner = partners.find(p => p.id === partnerId);
        if (partner) {
          recentMessages.push({
            partner,
            message: msg
          });
          seenPartners.add(partnerId);
        }
      }
    });
  
  // Display recent messages
  const container = document.getElementById("messages-preview");
  if (!container) return;
  
  container.innerHTML = recentMessages.slice(0, 3).map(item => `
    <div class="message-preview" data-id="${item.partner.id}">
      <img src="${item.partner.avatar || item.partner.logo}" alt="${item.partner.name}" onerror="this.src='https://via.placeholder.com/200'">
      <div class="message-preview-content">
        <h4>${item.partner.name}</h4>
        <p>${item.message.text}</p>
      </div>
      <span class="message-preview-time">${formatTime(item.message.timestamp)}</span>
    </div>
  `).join("");
  
  // Add click event to message previews
  document.querySelectorAll(".message-preview").forEach(preview => {
    preview.addEventListener("click", function() {
      const partnerId = this.getAttribute("data-id");
      window.location.href = `messaging.html?partner=${partnerId}`;
    });
  });
}

function startNewConversation(partnerId) {
  window.location.href = `messaging.html?partner=${partnerId}`;
}

// Utility Functions
function formatDate(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
}

function formatTime(timestamp) {
  const date = new Date(timestamp);
  return date.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
}

function updateUnreadCounts() {
  const currentUser = JSON.parse(localStorage.getItem("currentUser"));
  if (!currentUser) return;
  
  const messages = JSON.parse(localStorage.getItem("messages"));
  const unreadMessages = messages.filter(msg => 
    msg.receiverId === currentUser.id && !msg.read
  );
  
  const countElements = document.querySelectorAll(".notification span, #message-count");
  countElements.forEach(el => {
    el.textContent = unreadMessages.length;
  });
}

// Event Listeners
document.addEventListener("DOMContentLoaded", function() {
  initializeData();
  
  // Set up login forms
  const investorLoginForm = document.getElementById("investor-login-form");
  const startupLoginForm = document.getElementById("startup-login-form");
  
  if (investorLoginForm) {
    investorLoginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      login("investor");
    });
  }
  
  if (startupLoginForm) {
    startupLoginForm.addEventListener("submit", function(e) {
      e.preventDefault();
      login("startup");
    });
  }
  
  // Set up dashboard loading
  if (document.body.classList.contains("investor-dashboard")) {
    loadInvestorDashboard();
    initInvestmentModal();
  }
  
  if (document.body.classList.contains("startup-dashboard")) {
    loadStartupDashboard();
  }
  
  // Set up messaging
  if (document.body.classList.contains("messaging")) {
    loadConversations();
    
    const messageForm = document.getElementById("message-form");
    if (messageForm) {
      messageForm.addEventListener("submit", function(e) {
        e.preventDefault();
        sendMessage();
      });
    }
    
    const backLink = document.getElementById("back-link");
    if (backLink) {
      backLink.addEventListener("click", function(e) {
        e.preventDefault();
        const currentUser = JSON.parse(localStorage.getItem("currentUser"));
        window.location.href = `${currentUser.type}-dashboard.html`;
      });
    }
  }
  
  // Mobile menu toggle
  const mobileMenuBtn = document.querySelector(".mobile-menu-btn");
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener("click", function() {
      document.querySelector("nav .nav-links").classList.toggle("show");
    });
  }
});