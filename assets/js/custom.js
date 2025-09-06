  // Mobile menu toggle
    (function(){
        const btn = document.getElementById('hamburger');
        const menu = document.getElementById('mobileMenu');
        
        // Check if elements exist before adding event listeners
        if (!btn || !menu) return;
        
        let open = false;
        
        function openMenu(){
            menu.style.display = 'block';
            setTimeout(() => menu.style.opacity = '1', 10);
            btn.setAttribute('aria-expanded','true');
            menu.setAttribute('aria-hidden','false');
            open = true;
        }
        
        function closeMenu(){
            menu.style.opacity = '0';
            btn.setAttribute('aria-expanded','false');
            menu.setAttribute('aria-hidden','true');
            open = false;
            setTimeout(() => menu.style.display='none',200);
        }
        
        btn.addEventListener('click', () => open ? closeMenu() : openMenu());

        // Close when clicking outside
        document.addEventListener('click', (e) => {
            if(!open) return;
            if(!menu.contains(e.target) && !btn.contains(e.target)) closeMenu();
        });

        // Keyboard accessibility
        document.addEventListener('keydown', (e) => {
            if(e.key === 'Escape' && open) closeMenu();
        });
    })();

    // Banner slider functionality
    (function() {
        const slider = document.getElementById('slider');
        if (!slider) return;
        
        const slides = [...slider.querySelectorAll('.slide')];
        const nextBtn = document.getElementById('next');
        const prevBtn = document.getElementById('prev');
        const dotsWrap = document.getElementById('dots');
        
        // Check if required elements exist
        if (slides.length === 0 || !nextBtn || !prevBtn || !dotsWrap) return;
        
        let current = 0;
        let sliderTimer; // Renamed to avoid conflict with countdown timer

        // Build dots
        slides.forEach((_, i) => {
            const d = document.createElement('button');
            d.className = 'dot' + (i === 0 ? ' active' : '');
            d.setAttribute('aria-label', `Go to slide ${i+1}`);
            d.onclick = () => go(i);
            dotsWrap.appendChild(d);
        });
        
        const dots = [...dotsWrap.children];

        function show(i) {
            slides[current].classList.remove('active');
            dots[current].classList.remove('active');
            current = (i + slides.length) % slides.length;
            slides[current].classList.add('active');
            dots[current].classList.add('active');
        }

        function next() {
            show(current + 1);
        }

        function prev() {
            show(current - 1);
        }

        function go(i) {
            show(i);
        }
        
        nextBtn.addEventListener('click', () => {
            next();
            restartSlider();
        });
        
        prevBtn.addEventListener('click', () => {
            prev();
            restartSlider();
        });

        function autoplaySlider() {
            sliderTimer = setInterval(next, 6000);
        }

        function restartSlider() {
            clearInterval(sliderTimer);
            autoplaySlider();
        }
        
        slider.addEventListener('mouseenter', () => clearInterval(sliderTimer));
        slider.addEventListener('mouseleave', autoplaySlider);
        
        // Initialize slider
        autoplaySlider();
    })();

    // Counter functionality
    (function() {
        const box = document.getElementById('deal-timer');
        if (!box) return;
        
        const deadline = new Date(box.dataset.deadline);
        const parts = {
            days: box.querySelector('[data-part="days"]'),
            hours: box.querySelector('[data-part="hours"]'),
            mins: box.querySelector('[data-part="mins"]'),
            secs: box.querySelector('[data-part="secs"]'),
        };

        // Check if all required parts exist
        if (!parts.days || !parts.hours || !parts.mins || !parts.secs) return;

        function pad(n) {
            return String(n).padStart(2, '0');
        }

        function tick() {
            const now = new Date();
            let t = Math.max(0, deadline - now);
            const d = Math.floor(t / (1000 * 60 * 60 * 24));
            t -= d * 24 * 60 * 60 * 1000;
            const h = Math.floor(t / (1000 * 60 * 60));
            t -= h * 60 * 60 * 1000;
            const m = Math.floor(t / (1000 * 60));
            t -= m * 60 * 1000;
            const s = Math.floor(t / 1000);
            
            parts.days.textContent = d;
            parts.hours.textContent = pad(h);
            parts.mins.textContent = pad(m);
            parts.secs.textContent = pad(s);
            
            if (deadline - now <= 0) clearInterval(countdownTimer);
        }
        
        const countdownTimer = setInterval(tick, 1000); // Renamed to avoid conflict
        tick();
    })();