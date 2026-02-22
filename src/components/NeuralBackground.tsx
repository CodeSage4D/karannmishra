"use client";

import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NeuralBackground() {
    const mountRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (!mountRef.current) return;

        // SCENE SETUP
        const scene = new THREE.Scene();
        scene.background = new THREE.Color(0x050505);

        const camera = new THREE.PerspectiveCamera(
            75,
            window.innerWidth / window.innerHeight,
            0.1,
            1000
        );
        camera.position.z = 20;

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // limit pixel ratio for performance
        mountRef.current.appendChild(renderer.domElement);

        // NEURAL NETWORK PARTICLES
        const particleCount = 100;
        const geometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 40;     // x
            positions[i + 1] = (Math.random() - 0.5) * 40; // y
            positions[i + 2] = (Math.random() - 0.5) * 20; // z

            // Glow coloring
            colors[i] = 0.02; // r
            colors[i + 1] = 0.7; // g
            colors[i + 2] = 0.8; // b
        }

        geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));

        const material = new THREE.PointsMaterial({
            size: 0.2,
            vertexColors: true,
            transparent: true,
            opacity: 0.8,
        });

        const particles = new THREE.Points(geometry, material);
        scene.add(particles);

        // CONNECTIONS (Lines)
        const lineMaterial = new THREE.LineBasicMaterial({
            color: 0x06b6d4,
            transparent: true,
            opacity: 0.15,
        });

        // Animate lines to make them look like neural pulses
        const linesMesh = new THREE.Group();
        scene.add(linesMesh);

        // MOUSE INTERACTION
        const mouse = new THREE.Vector2();
        let targetX = 0;
        let targetY = 0;
        const windowHalfX = window.innerWidth / 2;
        const windowHalfY = window.innerHeight / 2;

        const onDocumentMouseMove = (event: MouseEvent) => {
            mouse.x = (event.clientX - windowHalfX);
            mouse.y = (event.clientY - windowHalfY);
            targetX = mouse.x * 0.005;
            targetY = mouse.y * 0.005;
        };

        document.addEventListener("mousemove", onDocumentMouseMove);

        // ANIMATION LOOP
        let animationFrameId: number;
        const clock = new THREE.Clock();

        const animate = () => {
            animationFrameId = requestAnimationFrame(animate);
            const elapsedTime = clock.getElapsedTime();

            // Camera parallax
            camera.position.x += (targetX - camera.position.x) * 0.05;
            camera.position.y += (-targetY - camera.position.y) * 0.05;
            camera.lookAt(scene.position);

            // Float particles
            const positions = particles.geometry.attributes.position.array as Float32Array;
            for (let i = 0; i < particleCount; i++) {
                const i3 = i * 3;
                positions[i3 + 1] += Math.sin(elapsedTime * 0.5 + i) * 0.01;
            }
            particles.geometry.attributes.position.needsUpdate = true;
            particles.rotation.y += 0.001;

            // Draw dynamic connections
            // We rebuild lines occasionally or update geometry efficiently.
            // For simple "neural glow" we'll connect points that are close
            // But instead of recalculating every frame, we rotate the group.

            renderer.render(scene, camera);
        };

        animate();

        const handleResize = () => {
            camera.aspect = window.innerWidth / window.innerHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(window.innerWidth, window.innerHeight);
        };

        window.addEventListener("resize", handleResize);

        return () => {
            document.removeEventListener("mousemove", onDocumentMouseMove);
            window.removeEventListener("resize", handleResize);
            if (mountRef.current && renderer.domElement) {
                mountRef.current.removeChild(renderer.domElement);
            }
            cancelAnimationFrame(animationFrameId);
            geometry.dispose();
            material.dispose();
            lineMaterial.dispose();
            renderer.dispose();
        };
    }, []);

    return <div ref={mountRef} className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none opacity-50 block mix-blend-screen" />;
}
