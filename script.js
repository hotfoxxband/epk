document.addEventListener("DOMContentLoaded", function () {
  const navbar = document.getElementById("navbar");
  const centerButton = document.getElementById("center-button");
  const menuIcons = document.getElementById("menu-icons");
  const navIcons = menuIcons.getElementsByClassName("nav-icon"); // Select all nav-icons
  const centerIcon = centerButton.querySelector("i");
  
  const scrollToSection = "scroll-to-section"; 
  const originalIcon = "bi-plus-circle";
  const hoverIcon = "bi-crosshair";
  
  let isHoveringNavbar = false;
  let isHoveringCenterButton = false;

  // Trigger the hover effect when the center button is hovered
  centerButton.addEventListener("mouseenter", () => {
    navbar.classList.add("hover"); // Add the hover class to the navbar
    isHoveringCenterButton = true;
    centerIcon.classList.replace(originalIcon, hoverIcon);
    
  });

  // Keep the hover effect active as long as the mouse is inside the navbar
  navbar.addEventListener("mouseenter", () => {
    if (isHoveringCenterButton) {
      navbar.classList.add("hover"); // Add the hover effect when hovering over navbar
    }
    isHoveringNavbar = true;
  });

  // Remove the hover effect when the mouse leaves the entire navbar
  navbar.addEventListener("mouseleave", () => {
    isHoveringNavbar = false;
    if (!isHoveringCenterButton) {
      navbar.classList.remove("hover"); // Remove the hover effect when leaving the navbar
      centerIcon.classList.replace(hoverIcon, originalIcon);

    }
  });

  // Also remove the hover effect when the mouse leaves the center button
  centerButton.addEventListener("mouseleave", () => {
    isHoveringCenterButton = false;
    if (!isHoveringNavbar) {
      navbar.classList.remove("hover"); // Remove the hover effect if both are not hovered
      centerIcon.classList.replace(hoverIcon, originalIcon);

    }
  });

  // Keep the menu visible while hovering over the menu icons
  menuIcons.addEventListener("mouseenter", () => {
    navbar.classList.add("hover"); // Ensure hover stays on when hovering over the menu
  });

  menuIcons.addEventListener("mouseleave", () => {
    if (!isHoveringCenterButton && !isHoveringNavbar) {
      navbar.classList.remove("hover"); // Remove hover effect if the mouse leaves both center and navbar
    }
  });


  });


// Fetch JSON file for shows information
document.addEventListener("DOMContentLoaded", function () {
  fetch("Shows/shows.json")
    .then((response) => response.json())
    .then((data) => {
      const newData = data.sort((a, b) => new Date(b.date) - new Date(a.date));
      const pastContainer = document.getElementById("past-shows");
      const upcomingContainer = document.getElementById("upcoming-shows");

      const today = new Date();
      let nextShowFound = false;

      newData.forEach((show) => {
        
        const showDate = new Date(show.date);
        
        // Create an <a> wrapper for every show
        const linkWrapper = document.createElement("a");
        linkWrapper.classList.add("show-card");
        
        if (show.link) {
          linkWrapper.href = show.link; // Use the actual link
          linkWrapper.target = "_blank"; // Open in a new tab
        } else {
          linkWrapper.href = "#shows"; // Keep the user in the section
        }

        // Add the content inside the <a> tag
        linkWrapper.innerHTML = `
          <img src="${show.image}" alt="${show.name}">
          <h4>${show.name}</h4>
          <p class="pShows">${show.place}</p>
        `;

        if (showDate < today) {
          linkWrapper.classList.add("past");
          pastContainer.appendChild(linkWrapper);
        } else {
          linkWrapper.classList.add("upcoming");
          upcomingContainer.appendChild(linkWrapper);
        }

        setTimeout(() => linkWrapper.classList.add("visible"), 200);
      });
    })
    .catch((error) => console.error("Error loading shows:", error));
});




//////////////////////////////////////////////////////////////////////
//Animate section elements
gsap.registerPlugin(ScrollTrigger);


gsap.to("#news-image", {
  opacity: 1,
  x: "0px",
  ease: "power1.out",
  duration: 2,
  scrollTrigger: {
    trigger: "#news",
    start: "top 60%", 
    end: "center center",
    scrub: true, // Smooth scaling effect
  }
});

  gsap.to("#bio-image", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#bio",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });
  gsap.to("#music-image", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#music",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });

  gsap.to("#shows-image", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#shows",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });

  gsap.to("#contacts-image", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#contacts",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });

  gsap.to("#image-gallery-fixed", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#image-gallery",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });

  gsap.to("#video-image", {
    opacity: 1,
    x: "0px",
    ease: "power1.out",
    duration: 2,
    scrollTrigger: {
      trigger: "#videos",
      start: "top 60%", 
      end: "center center",
      scrub: true, // Smooth scaling effect
    }
  });


  gsap.utils.toArray(".title").forEach((title) => {
    gsap.from(title, {
      opacity: 0,
      x: 100,
      duration: 1,
      ease: "power1.out",
      scrollTrigger: {
        trigger: title, // Each element triggers its own animation
        start: "top 60%",
        end: "center 10%",
        toggleActions: "play reverse play reverse",
        scrub: true,
      },
    });
  });


//////////////////////////////////////////////////////////////////////
//Load page animation
window.addEventListener("load", function () {
  gsap.to("#preloader", { opacity: 0, duration: 0.4, ease: "power4.out", onComplete: () => {
    document.getElementById("preloader").style.display = "none";
  }});
});

//////////////////////////////////////////////////////////////////////
//Gallery control
const images = ["Images/Gallery/1.jpg", "Images/Gallery/2.jpg", "Images/Gallery/3.jpg", "Images/Gallery/4.jpg", "Images/Gallery/5.jpg","Images/Gallery/6.png","Images/Gallery/7.png","Images/Gallery/8.png"];
let index = 0;
const galleryImage = document.getElementById("galleryImage");
const galleryDownload = document.getElementById("gallery-download");
galleryDownload.href = images[index];

function adjustImageSize() {
    if (galleryImage.naturalWidth > galleryImage.naturalHeight) {
        galleryImage.style.width = "100%";
        galleryImage.style.height = "auto";
    } else {
      galleryImage.style.width = "100%";
      galleryImage.style.height = "auto";
    }
}

function changeImage(direction) {
    galleryImage.style.opacity = 0;
    
    setTimeout(() => {
        index += direction;
        if (index >= images.length) index = 0;
        if (index < 0) index = images.length - 1;
        
        galleryImage.src = images[index];
        galleryDownload.href = images[index];
        galleryImage.onload = () => {
            galleryImage.style.opacity = 1;
            adjustImageSize();
        };
    }, 500); // Matches CSS transition duration
}

window.onload = adjustImageSize;

//////////////////////////////////////////////////////////////////////
//Fetch news for top navbar
window.onload = function () {
  fetch('ribbon.json')
    .then(response => response.json()) // Parse the JSON data
    .then(data => {
      const newsList = document.getElementById('news-list');
      const newsItems = data.news.slice(0, 1); // Limit to 1 item

      // Loop through each news item and create a news ribbon item with a link
      newsItems.forEach((news, index) => {
        const listItem = document.createElement('div');
        listItem.classList.add('news-item');

        // Create an anchor tag for each news item
        const link = document.createElement('a');
        link.href = "#news";
        link.id = `news-link-${index}`; // Assign a unique ID to each link
        link.setAttribute('data-translation', news.translationFile); // Set the translation file path

        // Append the anchor tag to the news item
        listItem.appendChild(link);

        // Append the news item to the news list
        newsList.appendChild(listItem);

        // Load the translation for the link text
        const selectedLanguage = localStorage.getItem('preferredLanguage') || 'en'; // Default to English
        loadTranslation(news.translationFile, link.id, selectedLanguage);
      });
    })
    .catch(error => {
      console.error('Error loading news:', error);
    });
};


document.addEventListener("DOMContentLoaded", function () {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

  const sections = document.querySelectorAll(".container-section");

 if (window.innerWidth > 800) {
  sections.forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: "top top",
      end: "bottom top",
      scrub: true,
      snap: {
        snapTo: 1,
        duration: 0.4,
        delay: 0.0,
        ease: "power1.inOut",
      },
    });
  });
 }

  // Function to smoothly scroll to a section
  function scrollToSection(targetSection) {
    if (!targetSection) return; // Prevent errors if target is null

    gsap.to(window, {
      scrollTo: { y: targetSection },
      duration: 1.2,
      ease: "power2.inOut",
    });
  }

  // Use event delegation for dynamically added elements
  document.addEventListener("click", function (event) {
    const button = event.target.closest(".scroll-to-section"); // Check if clicked element (or parent) has the class
    if (button) {
      const targetSelector = button.getAttribute("data-target");
      const targetSection = document.querySelector(targetSelector);
      scrollToSection(targetSection);
    }
  });
});



//JSON NEWS

    document.addEventListener('DOMContentLoaded', function () {
      // Add event listeners to language selection elements
      document.querySelectorAll('.language-menu a').forEach(link => {
        link.addEventListener('click', function (event) {
          event.preventDefault(); // Prevent default link behavior
          const language = this.getAttribute('data-lang'); // Get the selected language
          reloadWithLanguage(language); // Call the updated function
        });
      });
    });

    function loadTranslation(jsonFile, elementId, language) {
      fetch(jsonFile)
        .then(response => response.json())
        .then(translations => {
          const translation = translations[language];
          const element = document.getElementById(elementId);
    
          if (translation) {
            if (Array.isArray(translation)) {
              // If the translation is a list of strings, append each as a paragraph
              element.innerHTML = translation
                .map(paragraph => `<p>${paragraph}</p>`)
                .join(''); // Join all paragraphs into a single string
            } else {
              // If the translation is a single string, set it as text content
              element.textContent = translation;
            }
          } else {
            console.warn(`Translation missing for ${elementId} in ${language}`);
          }
        })
        .catch(error => console.error(`Error loading ${jsonFile}:`, error));
    }

    let bookingTranslationsPromise;

    function getBookingTranslations() {
      if (!bookingTranslationsPromise) {
        bookingTranslationsPromise = fetch("Booking/form.json")
          .then(response => {
            if (!response.ok) {
              throw new Error(`Booking translations request failed (${response.status})`);
            }
            return response.json();
          })
          .catch(error => {
            bookingTranslationsPromise = null;
            throw error;
          });
      }

      return bookingTranslationsPromise;
    }

    function loadBookingTranslations(language) {
      getBookingTranslations()
        .then(translations => {
          if (document.documentElement.lang !== language) return;

          const formTranslations = translations[language] || translations.en;
          document.querySelectorAll("[data-booking-i18n]").forEach(element => {
            const translationKey = element.getAttribute("data-booking-i18n");
            if (formTranslations[translationKey]) {
              element.textContent = formTranslations[translationKey];
            }
          });
        })
        .catch(error => console.error("Error loading Booking/form.json:", error));
    }

    function reloadWithLanguage(language) {
      // Save the selected language in localStorage
      localStorage.setItem('preferredLanguage', language);
      document.documentElement.lang = language;

      const staticTranslations = {
        en: {
          videoFallback: "Your browser does not support the video tag.",
          spotify: "Höt Föxx on Spotify",
          youtube: "Höt Föxx on YouTube",
          previousImage: "Previous image",
          nextImage: "Next image"
        },
        pt: {
          videoFallback: "O seu navegador não suporta a etiqueta de vídeo.",
          spotify: "Höt Föxx no Spotify",
          youtube: "Höt Föxx no YouTube",
          previousImage: "Imagem anterior",
          nextImage: "Imagem seguinte"
        },
        es: {
          videoFallback: "Tu navegador no admite la etiqueta de vídeo.",
          spotify: "Höt Föxx en Spotify",
          youtube: "Höt Föxx en YouTube",
          previousImage: "Imagen anterior",
          nextImage: "Imagen siguiente"
        }
      };
      const strings = staticTranslations[language] || staticTranslations.en;
      const videoFallback = document.getElementById("video-fallback");
      const spotifyContact = document.getElementById("spotify-contact");
      const youtubeContact = document.getElementById("youtube-contact");
      if (videoFallback) videoFallback.textContent = strings.videoFallback;
      if (spotifyContact) spotifyContact.textContent = ` ${strings.spotify} `;
      if (youtubeContact) youtubeContact.textContent = ` ${strings.youtube} `;
      document.querySelector(".arrow.left")?.setAttribute("aria-label", strings.previousImage);
      document.querySelector(".arrow.right")?.setAttribute("aria-label", strings.nextImage);
      loadQuickPressGuideTranslations(language);
      loadBookingTranslations(language);
      const bookingRider = document.getElementById("booking-rider");
      if (bookingRider) {
        bookingRider.href = language === "pt"
          ? "Booking/rider_hot_foxx_pt.pdf"
          : "Booking/rider_hot_foxx_en.pdf";
      }

      document.querySelectorAll(".language-menu a").forEach(link => {
        const active = link.getAttribute("data-lang") === language;
        link.setAttribute("aria-current", active ? "true" : "false");
      });
    
      // Reload translations for all elements with data-translation attributes
      document.querySelectorAll('[data-translation]').forEach(element => {
        const jsonFile = element.getAttribute('data-translation');
        const elementId = element.id;
        loadTranslation(jsonFile, elementId, language);
      });
    }

    document.addEventListener("DOMContentLoaded", function () {
      const bookingForm = document.getElementById("booking-form");
      const bookingCard = document.getElementById("booking-card");
      const bookingStatus = document.getElementById("booking-status");
      const bookingSuccessFace = bookingCard.querySelector(".booking-card-back");
      const bookingSuccessText = document.getElementById("booking-success-text");
      const submitButton = bookingForm.querySelector(".booking-submit");

      bookingForm.addEventListener("submit", async function (event) {
        event.preventDefault();
        bookingStatus.textContent = "";

        const captchaResponse = bookingForm.querySelector('textarea[name="h-captcha-response"]');
        if (!captchaResponse?.value) {
          try {
            const translations = await getBookingTranslations();
            const formTranslations = translations[document.documentElement.lang] || translations.en;
            bookingStatus.textContent = formTranslations.captcha;
          } catch (error) {
            console.error("Error loading booking captcha translation:", error);
            bookingStatus.textContent = "Please complete the hCaptcha challenge.";
          }
          return;
        }

        submitButton.disabled = true;
        try {
          const response = await fetch(bookingForm.action, {
            method: "POST",
            body: new FormData(bookingForm)
          });
          const result = await response.json();

          if (!response.ok || !result.success) {
            throw new Error(result.message || `Web3Forms request failed (${response.status})`);
          }

          bookingForm.setAttribute("aria-hidden", "true");
          bookingForm.querySelectorAll("input, textarea, button").forEach(control => {
            control.disabled = true;
          });
          bookingSuccessFace.removeAttribute("aria-hidden");
          bookingCard.classList.add("is-success");
          bookingSuccessText.focus();
        } catch (error) {
          console.error("Error sending booking inquiry:", error);
          try {
            const translations = await getBookingTranslations();
            const formTranslations = translations[document.documentElement.lang] || translations.en;
            bookingStatus.textContent = formTranslations.error;
          } catch (translationError) {
            console.error("Error loading booking error translation:", translationError);
          }
          submitButton.disabled = false;
        }
      });
    });

    document.addEventListener("DOMContentLoaded", function () {
      const selectedLanguage = localStorage.getItem('preferredLanguage') || 'en'; // Default to English
      reloadWithLanguage(selectedLanguage);
    });

    async function fetchQuickPressJson(path) {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Could not load ${path} (${response.status})`);
      }
      return response.json();
    }

    async function fetchQuickPressFile(path) {
      const response = await fetch(path);
      if (!response.ok) {
        throw new Error(`Could not load ${path} (${response.status})`);
      }
      return response.blob();
    }

    let quickPressGuideTranslationsPromise;

    function getQuickPressGuideTranslations() {
      if (!quickPressGuideTranslationsPromise) {
        quickPressGuideTranslationsPromise = fetchQuickPressJson("Quick_press_guide/translations.json")
          .catch(error => {
            quickPressGuideTranslationsPromise = null;
            throw error;
          });
      }

      return quickPressGuideTranslationsPromise;
    }

    function loadQuickPressGuideTranslations(language) {
      getQuickPressGuideTranslations()
        .then(translations => {
          if (document.documentElement.lang !== language) return;

          const strings = translations[language] || translations.en;
          if (!strings || !strings.label || !strings.error) {
            throw new Error(`Quick press translations are missing for ${language}.`);
          }

          const button = document.getElementById("quick-press-download");
          button.dataset.errorMessage = strings.error;
          button.setAttribute("aria-label", strings.label);
          document.getElementById("quick-press-label").textContent = strings.label;
        })
        .catch(error => console.error("Error loading quick press translations:", error));
    }

    function quickPressPlainText(content) {
      const paragraphs = Array.isArray(content) ? content : [content];
      const parser = new DOMParser();
      return paragraphs
        .map(paragraph => {
          if (typeof paragraph !== "string") {
            throw new Error("Quick press text contains an invalid paragraph.");
          }
          const parsed = parser.parseFromString(paragraph, "text/html");
          parsed.querySelectorAll("a[href]").forEach(link => {
            const label = link.textContent.trim() || link.getAttribute("href");
            link.replaceWith(parsed.createTextNode(`${label} (${link.getAttribute("href")})`));
          });
          return parsed.body.textContent.trim();
        })
        .filter(Boolean)
        .join("\r\n\r\n");
    }

    document.addEventListener("DOMContentLoaded", function () {
      const button = document.getElementById("quick-press-download");
      const status = document.getElementById("quick-press-status");

      button.addEventListener("click", async function () {
        button.disabled = true;
        button.setAttribute("aria-busy", "true");
        status.textContent = "";

        try {
          const language = ["en", "pt", "es"].includes(document.documentElement.lang)
            ? document.documentElement.lang
            : "en";
          const translations = await getQuickPressGuideTranslations();
          const strings = translations[language] || translations.en;
          if (!strings || !strings.error) {
            throw new Error(`Quick press error text is missing for ${language}.`);
          }
          button.dataset.errorMessage = strings.error;

          if (!window.JSZip) {
            throw new Error("The ZIP generator is unavailable.");
          }

          const galleryFiles = await fetchQuickPressJson("Quick_press_guide/gallery-manifest.json");
          if (!Array.isArray(galleryFiles) || galleryFiles.length === 0 || galleryFiles.some(path =>
            typeof path !== "string" ||
            path.length === 0 ||
            path.startsWith("/") ||
            path.includes("\\") ||
            path.split("/").some(segment => segment === "." || segment === "..")
          )) {
            throw new Error("The quick press gallery manifest is invalid or empty.");
          }
          const imagePaths = galleryFiles.map(path => `Quick_press_guide/Gallery/${path}`);

          const [bio, newsTitle, newsContent, ...images] = await Promise.all([
            fetchQuickPressJson("Bio/text.json"),
            fetchQuickPressJson("News/text_title.json"),
            fetchQuickPressJson("News/text_content.json"),
            ...imagePaths.map(fetchQuickPressFile)
          ]);
          const localized = translations => {
            const value = translations[language] || translations.en;
            if (value === undefined) {
              throw new Error(`No quick press translation available for ${language}.`);
            }
            return value;
          };

          const zip = new window.JSZip();
          zip.file("Quick_press_guide/Bio.txt", `${quickPressPlainText(localized(bio))}\r\n`);
          zip.file(
            "Quick_press_guide/News.txt",
            `${quickPressPlainText(localized(newsTitle))}\r\n\r\n${quickPressPlainText(localized(newsContent))}\r\n`
          );
          imagePaths.forEach((path, index) => zip.file(path, images[index]));

          const archive = await zip.generateAsync({ type: "blob" });
          const downloadUrl = URL.createObjectURL(archive);
          const downloadLink = document.createElement("a");
          downloadLink.href = downloadUrl;
          downloadLink.download = "hot-foxx-quick-press-guide.zip";
          document.body.appendChild(downloadLink);
          downloadLink.click();
          downloadLink.remove();
          window.setTimeout(() => URL.revokeObjectURL(downloadUrl), 1000);
        } catch (error) {
          console.error("Error creating the quick press guide:", error);
          status.textContent = button.dataset.errorMessage || error.message;
        } finally {
          button.disabled = false;
          button.removeAttribute("aria-busy");
        }
      });
    });