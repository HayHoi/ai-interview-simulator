/* ============================================================
   interview.js — Interview Dialog Engine
   Depends on: data.js (APP_DATA), app.js (router triggers initInterview)
   Exposes: window.initInterview, window.cleanupInterview
   ============================================================ */

(function () {
  "use strict";

  /* ---------- State ---------- */

  var interviewState = {
    job: null,
    questionIndex: 0,
    followupIndex: 0,
    answers: [],
    timer: null,
    timeLeft: 1800, // 30 minutes in seconds
    isActive: false,
    isTyping: false
  };

  // Tracks the pending timeout that navigates to the report after ending
  var endInterviewTimeout = null;

  /* ---------- DOM Refs (cached lazily) ---------- */

  var chatFlow = null;
  var answerInput = null;
  var sendBtn = null;
  var endBtn = null;
  var timerEl = null;
  var jobTitleEl = null;

  function cacheDOM() {
    chatFlow = document.getElementById("chat-flow");
    answerInput = document.getElementById("answer-input");
    sendBtn = document.getElementById("send-btn");
    endBtn = document.getElementById("end-interview-btn");
    timerEl = document.getElementById("interview-timer");
    jobTitleEl = document.getElementById("interview-job-title");
  }

  /* ---------- Bubble Creation ---------- */

  function createBubble(type, text, options) {
    options = options || {};
    var message = document.createElement("div");
    var bubbleClass = "bubble";

    if (type === "user") {
      message.className = "chat-message chat-message-user";
      bubbleClass += " bubble-user";
    } else if (type === "followup") {
      message.className = "chat-message";
      bubbleClass += " bubble-followup";
    } else {
      message.className = "chat-message";
      bubbleClass += " bubble-ai";
    }

    // Avatar for AI / followup bubbles
    if (type !== "user") {
      var avatarWrap = document.createElement("span");
      avatarWrap.className = "img-wrap";
      avatarWrap.setAttribute("data-label", "AI");
      avatarWrap.style.borderRadius = "var(--radius-full)";

      var avatar = document.createElement("img");
      avatar.className = "bubble-avatar";
      avatar.src = APP_DATA.images.aiInterviewer;
      avatar.alt = "AI 面试官";
      avatar.width = 36;
      avatar.height = 36;

      avatarWrap.appendChild(avatar);
      message.appendChild(avatarWrap);
    }

    var bubble = document.createElement("div");
    bubble.className = bubbleClass;

    // Followup tag
    if (type === "followup") {
      var tag = document.createElement("span");
      tag.className = "tag-followup";
      tag.textContent = "追问";
      bubble.appendChild(tag);
    }

    // Text content container
    var content = document.createElement("div");
    content.className = "bubble-text";
    if (text) content.textContent = text;
    bubble.appendChild(content);

    message.appendChild(bubble);
    return message;
  }

  /* ---------- Typewriter Effect ---------- */

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  function typewriterText(element, text, speed) {
    speed = typeof speed === "number" ? speed : 40;
    return new Promise(function (resolve) {
      if (!text || speed <= 0 || prefersReducedMotion()) {
        element.textContent = text;
        resolve();
        return;
      }

      // Clear current content
      element.textContent = "";

      // Insert a text node followed by a blinking cursor
      var textNode = document.createTextNode("");
      var cursor = document.createElement("span");
      cursor.className = "typing-cursor";

      element.appendChild(textNode);
      element.appendChild(cursor);

      var i = 0;
      function step() {
        if (i >= text.length) {
          if (cursor.parentNode) cursor.parentNode.removeChild(cursor);
          resolve();
          return;
        }
        textNode.data += text.charAt(i);
        i++;
        scrollChatToBottom();
        setTimeout(step, speed);
      }
      step();
    });
  }

  /* ---------- Chat Helpers ---------- */

  function scrollChatToBottom() {
    if (chatFlow) {
      chatFlow.scrollTop = chatFlow.scrollHeight;
    }
  }

  function appendMessage(messageEl) {
    if (chatFlow) {
      chatFlow.appendChild(messageEl);
      scrollChatToBottom();
    }
  }

  /* ---------- Asking Questions ---------- */

  function askQuestion(question, isFollowup) {
    if (!question) return Promise.resolve();

    interviewState.isTyping = true;

    var message = createBubble(isFollowup ? "followup" : "ai", "");
    appendMessage(message);

    var contentEl = message.querySelector(".bubble-text");

    return typewriterText(contentEl, question.text, 40)
      .then(function () {
        interviewState.isTyping = false;
        scrollChatToBottom();
        // Return focus to the input so the user can type immediately
        if (answerInput && !answerInput.disabled) {
          answerInput.focus();
        }
      });
  }

  /* ---------- Handling User Answers ---------- */

  function handleSendAnswer() {
    if (!answerInput) return;
    if (interviewState.isTyping) return; // AI is still talking
    if (!interviewState.isActive) return;

    var text = answerInput.value.trim();
    if (!text) {
      // Shake the input to indicate it cannot be empty
      if (typeof answerInput.animate === "function") {
        answerInput.animate(
          [
            { transform: "translateX(0)" },
            { transform: "translateX(-6px)" },
            { transform: "translateX(6px)" },
            { transform: "translateX(-4px)" },
            { transform: "translateX(0)" }
          ],
          { duration: 280, easing: "ease-in-out" }
        );
      }
      answerInput.focus();
      return;
    }

    // Clear input
    answerInput.value = "";

    // Create user bubble
    var message = createBubble("user", text);
    appendMessage(message);

    // Record the answer
    var currentQuestion = interviewState.job
      ? interviewState.job.questions[interviewState.questionIndex]
      : null;

    interviewState.answers.push({
      questionText: currentQuestion ? currentQuestion.text : "",
      answerText: text,
      dimension: currentQuestion ? currentQuestion.dimension : "",
      isFollowup: interviewState.followupIndex > 0
    });

    scrollChatToBottom();

    // Simulate AI "thinking" before determining the next step
    interviewState.isTyping = true;
    setTimeout(function () {
      determineNextStep();
    }, 800);
  }

  function determineNextStep() {
    var job = interviewState.job;
    if (!job || !interviewState.isActive) {
      interviewState.isTyping = false;
      return;
    }

    var currentQuestion = job.questions[interviewState.questionIndex];
    if (!currentQuestion) {
      interviewState.isTyping = false;
      endInterview();
      return;
    }

    var followups = currentQuestion.followups || [];
    var lastAnswer =
      interviewState.answers[interviewState.answers.length - 1];
    var answerText = lastAnswer ? lastAnswer.answerText : "";

    // Check whether to ask a followup next
    if (interviewState.followupIndex < followups.length) {
      var nextFollowup = followups[interviewState.followupIndex];

      // Check trigger match (informational only; we ask the followup regardless
      // to ensure at least 2 followups happen across the interview)
      var triggers = nextFollowup.trigger || [];
      var matched = false;
      for (var i = 0; i < triggers.length; i++) {
        if (answerText.indexOf(triggers[i]) >= 0) {
          matched = true;
          break;
        }
      }
      // Note: trigger match is currently not used to gate the followup,
      // but could be used to customise the AI's acknowledgement tone.

      interviewState.followupIndex++;
      askQuestion(nextFollowup, true);
      return;
    }

    // No more followups for the current question — advance to the next main question
    interviewState.questionIndex++;
    interviewState.followupIndex = 0;

    // Ensure at least 3 main questions are asked before ending
    if (interviewState.questionIndex >= job.questions.length) {
      // All questions exhausted
      interviewState.isTyping = false;
      endInterview();
      return;
    }

    if (interviewState.questionIndex < 3) {
      // Still within the minimum main-question count; ask the next one
      var nextQ = job.questions[interviewState.questionIndex];
      if (nextQ) {
        askQuestion(nextQ, false);
      } else {
        interviewState.isTyping = false;
        endInterview();
      }
      return;
    }

    // Past the 3-question minimum: continue asking until exhausted
    var q = job.questions[interviewState.questionIndex];
    if (q) {
      askQuestion(q, false);
    } else {
      interviewState.isTyping = false;
      endInterview();
    }
  }

  /* ---------- Timer ---------- */

  function startTimer() {
    stopTimer();
    updateTimerDisplay();
    interviewState.timer = setInterval(function () {
      interviewState.timeLeft--;
      updateTimerDisplay();
      if (interviewState.timeLeft <= 0) {
        endInterview();
      }
    }, 1000);
  }

  function stopTimer() {
    if (interviewState.timer) {
      clearInterval(interviewState.timer);
      interviewState.timer = null;
    }
  }

  function updateTimerDisplay() {
    if (!timerEl) return;
    var total = Math.max(interviewState.timeLeft, 0);
    var mins = Math.floor(total / 60);
    var secs = total % 60;
    var formatted =
      String(mins).padStart(2, "0") + ":" + String(secs).padStart(2, "0");
    timerEl.textContent = formatted;

    // Turn red when less than 5 minutes remain
    if (interviewState.timeLeft < 300) {
      timerEl.style.color = "#DC2626";
    } else {
      timerEl.style.color = "";
    }
  }

  /* ---------- Ending the Interview ---------- */

  function endInterview() {
    if (!interviewState.isActive) return; // prevent double-end

    stopTimer();
    interviewState.isActive = false;
    interviewState.isTyping = false;

    // Disable input area
    if (answerInput) answerInput.disabled = true;
    if (sendBtn) sendBtn.disabled = true;

    // Append the closing message (no typewriter — show immediately)
    var message = createBubble(
      "ai",
      "本次面试到此结束，正在生成你的评分报告..."
    );
    appendMessage(message);

    // Hand the answers off to the report engine
    window.interviewAnswers = interviewState.answers.slice();

    // After a short delay, navigate to the report view
    if (endInterviewTimeout) clearTimeout(endInterviewTimeout);
    endInterviewTimeout = setTimeout(function () {
      endInterviewTimeout = null;
      window.location.hash = "#report";
    }, 2000);
  }

  /* ---------- Init / Cleanup ---------- */

  function initInterview() {
    cacheDOM();
    if (!chatFlow) return;

    // Cancel any pending report navigation from a previous session
    if (endInterviewTimeout) {
      clearTimeout(endInterviewTimeout);
      endInterviewTimeout = null;
    }

    // Resolve the job to use
    var job = window.currentJob || APP_DATA.jobs[0];
    interviewState.job = job;

    // Reset state
    interviewState.questionIndex = 0;
    interviewState.followupIndex = 0;
    interviewState.answers = [];
    interviewState.timeLeft = 1800; // 30 minutes
    interviewState.isActive = true;
    interviewState.isTyping = false;

    // Update UI
    if (jobTitleEl) jobTitleEl.textContent = job.title;
    if (answerInput) {
      answerInput.disabled = false;
      answerInput.value = "";
    }
    if (sendBtn) sendBtn.disabled = false;

    // Clear any previous chat
    chatFlow.innerHTML = "";

    // Start the countdown
    startTimer();

    // Focus the answer input for keyboard users
    if (answerInput) answerInput.focus();

    // Ask the first question after a short delay (feels more natural)
    setTimeout(function () {
      var firstQ = job.questions[0];
      if (firstQ && interviewState.isActive) {
        askQuestion(firstQ, false);
      }
    }, 500);
  }

  function cleanupInterview() {
    stopTimer();
    interviewState.isTyping = false;
    interviewState.isActive = false;
    if (endInterviewTimeout) {
      clearTimeout(endInterviewTimeout);
      endInterviewTimeout = null;
    }
  }

  /* ---------- Event Listeners ---------- */

  function setupListeners() {
    cacheDOM();
    if (sendBtn) {
      sendBtn.addEventListener("click", handleSendAnswer);
    }
    if (answerInput) {
      answerInput.addEventListener("keydown", function (e) {
        // Enter (without Shift) sends; Shift+Enter inserts a newline
        if (e.key === "Enter" && !e.shiftKey) {
          e.preventDefault();
          handleSendAnswer();
        }
      });
    }
    if (endBtn) {
      endBtn.addEventListener("click", function () {
        endInterview();
      });
    }
  }

  /* ---------- Expose & Bootstrap ---------- */

  window.initInterview = initInterview;
  window.cleanupInterview = cleanupInterview;

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", setupListeners);
  } else {
    setupListeners();
  }
})();
