// Function to set up dropdown functionality
function setupDropdowns() {
  // Get all dropdown buttons
  const dropBtns = document.querySelectorAll("[id^='dropBtn']");
  
  // Add click event to each dropdown button
  dropBtns.forEach(btn => {
    const btnId = btn.id;
    const menuId = btnId.replace('dropBtn', 'dropdownMenu');
    const dropdownMenu = document.getElementById(menuId);
    
    btn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isHidden = dropdownMenu.classList.toggle("hidden");
      btn.setAttribute("aria-expanded", !isHidden);
      
      // Close other dropdowns
      dropBtns.forEach(otherBtn => {
        if (otherBtn.id !== btnId) {
          const otherMenuId = otherBtn.id.replace('dropBtn', 'dropdownMenu');
          const otherMenu = document.getElementById(otherMenuId);
          otherMenu.classList.add("hidden");
          otherBtn.setAttribute("aria-expanded", "false");
        }
      });
    });
  });

  // Close dropdown if clicked outside
  window.addEventListener("click", (e) => {
    dropBtns.forEach(btn => {
      const menuId = btn.id.replace('dropBtn', 'dropdownMenu');
      const dropdownMenu = document.getElementById(menuId);
      
      if (!btn.contains(e.target) && !dropdownMenu.contains(e.target)) {
        dropdownMenu.classList.add("hidden");
        btn.setAttribute("aria-expanded", "false");
      }
    });
  });
}

// Navigate to a page
function goToPage(pageUrl) {
  window.location.href = pageUrl;
}

// Initialize dropdowns when DOM is loaded
document.addEventListener('DOMContentLoaded', setupDropdowns);