class CoffeeProductCard {
  constructor() {
    this.productCard = document.getElementById("productCard");
    this.coffeeLiquid = document.getElementById("coffeeLiquid");
    this.priceElement = document.getElementById("price");
    this.weightElement = document.getElementById("weight");
    this.addToCartBtn = document.getElementById("addToCart");

    this.prices = {
      "250g": 16.99,
      "500g": 29.99,
      "1kg": 49.99,
    };

    this.roastColors = {
      light: "linear-gradient(to top, #8D6E63, #BCAAA4",
      medium: "linear-gradient(to top, #5D4037, #8D6E63",
      dark: "linear-gradient(to top, #3E2723, #5D4037)",
    };

    this.init();
  }

  init() {
    this.bindEvents();
    this.setInitialState();
  }

  bindEvents() {
    // 3D Tilt Effect
    this.productCard.addEventListener("mousemove", this.handleTilt.bind(this));

    this.productCard.addEventListener("mouseleave", this.resetTilt.bind(this));

    // Roast Levels
    document
      .getElementById("roastButtons")
      .addEventListener("click", this.handleRoastChange.bind(this));

    // Size Choice
    document
      .getElementById("sizeButtons")
      .addEventListener("click", this.handleSizeChange.bind(this));

    // Add to cart
    this.addToCartBtn.addEventListener(
      "click",
      this.handleAddToCart.bind(this)
    );
  }

  setInitialState() {
    this.coffeeLiquid.style.background = this.roastColors.light;
  }

  // Handle Tilt
  handleTilt(e) {
    const cardRect = this.productCard.getBoundingClientRect();
    const centerX = cardRect.left + cardRect.width / 2;
    const centerY = cardRect.top + cardRect.height / 2;

    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;

    const rotateX = ((mouseY / cardRect.height) * 5).toFixed(2);
    const rotateY = ((mouseX / cardRect.width) * 5).toFixed(2);

    this.productCard.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
  }

  resetTilt() {
    this.productCard.style.transform = `perspective(1000px) rotateX(0) rotateY(0) translateY(0)`;
  }

  handleRoastChange(e) {
    if (!e.target.classList.contains("option-btn")) return;

    // Update Active Btn
    document.querySelectorAll("#roastButtons .option-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    e.target.classList.add("active");

    // Update Coffee Color
    const roast = e.target.dataset.roast;
    const color = this.roastColors[roast];

    gsap.to(this.coffeeLiquid, {
      background: color,
      duration: 0.5,
      ease: "power2.out",
    });
  }

  handleSizeChange(e) {
    if (!e.target.classList.contains("option-btn")) return;

    // Update active button
    document.querySelectorAll("#sizeButtons .option-btn").forEach((btn) => {
      btn.classList.remove("active");
    });
    e.target.classList.add("active");

    // Update price & weight
    const size = e.target.dataset.size;
    const price = this.prices[size];
    const weight = size === "1kg" ? "1kg bag" : `${size} bag`;

    this.priceElement.textContent = `$${price.toFixed(2)}`;
    this.weightElement.textContent = weight;

    // Animation
    gsap.to(this.priceElement, {
      scale: 1.1,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
    });
  }

  handleAddToCart(e) {
    const originalHTML = this.addToCartBtn.innerHTML;

    // Button animation
    gsap.to(this.addToCartBtn, {
      scale: 0.95,
      duration: 0.1,
      yoyo: true,
      repeat: 1,
      onStart: () => {
        this.addToCartBtn.innerHTML = '<i class="fas fa-check"></i> Added!';
        this.addToCartBtn.style.background = "#4CAF50";
      },
      onComplete: () => {
        setTimeout(() => {
          this.addToCartBtn.innerHTML = originalHTML;
          this.addToCartBtn.style.background = "";
        }, 2000);
      },
    });
  }
}

// Initialize when DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new CoffeeProductCard();
});
