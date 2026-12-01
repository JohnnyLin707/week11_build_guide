(function () {
  var STEPS = [
    { file: 'index.html',    title: '总览：从 starter 到 week11_demo' },
    { file: 'step-01.html',  title: '第 1 步：创建项目并放入 starter_1' },
    { file: 'step-02.html',  title: '第 2 步：配置 .env 与创建数据库' },
    { file: 'step-03.html',  title: '第 3 步：生成并编写 products 迁移' },
    { file: 'step-04.html',  title: '第 4 步：用 SQL 导入初始数据' },
    { file: 'step-05.html',  title: '第 5 步：生成模型/控制器并覆盖 starter_2' },
    { file: 'step-06.html',  title: '第 6 步：手写路由把页面接起来' },
    { file: 'step-07.html',  title: '第 7 步：运行验证与成品目录' },
    { file: 'step-08.html',  title: '第 8 步：来源总复盘与命令清单' }
  ];

  var current = parseInt(document.body.getAttribute('data-step') || '0', 10);
  if (isNaN(current) || current < 0 || current >= STEPS.length) current = 0;

  var topbar = document.createElement('header');
  topbar.className = 'topbar';
  topbar.innerHTML =
    '<a class="brand" href="index.html">' +
      '<span class="logo">W11</span>' +
      '<span>Week11 构建指南<small>starter → week11_demo</small></span>' +
    '</a>' +
    '<nav class="navlinks">' +
      '<a id="prevLink" href="#">← 上一步</a>' +
      '<a id="nextLink" href="#">下一步 →</a>' +
      '<a href="index.html">返回总览</a>' +
    '</nav>' +
    '<button class="menu-btn" id="menuBtn" type="button">☰ 目录</button>';
  document.body.insertBefore(topbar, document.body.firstChild);

  var sidebar = document.createElement('aside');
  sidebar.className = 'sidebar';
  var html = '<h2>步骤目录</h2>';
  STEPS.forEach(function (s, i) {
    html += '<a href="' + s.file + '"' + (i === current ? ' class="active" aria-current="page"' : '') + '>' +
              '<span class="n">' + String(i).padStart(2, '0') + '</span>' +
              '<span>' + s.title + '</span>' +
            '</a>';
  });
  html += '<div class="hint">点击左侧步骤切换页面；代码块右上角可复制。</div>';
  sidebar.innerHTML = html;
  document.body.insertBefore(sidebar, document.body.firstChild.nextSibling);

  var prev = document.getElementById('prevLink');
  var next = document.getElementById('nextLink');
  if (current <= 0) {
    prev.className = 'disabled';
    prev.removeAttribute('href');
  } else {
    prev.href = STEPS[current - 1].file;
  }
  if (current >= STEPS.length - 1) {
    next.className = 'disabled';
    next.removeAttribute('href');
  } else {
    next.href = STEPS[current + 1].file;
  }

  var menuBtn = document.getElementById('menuBtn');
  menuBtn.addEventListener('click', function () {
    if (window.innerWidth <= 900) sidebar.classList.toggle('open');
    else document.body.classList.toggle('hide-side');
  });

  var firstLink = sidebar.querySelector('a');
  if (firstLink) {
    firstLink.title = '点击收起/切换目录';
  }

  document.querySelectorAll('.copy-btn').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var wrap = btn.closest('.code-wrap');
      if (!wrap) return;
      var text = wrap.querySelector('pre').textContent;
      function done() {
        btn.textContent = '已复制';
        btn.classList.add('done');
        setTimeout(function () {
          btn.textContent = '复制';
          btn.classList.remove('done');
        }, 1300);
      }
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); } catch (e) {}
        document.body.removeChild(ta);
      }
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else {
        fallback();
      }
    });
  });
})();
