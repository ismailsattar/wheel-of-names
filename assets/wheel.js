class UwonWheel {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.names = [];
        this.colors = ['#3b82f6', '#8b5cf6', '#ec4899', '#10b981', '#f59e0b', '#ef4444'];
        this.rotation = 0;
        this.isSpinning = false;

        // Audio
        this.audioCtx = null;
        this.lastTickAngle = 0;

        // Settings
        this.spinDuration = 5000;
        this.volume = 0.5;
        this.confettiEnabled = true;

        // Initial Draw
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        const size = Math.min(this.canvas.parentElement.clientWidth, 600);
        this.canvas.width = size * window.devicePixelRatio;
        this.canvas.height = size * window.devicePixelRatio;
        this.canvas.style.width = `${size}px`;
        this.canvas.style.height = `${size}px`;
        this.ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        this.centerX = size / 2;
        this.centerY = size / 2;
        this.radius = size / 2 - 20;
        this.draw();
    }

    setNames(names) {
        this.names = names;
        this.draw();
    }

    draw() {
        const ctx = this.ctx;
        const size = this.canvas.width / window.devicePixelRatio;
        ctx.clearRect(0, 0, size, size);

        if (this.names.length === 0) {
            this.drawEmptyState();
            return;
        }

        const sliceAngle = (Math.PI * 2) / this.names.length;

        this.names.forEach((name, i) => {
            const angle = this.rotation + i * sliceAngle;

            // Draw Pie Slice
            ctx.beginPath();
            ctx.moveTo(this.centerX, this.centerY);
            ctx.arc(this.centerX, this.centerY, this.radius, angle, angle + sliceAngle);
            ctx.closePath();

            ctx.fillStyle = this.colors[i % this.colors.length];
            ctx.fill();
            ctx.strokeStyle = 'rgba(255,255,255,0.1)';
            ctx.lineWidth = 2;
            ctx.stroke();

            // Draw Text
            ctx.save();
            ctx.translate(this.centerX, this.centerY);
            ctx.rotate(angle + sliceAngle / 2);
            ctx.textAlign = 'right';
            ctx.fillStyle = 'white';
            ctx.font = `bold ${Math.max(12, 24 - this.names.length)}px Inter`;
            ctx.fillText(name, this.radius - 30, 10);
            ctx.restore();
        });

        this.drawCenter();
    }

    drawCenter() {
        const ctx = this.ctx;
        // Outer glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(0,0,0,0.2)';

        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, 40, 0, Math.PI * 2);
        ctx.fillStyle = 'white';
        ctx.fill();
        ctx.shadowBlur = 0;
    }

    drawEmptyState() {
        const ctx = this.ctx;
        ctx.beginPath();
        ctx.arc(this.centerX, this.centerY, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(255,255,255,0.05)';
        ctx.fill();
        ctx.textAlign = 'center';
        ctx.fillStyle = 'rgba(255,255,255,0.3)';
        ctx.font = '20px Inter';
        ctx.fillText('Add names to start', this.centerX, this.centerY);
    }

    spin(onFinish) {
        if (this.isSpinning) return;
        this.isSpinning = true;
        this.initAudio();

        const duration = this.spinDuration;
        const startRotation = this.rotation;
        const extraSpins = 5 + Math.random() * 5;
        const targetRotation = startRotation + extraSpins * Math.PI * 2;
        const startTime = performance.now();
        this.lastTickAngle = startRotation;

        const animate = (now) => {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / duration, 1);

            const ease = 1 - Math.pow(1 - progress, 5);
            this.rotation = startRotation + (targetRotation - startRotation) * ease;

            // Ticking sound logic
            const sliceAngle = (Math.PI * 2) / this.names.length;
            if (this.rotation - this.lastTickAngle >= sliceAngle) {
                this.playTick();
                this.lastTickAngle += sliceAngle;
            }

            this.draw();

            if (progress < 1) {
                requestAnimationFrame(animate);
            } else {
                this.isSpinning = false;
                this.playApplause();
                const winnerIndex = this.getWinnerIndex();
                onFinish(this.names[winnerIndex]);
            }
        };

        requestAnimationFrame(animate);
    }

    initAudio() {
        if (!this.audioCtx) {
            this.audioCtx = new (window.AudioContext || window.webkitAudioContext)();
        }
    }

    playTick() {
        if (!this.audioCtx) return;
        const osc = this.audioCtx.createOscillator();
        const gain = this.audioCtx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(150, this.audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, this.audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, this.audioCtx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(this.audioCtx.destination);
        osc.start();
        osc.stop(this.audioCtx.currentTime + 0.1);
    }

    playApplause() {
        // Procedural applause noise
        if (!this.audioCtx) return;
        const bufferSize = this.audioCtx.sampleRate * 2;
        const buffer = this.audioCtx.createBuffer(1, bufferSize, this.audioCtx.sampleRate);
        const data = buffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
            data[i] = Math.random() * 2 - 1;
        }
        const noise = this.audioCtx.createBufferSource();
        noise.buffer = buffer;
        const bandpass = this.audioCtx.createBiquadFilter();
        bandpass.type = 'bandpass';
        bandpass.frequency.value = 1000;
        const gain = this.audioCtx.createGain();
        gain.gain.setValueAtTime(0, this.audioCtx.currentTime);
        gain.gain.linearRampToValueAtTime(0.2, this.audioCtx.currentTime + 0.5);
        gain.gain.exponentialRampToValueAtTime(0.01, this.audioCtx.currentTime + 2);
        noise.connect(bandpass);
        bandpass.connect(gain);
        gain.connect(this.audioCtx.destination);
        noise.start();
    }

    getWinnerIndex() {
        const sliceAngle = (Math.PI * 2) / this.names.length;
        // Normalize rotation to [0, 2pi]
        let normalizedRotation = this.rotation % (Math.PI * 2);
        if (normalizedRotation < 0) normalizedRotation += Math.PI * 2;

        // Winner is at index where 0 angle points
        // The wheel rotates clockwise, so we subtract from 2pi
        const winnerIndex = Math.floor(((Math.PI * 2) - normalizedRotation) / sliceAngle) % this.names.length;
        return (winnerIndex + this.names.length) % this.names.length;
    }
}
