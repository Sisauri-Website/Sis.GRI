document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    ka: {
      // საერთო (ნავიგაცია და ფუტერი)
      "nav.home": "მთავარი",
      "nav.products": "პროდუქცია",
      "nav.contact": "კონტაქტი",
      "footer.copy": "&copy; ავტორი - ნიკა არჯევანიძე",

      // მთავარი გვერდი (index.html)
      "hero.badge": "რჩეული ყავა & პრემიუმ ჩაი",
      "hero.title": "აღმოაჩინე შენი იდეალური <span>გემოს პროფილი</span>",
      "hero.desc":
        "გაეცანი სხვადასხვა ყავის მარცვლებისა და ჩაის სახეობების დეტალურ დახასიათებას, არომატებსა და მომზადების რეკომენდაციებს.",
      "hero.btnPrimary": "პროდუქციის ნახვა",
      "hero.btnOutline": "გაიგე მეტი",
      "cat.title": "რას გთავაზობთ",
      "cat.subtitle": "აირჩიე კატეგორია და შეარჩიე სასურველი გემო",
      "cat.coffeeTitle": "ყავის მარცვლები",
      "cat.coffeeDesc":
        "არაბიკასა და რობუსტას უნიკალური ნაზავები, მოხალვის ხარისხი, მჟავიანობის ბალანსი და გემოვნური ნოტები.",
      "cat.coffeeLink": "ყავის კატალოგი →",
      "cat.teaTitle": "ჩაის სახეობები",
      "cat.teaDesc":
        "შავი, მწვანე, ულუნი და ხილის არომატული ჩაი — დეტალური ინფორმაცია დაყენების ტემპერატურისა და დროის შესახებ.",
      "cat.teaLink": "ჩაის კატალოგი →",
      "about.title": "რატომ <span>Sisauri Grinders?</span>",
      "about.desc":
        "ჩვენ გვჯერა, რომ ყოველ ფინჯანს თავისი ისტორია და ხასიათი აქვს. ეს პლატფორმა შეიქმნა იმისთვის, რომ გაგიმარტივოთ არჩევანი და ზუსტად იცოდეთ, რა არომატები და თვისებები იმალება თითოეული მარცვლისა თუ ჩაის ფოთლის უკან.",
      "about.li1": "✔ დეტალური გემოვნური პროფილები",
      "about.li2": "✔ მოხალვისა და დაფქვის რეკომენდაციები",
      "about.li3": "✔ მარტივი ფილტრაცია და ძიება",
      "about.quote": "„სწორად შერჩეული ყავა დღის საუკეთესო დასაწყისია.“",

      // პროდუქციის გვერდი (products.html)
      "prod.title": "ჩვენი <span>პროდუქცია</span>",
      "prod.desc":
        "გაეცანი ყავის მარცვლების, საფირმო ნაზავებისა და ჩაის სახეობების დეტალურ დახასიათებას",
      "prod.searchPlaceholder":
        "მოძებნე ყავა, ჩაი ან გემო (მაგ: კენია, შოკოლადი, კარკადე)...",
      "filter.all": "ყველა",
      "filter.blend": "ყავის ნაზავები",
      "filter.origin": "მონო-ყავები",
      "filter.flavored": "არომატული / უკოფეინო",
      "filter.blackTea": "შავი ჩაი",
      "filter.greenTea": "მწვანე ჩაი",
      "filter.herbalTea": "მცენარეული ჩაი",
      "filter.fruitTea": "ხილის ჩაი",
      "filter.specialTea": "სხვა ჩაი",
      "group.coffee": "☕ ყავის მარცვლები და ნაზავები",
      "group.tea": "🍵 ჩაის სახეობები",
      "prod.noResults": "პროდუქტი ვერ მოიძებნა.",
      "sort.default": "დალაგება: ნაგულისხმევი",
      "sort.priceAsc": "ფასი: ზრდადობით",
      "sort.priceDesc": "ფასი: კლებადობით",
      "sort.strengthAsc": "ინტენსივობა: ზრდადობით",
      "sort.strengthDesc": "ინტენსივობა: კლებადობით",
      "quiz.btn": "✨ იპოვე შენი ყავა",

      // კონტაქტის გვერდი (contact.html)
      "contact.title": "დაგვიკავშირდით",
      "contact.desc":
        "გაქვთ შეკითხვა ყავის, ჩაის ან შეკვეთის შესახებ? მოგვწერეთ ან დაგვირეკეთ ნებისმიერ დროს",
      "contact.phoneTitle": "ტელეფონი",
      "contact.phoneAction": "დარეკვა →",
      "contact.emailTitle": "ელ.ფოსტა",
      "contact.emailAction": "მოგვწერეთ →",
      "contact.socialAction": "გვერდზე გადასვლა →",
      "contact.branchesTitle": "ჩვენი ფილიალები",
      "contact.branchesDesc":
        "იხილეთ ყველა ფილიალის მისამართი და სამუშაო საათები Google Maps-ზე",
      "contact.branchesAction": "რუკაზე ნახვა →",
      "contact.copy": "კოპირება",
    },
    en: {
      // Common (Navigation & Footer)
      "nav.home": "Home",
      "nav.products": "Products",
      "nav.contact": "Contact",
      "footer.copy": "&copy; Author - Nika Arjevanidze",

      // Home Page (index.html)
      "hero.badge": "Selected Coffee & Premium Tea",
      "hero.title": "Discover Your Ideal <span>Flavor Profile</span>",
      "hero.desc":
        "Explore detailed descriptions, aromas, and brewing recommendations for various coffee beans and tea varieties.",
      "hero.btnPrimary": "View Products",
      "hero.btnOutline": "Learn More",
      "cat.title": "What We Offer",
      "cat.subtitle": "Choose a category and find your preferred taste",
      "cat.coffeeTitle": "Coffee Beans",
      "cat.coffeeDesc":
        "Unique Arabica and Robusta blends, roast levels, acidity balance, and tasting notes.",
      "cat.coffeeLink": "Coffee Catalog →",
      "cat.teaTitle": "Tea Varieties",
      "cat.teaDesc":
        "Black, green, oolong, and aromatic fruit teas — detailed information on brewing temperature and steeping time.",
      "cat.teaLink": "Tea Catalog →",
      "about.title": "Why <span>Sisauri Grinders?</span>",
      "about.desc":
        "We believe every cup has its own story and character. This platform was created to make your choice easier, so you know the exact aromas and notes hidden behind every bean and tea leaf.",
      "about.li1": "✔ Detailed flavor profiles",
      "about.li2": "✔ Roasting and grinding recommendations",
      "about.li3": "✔ Easy filtering and search",
      "about.quote": '"Properly selected coffee is the best start to the day."',

      // Products Page (products.html)
      "prod.title": "Our <span>Products</span>",
      "prod.desc":
        "Explore detailed descriptions of our coffee beans, signature blends, and tea varieties",
      "prod.searchPlaceholder":
        "Search coffee, tea, or flavor (e.g., Kenya, chocolate, hibiscus)...",
      "filter.all": "All",
      "filter.blend": "Coffee Blends",
      "filter.origin": "Single-Origin",
      "filter.flavored": "Flavored / Decaf",
      "filter.blackTea": "Black Tea",
      "filter.greenTea": "Green Tea",
      "filter.herbalTea": "Herbal Tea",
      "filter.fruitTea": "Fruit Tea",
      "filter.specialTea": "Special Tea",
      "group.coffee": "☕ Coffee Beans & Blends",
      "group.tea": "🍵 Tea Varieties",
      "prod.noResults": "No products found.",
      "sort.default": "Sort: Default",
      "sort.priceAsc": "Price: Low to High",
      "sort.priceDesc": "Price: High to Low",
      "sort.strengthDesc": "Strength: High to Low",
      "sort.strengthAsc": "Strength: Low to High",
      "quiz.btn": "✨ Find Your Coffee",
      // Contact Page (contact.html)
      "contact.title": "Contact Us",
      "contact.desc":
        "Have a question about our coffee, tea, or an order? Call or message us anytime",
      "contact.phoneTitle": "Phone",
      "contact.phoneAction": "Call now →",
      "contact.emailTitle": "Email",
      "contact.emailAction": "Send email →",
      "contact.socialAction": "Visit page →",
      "contact.branchesTitle": "Our Branches",
      "contact.branchesDesc":
        "View all branch addresses and opening hours on Google Maps",
      "contact.branchesAction": "View on map →",
      "contact.copy": "Copy",
    },
  };

  function applyLanguage(lang) {
    localStorage.setItem("siteLang", lang);
    document.documentElement.lang = lang;

    // ტექსტების შეცვლა
    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (translations[lang] && translations[lang][key]) {
        el.innerHTML = translations[lang][key];
      }
    });

    // ძიების ველის placeholder-ის შეცვლა
    document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
      const key = el.getAttribute("data-i18n-placeholder");
      if (translations[lang] && translations[lang][key]) {
        el.setAttribute("placeholder", translations[lang][key]);
      }
    });

    // აქტიური ღილაკის მონიშვნა (KA / EN)
    document.querySelectorAll(".lang-btn").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.lang === lang);
    });

    // სიგნალი products.js-სთვის, რომ მეორე ეტაპზე პროდუქტებიც გადაითარგმნოს
    window.dispatchEvent(
      new CustomEvent("languageChanged", { detail: { lang } }),
    );
  }

  // ღილაკებზე დაჭერის მოსმენა
  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      applyLanguage(btn.dataset.lang);
    });
  });

  // საიტის გახსნისას ბოლოს არჩეული ენის ჩატვირთვა (ნაგულისხმევი: ქართული)
  const savedLang = localStorage.getItem("siteLang") || "ka";
  applyLanguage(savedLang);
  // Dark / Light Mode გადამრთველი
  const themeToggle = document.getElementById("themeToggle");

  function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-mode", isDark);
    if (themeToggle) {
      themeToggle.textContent = isDark ? "☀️" : "🌙";
    }
    localStorage.setItem("siteTheme", theme);
  }

  const savedTheme = localStorage.getItem("siteTheme") || "light";
  applyTheme(savedTheme);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const nextTheme = document.body.classList.contains("dark-mode")
        ? "light"
        : "dark";
      applyTheme(nextTheme);
    });
  }
  // სკროლის პროგრესის ზოლი (მუშაობს ყველა გვერდზე)
  const progressBar = document.createElement("div");
  progressBar.id = "scrollProgressBar";
  document.body.prepend(progressBar);

  function updateScrollProgress() {
    const scrollTop = window.scrollY || document.documentElement.scrollTop;
    const docHeight =
      document.documentElement.scrollHeight -
      document.documentElement.clientHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    progressBar.style.width = `${percent}%`;
  }

  window.addEventListener("scroll", updateScrollProgress, { passive: true });
  window.addEventListener("resize", updateScrollProgress);
  updateScrollProgress();
  // Sticky Shrink Header (ჩამოსქროლვისას შუშის ეფექტი და შემჭიდროება)
  const headerEl = document.querySelector(".header");
  if (headerEl) {
    const toggleHeaderScrolled = () => {
      headerEl.classList.toggle("scrolled", window.scrollY > 40);
    };
    window.addEventListener("scroll", toggleHeaderScrolled, { passive: true });
    toggleHeaderScrolled();
  }

  // ნაზი Preloader (ნახევარწამიანი ანიმაცია გვერდის გახსნისას)
  const preloader = document.createElement("div");
  preloader.id = "sitePreloader";
  preloader.innerHTML = `
    <div class="preloader-cup">☕</div>
    <div class="preloader-text">SISAURI GRINDERS</div>
  `;
  document.body.prepend(preloader);

  const hidePreloader = () => {
    setTimeout(() => {
      preloader.classList.add("hide");
      setTimeout(() => preloader.remove(), 450);
    }, 350);
  };

  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader);
  }
  // განახლებული ფუტერი (სწრაფი ნავიგაცია და სოციალური აიქონები ყველა გვერდზე)
  const footerContent = document.querySelector(".footer-content");
  if (footerContent && !footerContent.querySelector(".footer-socials")) {
    const extras = document.createElement("div");
    extras.className = "footer-extras";
    extras.innerHTML = `
      <div class="footer-links">
        <a href="index.html" data-i18n="nav.home">მთავარი</a>
        <a href="products.html" data-i18n="nav.products">პროდუქცია</a>
        <a href="contact.html" data-i18n="nav.contact">კონტაქტი</a>
      </div>
      <div class="footer-socials" aria-label="Social links">
        <a href="https://www.instagram.com/sisauri_grinders/" target="_blank" rel="noopener noreferrer" class="footer-social-link" title="Instagram" aria-label="Instagram">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <rect width="20" height="20" x="2" y="2" rx="5" ry="5"></rect>
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
            <line x1="17.5" x2="17.51" y1="6.5" y2="6.5"></line>
          </svg>
        </a>
        <a href="https://www.facebook.com/sisaurigrinders" target="_blank" rel="noopener noreferrer" class="footer-social-link" title="Facebook" aria-label="Facebook">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
          </svg>
        </a>
        <a href="tel:0323888182" class="footer-social-link" title="032 388 81 82" aria-label="Phone">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
          </svg>
        </a>
      </div>
    `;
    footerContent.prepend(extras);

    // ენის მიხედვით ახლად დამატებული ლინკების თარგმნა
    const currentLang = localStorage.getItem("siteLang") || "ka";
    applyLanguage(currentLang);
  }
  // Back to Top ღილაკი პროგრესის წრით
  if (!document.getElementById("backToTopProgress")) {
    const topBtn = document.createElement("button");
    topBtn.id = "backToTopProgress";
    topBtn.type = "button";
    topBtn.setAttribute("aria-label", "Back to top");
    topBtn.title = "ზემოთ ასვლა";
    document.body.appendChild(topBtn);

    const updateTopBtn = () => {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;
      const percent =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      topBtn.style.setProperty("--scroll-progress", percent.toFixed(1));
      topBtn.classList.toggle("show", scrollTop > 220);
    };

    topBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });

    window.addEventListener("scroll", updateTopBtn, { passive: true });
    window.addEventListener("resize", updateTopBtn);
    updateTopBtn();
  }
  // ჩაის ბარათების ავტომატური ამოცნობა (ფოთლის watermark-ისთვის)
  const markTeaCards = () => {
    document.querySelectorAll(".product-card").forEach((card) => {
      const text = card.textContent.toLowerCase();
      if (
        text.includes("ჩაი") ||
        text.includes("tea") ||
        text.includes("კარკადე") ||
        text.includes("hibiscus") ||
        text.includes("oolong") ||
        text.includes("ულუნი")
      ) {
        card.classList.add("is-tea");
      }
    });
  };

  markTeaCards();
  // თუ ფილტრაციით ან ძიებით ბარათები ხელახლა დარენდერდება, ისევ გადაამოწმოს
  const productsContainer = document.querySelector(
    ".products-grid, #productsGrid, main",
  );
  if (productsContainer) {
    const teaObserver = new MutationObserver(markTeaCards);
    teaObserver.observe(productsContainer, { childList: true, subtree: true });
  }
  // ================= ვიზუალური ბარათების თავი + გემოს ნოტები =================
  const enhanceProductCards = () => {
    document.querySelectorAll(".product-card").forEach((card) => {
      if (card.dataset.enhanced === "true") return;
      card.dataset.enhanced = "true";

      const isTea = card.classList.contains("is-tea");
      const titleEl = card.querySelector("h3");
      const badgeEl = card.querySelector(".product-badge");
      const tagEl = card.querySelector(".product-tag");
      const descEl = card.querySelector("p");

      const regionText = badgeEl
        ? badgeEl.textContent.trim()
        : isTea
          ? "Artisan Tea"
          : "Specialty Coffee";

      // 1. ვიზუალური თავი
      const visual = document.createElement("div");
      visual.className = "product-card-visual";
      visual.innerHTML = `
        <span class="visual-icon">${isTea ? "🍵" : "☕"}</span>
        <span class="visual-region">${regionText}</span>
      `;
      card.insertBefore(visual, card.firstChild);

      // 2. გემოს ნოტების ტეგები (არსებული .product-tag-დან)
      if (tagEl && tagEl.textContent.trim() && descEl) {
        const rawNotes = tagEl.textContent
          .split(/[,&•/]+/)
          .map((n) => n.trim())
          .filter(Boolean)
          .slice(0, 3);

        if (rawNotes.length) {
          const tagsWrap = document.createElement("div");
          tagsWrap.className = "flavor-tags";
          tagsWrap.innerHTML = rawNotes
            .map((note) => `<span class="flavor-tag">${note}</span>`)
            .join("");
          card.insertBefore(tagsWrap, descEl);
        }
      }
    });
  };

  enhanceProductCards();
  const catalogObserverTarget = document.querySelector(
    ".products-grid, #productsGrid, .catalog-section, main",
  );
  if (catalogObserverTarget) {
    new MutationObserver(enhanceProductCards).observe(catalogObserverTarget, {
      childList: true,
      subtree: true,
    });
  }

  // ================= ორსვეტიანი პრემიუმ მოდალი =================
  const enhanceModal = (card) => {
    const modalBox = document.querySelector(".modal-box");
    if (!modalBox) return;

    const isTea = card.classList.contains("is-tea");
    const region =
      card.querySelector(".product-badge")?.textContent.trim() ||
      (isTea ? "Artisan Tea" : "Single-Origin");

    const brewText = isTea
      ? "85–95°C • 3–5 წთ • 2გრ / 200მლ"
      : "თურქული / ესპრესო / ფილტრი / ფრენჩ-პრესი";

    modalBox.classList.add("premium-modal");

    let grid = modalBox.querySelector(".premium-modal-grid");
    if (!grid) {
      const closeBtn = modalBox.querySelector(".modal-close");
      const contentNodes = Array.from(modalBox.children).filter(
        (el) => el !== closeBtn,
      );

      grid = document.createElement("div");
      grid.className = "premium-modal-grid";

      const visualCol = document.createElement("div");
      visualCol.className = "premium-modal-visual";

      const bodyCol = document.createElement("div");
      bodyCol.className = "premium-modal-body";
      contentNodes.forEach((node) => bodyCol.appendChild(node));

      grid.appendChild(visualCol);
      grid.appendChild(bodyCol);
      modalBox.appendChild(grid);
    }

    const visualCol = grid.querySelector(".premium-modal-visual");
    visualCol.classList.toggle("is-tea", isTea);
    visualCol.innerHTML = `
      <div>
        <div class="premium-modal-emoji">${isTea ? "🍵" : "☕"}</div>
        <div class="premium-modal-origin">${region}</div>
      </div>
      <div class="premium-modal-brew">
        <strong>${isTea ? "მომზადების წესი" : "რეკომენდებული მეთოდი"}</strong>
        <span>${brewText}</span>
      </div>
    `;
  };

  document.addEventListener("click", (e) => {
    const clickedCard = e.target.closest(".product-card");
    if (clickedCard) {
      setTimeout(() => enhanceModal(clickedCard), 20);
    }
  });
  // ჩაის ქვეტიპის ავტომატური ამოცნობა (მწვანე / ხილის / შავი / მცენარეული)
  const detectTeaTypes = () => {
    document.querySelectorAll(".product-card.is-tea").forEach((card) => {
      const badgeEl = card.querySelector(".product-badge");
      const badge = (badgeEl ? badgeEl.textContent : "").toLowerCase().trim();

      card.classList.remove(
        "tea-green",
        "tea-fruit",
        "tea-black",
        "tea-herbal",
        "tea-white",
      );

      if (
        badge.includes("შავი") ||
        badge.includes("black") ||
        badge.includes("პუ ერ") ||
        badge.includes("pu-erh") ||
        badge.includes("pu erh")
      ) {
        card.classList.add("tea-black");
      } else if (
        badge.includes("მცენარ") ||
        badge.includes("herbal") ||
        badge.includes("როიბუშ") ||
        badge.includes("rooibos")
      ) {
        card.classList.add("tea-herbal");
      } else if (badge.includes("ხილ") || badge.includes("fruit")) {
        card.classList.add("tea-fruit");
      } else if (badge.includes("თეთრი") || badge.includes("white")) {
        card.classList.add("tea-white");
      } else {
        card.classList.add("tea-green");
      }
    });
  };

  detectTeaTypes();
  const teaTypeTarget = document.querySelector(
    ".products-grid, #productsGrid, .catalog-section, main",
  );
  if (teaTypeTarget) {
    new MutationObserver(detectTeaTypes).observe(teaTypeTarget, {
      childList: true,
      subtree: true,
    });
  }

  // მოდალსაც გადავცეთ იგივე ფერი
  document.addEventListener("click", (e) => {
    const clickedCard = e.target.closest(".product-card.is-tea");
    if (!clickedCard) return;
    setTimeout(() => {
      const visualCol = document.querySelector(".premium-modal-visual");
      if (!visualCol) return;
      visualCol.classList.remove(
        "tea-green",
        "tea-fruit",
        "tea-black",
        "tea-herbal",
        "tea-white",
      );
      [
        "tea-green",
        "tea-fruit",
        "tea-black",
        "tea-herbal",
        "tea-white",
      ].forEach((cls) => {
        if (clickedCard.classList.contains(cls)) visualCol.classList.add(cls);
      });
    }, 30);
  });

  // მოდალსაც გადავცეთ იგივე ჩაის ფერი
  document.addEventListener("click", (e) => {
    const clickedCard = e.target.closest(".product-card.is-tea");
    if (!clickedCard) return;
    setTimeout(() => {
      const visualCol = document.querySelector(".premium-modal-visual");
      if (!visualCol) return;
      visualCol.classList.remove(
        "tea-green",
        "tea-fruit",
        "tea-black",
        "tea-herbal",
      );
      ["tea-green", "tea-fruit", "tea-black", "tea-herbal"].forEach((cls) => {
        if (clickedCard.classList.contains(cls)) visualCol.classList.add(cls);
      });
    }, 30);
  });
});
