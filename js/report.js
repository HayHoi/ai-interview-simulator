/* ============================================================
   report.js — Scoring, Charts & History Rendering
   Depends on: data.js (APP_DATA)
   Exposes: window.renderReport, window.renderHistoryList
   ============================================================ */

(function () {
  "use strict";

  /* ---------- Constants ---------- */

  // Short labels for the mini dimension display in history cards
  var DIM_SHORT_NAMES = {
    logic: "逻辑",
    professional: "专业",
    confidence: "自信",
    star: "STAR"
  };

  // Weights for the total score calculation
  var DIM_WEIGHTS = {
    logic: 0.25,
    professional: 0.30,
    confidence: 0.20,
    star: 0.25
  };

  /* ---------- Sample Answers (fallback when no interview was run) ---------- */

  function getSampleAnswers() {
    return [
      {
        questionText: "自我介绍",
        answerText:
          "我是一名有5年经验的产品经理。首先，我对产品工作有深厚的热情；其次，我擅长用户研究和数据分析；最后，我有多个完整的产品落地经验。" +
          "我认为产品经理的核心是平衡用户价值和商业价值。我主导过多个百万级用户的产品，通过数据驱动的方式持续迭代优化。",
        dimension: "confidence",
        isFollowup: false
      },
      {
        questionText: "STAR 项目经验",
        answerText:
          "在我上一段工作中（情境），我负责公司电商产品的转化率优化（任务）。首先，我通过用户调研发现关键痛点；" +
          "其次，我设计了一套个性化推荐方案；最后，我推动研发和设计团队协同落地。我通过AB测试验证方案，" +
          "最终将转化率提升了25%，GMV增长了15%。这个方案后来被推广到其他业务线（结果）。",
        dimension: "professional",
        isFollowup: false
      },
      {
        questionText: "分析框架",
        answerText:
          "我的分析框架分为四步。第一，明确问题和目标；第二，收集和整理数据；第三，分析关键指标和趋势；" +
          "第四，得出结论并提出建议。在实际行动中，我通常会使用漏斗分析和留存分析来定位问题。" +
          "结果是这套方法帮助团队发现了多个增长机会，我负责将其落地执行。",
        dimension: "logic",
        isFollowup: false
      }
    ];
  }

  /* ---------- Scoring Algorithm ---------- */

  function clampScore(score) {
    if (score < 0) return 0;
    if (score > 10) return 10;
    return score;
  }

  function round1(score) {
    return Math.round(score * 10) / 10;
  }

  function countOccurrences(haystack, needle) {
    if (!needle) return 0;
    var count = 0;
    var idx = 0;
    while ((idx = haystack.indexOf(needle, idx)) !== -1) {
      count++;
      idx += needle.length;
    }
    return count;
  }

  function calculateScores(answers) {
    answers = answers || [];
    var allText = answers
      .map(function (a) {
        return a.answerText || "";
      })
      .join(" ");
    var totalLength = allText.length;
    var job = window.currentJob || APP_DATA.jobs[0];
    var keywords = (job && job.keywords) || [];

    /* --- Logic score --- */
    var logic = 4; // base
    if (totalLength > 100) logic += 2;
    if (totalLength > 300) logic += 2;
    if (totalLength > 500) logic += 1;
    var structureMarkers = [
      "第一",
      "第二",
      "第三",
      "首先",
      "其次",
      "最后",
      "1.",
      "2.",
      "3.",
      "一是",
      "二是"
    ];
    var markerCount = 0;
    structureMarkers.forEach(function (m) {
      if (allText.indexOf(m) >= 0) markerCount++;
    });
    logic += Math.min(markerCount * 2, 4);
    logic = clampScore(logic);

    /* --- Professional score --- */
    var professional = 4;
    var keywordMatches = 0;
    keywords.forEach(function (k) {
      if (allText.toLowerCase().indexOf(k.toLowerCase()) >= 0) {
        keywordMatches++;
      }
    });
    professional += Math.min(keywordMatches * 1.5, 5);
    if (totalLength > 200) professional += 1;
    professional = clampScore(professional);

    /* --- Confidence score --- */
    var confidence = 5;
    if (totalLength > 80) confidence = 6;
    if (totalLength > 200) confidence += 1;
    var hesitantWords = ["可能", "大概", "不太确定", "好像", "应该", "也许"];
    var hesitantCount = 0;
    hesitantWords.forEach(function (w) {
      hesitantCount += countOccurrences(allText, w);
    });
    confidence -= Math.min(hesitantCount, 3);
    var assertiveWords = ["我认为", "我负责", "我主导", "我决定", "我推动"];
    var assertiveCount = 0;
    assertiveWords.forEach(function (w) {
      if (allText.indexOf(w) >= 0) assertiveCount++;
    });
    confidence += Math.min(assertiveCount, 3);
    confidence = clampScore(confidence);

    /* --- STAR score --- */
    var sMarkers = ["情境", "当时", "背景"];
    var tMarkers = ["任务", "目标", "负责"];
    var aMarkers = ["行动", "通过", "采用", "实施"];
    var rMarkers = ["结果", "最终", "提升了", "降低了"];
    var starCount = 0;
    if (sMarkers.some(function (m) { return allText.indexOf(m) >= 0; })) starCount++;
    if (tMarkers.some(function (m) { return allText.indexOf(m) >= 0; })) starCount++;
    if (aMarkers.some(function (m) { return allText.indexOf(m) >= 0; })) starCount++;
    if (rMarkers.some(function (m) { return allText.indexOf(m) >= 0; })) starCount++;
    var star = starCount * 2.5;
    if (totalLength > 300) star += 0.5;
    star = clampScore(star);

    /* --- Total: weighted average --- */
    var total =
      logic * DIM_WEIGHTS.logic +
      professional * DIM_WEIGHTS.professional +
      confidence * DIM_WEIGHTS.confidence +
      star * DIM_WEIGHTS.star;

    return {
      logic: round1(logic),
      professional: round1(professional),
      confidence: round1(confidence),
      star: round1(star),
      total: round1(total),
      answers: answers
    };
  }

  /* ---------- Suggestions & Comments ---------- */

  function getSuggestion(dimensionKey, score) {
    var s = APP_DATA.suggestions[dimensionKey];
    if (!s) return "";
    if (score >= 8) return s.high;
    if (score >= 5) return s.mid;
    return s.low;
  }

  function generateComment(dimensionKey, score, answers) {
    if (score >= 8) {
      var highComments = {
        logic: "回答条理清晰，能够分点论述并有效总结，逻辑推演能力出色。",
        professional: "能结合实际经验深入分析技术/业务细节，专业基础扎实，案例丰富。",
        confidence: "表达坚定有力，语气从容，沟通感染力强，能给面试官留下深刻印象。",
        star: "STAR 结构运用纯熟，情境、任务、行动、结果四要素完整且有量化数据支撑。"
      };
      return highComments[dimensionKey] || "表现出色。";
    }
    if (score >= 5) {
      var midComments = {
        logic: "回答具备基本逻辑，能够围绕主题展开，但结构化程度有待加强，建议多用「第一、第二、第三」组织回答。",
        professional: "具备一定的专业基础，能结合部分经验回答，但深度和具体性可以提升，建议补充更多量化数据。",
        confidence: "表达较为自然，但偶尔出现犹豫语气，建议回答时更加果断，减少不确定性的表达。",
        star: "基本具备 STAR 意识，但部分要素不够完整或具体，建议在「行动」和「结果」环节加强。"
      };
      return midComments[dimensionKey] || "表现一般，有提升空间。";
    }
    var lowComments = {
      logic: "逻辑表达需要加强，回答较为零散，建议使用 STAR 法则或「总-分-总」结构组织回答。",
      professional: "专业深度有待提升，回答较为表面，建议针对岗位核心要求补充相关知识储备和实战案例。",
      confidence: "沟通自信需要加强，回答中犹豫语气较多，建议多练习自我介绍和项目陈述，提升表达果断度。",
      star: "STAR 结构需要重点练习，回答缺少情境、任务、行动或结果中的某些要素，建议按四步法重新组织。"
    };
    return lowComments[dimensionKey] || "需要重点提升。";
  }

  /* ---------- Highlights & Weaknesses ---------- */

  function generateHighlights(scores, answers) {
    var highlights = [];
    var dims = APP_DATA.dimensions.slice().sort(function (a, b) {
      return scores[b.key] - scores[a.key];
    });

    // Strongest dimension
    if (dims[0]) {
      var top = dims[0];
      var topScore = scores[top.key];
      if (topScore >= 7) {
        highlights.push(top.name + "表现出色（" + topScore.toFixed(1) + "分），是核心优势");
      }
    }

    var allText = answers
      .map(function (a) { return a.answerText || ""; })
      .join(" ");
    var totalLength = allText.length;

    if (totalLength > 300) {
      highlights.push("回答内容详实，能够展开深入论述");
    }

    if (["第一", "首先", "其次"].some(function (m) { return allText.indexOf(m) >= 0; })) {
      highlights.push("回答具备结构化表达，逻辑清晰");
    }

    if (
      allText.indexOf("结果") >= 0 &&
      (allText.indexOf("提升了") >= 0 || allText.indexOf("降低了") >= 0)
    ) {
      highlights.push("STAR 法则运用较好，能用量化数据展示成果");
    }

    if (["我负责", "我主导", "我认为"].some(function (w) { return allText.indexOf(w) >= 0; })) {
      highlights.push("表达自信，能够清晰阐述个人贡献和观点");
    }

    if (highlights.length < 2) {
      highlights.push("整体面试表现可圈可点，具备基本的产品/技术思维");
    }

    return highlights.slice(0, 4);
  }

  function generateWeaknesses(scores, answers) {
    var weaknesses = [];
    var dims = APP_DATA.dimensions.slice().sort(function (a, b) {
      return scores[a.key] - scores[b.key];
    });

    if (dims[0]) {
      var bottom = dims[0];
      var bottomScore = scores[bottom.key];
      if (bottomScore < 7) {
        weaknesses.push(bottom.name + "是薄弱环节（" + bottomScore.toFixed(1) + "分），需要重点提升");
      }
    }

    var allText = answers
      .map(function (a) { return a.answerText || ""; })
      .join(" ");

    if (
      allText.indexOf("结果") < 0 ||
      (allText.indexOf("提升了") < 0 && allText.indexOf("降低了") < 0)
    ) {
      weaknesses.push("STAR 的「结果」环节缺少量化指标支撑");
    }

    if (!["第一", "首先", "其次"].some(function (m) { return allText.indexOf(m) >= 0; })) {
      weaknesses.push("回答缺少结构化表达，建议使用分点论述");
    }

    var hesitantWords = ["可能", "大概", "不太确定", "好像"];
    if (hesitantWords.some(function (w) { return allText.indexOf(w) >= 0; })) {
      weaknesses.push("表达中存在犹豫语气词，影响沟通自信度");
    }

    var avgLength = answers.length > 0 ? allText.length / answers.length : 0;
    if (avgLength < 80) {
      weaknesses.push("部分回答过于简短，建议展开更详细的论述");
    }

    if (weaknesses.length < 2) {
      weaknesses.push("追问时反应速度可进一步提升");
    }

    return weaknesses.slice(0, 4);
  }

  /* ---------- Canvas Helper ---------- */

  function fitCanvasToDisplay(canvas) {
    var dpr = window.devicePixelRatio || 1;
    var rect = canvas.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return null;

    var newWidth = Math.floor(rect.width * dpr);
    var newHeight = Math.floor(rect.height * dpr);

    if (canvas.width !== newWidth || canvas.height !== newHeight) {
      canvas.width = newWidth;
      canvas.height = newHeight;
    }

    var ctx = canvas.getContext("2d");
    ctx.setTransform(1, 0, 0, 1, 0, 0); // reset any prior transforms
    ctx.scale(dpr, dpr);

    return { width: rect.width, height: rect.height, ctx: ctx, dpr: dpr };
  }

  function prefersReducedMotion() {
    return (
      typeof window.matchMedia === "function" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  }

  /* ---------- Radar Chart ---------- */

  function drawRadarChart(canvas, scores) {
    var fit = fitCanvasToDisplay(canvas);
    if (!fit) return;

    var ctx = fit.ctx;
    var W = fit.width;
    var H = fit.height;
    var cx = W / 2;
    var cy = H / 2;
    var radius = Math.min(W, H) / 2 - 50;

    var dimensions = APP_DATA.dimensions;
    var n = dimensions.length;
    var angleStep = (Math.PI * 2) / n;
    var startAngle = -Math.PI / 2; // start from the top

    function pointFor(angle, value) {
      var r = (value / 10) * radius;
      return {
        x: cx + Math.cos(angle) * r,
        y: cy + Math.sin(angle) * r
      };
    }

    function drawGrid() {
      var gridLevels = [2, 4, 6, 8, 10];
      gridLevels.forEach(function (level) {
        ctx.beginPath();
        for (var i = 0; i < n; i++) {
          var angle = startAngle + i * angleStep;
          var p = pointFor(angle, level);
          if (i === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        }
        ctx.closePath();
        ctx.strokeStyle = level === 10 ? "#D1D5DB" : "#E5E7EB";
        ctx.lineWidth = 1;
        ctx.stroke();
      });
    }

    function drawAxes() {
      for (var i = 0; i < n; i++) {
        var angle = startAngle + i * angleStep;
        var outer = pointFor(angle, 10);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.lineTo(outer.x, outer.y);
        ctx.strokeStyle = "#D1D5DB";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }

    function drawScorePolygon(progress) {
      ctx.beginPath();
      for (var i = 0; i < n; i++) {
        var angle = startAngle + i * angleStep;
        var score = scores[dimensions[i].key] * progress;
        var p = pointFor(angle, score);
        if (i === 0) ctx.moveTo(p.x, p.y);
        else ctx.lineTo(p.x, p.y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(3, 105, 161, 0.2)";
      ctx.fill();
      ctx.strokeStyle = "#0369A1";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Draw score points
      for (var j = 0; j < n; j++) {
        var a = startAngle + j * angleStep;
        var s = scores[dimensions[j].key] * progress;
        var pt = pointFor(a, s);
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, 5, 0, Math.PI * 2);
        ctx.fillStyle = dimensions[j].color;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
    }

    function drawLabels() {
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      for (var i = 0; i < n; i++) {
        var angle = startAngle + i * angleStep;
        var labelR = radius + 28;
        var x = cx + Math.cos(angle) * labelR;
        var y = cy + Math.sin(angle) * labelR;

        ctx.fillStyle = dimensions[i].color;
        ctx.font = "600 14px Inter, sans-serif";
        ctx.fillText(dimensions[i].name, x, y);

        ctx.fillStyle = "#6B7280";
        ctx.font = "500 12px Inter, sans-serif";
        ctx.fillText(scores[dimensions[i].key].toFixed(1), x, y + 16);
      }
    }

    function clearCanvas() {
      ctx.clearRect(0, 0, W, H);
    }

    // Draw immediately if reduced motion, otherwise animate growth
    if (prefersReducedMotion()) {
      clearCanvas();
      drawGrid();
      drawAxes();
      drawScorePolygon(1);
      drawLabels();
      return;
    }

    var progress = 0;
    function frame() {
      progress += 0.04;
      if (progress >= 1) progress = 1;

      clearCanvas();
      drawGrid();
      drawAxes();
      drawScorePolygon(progress);
      drawLabels();

      if (progress < 1) {
        requestAnimationFrame(frame);
      }
    }
    frame();
  }

  /* ---------- Trend Chart ---------- */

  function drawTrendChart(canvas, historyData) {
    var fit = fitCanvasToDisplay(canvas);
    if (!fit) return;

    var ctx = fit.ctx;
    var W = fit.width;
    var H = fit.height;
    var padding = { top: 20, right: 20, bottom: 40, left: 40 };
    var chartW = W - padding.left - padding.right;
    var chartH = H - padding.top - padding.bottom;

    var dimensions = APP_DATA.dimensions;
    var records = historyData || [];
    var n = records.length;

    ctx.clearRect(0, 0, W, H);

    var xStep = n > 1 ? chartW / (n - 1) : 0;
    function xPos(i) {
      return padding.left + i * xStep;
    }
    function yScale(val) {
      return padding.top + chartH - (val / 10) * chartH;
    }

    // Y-axis grid lines and labels
    ctx.strokeStyle = "#E5E7EB";
    ctx.lineWidth = 1;
    ctx.font = "500 11px Inter, sans-serif";
    ctx.fillStyle = "#9CA3AF";
    ctx.textAlign = "right";
    ctx.textBaseline = "middle";
    for (var v = 0; v <= 10; v += 2) {
      var y = yScale(v);
      ctx.beginPath();
      ctx.moveTo(padding.left, y);
      ctx.lineTo(W - padding.right, y);
      ctx.stroke();
      ctx.fillText(String(v), padding.left - 8, y);
    }

    // X-axis labels (dates)
    ctx.textAlign = "center";
    ctx.textBaseline = "top";
    ctx.fillStyle = "#6B7280";
    ctx.font = "500 11px Inter, sans-serif";
    records.forEach(function (r, i) {
      ctx.fillText(r.date, xPos(i), H - padding.bottom + 8);
    });

    if (n === 0) return;

    // Draw a line for each dimension
    dimensions.forEach(function (dim) {
      ctx.beginPath();
      records.forEach(function (r, i) {
        var val = r.dimensions[dim.key];
        var x = xPos(i);
        var y = yScale(val);
        if (i === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      });
      ctx.strokeStyle = dim.color;
      ctx.lineWidth = 2.5;
      ctx.stroke();

      // Draw points
      records.forEach(function (r, i) {
        var val = r.dimensions[dim.key];
        var x = xPos(i);
        var y = yScale(val);
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fillStyle = dim.color;
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 2;
        ctx.stroke();
      });
    });
  }

  /* ---------- Radar Legend ---------- */

  function renderRadarLegend(scores) {
    var legend = document.getElementById("radar-legend");
    if (!legend) return;
    legend.innerHTML = "";
    APP_DATA.dimensions.forEach(function (dim) {
      var item = document.createElement("div");
      item.className = "legend-item";

      var dot = document.createElement("span");
      dot.className = "legend-dot";
      dot.style.backgroundColor = dim.color;

      var label = document.createElement("span");
      label.textContent = dim.name + " " + scores[dim.key].toFixed(1);

      item.appendChild(dot);
      item.appendChild(label);
      legend.appendChild(item);
    });
  }

  /* ---------- Dimension Card Collapsible ---------- */

  function setupDimCardCollapsible() {
    var cards = document.querySelectorAll(".dim-card");
    cards.forEach(function (card) {
      var header = card.querySelector(".dim-header");
      if (!header) return;
      if (card.getAttribute("data-collapsible-bound") === "1") return;
      card.setAttribute("data-collapsible-bound", "1");

      header.addEventListener("click", function () {
        card.classList.toggle("dim-expanded");
      });
    });
  }

  /* ---------- Date Helper ---------- */

  function formatDate(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, "0");
    var d = String(date.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  /* ---------- Render Report ---------- */

  function renderReport() {
    var answers =
      window.interviewAnswers && window.interviewAnswers.length > 0
        ? window.interviewAnswers
        : getSampleAnswers();

    var scores = calculateScores(answers);
    var job = window.currentJob || APP_DATA.jobs[0];

    // Header
    var reportJobTitle = document.getElementById("report-job-title");
    var reportDate = document.getElementById("report-date");
    if (reportJobTitle) reportJobTitle.textContent = job.title;
    if (reportDate) reportDate.textContent = formatDate(new Date());

    // Total score (re-trigger the pulse animation)
    var totalScoreEl = document.getElementById("total-score");
    if (totalScoreEl) {
      totalScoreEl.textContent = scores.total.toFixed(1);
      // Restart the pulse animation
      totalScoreEl.classList.remove("pulse-score");
      // Force reflow so the class re-add restarts the animation
      void totalScoreEl.offsetWidth;
      totalScoreEl.classList.add("pulse-score");
    }

    // Radar chart
    var radarCanvas = document.getElementById("radar-chart");
    if (radarCanvas) drawRadarChart(radarCanvas, scores);

    // Radar legend
    renderRadarLegend(scores);

    // Dimension cards
    APP_DATA.dimensions.forEach(function (dim) {
      var card = document.getElementById("dim-" + dim.key);
      if (!card) return;
      var score = scores[dim.key];

      var scoreEl = card.querySelector(".dim-score");
      if (scoreEl) scoreEl.textContent = score.toFixed(1);

      var fillEl = card.querySelector(".score-bar-fill");
      if (fillEl) {
        fillEl.style.width = score * 10 + "%";
        fillEl.style.backgroundColor = dim.color;
      }

      var commentEl = card.querySelector(".dim-comment");
      if (commentEl) commentEl.textContent = generateComment(dim.key, score, answers);

      var suggestionEl = card.querySelector(".dim-suggestion");
      if (suggestionEl) suggestionEl.textContent = getSuggestion(dim.key, score);
    });

    // Make the first dimension card expanded by default for better UX
    var firstCard = document.querySelector(".dim-card");
    if (firstCard && !firstCard.classList.contains("dim-expanded")) {
      firstCard.classList.add("dim-expanded");
    }
    setupDimCardCollapsible();

    // Highlights
    var highlightsList = document.getElementById("highlights-list");
    if (highlightsList) {
      highlightsList.innerHTML = "";
      generateHighlights(scores, answers).forEach(function (h) {
        var li = document.createElement("li");
        li.textContent = h;
        highlightsList.appendChild(li);
      });
    }

    // Weaknesses
    var weaknessesList = document.getElementById("weaknesses-list");
    if (weaknessesList) {
      weaknessesList.innerHTML = "";
      generateWeaknesses(scores, answers).forEach(function (w) {
        var li = document.createElement("li");
        li.textContent = w;
        weaknessesList.appendChild(li);
      });
    }

    // Excellent answer example
    var excellentEl = document.getElementById("excellent-answer");
    if (excellentEl) excellentEl.textContent = APP_DATA.excellentAnswer;
  }

  /* ---------- Render History List ---------- */

  function renderHistoryList() {
    var historyList = document.getElementById("history-list");
    if (!historyList) return;

    var records = APP_DATA.history;

    // Clear any previous content (including static fallback cards)
    historyList.innerHTML = "";

    records.forEach(function (record, idx) {
      var card = document.createElement("article");
      card.className = "history-card";
      card.setAttribute("data-record-index", String(idx));

      // Header
      var header = document.createElement("div");
      header.className = "history-card-header";
      header.setAttribute("role", "button");
      header.setAttribute("tabindex", "0");

      var summary = document.createElement("div");
      summary.className = "history-card-summary";

      var dateEl = document.createElement("span");
      dateEl.className = "history-date";
      dateEl.textContent = record.date;

      var jobEl = document.createElement("span");
      jobEl.className = "history-job";
      jobEl.textContent = record.jobTitle;

      var scoreBadge = document.createElement("span");
      scoreBadge.className = "history-score-badge badge";
      scoreBadge.textContent = record.totalScore.toFixed(1);

      summary.appendChild(dateEl);
      summary.appendChild(jobEl);
      summary.appendChild(scoreBadge);

      var toggleIcon = document.createElement("span");
      toggleIcon.className = "dim-toggle-icon";
      toggleIcon.setAttribute("aria-hidden", "true");

      header.appendChild(summary);
      header.appendChild(toggleIcon);

      // Detail (collapsible)
      var detail = document.createElement("div");
      detail.className = "history-card-detail";

      var detailInner = document.createElement("div");
      detailInner.className = "history-card-detail-inner";

      // Mini dimension scores
      var miniDims = document.createElement("div");
      miniDims.className = "history-mini-dims";

      APP_DATA.dimensions.forEach(function (dim) {
        var mini = document.createElement("div");
        mini.className = "mini-dim";

        var val = document.createElement("span");
        val.className = "mini-dim-value";
        val.textContent = record.dimensions[dim.key].toFixed(1);

        var label = document.createElement("span");
        label.textContent = DIM_SHORT_NAMES[dim.key] || dim.name;

        mini.appendChild(val);
        mini.appendChild(label);
        miniDims.appendChild(mini);
      });

      var summaryTitle = document.createElement("h5");
      summaryTitle.textContent = "小结";

      var summaryText = document.createElement("p");
      summaryText.textContent = record.summary;

      detailInner.appendChild(miniDims);
      detailInner.appendChild(summaryTitle);
      detailInner.appendChild(summaryText);
      detail.appendChild(detailInner);

      card.appendChild(header);
      card.appendChild(detail);

      // Toggle handler
      function toggleCard() {
        card.classList.toggle("expanded");
      }
      header.addEventListener("click", toggleCard);
      header.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
          e.preventDefault();
          toggleCard();
        }
      });

      // Expand the most recent record by default for better UX
      if (idx === records.length - 1) {
        card.classList.add("expanded");
      }

      historyList.appendChild(card);
    });

    // Draw the trend chart
    var trendCanvas = document.getElementById("trend-chart");
    if (trendCanvas) drawTrendChart(trendCanvas, records);
  }

  /* ---------- Debounced Resize Re-draw ---------- */

  var resizeTimer = null;
  window.addEventListener("resize", function () {
    if (resizeTimer) clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
      resizeTimer = null;

      var reportView = document.getElementById("view-report");
      if (reportView && reportView.classList.contains("view-active")) {
        var answers =
          (window.interviewAnswers && window.interviewAnswers.length > 0)
            ? window.interviewAnswers
            : getSampleAnswers();
        var scores = calculateScores(answers);
        var radarCanvas = document.getElementById("radar-chart");
        if (radarCanvas) drawRadarChart(radarCanvas, scores);
      }

      var historyView = document.getElementById("view-history");
      if (historyView && historyView.classList.contains("view-active")) {
        var trendCanvas = document.getElementById("trend-chart");
        if (trendCanvas) drawTrendChart(trendCanvas, APP_DATA.history);
      }
    }, 200);
  });

  /* ---------- Expose & Bootstrap ---------- */

  window.renderReport = renderReport;
  window.renderHistoryList = renderHistoryList;
})();
