/* ==========================================================================
   JavaScript-lager
   Kopplas via data-js-* och data-info attribut i HTML enligt:
   ACTION (data-js-action) -> DATA (data-info) -> TARGET (data-js-target)
   ========================================================================== */

   document.addEventListener("DOMContentLoaded", function () {

      // 1. OM OSS (index.html): Visa / dölj extra text om teamets arbetssätt
      const bioButton = document.querySelector('[data-js-action="toggle-bio"]');
      const bioTarget = document.querySelector('[data-js-target="bio-details"]');
   
      if (bioButton && bioTarget) {
         bioButton.addEventListener("click", function () {
            if (bioTarget.textContent === "") {
               bioTarget.textContent = "Vi samarbetar agilt via GitHub och Kanban, genomför kodgranskningar i grupp och testar alla sidor i DevTools på mobil, surfplatta och desktop.";
               bioButton.textContent = "Dölj vårt arbetssätt";
            } else {
               bioTarget.textContent = "";
               bioButton.textContent = "Läs mer om vårt arbetssätt";
            }
         });
      }
   
      // 2. KOMPETENSER (kompetenser.html): Filtrera kompetenskort
      const filterButtons = document.querySelectorAll('[data-js-action="filter-skills"]');
      const skillCards = document.querySelectorAll('[data-js-target="skills-list"] .skill-card');
   
      for (let i = 0; i < filterButtons.length; i++) {
         filterButtons[i].addEventListener("click", function () {
            const filter = this.getAttribute("data-info");
   
            // Ta bort aktiv klass från alla knappar och lägg på den klickade
            for (let j = 0; j < filterButtons.length; j++) {
               filterButtons[j].classList.remove("skills-filter__button--active");
            }
            this.classList.add("skills-filter__button--active");
   
            // Visa eller dölj korten (använder "" så att CSS Grid-reglerna bevaras)
            if (filter === "all") {
               skillCards[0].style.display = "";
               skillCards[1].style.display = "";
            } else if (filter === "programming") {
               skillCards[0].style.display = "";
               skillCards[1].style.display = "none";
            } else if (filter === "methods") {
               skillCards[0].style.display = "none";
               skillCards[1].style.display = "";
            }
         });
      }
   
      // 3. PROJEKT (projekt.html): Visa / dölj tekniska detaljer per projekt
      const projectButtons = document.querySelectorAll('[data-js-action="toggle-project-details"]');
   
      for (let i = 0; i < projectButtons.length; i++) {
         projectButtons[i].addEventListener("click", function () {
            const projectId = this.getAttribute("data-info");
            const target = document.querySelector('[data-js-target="' + projectId + '-details"]');
   
            if (target) {
               if (target.textContent === "") {
                  if (projectId === "project-1") {
                     target.textContent = "Byggd med semantisk HTML5, CSS-variabler (:root), BEM, Flexbox och responsiv CSS Grid.";
                  } else if (projectId === "project-2") {
                     target.textContent = "Byggd med HTML5, CSS3 och JavaScript för interaktivitet.";
                  } else if (projectId === "project-3") {
                     target.textContent = "Utvecklad i C# med koppling till en SQL-databas.";
                  } else if (projectId === "project-4") {
                     target.textContent = "Byggd med PHP, PostgreSQL samt HTML och CSS.";
                  } else if (projectId === "project-5") {
                     target.textContent = "Fullstack-projekt med fokus på databas och säkerhet.";
                  }
                  this.textContent = "Dölj tekniska detaljer";
               } else {
                  target.textContent = "";
                  this.textContent = "Visa tekniska detaljer";
               }
            }
         });
      }
   
      // 4. UTBILDNING & ERFARENHET (utbildning.html): Byt plats på översta och understa posten
      const sortButton = document.querySelector('[data-js-action="sort-timeline"]');
      const eduList = document.querySelector('[data-js-target="education-list"]');
      const expList = document.querySelector('[data-js-target="experience-list"]');
   
      if (sortButton && eduList && expList) {
         sortButton.addEventListener("click", function () {
            const eduItems = eduList.querySelectorAll(".timeline-item");
            const expItems = expList.querySelectorAll(".timeline-item");
   
            if (eduItems.length === 2) {
               eduList.appendChild(eduItems[0]);
            }
            if (expItems.length === 2) {
               expList.appendChild(expItems[0]);
            }
         });
      }
   
      // 5. REFERENSER & KONTAKT (referenser.html): Visa / dölj kontaktformulär
      const contactToggle = document.querySelector('[data-js-action="toggle-contact"]');
      const contactPanel = document.querySelector('[data-js-target="contact-panel"]');
   
      if (contactToggle && contactPanel) {
         contactToggle.addEventListener("click", function () {
            if (contactPanel.style.display === "none") {
               contactPanel.style.display = "block";
               contactToggle.setAttribute("aria-expanded", "true");
            } else {
               contactPanel.style.display = "none";
               contactToggle.setAttribute("aria-expanded", "false");
            }
         });
      }
   
   })