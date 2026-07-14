/* ============================================================
   app.js — SPA Routing, Navigation & Setup Page Logic
   Depends on: data.js (APP_DATA)
   ============================================================ */

(function () {
  "use strict";

  /* ---------- SPA Router ---------- */

  var ROUTES = ["home", "setup", "interview", "report", "history"];
  var previousView = null;

  function getRouteFromHash() {
    var hash = (window.location.hash || "").replace("#", "");
    return ROUTES.indexOf(hash) >= 0 ? hash : "home";
  }

  function navigateTo(route) {
    var targetView = document.getElementById("view-" + route);
    if (!targetView) {
      route = "home";
      targetView = document.getElementById("view-home");
    }

    // Toggle view visibility
    var views = document.querySelectorAll(".view");
    for (var i = 0; i < views.length; i++) {
      views[i].classList.remove("view-active");
    }
    targetView.classList.add("view-active");

    // Update nav link active state
    var navLinks = document.querySelectorAll(".nav-link");
    for (var j = 0; j < navLinks.length; j++) {
      navLinks[j].classList.toggle("active", navLinks[j].getAttribute("data-route") === route);
    }

    // Close mobile menu (if open)
    var navCheckbox = document.getElementById("nav-toggle-checkbox");
    if (navCheckbox) navCheckbox.checked = false;

    // Scroll to top on view change
    window.scrollTo(0, 0);

    // Trigger view-specific hooks
    handleViewChange(route, previousView);
    previousView = route;
  }

  function handleViewChange(current, previous) {
    // Clean up interview when leaving it
    if (previous === "interview" && current !== "interview") {
      if (typeof window.cleanupInterview === "function") {
        window.cleanupInterview();
      }
    }

    // Initialize interview when entering it
    if (current === "interview") {
      if (typeof window.initInterview === "function") {
        // Slight delay to ensure the view is visible (for layout-dependent ops)
        setTimeout(function () {
          window.initInterview();
        }, 50);
      }
    }

    // Render report when entering it
    if (current === "report") {
      if (typeof window.renderReport === "function") {
        setTimeout(function () {
          window.renderReport();
        }, 50);
      }
    }

    // Render history when entering it
    if (current === "history") {
      if (typeof window.renderHistoryList === "function") {
        setTimeout(function () {
          window.renderHistoryList();
        }, 50);
      }
    }
  }

  function initRouter() {
    window.addEventListener("hashchange", function () {
      navigateTo(getRouteFromHash());
    });
    // Initial route
    navigateTo(getRouteFromHash());
  }

  /* ---------- Setup Page Logic ---------- */

  function initSetupPage() {
    var templateGrid = document.getElementById("template-grid");
    var jobTitleInput = document.getElementById("job-title-input");
    var jdTextarea = document.getElementById("jd-textarea");
    var generateBtn = document.getElementById("generate-btn");
    var parseResult = document.getElementById("parse-result");
    var parseLoading = document.getElementById("parse-loading");
    var parseContent = document.getElementById("parse-content");
    var keywordTags = document.getElementById("keyword-tags");
    var questionPreview = document.getElementById("question-preview");
    var startInterviewBtn = document.getElementById("start-interview-btn");

    var selectedJob = null;

    function selectTemplate(card) {
      if (!card) return;
      var jobId = card.getAttribute("data-job-id");
      var job = null;
      for (var i = 0; i < APP_DATA.jobs.length; i++) {
        if (APP_DATA.jobs[i].id === jobId) {
          job = APP_DATA.jobs[i];
          break;
        }
      }
      if (!job) return;

      // Update visual selection state
      var cards = document.querySelectorAll(".template-card");
      for (var j = 0; j < cards.length; j++) {
        cards[j].classList.remove("template-selected");
      }
      card.classList.add("template-selected");

      // Fill the form inputs
      if (jobTitleInput) jobTitleInput.value = job.title;
      if (jdTextarea) jdTextarea.value = job.jd;

      selectedJob = job;
    }

    if (templateGrid) {
      templateGrid.addEventListener("click", function (e) {
        var card = e.target.closest ? e.target.closest(".template-card") : null;
        if (card && templateGrid.contains(card)) {
          selectTemplate(card);
        }
      });
      templateGrid.addEventListener("keydown", function (e) {
        var target = e.target;
        if (target && target.classList && target.classList.contains("template-card")) {
          if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
            e.preventDefault();
            selectTemplate(target);
          }
        }
      });
    }

    function resolveSelectedJob() {
      // Use explicitly selected template
      if (selectedJob) return selectedJob;

      // Try to match by job title input
      if (jobTitleInput) {
        var title = jobTitleInput.value.trim();
        if (title) {
          for (var i = 0; i < APP_DATA.jobs.length; i++) {
            var job = APP_DATA.jobs[i];
            if (job.title === title || job.title.indexOf(title) >= 0 || title.indexOf(job.title) >= 0) {
              return job;
            }
          }
        }
      }

      // Fallback to first job
      return APP_DATA.jobs[0];
    }

    if (generateBtn) {
      generateBtn.addEventListener("click", function () {
        var job = resolveSelectedJob();
        if (!job) return;

        // Make available to interview engine
        window.currentJob = job;
        selectedJob = job;

        // Ensure any previously selected card reflects this job (visual sync)
        var cards = document.querySelectorAll(".template-card");
        for (var i = 0; i < cards.length; i++) {
          cards[i].classList.toggle(
            "template-selected",
            cards[i].getAttribute("data-job-id") === job.id
          );
        }

        // Show parse result with loading state
        if (parseResult) parseResult.classList.remove("hidden");
        if (parseLoading) parseLoading.classList.remove("hidden");
        if (parseContent) parseContent.classList.add("hidden");

        // Scroll the result into view
        if (parseResult && parseResult.scrollIntoView) {
          parseResult.scrollIntoView({ behavior: "smooth", block: "start" });
        }

        // Simulate AI parsing delay (2 seconds)
        setTimeout(function () {
          if (parseLoading) parseLoading.classList.add("hidden");
          if (parseContent) parseContent.classList.remove("hidden");

          // Populate keyword tags
          if (keywordTags) {
            keywordTags.innerHTML = "";
            job.keywords.forEach(function (kw) {
              var tag = document.createElement("span");
              tag.className = "tag";
              tag.textContent = kw;
              keywordTags.appendChild(tag);
            });
          }

          // Populate question preview
          if (questionPreview) {
            questionPreview.innerHTML = "";
            job.questions.forEach(function (q, idx) {
              var item = document.createElement("div");
              item.className = "question-item";

              var num = document.createElement("span");
              num.className = "question-num";
              num.textContent = String(idx + 1);

              var text = document.createElement("span");
              text.className = "question-text";
              text.textContent = q.text;

              item.appendChild(num);
              item.appendChild(text);
              questionPreview.appendChild(item);
            });
          }
        }, 2000);
      });
    }

    // Start interview button — ensure currentJob is set before hash change
    if (startInterviewBtn) {
      startInterviewBtn.addEventListener("click", function () {
        if (!window.currentJob) {
          window.currentJob = resolveSelectedJob();
        }
        // The hash change to #interview will trigger the router,
        // which calls initInterview().
      });
    }
  }

  /* ---------- Bootstrap ---------- */

  function init() {
    initSetupPage();
    initRouter();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
