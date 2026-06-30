"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import Head from "next/head";

export default function AttendanceProjectPage() {
  const shaderRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    // Simple Scroll Reveal Logic
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("active");
          }
        });
      },
      { threshold: 0.15, rootMargin: "0px 0px -50px 0px" }
    );

    document.querySelectorAll(".reveal").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const shaderHtml = `
    <!DOCTYPE html>
    <html lang="en">
    <head>
    <meta charset="utf-8"/>
    <meta content="width=device-width,initial-scale=1.0" name="viewport"/>
    <style>
        * { margin: 0; padding: 0; box-sizing: border-box; }
        html, body {
          width: 100%;
          height: 100%;
          overflow: hidden;
          background: #ffffff;
        }
      </style>
    </head>
    <body>
    <div class="fixed inset-0 w-full h-full" style="display:block;">
    <canvas id="shader-canvas" style="display:block;width:100%;height:100%"></canvas>
    <script>
    (function() {
      const canvas = document.getElementById("shader-canvas");
      function syncSize() {
        const w = canvas.clientWidth  || 1280;
        const h = canvas.clientHeight || 720;
        if (canvas.width !== w || canvas.height !== h) {
          canvas.width  = w;
          canvas.height = h;
        }
      }
      if (typeof ResizeObserver !== "undefined") {
        new ResizeObserver(syncSize).observe(canvas);
      }
      syncSize();
      const gl = canvas.getContext("webgl") || canvas.getContext("experimental-webgl");
      if (!gl) return;
      const vs = \`attribute vec2 a_position;
    varying vec2 v_texCoord;
    void main() {
      v_texCoord = a_position * 0.5 + 0.5;
      gl_Position = vec4(a_position, 0.0, 1.0);
    }\`;
      const fs = \`precision highp float;
    varying vec2 v_texCoord;
    uniform float u_time;
    uniform vec2 u_resolution;
    float noise(vec2 p) {
        return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453);
    }
    void main() {
        vec2 uv = v_texCoord;
        vec3 color1 = vec3(1.0, 1.0, 1.0); 
        vec3 color2 = vec3(0.96, 0.97, 0.99); 
        float n = noise(uv * 3.0 + u_time * 0.1);
        float wave = sin(uv.x * 5.0 + u_time * 0.5) * 0.1 + cos(uv.y * 3.0 + u_time * 0.3) * 0.1;
        vec3 finalColor = mix(color1, color2, uv.y + wave + n * 0.05);
        gl_FragColor = vec4(finalColor, 1.0); 
    }\`;
      function cs(type, src) {
        const s = gl.createShader(type);
        gl.shaderSource(s, src);
        gl.compileShader(s);
        return s;
      }
      const prog = gl.createProgram();
      gl.attachShader(prog, cs(gl.VERTEX_SHADER, vs));
      gl.attachShader(prog, cs(gl.FRAGMENT_SHADER, fs));
      gl.linkProgram(prog);
      gl.useProgram(prog);
      const buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, 1,1]), gl.STATIC_DRAW);
      const pos = gl.getAttribLocation(prog, "a_position");
      gl.enableVertexAttribArray(pos);
      gl.vertexAttribPointer(pos, 2, gl.FLOAT, false, 0, 0);
      const uTime = gl.getUniformLocation(prog, "u_time");
      function render(t) {
        if (typeof ResizeObserver === "undefined") syncSize();
        gl.viewport(0, 0, canvas.width, canvas.height);
        if (uTime) gl.uniform1f(uTime, t * 0.001);
        gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        requestAnimationFrame(render);
      }
      render(0);
    })();
    </script>
    </div>
    </body>
    </html>
  `;

  return (
    <div className="bg-white text-slate-900 font-sans antialiased selection:bg-blue-600/20 selection:text-blue-600 relative overflow-x-hidden">
      <Head>
        <title>Garage Workforce Management System | Think Stack</title>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;800&family=JetBrains+Mono:wght@500&display=swap"
          rel="stylesheet"
        />
      </Head>

      <style dangerouslySetInnerHTML={{ __html: `
        .glass-panel {
            background: rgba(255, 255, 255, 0.7);
            backdrop-filter: blur(24px);
            -webkit-backdrop-filter: blur(24px);
            border: 1px solid rgba(255, 255, 255, 0.4);
            box-shadow: 0 24px 48px rgba(15, 23, 42, 0.05);
        }
        .blueprint-bg {
            background-color: #ffffff;
            background-image: 
                linear-gradient(rgba(15, 23, 42, 0.03) 1px, transparent 1px),
                linear-gradient(90deg, rgba(15, 23, 42, 0.03) 1px, transparent 1px);
            background-size: 32px 32px;
        }
        .reveal {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.7s cubic-bezier(0.2, 0.8, 0.2, 1);
        }
        .reveal.active {
            opacity: 1;
            transform: translateY(0);
        }
        .offset-1 { transform: translateY(-4px); }
        .offset-2 { transform: translateY(6px); }
        .rotate-slight { transform: rotate(-1deg); }
      `}} />

      {/* Navigation - Added a back button since it's a subpage */}
      <div className="fixed top-0 left-0 w-full z-50 p-6">
        <Link href="/#projects" className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-md px-4 py-2 rounded-full border border-slate-200 text-slate-700 hover:bg-white hover:text-blue-600 transition-colors shadow-sm font-medium text-sm">
          <span className="material-symbols-outlined text-sm">arrow_back</span>
          Back to Home
        </Link>
      </div>

      {/* Shader Background */}
      <div className="fixed inset-0 w-full h-full z-[-1] opacity-30 mix-blend-multiply pointer-events-none">
        <iframe className="w-full h-full border-none" srcDoc={shaderHtml} title="Background Shader" />
      </div>

      {/* Hero Section */}
      <section className="relative min-h-[95vh] flex items-center pt-32 pb-32 overflow-hidden blueprint-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-16 grid grid-cols-1 lg:grid-cols-12 gap-8 relative z-10 w-full items-center">
          <div className="lg:col-span-5 space-y-10 reveal pr-4 active">
            <div className="flex flex-wrap gap-3 mb-6">
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-300/30 shadow-sm">
                <span className="text-xs font-medium uppercase tracking-widest text-slate-600 text-[10px]">Android Business Application</span>
              </div>
              <div className="inline-flex items-center px-4 py-1.5 rounded-full bg-white border border-slate-300/30 shadow-sm">
                <span className="text-xs font-medium uppercase tracking-widest text-slate-600 text-[10px]">Automobile Workshop</span>
              </div>
            </div>
            <h1 className="text-5xl md:text-7xl font-extrabold text-slate-900 leading-[0.95] tracking-tighter mb-8">
              Garage Workforce Management System
            </h1>
            <p className="text-lg text-slate-600 max-w-lg leading-relaxed mb-12">
              A comprehensive native Android solution engineered to digitalize attendance, automate complex payroll calculations, and streamline operations for high-volume automotive service centers.
            </p>
            <div className="glass-panel rounded-2xl p-8 mt-12 grid grid-cols-2 md:grid-cols-3 gap-y-10 gap-x-6 border-slate-300/20">
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Industry</span>
                <span className="text-base text-slate-900 font-semibold">Automobile</span>
              </div>
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Duration</span>
                <span className="text-base text-slate-900 font-semibold">6 Months</span>
              </div>
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Team</span>
                <span className="text-base text-slate-900 font-semibold">2 Des, 4 Dev</span>
              </div>
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Architecture</span>
                <span className="text-base text-slate-900 font-semibold">Microservices</span>
              </div>
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Database</span>
                <span className="text-base text-slate-900 font-semibold">PostgreSQL</span>
              </div>
              <div>
                <span className="block text-xs font-medium uppercase tracking-widest text-slate-600 mb-2 opacity-70">Platform</span>
                <span className="text-base text-slate-900 font-semibold">Android Native</span>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 relative mt-16 lg:mt-0 reveal offset-2 active" style={{ transitionDelay: '150ms' }}>
            <div className="relative w-full aspect-[4/3] md:aspect-video flex justify-center items-center -ml-4 lg:ml-12">
              <img
                alt="Garage System Interface"
                className="w-full h-full object-cover rounded-2xl shadow-[0_32px_64px_rgba(15,23,42,0.1)] border border-white/40"
                src="/images/attendance .png"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Project Story & Challenge */}
      <section className="py-32 bg-white">
        <div className="max-w-[1000px] mx-auto px-6 md:px-16">
          <div className="space-y-20">
            <div className="reveal active">
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-8 tracking-tight">The Operational Bottleneck</h2>
              <div className="prose prose-lg prose-slate max-w-none text-slate-600 text-base leading-relaxed space-y-6">
                <p>
                  The client, managing a regional network of high-volume auto service centers, faced severe operational friction. Relying on paper ledgers and disjointed spreadsheets resulted in a critical failure point for workforce tracking.
                </p>
                <p>
                  This manual process generated a 15% error rate in attendance data, leading directly to payroll discrepancies, administrative overhead, and diminished employee morale. The engineering mandate was clear: deliver an offline-first, high-performance Android ecosystem capable of handling complex logic locally while syncing flawlessly when network connectivity returned.
                </p>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 pt-16 border-t border-slate-300/10 reveal active">
              <div className="glass-panel p-10 rounded-2xl rotate-slight bg-white border-slate-300/10 shadow-sm">
                <span className="text-xs font-medium uppercase tracking-widest text-red-600 mb-6 block">Legacy State</span>
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-5xl font-bold text-slate-900">15%</span>
                  <span className="text-slate-600 text-sm font-semibold">Manual Error Rate</span>
                </div>
                <p className="text-sm text-slate-600 mt-6 pt-6 border-t border-slate-300/10 leading-relaxed">
                  Paper ledgers resulting in daily payroll discrepancies and missing shift records.
                </p>
              </div>
              <div className="glass-panel p-10 rounded-2xl offset-1 bg-white border-slate-300/10 shadow-sm">
                <span className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-6 block">Current State</span>
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="text-5xl font-bold text-slate-900">0%</span>
                  <span className="text-slate-600 text-sm font-semibold">Automatic Processing</span>
                </div>
                <p className="text-sm text-slate-600 mt-6 pt-6 border-t border-slate-300/10 leading-relaxed">
                  Geo-fenced biometric validation with local offline caching ensures perfect attendance logs.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Workspace */}
      <section className="py-32 blueprint-bg relative border-y border-slate-300/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">
            <div className="lg:col-span-7 reveal active">
              <div className="relative p-3 bg-white rounded-3xl shadow-[0_24px_48px_rgba(15,23,42,0.04)] border border-slate-300/5">
                <img
                  alt="High-fidelity 4k render"
                  className="rounded-2xl w-full h-auto object-cover"
                  src="/images/attendance .png"
                />
              </div>
            </div>
            <div className="lg:col-span-5 space-y-12 reveal active" style={{ transitionDelay: '200ms' }}>
              <div>
                <span className="text-xs font-medium uppercase tracking-widest text-slate-900/60 mb-4 block">Methodology</span>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Engineering Rigor</h2>
              </div>
              <div className="space-y-10 pl-2 border-l border-slate-300/10">
                <div className="relative pl-10">
                  <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-900 ring-4 ring-white"></div>
                  <h4 className="font-bold text-slate-900 mb-3 text-lg">Discovery & Wireframing</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Mapping the complex shift logic and edge cases of mechanic workflows to ensure absolute UI clarity on the shop floor.
                  </p>
                </div>
                <div className="relative pl-10">
                  <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white"></div>
                  <h4 className="font-bold text-slate-900 mb-3 text-lg">Systems Architecture</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Designing resilient API gateways and local databases capable of batch-syncing robust payroll data during spotty network conditions.
                  </p>
                </div>
                <div className="relative pl-10">
                  <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white"></div>
                  <h4 className="font-bold text-slate-900 mb-3 text-lg">Development & Testing</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Native Android development prioritizing UI responsiveness, memory management, and aggressive battery efficiency.
                  </p>
                </div>
                <div className="relative pl-10">
                  <div className="absolute left-[-5px] top-1.5 w-2.5 h-2.5 rounded-full bg-slate-300 ring-4 ring-white"></div>
                  <h4 className="font-bold text-slate-900 mb-3 text-lg">Phased Deployment</h4>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    Controlled rollout across regional centers with parallel legacy tracking to guarantee zero data loss.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Engineering Decisions */}
      <section className="py-32 bg-white">
        <div className="max-w-[1000px] mx-auto px-6 md:px-16">
          <div className="mb-20 text-center reveal active">
            <span className="text-xs font-medium uppercase tracking-widest text-slate-600 mb-4 block">Architectural Choices</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Engineering Decisions</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
            <div className="reveal active offset-1">
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-900/40">wifi_off</span>
                Offline-First Architecture
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                Garage floors are notoriously hostile to cellular and Wi-Fi signals. Relying on constant connectivity would break the primary use case. We implemented a robust offline-first strategy using local SQLite databases on the Android devices.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm opacity-80">
                All attendance punches, inventory updates, and shift changes are stored locally with cryptographically secure timestamps. A background service monitors network state, triggering a reliable batched sync to the cloud the moment the device regains a stable connection, ensuring zero data loss even during day-long outages.
              </p>
            </div>
            <div className="reveal active offset-2" style={{ transitionDelay: '150ms' }}>
              <h3 className="text-xl font-bold text-slate-900 mb-4 flex items-center gap-3">
                <span className="material-symbols-outlined text-slate-900/40">fingerprint</span>
                Biometric Validation
              </h3>
              <p className="text-slate-600 leading-relaxed mb-6">
                To eliminate 'buddy punching' and ensure absolute payroll accuracy, we integrated native Android biometric authentication directly into the check-in flow.
              </p>
              <p className="text-slate-600 leading-relaxed text-sm opacity-80">
                By leveraging the Android Keystore system and hardware-backed biometric sensors, we guaranteed that only the verified employee could log their hours. This was combined with geo-fencing to ensure the device was physically on the shop floor, providing an irrefutable audit trail for accounting.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Technical Architecture Bento */}
      <section className="py-32 bg-slate-50 border-y border-slate-300/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <div className="mb-20 text-center reveal active">
            <span className="text-xs font-medium uppercase tracking-widest text-slate-600 mb-4 block">System Capabilities</span>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">Core Architecture</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:auto-rows-[360px]">
            <div className="md:col-span-2 bg-white rounded-[2.5rem] p-12 flex flex-col relative overflow-hidden group reveal shadow-sm border border-slate-300/5 active">
              <div className="mb-auto">
                <span className="material-symbols-outlined text-4xl text-slate-900/40 mb-8 block">how_to_reg</span>
                <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Live Attendance Engine</h3>
                <p className="text-slate-600 max-w-lg leading-relaxed text-lg">
                  Geo-fenced check-ins coupled with device-level biometric validation. Ensures absolute accuracy on the shop floor while preventing buddy-punching.
                </p>
              </div>
              <div className="mt-8 bg-slate-50 p-5 rounded-2xl max-w-sm flex items-center gap-5">
                <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center text-slate-900 shadow-sm">
                  <span className="material-symbols-outlined">fingerprint</span>
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-900">Biometric Auth Success</div>
                  <div className="text-xs text-slate-600 mt-1">Latency: &lt;120ms</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] p-10 flex flex-col relative overflow-hidden reveal shadow-sm border border-slate-300/5 offset-1 active" style={{ transitionDelay: '100ms' }}>
              <span className="material-symbols-outlined text-3xl text-slate-900/40 mb-8 block">account_balance_wallet</span>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Auto Payroll</h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Complex overtime rules, shift differentials, and tax brackets calculated instantly via our backend microservice.
              </p>
              <div className="mt-auto pt-8">
                <div className="h-2 w-full bg-slate-50 rounded-full overflow-hidden">
                  <div className="h-full bg-slate-900 w-[85%]"></div>
                </div>
                <div className="text-right text-[10px] text-xs font-medium uppercase tracking-widest mt-3 text-slate-600">COMPUTATION LOAD</div>
              </div>
            </div>
            <div className="bg-white rounded-[2.5rem] p-10 flex flex-col relative overflow-hidden reveal shadow-sm border border-slate-300/5 active" style={{ transitionDelay: '200ms' }}>
              <span className="material-symbols-outlined text-3xl text-slate-900/40 mb-8 block">cloud_off</span>
              <h3 className="text-2xl font-bold text-slate-900 mb-4 tracking-tight">Offline-First Mode</h3>
              <p className="text-base text-slate-600 leading-relaxed">
                Robust local SQLite caching ensures uninterrupted operation in deep garage signal dead-zones.
              </p>
              <div className="mt-auto pt-8 flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-pulse"></span>
                <span className="text-xs text-xs font-medium uppercase tracking-widest text-slate-600">SYNC PENDING</span>
              </div>
            </div>
            <div className="md:col-span-2 bg-white rounded-[2.5rem] p-12 flex flex-col relative overflow-hidden reveal shadow-sm border border-slate-300/5 offset-2 active" style={{ transitionDelay: '300ms' }}>
              <div className="absolute inset-0 blueprint-bg opacity-30 mix-blend-multiply pointer-events-none"></div>
              <div className="relative z-10 mb-auto">
                <span className="material-symbols-outlined text-4xl text-slate-900/40 mb-8 block">inventory_2</span>
                <h3 className="text-3xl font-bold text-slate-900 mb-4 tracking-tight">Inventory Analytics</h3>
                <p className="text-slate-600 max-w-lg leading-relaxed text-lg">
                  Real-time depletion tracking tied directly to completed service tickets, triggering automated restocking alerts to the procurement API.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Technology Stack */}
      <section className="py-32 bg-white border-b border-slate-300/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 tracking-tight text-center reveal active">Technology Stack</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 reveal active">
            <div className="offset-1">
              <div className="w-12 h-12 mb-6 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-300/10">
                <span className="material-symbols-outlined text-slate-900">code</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-3 text-xl tracking-tight">Kotlin</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Selected for type-safety, null-pointer prevention, and rapid feature iteration in native Android environments.</p>
            </div>
            <div className="rotate-slight" style={{ transitionDelay: '100ms' }}>
              <div className="w-12 h-12 mb-6 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-300/10">
                <span className="material-symbols-outlined text-slate-900">layers</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-3 text-xl tracking-tight">Jetpack Compose</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Utilized for building declarative, high-performance UI components that scale effortlessly across diverse tablet and mobile resolutions.</p>
            </div>
            <div className="offset-2" style={{ transitionDelay: '200ms' }}>
              <div className="w-12 h-12 mb-6 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-300/10">
                <span className="material-symbols-outlined text-slate-900">dns</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-3 text-xl tracking-tight">Node.js Microservices</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Handles asynchronous payroll processing and non-blocking I/O operations, ensuring high availability for thousands of simultaneous check-ins.</p>
            </div>
            <div style={{ transitionDelay: '300ms' }}>
              <div className="w-12 h-12 mb-6 rounded-xl bg-slate-50 flex items-center justify-center border border-slate-300/10">
                <span className="material-symbols-outlined text-slate-900">database</span>
              </div>
              <h4 className="font-bold text-slate-900 mb-3 text-xl tracking-tight">PostgreSQL</h4>
              <p className="text-sm text-slate-600 leading-relaxed">Chosen for its proven reliability and ACID-compliant relational data storage, securing critical financial and attendance records.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Project Gallery */}
      <section className="py-32 blueprint-bg">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 reveal active tracking-tight">Project Gallery</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 reveal active offset-1">
            <div className="rounded-[2.5rem] overflow-hidden border border-slate-300/10 shadow-[0_32px_64px_rgba(15,23,42,0.06)] bg-white p-4">
              <img alt="Gallery 1" className="w-full aspect-video object-cover rounded-3xl" src="/images/attendance .png" />
            </div>
            <div className="rounded-[2.5rem] overflow-hidden border border-slate-300/10 shadow-[0_32px_64px_rgba(15,23,42,0.06)] bg-white p-4">
              <img alt="Gallery 2" className="w-full aspect-video object-cover rounded-3xl" src="/images/garage-attendance.png" onError={(e) => (e.currentTarget.src = "/images/attendance .png")} />
            </div>
          </div>
        </div>
      </section>

      {/* Related Projects */}
      <section className="py-32 bg-white border-t border-slate-300/5">
        <div className="max-w-7xl mx-auto px-6 md:px-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-16 reveal active tracking-tight">Engineering Case Studies</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <Link className="group reveal block active offset-1" href="/#projects">
              <div className="overflow-hidden rounded-[2rem] mb-8 border border-slate-300/10 shadow-sm transition-shadow group-hover:shadow-lg">
                <img alt="Impulse Pathology Lab" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" src="/images/impulse-pathology.png" />
              </div>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-600 mb-3 block">Enterprise Web App</span>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:opacity-70 transition-opacity tracking-tight">Impulse Pathology Lab Analytics</h3>
            </Link>
            <Link className="group reveal block active offset-2" href="/#projects" style={{ transitionDelay: '150ms' }}>
              <div className="overflow-hidden rounded-[2rem] mb-8 border border-slate-300/10 shadow-sm transition-shadow group-hover:shadow-lg">
                <img alt="Smart Godown" className="w-full aspect-[4/3] object-cover transition-transform duration-700 group-hover:scale-105" src="/images/SmartGodown (2).png" />
              </div>
              <span className="text-xs font-medium uppercase tracking-widest text-slate-600 mb-3 block">Industrial IoT Dashboard</span>
              <h3 className="text-2xl font-bold text-slate-900 group-hover:opacity-70 transition-opacity tracking-tight">Smart Godown Logistics</h3>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
