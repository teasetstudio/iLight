(function () {
    const headBlock = document.getElementById('about');
    const light = document.querySelector('.aboutme__light');
    const toTop = document.getElementById('toTop');
    const year = document.getElementById('year');
    const topbar = document.querySelector('.topbar');

    const syncContentOffset = () => {
        if (!topbar) {
            return;
        }

        const topValue = Number.parseFloat(window.getComputedStyle(topbar).top) || 0;
        const nextOffset = Math.ceil(topbar.offsetHeight + topValue + 16);
        document.documentElement.style.setProperty('--content-offset-top', `${nextOffset}px`);
    };

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    if (topbar) {
        window.addEventListener('scroll', () => {
            if (window.scrollY === 0) {
                topbar.style.top = '10px';
                topbar.classList.remove('is-scrolled');
            } else {
                topbar.style.top = '0';
                if (window.scrollY > 50) {
                    topbar.classList.add('is-scrolled');
                } else {
                    topbar.classList.remove('is-scrolled');
                }
            }

            syncContentOffset();
        });

        window.addEventListener('resize', syncContentOffset);
        syncContentOffset();
    }

    if (headBlock && light) {
        const setXY = (event) => {
            const bounds = headBlock.getBoundingClientRect();
            const localX = event.clientX - bounds.left;
            const localY = event.clientY - bounds.top;
            const halfWidth = light.offsetWidth / 2;
            const halfHeight = light.offsetHeight / 2;

            light.style.left = localX + 'px';
            light.style.top = localY + 'px';
            light.style.setProperty('--mask-offset-x', -(localX - halfWidth) + 'px');
            light.style.setProperty('--mask-offset-y', -(localY - halfHeight) + 'px');
            light.style.animationPlayState = 'running';

            window.setTimeout(() => {
                light.style.animationPlayState = 'paused';
            }, 10);
        };

        headBlock.addEventListener('pointerenter', () => {
            light.style.opacity = '1';
        });

        headBlock.addEventListener('pointermove', setXY);

        headBlock.addEventListener('pointerleave', () => {
            light.style.opacity = '0';
        });
    }

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');
            const target = targetId ? document.querySelector(targetId) : null;

            if (!target) {
                return;
            }

            event.preventDefault();
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
    });

    if (toTop) {
        window.addEventListener('scroll', () => {
            toTop.style.display = window.scrollY > 500 ? 'block' : 'none';
        });

        toTop.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }
}());