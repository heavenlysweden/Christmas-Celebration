const stage = document.getElementById('stage');
        const text = "HAPPY NEW YEAR";
        const colors = ['#e91e63', '#9c27b0', '#2196f3', '#4caf50', '#ffeb3b', '#ff9800'];
        const letters = [];
        const balloons = [];
        const birds = [];

        // Initialize Falling Letters
        function initLetters() {
            const chars = text.split('');
            const spacing = window.innerWidth / (chars.length + 1);

            chars.forEach((char, i) => {
                if (char === " ") return;
                const container = document.createElement('div');
                container.className = 'char-box';
                
                const l = document.createElement('div');
                l.className = 'letter';
                l.innerText = char;
                l.style.color = colors[i % colors.length];
                container.appendChild(l);

                const ring = [];
                for(let j=0; j<6; j++) {
                    const item = document.createElement('div');
                    item.className = j % 2 === 0 ? 'star' : 'flower';
                    item.innerText = j % 2 === 0 ? '★' : '🌸';
                    container.appendChild(item);
                    ring.push({ el: item, angle: (j/6) * Math.PI * 2 });
                }

                stage.appendChild(container);
                letters.push({
                    el: container,
                    ring: ring,
                    x: spacing * (i + 1),
                    y: -150 - (i * 120),
                    vy: 1.5 + Math.random() * 2,
                    orbitRot: 0
                });
            });
        }

        function spawnBalloon() {
            const b = document.createElement('div');
            b.className = 'balloon';
            b.style.backgroundColor = `hsl(${Math.random() * 360}, 80%, 60%)`;
            stage.appendChild(b);
            balloons.push({
                el: b,
                x: Math.random() * window.innerWidth,
                y: window.innerHeight + 100,
                vy: - (1 + Math.random() * 1.5),
                drift: Math.random() * 2
            });
        }

        function spawnBird() {
            const bird = document.createElement('div');
            bird.className = 'bird';
            bird.innerHTML = `<svg viewBox="0 0 100 50"><path d="M0,25 Q25,0 50,25 Q75,0 100,25" fill="none" stroke="#333" stroke-width="4">
                <animate attributeName="d" values="M0,25 Q25,0 50,25 Q75,0 100,25; M0,25 Q25,50 50,25 Q75,50 100,25; M0,25 Q25,0 50,25 Q75,0 100,25" dur="0.6s" repeatCount="indefinite" />
            </path></svg>`;
            stage.appendChild(bird);
            const dir = Math.random() > 0.5 ? 1 : -1;
            birds.push({
                el: bird,
                x: dir === 1 ? -60 : window.innerWidth + 60,
                y: Math.random() * 250 + 80,
                vx: dir * (1.5 + Math.random() * 2)
            });
        }

        function createEcho(x, y) {
            const echo = document.createElement('div');
            echo.className = 'echo';
            echo.style.left = (x + 20) + 'px';
            echo.style.top = (y + 30) + 'px';
            echo.style.width = '60px';
            echo.style.height = '60px';
            stage.appendChild(echo);
            setTimeout(() => echo.remove(), 800);
        }

        function update() {
            const h = window.innerHeight;
            const w = window.innerWidth;

            // Letters logic
            letters.forEach(l => {
                l.y += l.vy;
                if (l.y > h + 100) {
                    l.y = -150;
                    createEcho(l.x, h - 60);
                }
                l.el.style.transform = `translate(${l.x}px, ${l.y}px)`;
                
                l.orbitRot += 0.04;
                l.ring.forEach(item => {
                    item.angle += 0.04;
                    const ox = Math.cos(item.angle) * 75;
                    const oy = Math.sin(item.angle) * 75;
                    item.el.style.transform = `translate(${ox}px, ${oy}px)`;
                });
            });

            // Balloons logic
            balloons.forEach((b, i) => {
                b.y += b.vy;
                b.x += Math.sin(b.y / 40) * b.drift;
                b.el.style.transform = `translate(${b.x}px, ${b.y}px)`;
                if (b.y < -120) {
                    b.el.remove();
                    balloons.splice(i, 1);
                }
            });

            // Birds logic
            birds.forEach((bird, i) => {
                bird.x += bird.vx;
                bird.el.style.transform = `translate(${bird.x}px, ${bird.y}px) scaleX(${bird.vx > 0 ? 1 : -1})`;
                if (bird.x < -150 || bird.x > w + 150) {
                    bird.el.remove();
                    birds.splice(i, 1);
                }
            });

            requestAnimationFrame(update);
        }

        // Execution
        initLetters();
        update();
        setInterval(spawnBalloon, 700);
        setInterval(spawnBird, 3500);
        window.addEventListener('resize', () => location.reload());