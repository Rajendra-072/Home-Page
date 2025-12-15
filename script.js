// Product Data
const products = {
  rings: [
    {
      id: 1,
      name: "TWISTED PETAL GOLD RING",
      price: 79904,
      originalPrice: 99904,
      image: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80",
    },
    {
      id: 2,
      name: "CLASSIC DIAMOND RING",
      price: 89904,
      originalPrice: 109904,
      image: "https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80",
    },
    {
      id: 3,
      name: "EMERALD STONE RING",
      price: 69904,
      originalPrice: 89904,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    },
  ],
  earrings: [
    {
      id: 4,
      name: "GOLDEN RADIANCE HOOPS",
      price: 59904,
      originalPrice: 79904,
      image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80",
    },
    {
      id: 5,
      name: "PEARL DROP EARRINGS",
      price: 49904,
      originalPrice: 69904,
      image: "https://images.unsplash.com/photo-1630019329451-2b83ea83dbbb?w=600&q=80",
    },
    {
      id: 6,
      name: "DIAMOND STUD EARRINGS",
      price: 79904,
      originalPrice: 99904,
      image: "https://images.unsplash.com/photo-1588444650991-b0b8c1c1ed70?w=600&q=80",
    },
  ],
  pendants: [
    {
      id: 7,
      name: "HEART PENDANT NECKLACE",
      price: 39904,
      originalPrice: 59904,
      image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80",
    },
    {
      id: 8,
      name: "INFINITY GOLD PENDANT",
      price: 44904,
      originalPrice: 64904,
      image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=600&q=80",
    },
    {
      id: 9,
      name: "STAR DIAMOND PENDANT",
      price: 54904,
      originalPrice: 74904,
      image: "https://images.unsplash.com/photo-1506630448388-4e683c67ddb0?w=600&q=80",
    },
  ],
  bracelets: [
    {
      id: 10,
      name: "TWISTED PETAL GOLD BRACELET",
      price: 79904,
      originalPrice: 99904,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    },
    {
      id: 11,
      name: "SILVER CHAIN BRACELET",
      price: 34904,
      originalPrice: 54904,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80",
    },
    {
      id: 12,
      name: "GEMSTONE BRACELET",
      price: 64904,
      originalPrice: 84904,
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80",
    },
  ],
  bangles: [
    {
      id: 13,
      name: "CLASSIC GOLD BANGLE",
      price: 89904,
      originalPrice: 109904,
      image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80",
    },
    {
      id: 14,
      name: "ENGRAVED SILVER BANGLE",
      price: 44904,
      originalPrice: 64904,
      image: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80",
    },
    {
      id: 15,
      name: "DIAMOND BANGLE SET",
      price: 124904,
      originalPrice: 144904,
      image: "https://images.unsplash.com/photo-1602173574767-37ac01994b2a?w=600&q=80",
    },
  ],
}

// Initialize
document.addEventListener("DOMContentLoaded", () => {
  initProductDisplay()
  initMobileMenu()
  initScrollAnimations()
  initSmoothScroll()
  initHeaderScroll()
  initSearch()
  initQuickView()
  initCategoryTabs()
})

// Product Display
function initProductDisplay() {
  loadProducts("rings", "bestsellerGrid")
  loadRecentlyViewed()
}

function loadProducts(category, containerId) {
  const container = document.getElementById(containerId)
  if (!container) return

  const categoryProducts = products[category] || products.rings

  container.innerHTML = categoryProducts
    .map(
      (product) => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="product-quick-view">Quick View</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    <span class="price-original">₹${product.originalPrice.toLocaleString()}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

function loadRecentlyViewed() {
  const container = document.getElementById("recentlyViewedGrid")
  if (!container) return

  const recentProducts = [products.bracelets[0], products.rings[0], products.earrings[0], products.pendants[0]]

  container.innerHTML = recentProducts
    .map(
      (product) => `
        <div class="product-card" data-product-id="${product.id}">
            <div class="product-image">
                <img src="${product.image}" alt="${product.name}" loading="lazy">
                <button class="product-quick-view">Quick View</button>
            </div>
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <div class="product-price">
                    <span class="price-current">₹${product.price.toLocaleString()}</span>
                    <span class="price-original">₹${product.originalPrice.toLocaleString()}</span>
                </div>
            </div>
        </div>
    `,
    )
    .join("")
}

// Category Tabs
function initCategoryTabs() {
  const tabs = document.querySelectorAll(".tab-btn")

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      // Remove active class from all tabs
      tabs.forEach((t) => t.classList.remove("active"))

      // Add active class to clicked tab
      tab.classList.add("active")

      // Load products for selected category
      const category = tab.dataset.category
      loadProducts(category, "bestsellerGrid")
    })
  })
}

// Mobile Menu
function initMobileMenu() {
  const toggle = document.querySelector(".mobile-menu-toggle")
  const overlay = document.querySelector(".mobile-menu-overlay")
  const links = document.querySelectorAll(".mobile-nav a")

  toggle.addEventListener("click", () => {
    overlay.classList.toggle("active")
    document.body.style.overflow = overlay.classList.contains("active") ? "hidden" : ""
  })

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      overlay.classList.remove("active")
      document.body.style.overflow = ""
    }
  })

  links.forEach((link) => {
    link.addEventListener("click", () => {
      overlay.classList.remove("active")
      document.body.style.overflow = ""
    })
  })
}

// Scroll Animations
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: "0px 0px -50px 0px",
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible")
      }
    })
  }, observerOptions)

  // Add scroll-fade class to sections
  const sections = document.querySelectorAll("section")
  sections.forEach((section) => {
    section.classList.add("scroll-fade")
    observer.observe(section)
  })
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const href = this.getAttribute("href")
      if (href === "#") return

      e.preventDefault()
      const target = document.querySelector(href)

      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start",
        })
      }
    })
  })
}

// Header Scroll Effect
function initHeaderScroll() {
  const header = document.querySelector(".header")
  let lastScroll = 0

  window.addEventListener("scroll", () => {
    const currentScroll = window.pageYOffset

    if (currentScroll > 100) {
      header.classList.add("scrolled")
    } else {
      header.classList.remove("scrolled")
    }

    lastScroll = currentScroll
  })
}

// Search Functionality
function initSearch() {
  const searchInput = document.getElementById("searchInput")
  const searchBtn = document.querySelector(".search-btn")

  searchBtn.addEventListener("click", performSearch)
  searchInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      performSearch()
    }
  })
}

function performSearch() {
  const searchInput = document.getElementById("searchInput")
  const query = searchInput.value.trim().toLowerCase()

  if (!query) return

  // Simple search simulation
  console.log("Searching for:", query)

  // Find matching products
  let found = false
  for (const category in products) {
    const matches = products[category].filter((product) => product.name.toLowerCase().includes(query))

    if (matches.length > 0) {
      found = true
      // Could update UI to show search results
      break
    }
  }

  if (!found) {
    alert(`No products found for "${query}". Try searching for rings, earrings, or bracelets.`)
  }
}

// Quick View Modal
function initQuickView() {
  const modal = document.getElementById("quickViewModal")
  const modalOverlay = modal.querySelector(".modal-overlay")
  const closeBtn = modal.querySelector(".modal-close")
  const addToCartBtn = modal.querySelector(".btn-add-to-cart")

  // Open modal on product card click
  document.addEventListener("click", (e) => {
    const quickViewBtn = e.target.closest(".product-quick-view")
    if (quickViewBtn) {
      e.stopPropagation()
      const productCard = quickViewBtn.closest(".product-card")
      const productId = Number.parseInt(productCard.dataset.productId)
      openQuickView(productId)
    }
  })

  // Close modal
  closeBtn.addEventListener("click", closeModal)
  modalOverlay.addEventListener("click", closeModal)

  // Add to cart
  addToCartBtn.addEventListener("click", () => {
    const cartCount = document.querySelector(".cart-count")
    const currentCount = Number.parseInt(cartCount.textContent)
    cartCount.textContent = currentCount + 1

    // Show feedback
    addToCartBtn.textContent = "Added! ✓"
    setTimeout(() => {
      addToCartBtn.textContent = "Add to Cart"
      closeModal()
    }, 1000)
  })

  function openQuickView(productId) {
    // Find product
    let product = null
    for (const category in products) {
      product = products[category].find((p) => p.id === productId)
      if (product) break
    }

    if (!product) return

    // Update modal content
    document.getElementById("modalImage").src = product.image
    document.getElementById("modalTitle").textContent = product.name
    document.getElementById("modalPrice").textContent = `₹${product.price.toLocaleString()}`
    document.getElementById("modalOriginalPrice").textContent = `₹${product.originalPrice.toLocaleString()}`

    // Show modal
    modal.classList.add("active")
    document.body.style.overflow = "hidden"
  }

  function closeModal() {
    modal.classList.remove("active")
    document.body.style.overflow = ""
  }
}

// Add hover effects to buttons
document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".btn-primary, .btn-secondary")

  buttons.forEach((button) => {
    button.addEventListener("mouseenter", () => {
      button.style.transform = "translateY(-2px)"
    })

    button.addEventListener("mouseleave", () => {
      button.style.transform = "translateY(0)"
    })
  })
})
