/**
 * Projex – Main Application Script
 * Handles: Theme, Sidebar, Navigation, Layout, Icons
 */

(function() {
  'use strict';

  // ==========================================
  // DOM REFS
  // ==========================================
  const dom = {
    sidebar: document.getElementById('sidebar'),
    navbar: document.getElementById('navbar'),
    mainContent: document.getElementById('mainContent'),
    overlay: document.getElementById('sidebar-overlay'),
    openBtn: document.getElementById('openSidebar'),
    closeBtn: document.getElementById('closeSidebar'),
    collapseBtn: document.getElementById('collapseToggle'),
    themeToggle: document.getElementById('themeToggle'),
    pageTitle: document.getElementById('pageTitle'),
    navLinks: document.querySelectorAll('.nav-link'),
  };

  // ==========================================
  // STATE
  // ==========================================
  const state = {
    isCollapsed: localStorage.getItem('sidebarCollapsed') === 'true',
    isMobileOpen: false,
    currentPath: window.location.pathname,
    theme: localStorage.getItem('theme') || 
           (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'),
  };

  // ==========================================
  // LUCIDE INIT
  // ==========================================
  function initLucide() {
    if (typeof lucide !== 'undefined') {
      lucide.createIcons();
      return true;
    }
    return false;
  }

  // Retry until loaded
  if (!initLucide()) {
    const interval = setInterval(() => {
      if (initLucide()) clearInterval(interval);
    }, 100);
    setTimeout(() => { clearInterval(interval); initLucide(); }, 3000);
  }

  // ==========================================
  // THEME
  // ==========================================
  function applyTheme(theme) {
    document.documentElement.classList.toggle('dark', theme === 'dark');
    state.theme = theme;
    localStorage.setItem('theme', theme);
    
    // Update toggle icons
    const moon = dom.themeToggle?.querySelector('[data-lucide="moon"]');
    const sun = dom.themeToggle?.querySelector('[data-lucide="sun"]');
    if (moon && sun) {
      moon.style.display = theme === 'dark' ? 'none' : 'block';
      sun.style.display = theme === 'dark' ? 'block' : 'none';
    }
  }

  function toggleTheme() {
    applyTheme(state.theme === 'dark' ? 'light' : 'dark');
    setTimeout(initLucide, 50);
  }

  // Initial theme
  applyTheme(state.theme);

  // Theme toggle listener
  dom.themeToggle?.addEventListener('click', toggleTheme);

  // System theme change listener (only if user hasn't set a preference)
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', (e) => {
    if (!localStorage.getItem('theme')) {
      applyTheme(e.matches ? 'dark' : 'light');
    }
  });

  // ==========================================
  // SIDEBAR LAYOUT UPDATE
  // ==========================================
  function updateLayout() {
    if (!dom.sidebar || !dom.mainContent || !dom.navbar) return;

    const isMobile = window.innerWidth < 1024;

    if (isMobile) {
      dom.mainContent.style.marginLeft = '0';
      dom.navbar.style.left = '0';
      dom.sidebar.style.width = '280px';
    } else if (state.isCollapsed) {
      dom.mainContent.style.marginLeft = '72px';
      dom.navbar.style.left = '72px';
      dom.sidebar.style.width = '72px';
    } else {
      dom.mainContent.style.marginLeft = '256px';
      dom.navbar.style.left = '256px';
      dom.sidebar.style.width = '256px';
    }
  }

  // ==========================================
  // SIDEBAR – MOBILE TOGGLE
  // ==========================================
  function toggleMobileSidebar(show) {
    if (window.innerWidth >= 1024) return;

    state.isMobileOpen = (show !== undefined) ? show : !state.isMobileOpen;

    if (state.isMobileOpen) {
      dom.sidebar.classList.add('open');
      dom.sidebar.classList.remove('-translate-x-full');
      dom.overlay?.classList.add('active');
      document.body.classList.add('sidebar-open');
    } else {
      dom.sidebar.classList.remove('open');
      dom.sidebar.classList.add('-translate-x-full');
      dom.overlay?.classList.remove('active');
      document.body.classList.remove('sidebar-open');
    }
  }

  // ==========================================
  // SIDEBAR – DESKTOP COLLAPSE
  // ==========================================
  function toggleCollapse() {
    if (window.innerWidth < 1024) return;

    state.isCollapsed = !state.isCollapsed;
    localStorage.setItem('sidebarCollapsed', state.isCollapsed);

    dom.sidebar.classList.toggle('collapsed', state.isCollapsed);
    dom.navbar?.classList.toggle('collapsed', state.isCollapsed);

    const icon = dom.collapseBtn?.querySelector('i');
    if (icon) {
      icon.style.transform = state.isCollapsed ? 'rotate(180deg)' : 'rotate(0deg)';
    }

    updateLayout();
    setTimeout(initLucide, 50);
  }

  // ==========================================
  // NAVIGATION – ACTIVE LINK & PAGE TITLE
  // ==========================================
  function setActiveLink(path) {
    dom.navLinks.forEach(link => {
      link.classList.toggle('nav-link-active', link.getAttribute('href') === path);
    });
    
    // Update page title
    const active = document.querySelector('.nav-link-active');
    if (dom.pageTitle && active) {
      const text = active.querySelector('.nav-text')?.textContent || 'Dashboard';
      dom.pageTitle.textContent = text;
    }
  }

  // Initialize active link
  setActiveLink(state.currentPath);

  // Click handler for nav links
  dom.navLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      // Update active state immediately
      dom.navLinks.forEach(l => l.classList.remove('nav-link-active'));
      this.classList.add('nav-link-active');
      setActiveLink(href);
      
      // Close mobile sidebar
      if (window.innerWidth < 1024) {
        toggleMobileSidebar(false);
      }
    });
  });

  // ==========================================
  // EVENT LISTENERS
  // ==========================================

  // Mobile open/close
  dom.openBtn?.addEventListener('click', () => toggleMobileSidebar(true));
  dom.closeBtn?.addEventListener('click', () => toggleMobileSidebar(false));
  dom.overlay?.addEventListener('click', () => toggleMobileSidebar(false));

  // Desktop collapse
  dom.collapseBtn?.addEventListener('click', toggleCollapse);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && state.isMobileOpen) {
      toggleMobileSidebar(false);
    }
    // Ctrl+B / Cmd+B to toggle collapse (desktop)
    if ((e.ctrlKey || e.metaKey) && e.key === 'b' && window.innerWidth >= 1024) {
      e.preventDefault();
      toggleCollapse();
    }
  });

  // ==========================================
  // RESIZE HANDLER
  // ==========================================
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const isMobile = window.innerWidth < 1024;

      if (isMobile) {
        // Mobile: hide sidebar, reset collapsed state
        dom.sidebar.classList.add('-translate-x-full');
        dom.sidebar.classList.remove('open', 'collapsed');
        dom.overlay?.classList.remove('active');
        document.body.classList.remove('sidebar-open');
        dom.sidebar.style.width = '280px';
        state.isMobileOpen = false;
      } else {
        // Desktop: show sidebar, apply collapse
        dom.sidebar.classList.remove('-translate-x-full', 'open');
        dom.overlay?.classList.remove('active');
        document.body.classList.remove('sidebar-open');
        
        if (state.isCollapsed) {
          dom.sidebar.classList.add('collapsed');
          dom.sidebar.style.width = '72px';
        } else {
          dom.sidebar.classList.remove('collapsed');
          dom.sidebar.style.width = '256px';
        }
      }

      updateLayout();
      setTimeout(initLucide, 50);
    }, 150);
  });

  // ==========================================
  // INIT
  // ==========================================
  function init() {
    // Initial layout
    updateLayout();

    // If collapsed on desktop, apply class
    if (window.innerWidth >= 1024 && state.isCollapsed) {
      dom.sidebar.classList.add('collapsed');
      dom.navbar?.classList.add('collapsed');
      const icon = dom.collapseBtn?.querySelector('i');
      if (icon) icon.style.transform = 'rotate(180deg)';
    }

    // Ensure icons are rendered
    setTimeout(initLucide, 100);
  }

  init();

  // ==========================================
  // EXPOSE FOR DEBUGGING (optional)
  // ==========================================
  window.__app = {
    state,
    dom,
    toggleTheme,
    toggleCollapse,
    toggleMobileSidebar,
    updateLayout,
    initLucide,
  };

})();

// /projects page filter – Fixed with global state and render function

// ==========================================
// STATE
// ==========================================
let currentStatus = 'all';

// ==========================================
// DOM REFERENCES
// ==========================================
let filterButtons = [];
let projectCards = [];

// ==========================================
// projects filter
// ==========================================
function renderProjects() {
  if (!projectCards.length) return;

  projectCards.forEach(card => {
    const cardStatus = card.dataset.status?.toLowerCase() || '';
    const shouldShow = currentStatus === 'all' || cardStatus === currentStatus;
    card.style.display = shouldShow ? 'block' : 'none';
  });

  // Update active button styles
  filterButtons.forEach(btn => {
    const btnStatus = btn.dataset.status?.toLowerCase() || '';
    const isActive = btnStatus === currentStatus || (currentStatus === 'all' && btnStatus === 'all');
    
    if (isActive) {
      btn.style.background = 'var(--brand)';
      btn.style.color = 'var(--text-inverse)';
      btn.style.borderColor = 'var(--brand)';
    } else {
      btn.style.background = 'var(--bg-primary)';
      btn.style.color = 'var(--text-primary)';
      btn.style.borderColor = 'var(--border-color)';
    }
  });
}

// ==========================================
// INIT FILTER
// ==========================================
function initProjectFilter() {
  filterButtons = document.querySelectorAll('.project-filter');
  projectCards = document.querySelectorAll('.project-card');

  if (!filterButtons.length || !projectCards.length) return;

  // Set initial state from first active or default
  const activeBtn = document.querySelector('.project-filter.active');
  if (activeBtn) {
    currentStatus = activeBtn.dataset.status?.toLowerCase() || 'all';
  }

  // Attach click handlers
  filterButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      const newStatus = this.dataset.status?.toLowerCase() || 'all';
      
      if (newStatus === currentStatus) {
        // Optionally: still trigger render if needed
        renderProjects();
        return;
      }

      currentStatus = newStatus;
      renderProjects();
    });
  });

  // Initial render
  renderProjects();
}

// ==========================================
// START
// ==========================================
document.addEventListener('DOMContentLoaded', () => {
  initProjectFilter();

  if (window.lucide) {
    lucide.createIcons();
  }
});