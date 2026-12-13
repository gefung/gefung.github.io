// ===== 交互1：作品卡片点击弹窗（详情） =====
document.addEventListener('DOMContentLoaded', function () {
    const cards = document.querySelectorAll('.work-card');
    cards.forEach(card => {
        card.addEventListener('click', function (e) {
            // 防止点击内部链接触发冒泡（但这里没有嵌套链接，安全）
            const title = this.querySelector('.card-title')?.textContent || '作品';
            const desc = this.querySelector('.card-desc')?.textContent || '暂无描述';
            alert(`📌 ${title}\n\n${desc}`);
        });
    });

    // ===== 交互2：联系表单提交提示 =====
    const form = document.getElementById('contactForm');
    if (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            const name = document.getElementById('name')?.value.trim();
            const email = document.getElementById('email')?.value.trim();
            const message = document.getElementById('message')?.value.trim();
            if (!name || !email || !message) {
                alert('⚠️ 请完整填写所有字段后再提交。');
                return;
            }
            alert(`✅ 感谢你的留言，${name}！\n我会尽快回复你。`);
            this.reset(); // 清空表单
        });
    }

    // ===== 额外交互：导航高亮当前页（可选） =====
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });
});