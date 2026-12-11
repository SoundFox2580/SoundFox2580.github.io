// JavaScript Document

/* ============================================================
   档案数据 —— 在这里写你的设定内容
   ------------------------------------------------------------
   id        : 唯一标识，会出现在网址 #/ 后面，英文/数字
   no        : 实验体等级
   title     : 实验体代号
   category  : 实验体ID
   summary   : 目录里显示的一行摘要（可留空）
   sections  : 正文，按小节组织
       { p: ['段落1', '段落2'] }        // 段落
       { list: ['条目1', '条目2'] }      // 条目
       { note: '备注内容' }              // 备注块不会显示
   ============================================================ */

const ARCHIVES = [
  {
    id: 'A-001',
    no: 'S',
    title: '负极点',
    category: '001',
    summary: '目前状态良好。',
    sections: [
      {
        p: [
          '负极点，人造人工兵器，现处于新库拉洛实验水箱，代号001。',
          '该实验体情绪稳定，现持续处于实验水箱待机室中运行。'
        ]
      },
      {
        list: [
          '101 年10月：负极点原身死亡，死亡方式猝死。原身姓名为“■■”。',
          '101 年11月：负极点原身进行接入性实验，实验失败。',
          '101 年11月：负极点原身进入侵入性实验，试验成功。接入内容为“负极值地纳得根”。接入状态良好，保持时间最短为■■■',
          '102 年01月：负极点苏醒，接入水箱信号并在待机室中持续工作。工作态度良好。'
        ]
      },
      {
        p: [
          'A批注:很好，保持现状。'
        ]
      }
    ]
  },
	
{
    id: 'A-002',
    no: 'S',
    title: '正位数',
    category: '002',
    summary: '目前状态良好。',
    sections: [
      {
        p: [
          '正位数，人造人工兵器，现处于新库拉洛实验水箱，代号002。',
          '该实验体情绪稳定，现持续处于实验水箱待机室中运行。'
        ]
      },
      {
        list: [
          '101 年11月：正位数原身死亡，死亡方式坠落死。原身姓名为“■■”',
          '103 年01月：正位数原身进行接入性实验，实验失败。',
          '103 年01月：正位数原身进行侵入性实验，实验失败。',
          '103 年03月：正位数原身进行思想化实验，实验成功。思想化钢印内容为“■■■■■■■■”。钢印刻入状态一般，持续时间为■■■■■',
		  '103 年05月：正位数无法接受在复数年份、月份进行工作。以保证状态运行为优先，调整了正位数的工作时间段。'
        ]
      },
      {
        p: [
          'A批注:暂无'
        ]
      }
    ]
  },
	
{
    id: 'A-003',
    no: 'S',
    title: '点破',
    category: '003',
    summary: '已死亡',
    sections: [
      {
        p: [
          '点破，人造人工兵器，现处于新库拉洛实验水箱停尸间，代号003。'
        ]
      },
      {
        list: [
          '101 年01月：点破原身死亡，死亡方式■■■■■。原身姓名为“■■■”。',
          '101 年01月：点破原身进行接入性实验，实验失败。原身尸体腐败，遂转入停尸间。'
        ]
      },
      {
        p: [
          'A批注:真浪费。'
        ]
      }
    ]
  },
	
{
    id: 'A-004',
    no: 'S',
    title: '由辣',
    category: '004',
    summary: '已死亡',
    sections: [
      {
        p: [
          '由辣，人造人工兵器，现处于新库拉洛实验水箱停尸间，代号004。'
        ]
      },
      {
        list: [
          '101 年02月：由辣原身死亡，死亡方式■■■■■。原身姓名为“■■■”。',
          '101 年03月：由辣原身进行M308-A替换性实验，实验失败。原身尸体腐败，遂转入停尸间。'
        ]
      },
      {
        p: [
          'A批注:暂无'
        ]
      }
    ]
  },
	
{
    id: 'A-005',
    no: 'A',
    title: '赤发鬼',
    category: '005',
    summary: '已死亡',
    sections: [
      {
        p: [
          '赤发鬼，人造人工兵器，现处于新库拉洛实验水箱停尸间，代号005。'
        ]
      },
      {
        list: [
          '101 年01月：赤发鬼原身死亡，死亡方式■■■■■。原身姓名为“■■■”。',
          '101 年01月：赤发鬼原身进行M309-A替换性实验，实验失败。原身尸体腐败，遂转入停尸间。'
        ]
      },
      {
        p: [
          'A批注:M309-A不行吗？发讯息F迭代升级这个。'
        ]
      }
    ]
  },

{
    id: 'A-006',
    no: 'A',
    title: '晨星',
    category: '006',
    summary: '已死亡',
    sections: [
      {
        p: [
          '晨星，人造人工兵器，现处于新库拉洛实验水箱停尸间，代号006。'
        ]
      },
      {
        list: [
          '101 年01月：晨星原身死亡，死亡方式为■■■■■。原身姓名为“■■”',
          '101 年03月：晨星原身进行接入性实验，实验失败。',
          '101 年05月：晨星原身进行侵入性实验，实验失败。',
          '101 年07月：晨星原身进行M310-A替换性实验，实验成功。晨星失去原身的全部记忆。',
		  '101 年08月：晨星发生身躯异变，在K-103走廊发生躯体性爆裂，当场死亡。'
        ]
      },
      {
        p: [
          'A批注:还得让F继续改良。',
		  'F批注:这些实验体的■■■都特别低，不适合用替换性实验。'
        ]
      }
    ]
  },

{
    id: 'A-007',
    no: 'A',
    title: 'Q-T-E',
    category: '007',
    summary: '已死亡',
    sections: [
      {
        p: [
          'Q-T-E，旧时代实验兵器，现处于■■■■■■■■，代号007。'
        ]
      },
      {
        list: [
          '98 年01月：Q-T-E原身死亡，死亡方式为■■■■■。原身姓名为“■■”',
          '98 年03月：Q-T-E原身进行接入性实验，实验失败。',
          '98 年05月：Q-T-E原身进行侵入性实验，实验失败。',
          '101 年07月：Q-T-E原身进行M311-A替换性实验，实验成功。Q-T-E失去原身的全部记忆。',
		  '101 年09月：Q-T-E发生身躯异变，在K-101走廊发生黑洞坍缩，当场死亡。'
        ]
      },
      {
        p: [
          'A批注:M311-A有待优化。',
        ]
      }
    ]
  },

{
    id: 'A-008',
    no: 'A',
    title: '毁灭手',
    category: '008',
    summary: '已死亡',
    sections: [
      {
        p: [
          '毁灭手，旧时代实验兵器，现处于■■■■■■■■，代号008。'
        ]
      },
      {
        list: [
          '99 年02月：毁灭手原身死亡，死亡方式为■■■■■。原身姓名为“■■”',
          '99 年03月：毁灭手原身进行接入性实验，实验失败。',
          '99 年04月：毁灭手原身进行侵入性实验，实验失败。',
          '100 年01月：毁灭手原身进行M311-A替换性实验，实验成功。毁灭手失去原身的全部记忆。',
		  '100 年02月：毁灭手发生身躯异变，在K-33走廊发生■■■■■，当场死亡。'
        ]
      },
      {
        p: [
          'A批注:暂无',
        ]
      }
    ]
  },

{
    id: 'A-009',
    no: 'A',
    title: '右',
    category: '009',
    summary: '通缉中-已逃离',
    sections: [
      {
        p: [
          '右，人造人工兵器，现已逃离旧库拉洛实验水箱，未寻得踪迹，代号009。'
        ]
      },
      {
        list: [
          '101 年02月：右原身死亡，死亡方式为■■■■■。原身姓名为“■■”',
          '101 年03月：右原身进行接入性实验，实验失败。',
          '101 年04月：右原身进行侵入性实验，实验失败。',
          '102 年01月：右原身进行M312-A替换性实验，实验成功。右失去原身的全部记忆。',
		  '102 年02月：在【贝肯罗塔】事件中逃离。'
        ]
      },
      {
        p: [
          'A批注:F死了，M313-A后续待研究。目前M312-A研究充分，可以继续使用。',
        ]
      }
    ]
  },

{
    id: 'A-010',
    no: 'A',
    title: '点辰',
    category: '010',
    summary: '已逃离-已击毙',
    sections: [
      {
        p: [
          '点辰，人造人工兵器，现已逃离旧库拉洛实验水箱，目前已击毙，代号010。'
        ]
      },
      {
        list: [
          '101 年02月：点辰原身死亡，死亡方式为■■■■■。原身姓名为“■■”',
          '101 年04月：点辰原身进行侵入性实验，实验失败。',
          '102 年01月：点辰原身进行M312-A替换性实验，实验成功。点辰失去原身的全部记忆。',
		  '102 年02月：在【贝肯罗塔】事件中逃离。'
		  '102 年10月：在流放地通过远程手段消除头颅击毙。'
        ]
      },
      {
        p: [
          'A批注:暂无',
        ]
      }
    ]
  }
];

/* ============================================================
   路由与渲染
   ============================================================ */
const app = document.getElementById('app');

function getRouteId(){
  return decodeURIComponent(location.hash.replace(/^#\/?/, ''));
}

function render(){
  const id = getRouteId();
  const record = ARCHIVES.find(a => a.id === id);
  if (record) {
    renderDetail(record);
  } else {
    renderList();
  }
  window.scrollTo(0, 0);
}

/* ---------- 目录页 ---------- */
function renderList(){
  document.title = 'KULALUO/' + document.getElementById('siteName').textContent;

  const rows = ARCHIVES.map(a => `
    <tr data-id="${a.id}">
      <td class="c-no">${a.no}</td>
      <td class="c-title">
        ${a.title}
        ${a.summary ? `<span class="sub">${a.summary}</span>` : ''}
      </td>
      <td class="c-cat">${a.category}</td>
    </tr>
  `).join('');

  app.innerHTML = `
    <div class="fade-in">
      <div class="page-head">
        <h1 class="page-title">档案目录</h1>
        <div class="page-count">共 <b>${ARCHIVES.length}</b> 卷</div>
      </div>
      <div class="sheet">
        <table class="list">
          <thead>
            <tr>
              <th>实验体等级</th>
              <th>实验体代号</th>
              <th>实验体ID</th>
            </tr>
          </thead>
          <tbody>${rows}</tbody>
        </table>
      </div>
    </div>
  `;

  app.querySelectorAll('tbody tr').forEach(tr => {
    tr.addEventListener('click', () => {
      location.hash = '/' + tr.dataset.id;
    });
  });
}

/* ---------- 详情页 ---------- */
function renderDetail(a){
  document.title = a.title + ' · 档案全文';

  const body = a.sections.map(sec => {
    if (sec.note) return '';
    let html = '<section class="doc-section">';
    if (sec.p) html += sec.p.map(t => `<p>${t}</p>`).join('');
    if (sec.list) html += '<ul>' + sec.list.map(t => `<li>${t}</li>`).join('') + '</ul>';
    html += '</section>';
    return html;
  }).join('');

  app.innerHTML = `
    <div class="fade-in">
      <div class="back-bar">
        <button class="back-btn" id="backBtn">◂ 返回档案目录</button>
      </div>

      <article class="doc">
        <h1 class="doc-title">${a.title}</h1>
        <div class="doc-body">${body}</div>
      </article>
    </div>
  `;

  document.getElementById('backBtn').addEventListener('click', () => {
    location.hash = '';
  });
}

/* ---------- 启动 ---------- */
window.addEventListener('hashchange', render);
render();
