const icons = {
  users: '<svg viewBox="0 0 24 24"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
  clipboard: '<svg viewBox="0 0 24 24"><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 4H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V6a2 2 0 0 0-2-2h-3"/><path d="M8 12h8"/><path d="M8 16h6"/></svg>',
  route: '<svg viewBox="0 0 24 24"><circle cx="6" cy="19" r="3"/><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7H7a3 3 0 0 1 0-6h11"/><circle cx="18" cy="5" r="3"/></svg>',
  target: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><circle cx="12" cy="12" r="6"/><circle cx="12" cy="12" r="2"/></svg>',
  refresh: '<svg viewBox="0 0 24 24"><path d="M21 12a9 9 0 0 0-15.5-6.3L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 15.5 6.3L21 16"/><path d="M16 16h5v5"/></svg>',
  download: '<svg viewBox="0 0 24 24"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="M7 10l5 5 5-5"/><path d="M12 15V3"/></svg>',
  spark: '<svg viewBox="0 0 24 24"><path d="m12 3 1.9 5.8L20 11l-6.1 2.2L12 19l-1.9-5.8L4 11l6.1-2.2L12 3Z"/><path d="m19 3 .6 1.8L21 5.5l-1.4.7L19 8l-.6-1.8-1.4-.7 1.4-.7L19 3Z"/></svg>',
  alert: '<svg viewBox="0 0 24 24"><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path d="M12 9v4"/><path d="M12 17h.01"/></svg>',
  table: '<svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M3 10h18"/><path d="M9 4v16"/><path d="M15 4v16"/></svg>',
  search: '<svg viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>',
  profile: '<svg viewBox="0 0 24 24"><path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="7" r="4"/></svg>',
  message: '<svg viewBox="0 0 24 24"><path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/></svg>',
  send: '<svg viewBox="0 0 24 24"><path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/></svg>',
  check: '<svg viewBox="0 0 24 24"><path d="M20 6 9 17l-5-5"/></svg>'
};

const interns = [
  { id: 1, name: "林嘉禾", dept: "研发", role: "后端研发", mentor: "张倩", week: 6, progress: 72, fit: 86, taskDone: 81, sync: 94, mood: 82, risk: "low", blocker: "接口联调依赖排期", next: "完成订单域灰度方案复盘", skills: [78, 74, 82, 76], color: "#007f73" },
  { id: 2, name: "周一宁", dept: "产品", role: "产品经理", mentor: "陈昊", week: 5, progress: 61, fit: 78, taskDone: 66, sync: 76, mood: 74, risk: "medium", blocker: "用户访谈结论不够聚焦", next: "重写需求假设与指标口径", skills: [70, 82, 68, 72], color: "#315f9d" },
  { id: 3, name: "许知远", dept: "销售", role: "行业销售", mentor: "赵敏", week: 4, progress: 45, fit: 64, taskDone: 52, sync: 58, mood: 56, risk: "high", blocker: "客户话术与产品价值映射薄弱", next: "参加 2 场陪访并输出复盘", skills: [55, 62, 58, 49], color: "#ba3c3c" },
  { id: 4, name: "韩沐阳", dept: "研发", role: "前端研发", mentor: "张倩", week: 7, progress: 79, fit: 88, taskDone: 87, sync: 90, mood: 79, risk: "low", blocker: "组件状态管理边界", next: "独立交付数据看板筛选器", skills: [86, 78, 80, 77], color: "#23825d" },
  { id: 5, name: "陈思澄", dept: "数据", role: "数据分析", mentor: "沈砚", week: 6, progress: 68, fit: 83, taskDone: 76, sync: 82, mood: 81, risk: "low", blocker: "指标血缘文档缺失", next: "补齐留存分析 SQL 注释", skills: [80, 72, 86, 73], color: "#7a5398" },
  { id: 6, name: "李清晗", dept: "运营", role: "用户运营", mentor: "黄蕊", week: 3, progress: 38, fit: 70, taskDone: 49, sync: 64, mood: 66, risk: "medium", blocker: "活动 SOP 理解不完整", next: "拆解一次拉新活动复盘", skills: [61, 72, 64, 59], color: "#bd7018" },
  { id: 7, name: "杨承泽", dept: "研发", role: "测试开发", mentor: "王衡", week: 5, progress: 57, fit: 76, taskDone: 62, sync: 70, mood: 72, risk: "medium", blocker: "自动化用例覆盖策略", next: "提交核心链路回归用例", skills: [72, 65, 71, 68], color: "#315f9d" },
  { id: 8, name: "吴以辰", dept: "销售", role: "渠道销售", mentor: "赵敏", week: 8, progress: 82, fit: 90, taskDone: 89, sync: 88, mood: 85, risk: "low", blocker: "区域案例沉淀不足", next: "产出 1 份渠道案例卡", skills: [76, 90, 84, 82], color: "#007f73" },
  { id: 9, name: "郑予安", dept: "产品", role: "商业产品", mentor: "陈昊", week: 6, progress: 67, fit: 81, taskDone: 72, sync: 79, mood: 78, risk: "low", blocker: "竞品对比维度需收敛", next: "更新版本规划优先级", skills: [74, 84, 73, 79], color: "#23825d" },
  { id: 10, name: "孙雨桐", dept: "研发", role: "算法工程", mentor: "孟舟", week: 5, progress: 54, fit: 73, taskDone: 61, sync: 55, mood: 63, risk: "medium", blocker: "模型评估指标理解不稳", next: "完成离线评估 notebook", skills: [76, 58, 70, 66], color: "#bd7018" },
  { id: 11, name: "何若溪", dept: "运营", role: "内容运营", mentor: "黄蕊", week: 7, progress: 75, fit: 84, taskDone: 83, sync: 86, mood: 88, risk: "low", blocker: "内容标签体系待熟悉", next: "完成 50 条样本标注复盘", skills: [73, 82, 88, 80], color: "#23825d" },
  { id: 12, name: "马景行", dept: "数据", role: "BI 开发", mentor: "沈砚", week: 4, progress: 41, fit: 62, taskDone: 45, sync: 52, mood: 57, risk: "high", blocker: "数据质量校验意识不足", next: "和导师共创验数清单", skills: [58, 54, 62, 50], color: "#ba3c3c" },
  { id: 13, name: "唐可欣", dept: "销售", role: "解决方案", mentor: "秦悦", week: 6, progress: 64, fit: 80, taskDone: 74, sync: 77, mood: 75, risk: "low", blocker: "方案 ROI 表达需量化", next: "完善教育行业方案页", skills: [72, 78, 81, 76], color: "#315f9d" },
  { id: 14, name: "罗子墨", dept: "研发", role: "后端研发", mentor: "王衡", week: 3, progress: 35, fit: 59, taskDone: 40, sync: 48, mood: 52, risk: "high", blocker: "代码规范和排错路径不清", next: "拆 3 个小任务建立正反馈", skills: [60, 48, 56, 47], color: "#ba3c3c" },
  { id: 15, name: "邱念初", dept: "产品", role: "产品运营", mentor: "陈昊", week: 4, progress: 58, fit: 77, taskDone: 67, sync: 72, mood: 80, risk: "medium", blocker: "实验分组设计经验不足", next: "复盘一次 A/B 实验", skills: [69, 78, 75, 70], color: "#bd7018" },
  { id: 16, name: "白启明", dept: "研发", role: "前端研发", mentor: "孟舟", week: 8, progress: 86, fit: 92, taskDone: 90, sync: 91, mood: 84, risk: "low", blocker: "可访问性测试覆盖少", next: "补充组件键盘操作检查", skills: [91, 78, 84, 86], color: "#007f73" },
  { id: 17, name: "龚晚晴", dept: "数据", role: "数据分析", mentor: "沈砚", week: 7, progress: 74, fit: 87, taskDone: 82, sync: 88, mood: 86, risk: "low", blocker: "业务结论表达可再压缩", next: "提交经营月报摘要", skills: [84, 76, 88, 82], color: "#23825d" },
  { id: 18, name: "蒋南星", dept: "运营", role: "社群运营", mentor: "黄蕊", week: 5, progress: 59, fit: 75, taskDone: 70, sync: 73, mood: 69, risk: "medium", blocker: "社群分层运营动作较散", next: "建立核心用户触达模板", skills: [67, 76, 73, 69], color: "#bd7018" },
  { id: 19, name: "贺知秋", dept: "销售", role: "行业销售", mentor: "秦悦", week: 6, progress: 69, fit: 82, taskDone: 77, sync: 81, mood: 79, risk: "low", blocker: "复杂项目推进节奏", next: "整理采购链路角色图", skills: [74, 84, 80, 77], color: "#315f9d" },
  { id: 20, name: "梁星野", dept: "产品", role: "增长产品", mentor: "陈昊", week: 8, progress: 88, fit: 94, taskDone: 92, sync: 96, mood: 89, risk: "low", blocker: "沉淀方法论供新人复用", next: "输出增长实验模板", skills: [88, 92, 90, 86], color: "#007f73" }
];

const roleBriefings = {
  hr: {
    eyebrow: "HRBP 视图",
    title: "批次健康度与跨角色协同",
    description: "统一查看 20 名实习生的成长节奏、风险分布与导师带教动作，减少私聊追问，把需要介入的对象和原因前置到同一张看板。",
    summary: [
      "本周高风险 3 人：许知远、马景行、罗子墨，主要卡点集中在岗位技能迁移和导师同步频率。",
      "研发线进度分化明显，建议 HRBP 组织 30 分钟导师校准会，统一任务拆分颗粒度。",
      "8 名低风险同学已进入独立交付阶段，可沉淀为正向案例供招聘复盘。"
    ]
  },
  mentor: {
    eyebrow: "导师视图",
    title: "标准化带教节奏与本周待办",
    description: "导师不再只凭经验带教。系统按周生成检查点、1:1 议程、任务拆分建议与风险提醒，让带教动作可复用、可追踪。",
    summary: [
      "本周建议优先处理 5 个“任务边界不清”问题，先给出样例，再让实习生独立复盘。",
      "低同步频次会显著拉低适岗评分，建议所有导师在周三前完成一次结构化反馈。",
      "对高风险同学先拆成 2 天内可完成的小任务，避免继续累积挫败感。"
    ]
  },
  intern: {
    eyebrow: "实习生视图",
    title: "知道下一步学什么、做什么、找谁确认",
    description: "实习生获得清晰的成长路径、学习清单和自检标准，减少“我现在进度是否正常”的不确定感。",
    summary: [
      "当前批次平均处于第 6 周，核心目标从岗位认知转向独立小任务交付。",
      "建议每天用 10 分钟记录卡点，系统会自动归纳为导师 1:1 议程。",
      "学习清单按岗位线拆分，不同角色只看到与自己相关的技能路径。"
    ]
  },
  recruiter: {
    eyebrow: "招聘视图",
    title: "用同一套口径观察适岗与留用潜力",
    description: "招聘同学可以看到候选人从入职到业务场景中的真实表现，降低只依赖主观反馈的滞后性。",
    summary: [
      "当前适岗均分 79.8，销售与数据线波动更大，需要区分“学习期慢热”和“岗位不匹配”。",
      "建议把高适岗低风险同学加入留用优先沟通池，本周已有 6 人达到建议阈值。",
      "复盘时重点看任务完成、导师同步、主动反馈三类信号，避免只看单次项目结果。"
    ]
  }
};

const stages = [
  { name: "第 1 周", title: "进入业务现场", goal: "完成组织、产品、工具与岗位任务认知", progress: 100 },
  { name: "第 2-4 周", title: "影子学习与小任务", goal: "跟随导师拆任务，完成第一轮反馈闭环", progress: 92 },
  { name: "第 5-8 周", title: "独立承担模块", goal: "独立交付可验收产出，形成复盘文档", progress: 68 },
  { name: "第 9-12 周", title: "适岗评估与留用", goal: "完成业务答辩、留用建议与招聘复盘", progress: 24 }
];

const skillLabels = ["岗位技能", "业务理解", "沟通协同", "主动复盘"];

const state = {
  role: "hr",
  selectedId: 1,
  generated: false,
  doneTasks: JSON.parse(localStorage.getItem("energyStationTasks") || "{}"),
  feedback: JSON.parse(localStorage.getItem("energyStationFeedback") || "[]"),
  logs: JSON.parse(localStorage.getItem("energyStationLogs") || "[]"),
  talentStatus: JSON.parse(localStorage.getItem("energyStationTalent") || "{}"),
  riskActions: JSON.parse(localStorage.getItem("energyStationRiskActions") || "{}")
};

document.querySelectorAll("[data-icon]").forEach((node) => {
  const name = node.getAttribute("data-icon");
  if (icons[name]) node.innerHTML = icons[name];
});

const $ = (selector) => document.querySelector(selector);

function riskText(risk) {
  return { high: "高风险", medium: "中风险", low: "低风险" }[risk];
}

function riskClass(risk) {
  return `status-pill status-${risk}`;
}

function avg(list, key) {
  return Math.round(list.reduce((sum, item) => sum + item[key], 0) / list.length);
}

function filteredInterns() {
  const query = $("#searchInput").value.trim().toLowerCase();
  const dept = $("#deptFilter").value;
  const risk = $("#riskFilter").value;
  return interns.filter((item) => {
    const inQuery = [item.name, item.dept, item.role, item.mentor].join(" ").toLowerCase().includes(query);
    const inDept = dept === "all" || item.dept === dept;
    const inRisk = risk === "all" || item.risk === risk;
    return inQuery && inDept && inRisk;
  });
}

function selectedIntern() {
  return interns.find((item) => item.id === state.selectedId) || interns[0];
}

function todayLabel() {
  return new Date().toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" });
}

function persist(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function renderMetrics() {
  $("#metricTotal").textContent = interns.length;
  $("#metricProgress").textContent = `${avg(interns, "progress")}%`;
  $("#metricRisk").textContent = interns.filter((item) => item.risk === "high").length;
  $("#metricFit").textContent = avg(interns, "fit");
}

function renderRoleBriefing() {
  const role = roleBriefings[state.role];
  $("#roleEyebrow").textContent = role.eyebrow;
  $("#roleTitle").textContent = role.title;
  $("#roleDescription").textContent = role.description;
  $("#aiSummary").innerHTML = role.summary
    .map((text) => `<li><span class="icon-badge teal">${icons.spark}</span><span>${text}</span></li>`)
    .join("");
}

function renderStages() {
  const person = selectedIntern();
  $("#stageTrack").innerHTML = stages
    .map((stage, index) => {
      const active = person.week <= 1 && index === 0
        || person.week >= 2 && person.week <= 4 && index === 1
        || person.week >= 5 && person.week <= 8 && index === 2
        || person.week >= 9 && index === 3;
      return `
        <article class="stage ${active ? "active" : ""}">
          <strong>${stage.title}</strong>
          <span>${stage.name}</span>
          <small>${stage.goal}</small>
          <div class="stage-meter" aria-hidden="true"><i style="width:${stage.progress}%"></i></div>
          <small>${active ? `当前选中同学处于第 ${person.week} 周` : `批次完成度 ${stage.progress}%`}</small>
        </article>
      `;
    })
    .join("");
}

function renderTable() {
  const rows = filteredInterns();
  $("#internTable").innerHTML = rows
    .map((item) => `
      <tr data-id="${item.id}" class="${item.id === state.selectedId ? "selected" : ""}">
        <td>
          <div class="person-cell">
            <span class="avatar" style="background:${item.color}">${item.name.slice(0, 1)}</span>
            <div>
              <b>${item.name}</b>
              <span>第 ${item.week} 周 · ${item.dept}</span>
            </div>
          </div>
        </td>
        <td>${item.role}</td>
        <td>${item.mentor}</td>
        <td>
          <div class="progress-line">
            <div class="progress-bar"><i style="width:${item.progress}%"></i></div>
            <span class="muted">${item.progress}%</span>
          </div>
        </td>
        <td><b>${item.fit}</b><span class="muted"> / 100</span></td>
        <td><span class="${riskClass(item.risk)}">${riskText(item.risk)}</span></td>
      </tr>
    `)
    .join("");

  document.querySelectorAll("#internTable tr").forEach((row) => {
    row.addEventListener("click", () => {
      state.selectedId = Number(row.dataset.id);
      renderAll();
    });
  });
}

function taskListFor(person) {
  const base = [
    `完成「${person.next}」并提交 3 点复盘`,
    `向 ${person.mentor} 发起一次 20 分钟结构化反馈`,
    `补齐本周学习卡点，标记需要业务支持的依赖`
  ];
  if (person.risk === "high") {
    base.unshift("把本周目标拆成 2 个 48 小时内可验收的小任务");
  }
  if (person.fit >= 88) {
    base.push("沉淀一份可复用模板，供同岗位新同学参考");
  }
  return base;
}

function renderProfile() {
  const person = selectedIntern();
  const tasks = taskListFor(person);
  $("#profileContent").innerHTML = `
    <div class="profile-hero">
      <div class="profile-head">
        <span class="avatar" style="background:${person.color}">${person.name.slice(0, 1)}</span>
        <div>
          <h3>${person.name}</h3>
          <div class="muted">${person.dept} · ${person.role} · 导师 ${person.mentor}</div>
        </div>
        <span class="${riskClass(person.risk)}">${riskText(person.risk)}</span>
      </div>
      <div class="profile-meta">
        <div><span>成长进度</span><b>${person.progress}%</b></div>
        <div><span>适岗评分</span><b>${person.fit}</b></div>
        <div><span>导师同步</span><b>${person.sync}%</b></div>
        <div><span>情绪稳定</span><b>${person.mood}%</b></div>
      </div>
    </div>

    <p class="section-label">能力雷达</p>
    <div class="radar-list">
      ${person.skills
        .map((score, index) => `
          <div class="radar-row">
            <span>${skillLabels[index]}</span>
            <div class="progress-bar"><i style="width:${score}%"></i></div>
            <b>${score}</b>
          </div>
        `)
        .join("")}
    </div>

    <p class="section-label">AI 诊断</p>
    <div class="task-card">
      <b>主要卡点：${person.blocker}</b>
      <span>建议下一步：${person.next}</span>
    </div>

    <p class="section-label">个性化学习清单</p>
    <div class="learning-list">
      ${tasks
        .map((task, index) => {
          const key = `${person.id}-${index}`;
          const done = Boolean(state.doneTasks[key]);
          return `
            <label class="learning-item ${done ? "done" : ""}">
              <input type="checkbox" data-task-key="${key}" ${done ? "checked" : ""} />
              <span>${task}</span>
            </label>
          `;
        })
        .join("")}
    </div>
  `;

  document.querySelectorAll("[data-task-key]").forEach((box) => {
    box.addEventListener("change", () => {
      state.doneTasks[box.dataset.taskKey] = box.checked;
      localStorage.setItem("energyStationTasks", JSON.stringify(state.doneTasks));
      renderProfile();
      showToast(box.checked ? "已记录学习任务完成状态" : "已取消该任务完成状态");
    });
  });
}

function actionPackForRole() {
  const person = selectedIntern();
  const highRisk = interns.filter((item) => item.risk === "high");
  const strongFit = interns.filter((item) => item.fit >= 88 && item.risk === "low");
  const packs = {
    hr: [
      ["HR 介入", `约谈 ${highRisk.map((i) => i.name).join("、")}，确认是否存在导师资源、岗位理解或心理压力问题。`, "今天", "HRBP"],
      ["导师校准会", "把高风险案例拆成“症状-证据-动作”三列，统一本周带教粒度。", "周三", "导师组"],
      ["批次复盘", `跟进 ${strongFit.length} 名留用潜力同学，准备招聘复盘素材。`, "周五", "HR+招聘"]
    ],
    mentor: [
      ["1:1 议程", `围绕 ${person.name} 的「${person.blocker}」准备事实反馈、示例产出与验收口径。`, "48 小时内", person.mentor],
      ["任务拆解", `将「${person.next}」拆成 2 个可验收节点，并约定交付样例。`, "本周", "导师"],
      ["反馈闭环", "每次反馈必须包含做得好、需要改、下次验收三项，系统自动同步到 HRBP。", "持续", "导师"]
    ],
    intern: [
      ["今日学习", `先完成「${person.next}」相关资料，再把疑问记录到卡点清单。`, "今天", person.name],
      ["主动反馈", `向 ${person.mentor} 发送 3 行同步：做了什么、卡在哪、需要什么支持。`, "明天前", person.name],
      ["复盘沉淀", "每周五提交一次成长复盘，系统会转成导师 1:1 议程。", "周五", person.name]
    ],
    recruiter: [
      ["留用池", `${strongFit.map((i) => i.name).slice(0, 6).join("、")} 达到优先沟通阈值，可提前准备意向沟通。`, "本周", "招聘"],
      ["风险解释", "高风险同学先区分技能起步慢、岗位错配、带教不足三类原因，不直接下结论。", "复盘会", "招聘+HR"],
      ["画像更新", "把任务完成率、导师同步率、主动复盘写入校招渠道画像。", "月底", "招聘"]
    ]
  };
  return packs[state.role];
}

function renderActionPack() {
  const pack = actionPackForRole();
  $("#actionPack").innerHTML = pack
    .map(([title, detail, due, owner]) => `
      <article class="action-card">
        <strong>${title}<span class="small-tag">${due}</span></strong>
        <p>${detail}</p>
        <div class="action-meta">
          <span class="small-tag">责任人：${owner}</span>
          <span class="small-tag">${state.generated ? "AI 已刷新" : "默认建议"}</span>
        </div>
      </article>
    `)
    .join("");
}

function renderCollabQueue() {
  const queue = [
    ["HRBP", "需确认 3 名高风险同学是否需要调整带教节奏", "alert", "amber"],
    ["导师", "本周还有 4 条结构化反馈未提交，影响周报完整性", "clipboard", "blue"],
    ["实习生", "6 人已连续 3 天记录学习卡点，可自动生成 1:1 议程", "message", "teal"],
    ["招聘", "留用优先沟通池已更新，可查看高适岗低风险名单", "target", "green"]
  ];
  $("#collabQueue").innerHTML = queue
    .map(([owner, text, icon, color]) => `
      <div class="queue-item">
        <span class="icon-badge ${color}">${icons[icon]}</span>
        <div>
          <b>${owner}</b>
          <p>${text}</p>
        </div>
        <span class="small-tag">待处理</span>
      </div>
    `)
    .join("");
}

function renderFeedbackPanel() {
  const person = selectedIntern();
  const feedback = state.feedback
    .filter((item) => item.internId === person.id)
    .slice(-3)
    .reverse();

  $("#feedbackTimeline").innerHTML = feedback.length
    ? feedback
        .map((item) => `
          <article class="timeline-item">
            <div class="item-head">
              <b>${item.type} · ${item.score} 分</b>
              <span class="small-tag">${item.date}</span>
            </div>
            <p>${item.text}</p>
          </article>
        `)
        .join("")
    : `<article class="timeline-item"><b>${person.name} 暂无本地反馈</b><p>保存后会形成导师反馈时间线，并纳入周报导出。</p></article>`;
}

function renderLogPanel() {
  const person = selectedIntern();
  const logs = state.logs
    .filter((item) => item.internId === person.id)
    .slice(-3)
    .reverse();

  $("#logTimeline").innerHTML = logs.length
    ? logs
        .map((item) => `
          <article class="timeline-item">
            <div class="item-head">
              <b>能量值 ${item.energy}</b>
              <span class="small-tag">${item.date}</span>
            </div>
            <p>${item.blocker}</p>
          </article>
        `)
        .join("")
    : `<article class="timeline-item"><b>${person.name} 暂无日报</b><p>日报会沉淀卡点，并转化为导师 1:1 议题。</p></article>`;
}

function renderTalentPool() {
  const candidates = interns
    .filter((item) => item.fit >= 88 && item.risk === "low")
    .sort((a, b) => b.fit - a.fit);
  const statusOptions = ["优先沟通", "继续观察", "暂缓"];

  $("#talentPool").innerHTML = candidates
    .map((item) => {
      const status = state.talentStatus[item.id] || "继续观察";
      return `
        <article class="talent-item">
          <div class="item-head">
            <div>
              <b>${item.name}</b>
              <span class="muted">${item.dept} · ${item.role} · 导师 ${item.mentor}</span>
            </div>
            <span class="${riskClass(item.risk)}">${riskText(item.risk)}</span>
          </div>
          <div class="talent-meta">
            <span>适岗评分<b>${item.fit}</b></span>
            <span>成长进度<b>${item.progress}%</b></span>
          </div>
          <div class="segmented-actions" role="group" aria-label="${item.name} 留用状态">
            ${statusOptions
              .map((option) => `
                <button data-talent-id="${item.id}" data-talent-status="${option}" class="${status === option ? "active" : ""}">
                  ${option}
                </button>
              `)
              .join("")}
          </div>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-talent-id]").forEach((button) => {
    button.addEventListener("click", () => {
      state.talentStatus[button.dataset.talentId] = button.dataset.talentStatus;
      persist("energyStationTalent", state.talentStatus);
      renderTalentPool();
      showToast("留用池状态已更新");
    });
  });
}

function interventionFor(item) {
  if (item.sync < 55) return `安排 ${item.mentor} 与 HRBP 共同 1:1，先补齐导师同步频率。`;
  if (item.taskDone < 50) return "把本周任务拆成 2 个 48 小时内可验收的小交付。";
  return `围绕「${item.blocker}」给出样例产出和明确验收口径。`;
}

function renderRiskBoard() {
  const highRisk = interns.filter((item) => item.risk === "high");
  $("#riskBoard").innerHTML = highRisk
    .map((item) => {
      const done = Boolean(state.riskActions[item.id]);
      return `
        <article class="risk-item">
          <div class="item-head">
            <div>
              <b>${item.name} · ${item.role}</b>
              <span class="muted">卡点：${item.blocker}</span>
            </div>
            <button class="risk-toggle ${done ? "done" : ""}" data-risk-id="${item.id}">
              ${done ? "已跟进" : "标记跟进"}
            </button>
          </div>
          <p>${interventionFor(item)}</p>
        </article>
      `;
    })
    .join("");

  document.querySelectorAll("[data-risk-id]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.riskId;
      state.riskActions[id] = !state.riskActions[id];
      persist("energyStationRiskActions", state.riskActions);
      renderRiskBoard();
      showToast(state.riskActions[id] ? "风险干预已标记跟进" : "已取消跟进标记");
    });
  });
}

function renderOperations() {
  renderFeedbackPanel();
  renderLogPanel();
  renderTalentPool();
  renderRiskBoard();
}

function renderCopilotPlaceholder() {
  const person = selectedIntern();
  $("#copilotAnswer").textContent = `已选中 ${person.name}。可以询问成长进度、导师动作、学习建议或招聘适岗复盘。`;
}

function generateCopilotAnswer(prompt) {
  const person = selectedIntern();
  const highRisk = interns.filter((item) => item.risk === "high").map((item) => item.name).join("、");
  const intent = prompt || $("#copilotInput").value.trim() || "谁需要 HR 介入？";

  if (intent.includes("招聘") || intent.includes("适岗")) {
    return `${person.name} 当前适岗 ${person.fit}/100，成长进度 ${person.progress}%。招聘复盘建议结合任务完成率 ${person.taskDone}%、导师同步 ${person.sync}%、卡点「${person.blocker}」判断；若连续两周保持 85 分以上，可进入留用优先沟通池。`;
  }
  if (intent.includes("学") || intent.includes("下一步")) {
    return `${person.name} 下一步先聚焦「${person.next}」。建议学习路径：先看 1 个优秀样例，再独立完成小任务，最后用“目标-过程-结果-反思”四段式提交复盘。`;
  }
  if (intent.includes("导师") || intent.includes("1:1")) {
    return `导师 1:1 议程建议：1. 让 ${person.name} 复述当前目标；2. 对齐卡点「${person.blocker}」的证据；3. 确认本周验收物「${person.next}」；4. 约定下次反馈时间。`;
  }
  return `需要 HR 介入的优先名单是 ${highRisk}。共性原因是任务拆解不足、岗位技能迁移慢、同步频率偏低。建议 HRBP 本周发起一次 30 分钟导师校准会，并对每人设置 48 小时可验收动作。`;
}

function askCopilot(prompt) {
  const answer = generateCopilotAnswer(prompt);
  $("#copilotAnswer").textContent = answer;
  showToast("AI 成长助手已生成回复");
}

function exportWeeklyReport() {
  const highRisk = interns.filter((item) => item.risk === "high");
  const priorityTalent = interns.filter((item) => state.talentStatus[item.id] === "优先沟通");
  const latestFeedback = state.feedback.slice(-5).reverse();
  const latestLogs = state.logs.slice(-5).reverse();
  const report = [
    "# 实习能量站本周周报",
    "",
    `生成日期：${new Date().toLocaleString("zh-CN")}`,
    "",
    "## 批次概览",
    `- 在岗实习生：${interns.length} 人`,
    `- 平均成长进度：${avg(interns, "progress")}%`,
    `- 适岗均分：${avg(interns, "fit")}`,
    `- 高风险人数：${highRisk.length}`,
    "",
    "## 高风险名单",
    ...highRisk.map((item) => `- ${item.name}（${item.dept}/${item.role}）：${item.blocker}；建议动作：${interventionFor(item)}`),
    "",
    "## 留用优先沟通池",
    ...(priorityTalent.length
      ? priorityTalent.map((item) => `- ${item.name}：适岗 ${item.fit}，成长进度 ${item.progress}%`)
      : ["- 暂无手动标记为“优先沟通”的同学。"]),
    "",
    "## 最近导师反馈",
    ...(latestFeedback.length
      ? latestFeedback.map((item) => {
          const person = interns.find((intern) => intern.id === item.internId);
          return `- ${item.date} ${person?.name || "未知同学"}：${item.type} ${item.score} 分，${item.text}`;
        })
      : ["- 暂无新增导师反馈。"]),
    "",
    "## 最近实习生日报",
    ...(latestLogs.length
      ? latestLogs.map((item) => {
          const person = interns.find((intern) => intern.id === item.internId);
          return `- ${item.date} ${person?.name || "未知同学"}：能量值 ${item.energy}，卡点：${item.blocker}`;
        })
      : ["- 暂无新增实习生日报。"]),
    "",
    "## 下周建议",
    "- HRBP：优先约谈高风险同学，并组织导师校准。",
    "- 导师：对每名实习生至少提交一次结构化反馈。",
    "- 实习生：每天沉淀卡点，周五提交成长复盘。",
    "- 招聘：跟进留用优先沟通池，补充校招渠道画像。"
  ].join("\n");

  const blob = new Blob([report], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "实习能量站_本周周报.md";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
  showToast("周报 Markdown 已导出");
}

function showToast(text) {
  const toast = $("#toast");
  toast.textContent = text;
  toast.classList.add("show");
  window.clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function renderAll() {
  renderMetrics();
  renderRoleBriefing();
  renderStages();
  renderTable();
  renderProfile();
  renderActionPack();
  renderCollabQueue();
  renderOperations();
  renderCopilotPlaceholder();
  document.querySelectorAll(".role-tab").forEach((button) => {
    button.classList.toggle("active", button.dataset.role === state.role);
  });
}

document.querySelectorAll(".role-tab").forEach((button) => {
  button.addEventListener("click", () => {
    state.role = button.dataset.role;
    state.generated = false;
    renderAll();
  });
});

["#searchInput", "#deptFilter", "#riskFilter"].forEach((selector) => {
  $(selector).addEventListener("input", renderTable);
});

$("#syncButton").addEventListener("click", () => {
  showToast("已模拟同步任务系统、导师反馈、学习打卡与招聘评估数据");
});

$("#exportButton").addEventListener("click", exportWeeklyReport);

$("#actionPackButton").addEventListener("click", () => {
  state.generated = true;
  renderActionPack();
  showToast("本周行动包已按当前角色重新生成");
});

$("#askButton").addEventListener("click", () => askCopilot());

$("#saveFeedbackButton").addEventListener("click", () => {
  const text = $("#feedbackText").value.trim();
  if (!text) {
    showToast("请先填写结构化反馈");
    return;
  }
  state.feedback.push({
    internId: selectedIntern().id,
    score: $("#feedbackScore").value,
    type: $("#feedbackType").value,
    text,
    date: todayLabel()
  });
  persist("energyStationFeedback", state.feedback);
  $("#feedbackText").value = "";
  renderFeedbackPanel();
  showToast("导师反馈已保存");
});

$("#energySlider").addEventListener("input", () => {
  $("#energyValue").textContent = $("#energySlider").value;
});

$("#saveLogButton").addEventListener("click", () => {
  const blocker = $("#dailyBlocker").value.trim();
  if (!blocker) {
    showToast("请先填写今日卡点");
    return;
  }
  state.logs.push({
    internId: selectedIntern().id,
    energy: $("#energySlider").value,
    blocker,
    date: todayLabel()
  });
  persist("energyStationLogs", state.logs);
  $("#dailyBlocker").value = "";
  renderLogPanel();
  showToast("实习生日报已提交");
});

document.querySelectorAll(".quick-prompts button").forEach((button) => {
  button.addEventListener("click", () => {
    $("#copilotInput").value = button.dataset.prompt;
    askCopilot(button.dataset.prompt);
  });
});

renderAll();
