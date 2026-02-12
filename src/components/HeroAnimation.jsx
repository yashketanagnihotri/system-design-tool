import { useEffect, useRef, useState } from 'react';
import './HeroAnimation.css';

const HeroAnimation = ({ onEnter }) => {
    const canvasRef = useRef(null);
    const [animationPhase, setAnimationPhase] = useState(0);

    const nodes = [
        { id: 'gateway', x: 0.5, y: 0.2, label: 'API Gateway' },
        { id: 'auth', x: 0.25, y: 0.5, label: 'Auth Service' },
        { id: 'cache', x: 0.75, y: 0.5, label: 'Cache' },
        { id: 'queue', x: 0.35, y: 0.75, label: 'Queue' },
        { id: 'db', x: 0.65, y: 0.75, label: 'Database' },
    ];

    const connections = [
        { from: 'gateway', to: 'auth' },
        { from: 'gateway', to: 'cache' },
        { from: 'auth', to: 'queue' },
        { from: 'cache', to: 'db' },
        { from: 'queue', to: 'db' },
    ];

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        const rect = canvas.getBoundingClientRect();
        canvas.width = rect.width * window.devicePixelRatio;
        canvas.height = rect.height * window.devicePixelRatio;
        ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

        const w = rect.width;
        const h = rect.height;

        let animationFrame;
        let startTime = Date.now();
        const PHASE_DURATION = 1800;

        const draw = () => {
            const elapsed = Date.now() - startTime;
            const progress = Math.min(elapsed / PHASE_DURATION, 1);

            ctx.clearRect(0, 0, w, h);

            // Phase 1: Nodes fade in (0-1800ms)
            if (animationPhase >= 0) {
                const nodeProgress = Math.min(progress, 1);
                nodes.forEach((node, i) => {
                    const delay = i * 0.15;
                    const nodeAlpha = Math.max(0, Math.min(1, (nodeProgress - delay) / 0.3));

                    if (nodeAlpha > 0) {
                        const x = node.x * w;
                        const y = node.y * h;

                        // Outer glow
                        const gradient = ctx.createRadialGradient(x, y, 0, x, y, 30);
                        gradient.addColorStop(0, `rgba(139, 92, 246, ${nodeAlpha * 0.4})`);
                        gradient.addColorStop(0.5, `rgba(99, 102, 241, ${nodeAlpha * 0.2})`);
                        gradient.addColorStop(1, 'rgba(99, 102, 241, 0)');

                        ctx.fillStyle = gradient;
                        ctx.fillRect(x - 30, y - 30, 60, 60);

                        // Node
                        ctx.beginPath();
                        ctx.arc(x, y, 6, 0, Math.PI * 2);
                        ctx.fillStyle = `rgba(167, 139, 250, ${nodeAlpha})`;
                        ctx.shadowBlur = 20;
                        ctx.shadowColor = 'rgba(139, 92, 246, 0.8)';
                        ctx.fill();
                        ctx.shadowBlur = 0;
                    }
                });
            }

            // Phase 2: Connections draw (1800-3600ms)
            if (animationPhase >= 1 && progress === 1) {
                startTime = Date.now();
                setAnimationPhase(2);
            }

            if (animationPhase >= 2) {
                const connectionProgress = Math.min((Date.now() - startTime) / PHASE_DURATION, 1);

                connections.forEach((conn, i) => {
                    const delay = i * 0.2;
                    const lineProgress = Math.max(0, Math.min(1, (connectionProgress - delay) / 0.4));

                    if (lineProgress > 0) {
                        const fromNode = nodes.find(n => n.id === conn.from);
                        const toNode = nodes.find(n => n.id === conn.to);

                        const x1 = fromNode.x * w;
                        const y1 = fromNode.y * h;
                        const x2 = toNode.x * w;
                        const y2 = toNode.y * h;

                        const currentX = x1 + (x2 - x1) * lineProgress;
                        const currentY = y1 + (y2 - y1) * lineProgress;

                        // Line glow
                        ctx.strokeStyle = `rgba(99, 102, 241, ${lineProgress * 0.15})`;
                        ctx.lineWidth = 3;
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(currentX, currentY);
                        ctx.stroke();

                        // Line
                        ctx.strokeStyle = `rgba(139, 92, 246, ${lineProgress * 0.6})`;
                        ctx.lineWidth = 1.5;
                        ctx.beginPath();
                        ctx.moveTo(x1, y1);
                        ctx.lineTo(currentX, currentY);
                        ctx.stroke();
                    }
                });
            }

            // Phase 3: Labels fade in (3600-5400ms)
            if (animationPhase >= 2 && (Date.now() - startTime) >= PHASE_DURATION) {
                startTime = Date.now();
                setAnimationPhase(3);
            }

            if (animationPhase >= 3) {
                const labelProgress = Math.min((Date.now() - startTime) / 1200, 1);

                ctx.font = '13px Inter, system-ui, sans-serif';
                ctx.textAlign = 'center';

                nodes.forEach((node, i) => {
                    const delay = i * 0.1;
                    const alpha = Math.max(0, Math.min(1, (labelProgress - delay) / 0.3));

                    if (alpha > 0) {
                        const x = node.x * w;
                        const y = node.y * h;

                        ctx.fillStyle = `rgba(203, 213, 225, ${alpha * 0.9})`;
                        ctx.fillText(node.label, x, y - 20);
                    }
                });
            }

            // Phase 4: Traffic pulses (5400ms+)
            if (animationPhase >= 3 && (Date.now() - startTime) >= 1200) {
                setAnimationPhase(4);
                startTime = Date.now();
            }

            if (animationPhase >= 4) {
                const pulseTime = (Date.now() - startTime) / 2000;

                connections.forEach((conn, i) => {
                    const fromNode = nodes.find(n => n.id === conn.from);
                    const toNode = nodes.find(n => n.id === conn.to);

                    const x1 = fromNode.x * w;
                    const y1 = fromNode.y * h;
                    const x2 = toNode.x * w;
                    const y2 = toNode.y * h;

                    const pulseProgress = ((pulseTime + i * 0.3) % 1);
                    const pulseX = x1 + (x2 - x1) * pulseProgress;
                    const pulseY = y1 + (y2 - y1) * pulseProgress;

                    const pulseAlpha = Math.sin(pulseProgress * Math.PI) * 0.6;

                    if (pulseAlpha > 0) {
                        const gradient = ctx.createRadialGradient(pulseX, pulseY, 0, pulseX, pulseY, 8);
                        gradient.addColorStop(0, `rgba(167, 139, 250, ${pulseAlpha})`);
                        gradient.addColorStop(1, 'rgba(167, 139, 250, 0)');

                        ctx.fillStyle = gradient;
                        ctx.fillRect(pulseX - 8, pulseY - 8, 16, 16);
                    }
                });
            }

            animationFrame = requestAnimationFrame(draw);
        };

        draw();

        return () => {
            if (animationFrame) cancelAnimationFrame(animationFrame);
        };
    }, [animationPhase]);

    return (
        <div className="hero-animation">
            <div className="hero-content">
                <h1 className="hero-title">The Ketone Canvas</h1>
                <p className="hero-subtitle">Where serious systems are designed</p>
                <canvas ref={canvasRef} className="hero-canvas" />
                <button className="hero-cta" onClick={onEnter}>
                    Start Designing
                </button>
            </div>
        </div>
    );
};

export default HeroAnimation;
