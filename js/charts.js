// ============================================================
// 安克SOLIX - AI三角色产品设计系统 - 图表引擎
// Canvas手绘，零依赖
// ============================================================

/**
 * 五维对比雷达图
 * @param {string} canvasId - Canvas元素ID
 * @param {Array} dimensions - 维度数组[{key, label, traditional, ai, unit, better}]
 */
function drawRadarChart(canvasId, dimensions) {
  const canvas = document.getElementById(canvasId);
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  const dpr = window.devicePixelRatio || 1;

  // 设置Canvas尺寸
  const rect = canvas.parentElement.getBoundingClientRect();
  const size = Math.min(rect.width, 600);
  canvas.width = size * dpr;
  canvas.height = size * dpr;
  canvas.style.width = size + 'px';
  canvas.style.height = size + 'px';
  ctx.scale(dpr, dpr);

  const cx = size / 2;
  const cy = size / 2;
  const radius = size * 0.35;
  const n = dimensions.length;

  // --- 绘制背景网格 ---
  for (let level = 1; level <= 5; level++) {
    const r = (radius / 5) * level;
    ctx.beginPath();
    for (let i = 0; i < n; i++) {
      const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
      const x = cx + r * Math.cos(angle);
      const y = cy + r * Math.sin(angle);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.strokeStyle = level === 5 ? 'rgba(255,255,255,0.12)' : 'rgba(255,255,255,0.04)';
    ctx.lineWidth = 1;
    ctx.stroke();
  }

  // --- 绘制轴线 ---
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.lineTo(cx + radius * Math.cos(angle), cy + radius * Math.sin(angle));
    ctx.strokeStyle = 'rgba(255,255,255,0.06)';
    ctx.stroke();
  }

  // --- 绘制传统方法数据（红色） ---
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    const dim = dimensions[i];
    let val;
    if (dim.better === 'higher') {
      val = dim.traditional / 100;
    } else {
      // lower is better → invert: normalize to 0-1 where 1 = best
      val = Math.max(0, 1 - dim.traditional / 100);
      // Actually let's normalize properly
      const maxVal = Math.max(dim.traditional, dim.ai);
      val = dim.better === 'lower' ? (1 - dim.traditional / (maxVal * 1.2)) : dim.traditional / (maxVal * 1.2);
      val = Math.max(0.08, Math.min(1, val));
    }
    const r = radius * val;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(231, 76, 60, 0.15)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(231, 76, 60, 0.7)';
  ctx.lineWidth = 2.5;
  ctx.stroke();

  // --- 绘制AI方法数据（青色） ---
  ctx.beginPath();
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    const dim = dimensions[i];
    const maxVal = Math.max(dim.traditional, dim.ai);
    let val;
    if (dim.better === 'lower') {
      val = 1 - dim.ai / (maxVal * 1.2);
    } else {
      val = dim.ai / (maxVal * 1.2);
    }
    val = Math.max(0.08, Math.min(1, val));
    const r = radius * val;
    const x = cx + r * Math.cos(angle);
    const y = cy + r * Math.sin(angle);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fillStyle = 'rgba(0, 229, 255, 0.15)';
  ctx.fill();
  ctx.strokeStyle = 'rgba(0, 229, 255, 0.8)';
  ctx.lineWidth = 2.5;
  ctx.setLineDash([6, 3]);
  ctx.stroke();
  ctx.setLineDash([]);

  // --- 数据点 ---
  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    const dim = dimensions[i];
    const maxVal = Math.max(dim.traditional, dim.ai);

    // Traditional point
    let tradVal;
    if (dim.better === 'lower') {
      tradVal = 1 - dim.traditional / (maxVal * 1.2);
    } else {
      tradVal = dim.traditional / (maxVal * 1.2);
    }
    tradVal = Math.max(0.08, Math.min(1, tradVal));
    const tradR = radius * tradVal;
    const tradX = cx + tradR * Math.cos(angle);
    const tradY = cy + tradR * Math.sin(angle);

    ctx.beginPath();
    ctx.arc(tradX, tradY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#e74c3c';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    // AI point
    let aiVal;
    if (dim.better === 'lower') {
      aiVal = 1 - dim.ai / (maxVal * 1.2);
    } else {
      aiVal = dim.ai / (maxVal * 1.2);
    }
    aiVal = Math.max(0.08, Math.min(1, aiVal));
    const aiR = radius * aiVal;
    const aiX = cx + aiR * Math.cos(angle);
    const aiY = cy + aiR * Math.sin(angle);

    ctx.beginPath();
    ctx.arc(aiX, aiY, 5, 0, Math.PI * 2);
    ctx.fillStyle = '#00e5ff';
    ctx.fill();
    ctx.strokeStyle = '#fff';
    ctx.lineWidth = 1.5;
    ctx.stroke();
  }

  // --- 标签 ---
  ctx.fillStyle = '#e8e8f0';
  ctx.font = '600 13px -apple-system, BlinkMacSystemFont, "PingFang SC", sans-serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';

  for (let i = 0; i < n; i++) {
    const angle = (Math.PI * 2 / n) * i - Math.PI / 2;
    const dim = dimensions[i];
    const labelR = radius + 30;
    const lx = cx + labelR * Math.cos(angle);
    const ly = cy + labelR * Math.sin(angle);

    // 标签背景
    const textWidth = ctx.measureText(dim.label).width;
    ctx.fillStyle = 'rgba(6,6,12,0.8)';
    ctx.fillRect(lx - textWidth/2 - 8, ly - 10, textWidth + 16, 22);
    ctx.fillStyle = '#e8e8f0';
    ctx.fillText(dim.label, lx, ly + 1);

    // 数值标注
    const valR = labelR + 24;
    const vx = cx + valR * Math.cos(angle);
    const vy = cy + valR * Math.sin(angle);

    ctx.font = '11px "Cascadia Code", monospace';
    ctx.fillStyle = '#e74c3c';
    ctx.fillText(dim.traditional + dim.unit, vx, vy - 6);
    ctx.fillStyle = '#00e5ff';
    ctx.fillText(dim.ai + dim.unit, vx, vy + 8);
  }
}

/**
 * 绘制传统vs AI的对比对比条形图（用于移动端备选展示）
 */
function drawCompareBars(containerId, dimensions) {
  const container = document.getElementById(containerId);
  if (!container) return;

  container.innerHTML = dimensions.map(dim => {
    const maxVal = Math.max(dim.traditional, dim.ai);
    const tradPct = (dim.traditional / maxVal * 100).toFixed(0);
    const aiPct = (dim.ai / maxVal * 100).toFixed(0);

    return `
      <div style="margin-bottom:1.5rem;">
        <div style="display:flex;justify-content:space-between;margin-bottom:0.3rem;font-size:0.85rem;">
          <span style="color:#e8e8f0;font-weight:600;">${dim.label}</span>
          <span style="color:#606080;font-size:0.75rem;">${dim.detail}</span>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;margin-bottom:0.3rem;">
          <span style="font-size:0.7rem;color:#e74c3c;width:50px;text-align:right;">传统</span>
          <div style="flex:1;height:20px;background:rgba(255,255,255,0.03);border-radius:4px;overflow:hidden;position:relative;">
            <div style="height:100%;width:${tradPct}%;background:rgba(231,76,60,0.6);border-radius:4px;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;">
              <span style="font-size:0.7rem;color:#fff;font-weight:700;">${dim.traditional}${dim.unit}</span>
            </div>
          </div>
        </div>
        <div style="display:flex;align-items:center;gap:0.5rem;">
          <span style="font-size:0.7rem;color:#00e5ff;width:50px;text-align:right;">AI</span>
          <div style="flex:1;height:20px;background:rgba(255,255,255,0.03);border-radius:4px;overflow:hidden;position:relative;">
            <div style="height:100%;width:${aiPct}%;background:rgba(0,229,255,0.6);border-radius:4px;display:flex;align-items:center;justify-content:flex-end;padding-right:6px;">
              <span style="font-size:0.7rem;color:#000;font-weight:700;">${dim.ai}${dim.unit}</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}
