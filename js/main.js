// ============================================================
// 安克SOLIX - AI三角色产品设计系统 - 交互主控
// ============================================================

(function() {
  'use strict';

  // ========== Intersection Observer：滚动触发动画 ==========
  const fadeObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        fadeObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.fade-up').forEach(el => fadeObserver.observe(el));

  // ========== 导航系统 ==========
  const nav = document.getElementById('main-nav');
  const navDots = document.querySelectorAll('.nav-dot');
  let lastScrollY = 0;
  let navTimeout;

  // 滚动时高亮对应导航点
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const sectionId = entry.target.id;
        navDots.forEach(dot => {
          dot.classList.toggle('active', dot.dataset.target === sectionId);
        });
      }
    });
  }, { threshold: 0.5 });

  document.querySelectorAll('section[id]').forEach(section => {
    sectionObserver.observe(section);
  });

  // 导航点点击滚动
  navDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetId = dot.dataset.target;
      const target = document.getElementById(targetId);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // 滚动时隐藏/显示导航
  window.addEventListener('scroll', () => {
    const currentScroll = window.scrollY;
    if (currentScroll > lastScrollY && currentScroll > 200) {
      nav?.classList.add('hidden');
    } else {
      nav?.classList.remove('hidden');
    }
    lastScrollY = currentScroll;

    clearTimeout(navTimeout);
    navTimeout = setTimeout(() => nav?.classList.remove('hidden'), 1500);
  }, { passive: true });

  // ========== 用户替身：人群切换 ==========
  let currentCluster = 0;
  const clusterTabs = document.querySelectorAll('.cluster-tab');
  const clusterNum = document.getElementById('cluster-num');
  const clusterColor = document.getElementById('cluster-color');
  const clusterTags = document.getElementById('cluster-tags');
  const clusterPains = document.getElementById('cluster-pains');
  const clusterQuote = document.getElementById('cluster-quote');
  const clusterAvatar = document.getElementById('cluster-avatar-inner');
  const clusterName = document.getElementById('cluster-persona-name');
  const clusterAge = document.getElementById('cluster-persona-age');
  const clusterGear = document.getElementById('cluster-persona-gear');
  const clusterTrip = document.getElementById('cluster-persona-trip');

  // 初始化人群显示
  function updateCluster(index) {
    const c = AI_METHOD.userAvatars.clusters[index];
    if (!c) return;

    clusterTabs.forEach((tab, i) => tab.classList.toggle('active', i === index));

    if (clusterNum) clusterNum.textContent = c.count;
    if (clusterColor) clusterColor.style.color = c.color;
    if (clusterTags) {
      clusterTags.innerHTML = c.tags.map(t => `<span class="tag" style="background:${c.color}20;color:${c.color};border:1px solid ${c.color}40;">${t}</span>`).join('');
    }
    if (clusterPains) {
      clusterPains.innerHTML = c.topPains.map(p => `
        <div class="pain-item">
          <span class="pain-label">${p.pain}</span>
          <span class="pain-bar-bg"><span class="pain-bar-fill" style="width:${p.intensity * 10}%;background:${c.color};"></span></span>
          <span class="pain-score">${p.intensity.toFixed(1)}</span>
        </div>
      `).join('');
      // 延迟触发pain bar动画
      setTimeout(() => {
        clusterPains.querySelectorAll('.pain-bar-fill').forEach(bar => {
          bar.style.width = bar.style.width; // trigger reflow
        });
      }, 100);
    }
    if (clusterQuote) clusterQuote.textContent = c.quote;
    if (clusterAvatar) {
      clusterAvatar.textContent = c.persona.name[0];
      clusterAvatar.style.background = c.color;
    }
    if (clusterName) clusterName.textContent = c.persona.name;
    if (clusterAge) clusterAge.textContent = `${c.persona.age}岁`;
    if (clusterGear) clusterGear.textContent = c.persona.gear;
    if (clusterTrip) clusterTrip.textContent = c.persona.avgTrip;

    currentCluster = index;
  }

  clusterTabs.forEach((tab, i) => {
    tab.addEventListener('click', () => updateCluster(i));
  });

  // 初始化第一个
  updateCluster(0);

  // ========== 机会卡片展开 ==========
  document.querySelectorAll('.opp-card').forEach(card => {
    card.addEventListener('click', function() {
      const wasExpanded = this.classList.contains('expanded');
      // 收起所有
      document.querySelectorAll('.opp-card').forEach(c => c.classList.remove('expanded'));
      // 展开当前
      if (!wasExpanded) this.classList.add('expanded');
    });
  });

  // ========== 雷达图绘制 ==========
  function initRadar() {
    const radarSection = document.getElementById('radar');
    if (!radarSection) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          drawRadarChart('radarChart', COMPARISON.dimensions);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.3 });

    observer.observe(radarSection);
  }

  // 初始绘制（如果可见）
  setTimeout(() => {
    const radarSection = document.getElementById('radar');
    if (radarSection) {
      const rect = radarSection.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        drawRadarChart('radarChart', COMPARISON.dimensions);
      } else {
        initRadar();
      }
    }
  }, 500);

  // 窗口resize时重绘
  let resizeTimeout;
  window.addEventListener('resize', () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(() => {
      const radarSection = document.getElementById('radar');
      if (radarSection) {
        const rect = radarSection.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          drawRadarChart('radarChart', COMPARISON.dimensions);
        }
      }
    }, 300);
  });

  // ========== 竞争表格数据填充 ==========
  function populateCompetitorTable() {
    const tbody = document.getElementById('competitor-tbody');
    if (!tbody) return;

    tbody.innerHTML = AI_METHOD.industryExpert.competitors.map((comp, i) => `
      <tr class="${comp.brand.includes('安克') ? 'anker-row' : ''}">
        <td style="font-weight:700;color:${comp.brand.includes('安克') ? 'var(--accent-cyber)' : 'var(--text-primary)'};">${comp.brand}</td>
        <td>${comp.models.join('<br>')}</td>
        <td>${comp.strengths}</td>
        <td>${comp.weaknesses}</td>
        <td style="font-family:var(--font-mono);font-size:0.85rem;">${comp.priceRange}</td>
      </tr>
    `).join('');
  }
  populateCompetitorTable();

  // ========== 趋势时间线填充 ==========
  function populateTrends() {
    const container = document.getElementById('trends-container');
    if (!container) return;

    container.innerHTML = AI_METHOD.industryExpert.techTrends.map(t => `
      <div class="trend-item">
        <span class="trend-name">${t.trend}</span>
        <span class="trend-impact">${t.impact}</span>
        <span class="trend-timeline-tag">${t.timeline}</span>
      </div>
    `).join('');
  }
  populateTrends();

  // ========== 传统方法卡片填充 ==========
  function populateTraditional() {
    const container = document.getElementById('traditional-findings');
    if (!container) return;

    container.innerHTML = TRADITIONAL.marketOpportunities.map(o => `
      <div class="compare-finding traditional-only">
        <strong>${o.title}</strong><br>
        <span style="font-size:0.8rem;">${o.description}</span>
        <div style="margin-top:0.3rem;">
          <span class="tag tag-surface">显性需求</span>
          <span style="font-size:0.7rem;color:var(--text-muted);margin-left:0.5rem;">${o.source}</span>
        </div>
      </div>
    `).join('');
  }
  populateTraditional();

  // ========== AI方法机会填充 ==========
  function populateAIFindings() {
    const container = document.getElementById('ai-findings');
    if (!container) return;

    container.innerHTML = AI_METHOD.superBrain.opportunities.map(o => `
      <div class="compare-finding ai-only">
        <strong>${o.title}</strong> <span style="font-size:0.75rem;color:var(--accent-gold);">评分:${o.score}</span><br>
        <span style="font-size:0.8rem;">${o.marketSize} / ${o.growth}</span>
        <div style="margin-top:0.3rem;">
          <span class="tag tag-deep">深层洞察</span>
          <span class="tag tag-ai">AI发现</span>
        </div>
      </div>
    `).join('');
  }
  populateAIFindings();

  // ========== AI独到发现填充 ==========
  function populateExclusive() {
    const container = document.getElementById('exclusive-findings');
    if (!container) return;

    container.innerHTML = COMPARISON.aiExclusiveFindings.map((f, i) => `
      <div class="exclusive-card fade-up stagger-${i + 1}">
        <div class="exclusive-card-num">0${i + 1}</div>
        <div class="exclusive-card-title">${f.finding}</div>
        <dl class="exclusive-card-detail">
          <dt>传统方法为什么漏掉</dt>
          <dd>${f.traditionalMiss}</dd>
          <dt>AI如何发现</dt>
          <dd>${f.aiHowFound}</dd>
        </dl>
      </div>
    `).join('');

    // 重新observe新元素
    document.querySelectorAll('#exclusive-findings .fade-up').forEach(el => fadeObserver.observe(el));
  }
  populateExclusive();

  // ========== 跨人群洞察填充 ==========
  function populateCrossInsights() {
    const container = document.getElementById('cross-insights-container');
    if (!container) return;

    container.innerHTML = AI_METHOD.userAvatars.crossCuttingInsights.map(ci => `
      <div class="cross-insight-card">
        <p class="cross-insight-text">"${ci.insight}"</p>
        <div class="cross-insight-meta">
          <span>强度: <strong>${ci.strength}/10</strong></span>
          <span>覆盖率: <strong>${ci.coverage}%</strong> 人群</span>
        </div>
      </div>
    `).join('');
  }
  populateCrossInsights();

  // ========== 产品功能填充 ==========
  function populateFeatures() {
    const container = document.getElementById('features-container');
    if (!container) return;

    const icons = ['⚡', '🧩', '🚁', '☀️', '🪑', '📱'];
    container.innerHTML = AI_METHOD.finalProduct.coreFeatures.map((f, i) => `
      <div class="feature-card fade-up stagger-${i + 1}">
        <div class="feature-card-icon">${icons[i]}</div>
        <div class="feature-card-name">${f.name}</div>
        <div class="feature-card-desc">${f.description}</div>
        <div class="feature-card-highlight">✦ ${f.highlight}</div>
      </div>
    `).join('');

    document.querySelectorAll('#features-container .fade-up').forEach(el => fadeObserver.observe(el));
  }
  populateFeatures();

  // ========== 定价填充 ==========
  function populatePricing() {
    const container = document.getElementById('pricing-container');
    if (!container) return;

    const ps = AI_METHOD.industryExpert.pricingStrategy.aiRecommended;
    const tiers = [
      { ...ps.entry, tier: '入门款', recommended: false },
      { ...ps.core, tier: '核心款', recommended: true },
      { ...ps.pro, tier: '专业款', recommended: false },
    ];

    container.innerHTML = tiers.map(t => `
      <div class="price-card ${t.recommended ? 'recommended' : ''}">
        <div class="price-tier">${t.tier}</div>
        <div class="price-amount">${t.price}</div>
        <div class="price-spec">${t.capacity}</div>
        <div class="price-target">${t.target}</div>
      </div>
    `).join('');
  }
  populatePricing();

  // ========== 专业名词工具提示 ==========
  const glossary = {
    'GaN': '氮化镓：第三代半导体材料，充电效率比传统硅基方案高30%，体积小50%',
    'MPPT': '最大功率点追踪：太阳能充电控制算法，传统方案效率约85%，MPPT 3.0可达92%',
    'SiC': '碳化硅：新一代功率半导体，耐高压高温，双向逆变核心材料',
    'Wh': '瓦时：电量单位。1000Wh=1度电。MacBook Pro 16约100Wh，即可充10次',
    'STARLINK': 'SpaceX卫星互联网终端，功耗约60-150W',
    'CPAP': '持续气道正压呼吸机，睡眠呼吸暂停患者必需医疗设备',
    'W2S': 'World-to-Screen：3D世界坐标转2D屏幕坐标的投影算法',
  };

  // 未来可扩展：鼠标悬停显示术语解释

  // ========== 页面加载完成 ==========
  console.log('%c🔋 SOLIX CreatorMate %cAI三角色产品设计系统 %c已就绪',
    'color:#00A3E0;font-size:1.2em;font-weight:bold;',
    'color:#00e5ff;',
    'color:#888;');
  console.log('%c飞书2026 AI先锋未来 · 安克创新赛道',
    'color:#f0b90b;font-size:0.9em;');
  console.log('%c传统12周180万 → AI 3天3.2万 | 样本233人 → 42,000数据点 | 需求覆盖38% → 91%',
    'color:#2ecc71;font-size:0.85em;');

})();
