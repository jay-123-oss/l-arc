"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import SplitType from "split-type";
import Lenis from "lenis";
import Splide from "@splidejs/splide";
import * as THREE from "three";
import type { Article, Course, EventItem, Story } from "@/lib/types";

interface FrequencyHomeProps {
  courses: Course[];
  upcomingEvent: EventItem | null;
  articles: Article[];
  stories: Story[];
  totalLessons: number;
}

const ROMAN = ["I", "II", "III", "IV", "V", "VI"];

const HERO_WORDS = ["LEARN", "BUILD", "PRACTICE", "GROW"];

const WHEEL_MARKERS = [
  { pos: "pos1", label: "Structured Courses" },
  { pos: "pos2", label: "Practical Sandbox" },
  { pos: "pos3", label: "Live Classes" },
  { pos: "pos4", label: "AI Doubt Solving" },
  { pos: "pos5", label: "Coding Contests" },
  { pos: "pos6", label: "Workshops" },
  { pos: "pos7", label: "Hackathons" },
  { pos: "pos8", label: "1-on-1 Mentorship" },
];

const PIPELINE_STEPS = [
  {
    side: "left",
    progress: "0.25",
    title: "Structured Foundations",
    copy: "Sequential modules build real mental models before moving to complex architectures.",
  },
  {
    side: "right",
    progress: "0.45",
    title: "In-Lesson Sandbox",
    copy: "Every concept opens in a runnable environment with zero setup or version friction.",
  },
  {
    side: "left",
    progress: "0.65",
    title: "Live & AI Guidance",
    copy: "Instant course-grounded AI answers paired with scheduled live instructor sessions.",
  },
  {
    side: "right",
    progress: "0.85",
    title: "Contests & Capstones",
    copy: "Timed challenges, hackathons, and projects that leave you with verifiable proof.",
  },
];

const CURRICULUM_PILLARS = [
  {
    title: "Structured curriculum and engineering methodology",
    desc: "Study the core principles of modern software and AI engineering, including system design, evaluation harnesses, and production reliability.",
  },
  {
    title: "Zero-setup practical sandbox inside every lesson",
    desc: "Run code, test hypotheses, and debug real failure modes directly in the browser and mobile app without spending evenings on environment setup.",
  },
  {
    title: "Grounded AI doubt solving + live instructor escalation",
    desc: "Ask questions inside the lesson with answers drawn from the course material—and escalate directly to the instructor when you need human depth.",
  },
  {
    title: "Contests, hackathons & peer community",
    desc: "Gain real experience through timed coding contests, team hackathons, capstone reviews, and searchable course discussions.",
  },
];

export function FrequencyHome({
  courses,
  upcomingEvent,
  articles,
  stories,
  totalLessons,
}: FrequencyHomeProps) {
  const [modalOpen, setModalOpen] = useState(false);
  const breathingRef = useRef<HTMLDivElement | null>(null);
  const wordStageRef = useRef<HTMLSpanElement | null>(null);
  const splideRef = useRef<HTMLDivElement | null>(null);

  // 1. Lenis Smooth Scroll
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    });

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  // 2. Three.js Breathing Wire Scene (#breathingScene)
  useEffect(() => {
    const root = breathingRef.current;
    if (!root) return;

    const scene = new THREE.Scene();
    const width = root.clientWidth || window.innerWidth;
    const height = root.clientHeight || window.innerHeight;
    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 1000);
    camera.position.z = 6;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(width, height);
    renderer.domElement.style.display = "block";
    renderer.domElement.style.width = "100%";
    renderer.domElement.style.height = "100%";
    renderer.domElement.style.pointerEvents = "none";
    root.appendChild(renderer.domElement);

    const group = new THREE.Group();
    scene.add(group);

    const wires: THREE.Line[] = [];
    const WIRE_COUNT = 8;
    const ROTATION = Math.PI / 2;
    const OVERFILL = 1.52;
    const SEGMENTS = 140;

    const gradientMat = new THREE.ShaderMaterial({
      uniforms: {
        color: { value: new THREE.Color(0x9a9488) },
        opacity: { value: 1.0 },
      },
      transparent: true,
      vertexShader: `
        varying float vY;
        void main() {
          vY = position.y;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        uniform vec3 color;
        uniform float opacity;
        varying float vY;
        void main() {
          float a = clamp((vY + 2.5) / 5.0, 0.0, 1.0);
          float fade = smoothstep(0.0, 0.12, a) * smoothstep(1.0, 0.82, a);
          gl_FragColor = vec4(color, fade * opacity);
        }
      `,
    });

    function getViewportRadius() {
      const visibleH =
        2 * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5)) * camera.position.z;
      return visibleH * 0.5 * OVERFILL;
    }

    const baseRInit = getViewportRadius();
    for (let i = 0; i < WIRE_COUNT; i++) {
      const positions = new Float32Array(SEGMENTS * 3);
      const geom = new THREE.BufferGeometry();
      geom.setAttribute("position", new THREE.BufferAttribute(positions, 3));

      const mat = gradientMat.clone();
      const indexOnSide = i % 4;
      const sideOffset = i < 4 ? -1 : 1;
      mat.uniforms.opacity.value =
        (i < 4 && indexOnSide < 2) || (i >= 4 && indexOnSide >= 2) ? 0.28 : 0.75;

      const line = new THREE.Line(geom, mat);
      line.userData = {
        smooth: new Float32Array(SEGMENTS * 3),
        sideOffset,
        indexOnSide,
        baseR: baseRInit + indexOnSide * (baseRInit * 0.015) * sideOffset,
      };
      group.add(line);
      wires.push(line);
    }

    let frameId = 0;
    function animate(t: number) {
      const sec = t * 0.001;
      const intensity = 1.4;

      wires.forEach((line, i) => {
        const pts = line.geometry.attributes.position.array as Float32Array;
        const smooth = line.userData.smooth as Float32Array;
        const baseR = line.userData.baseR as number;

        for (let j = 0; j < SEGMENTS; j++) {
          const a = (Math.PI * 2 * j) / SEGMENTS + ROTATION;
          const breath = Math.sin(sec * 0.8 + j * 0.22 + i) * (baseR * 0.012 * intensity);
          const weave = Math.sin(sec * 0.4 + i * 0.6) * baseR * 0.006;
          const r = baseR + breath + weave;

          const x = Math.cos(a) * r;
          const y = Math.sin(a) * r;
          const idx = j * 3;

          smooth[idx] += (x - smooth[idx]) * 0.08;
          smooth[idx + 1] += (y - smooth[idx + 1]) * 0.08;
          smooth[idx + 2] += (Math.sin(sec * 0.6 + j * 0.2) * 0.003 - smooth[idx + 2]) * 0.08;

          pts[idx] = smooth[idx];
          pts[idx + 1] = smooth[idx + 1];
          pts[idx + 2] = smooth[idx + 2];
        }
        line.geometry.attributes.position.needsUpdate = true;
      });

      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    }
    frameId = requestAnimationFrame(animate);

    const onResize = () => {
      if (!root) return;
      const w = root.clientWidth || window.innerWidth;
      const h = root.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      const bR = getViewportRadius();
      wires.forEach((line) => {
        const { sideOffset, indexOnSide } = line.userData;
        line.userData.baseR = bR + indexOnSide * (bR * 0.015) * sideOffset;
      });
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      if (root.contains(renderer.domElement)) {
        root.removeChild(renderer.domElement);
      }
      group.clear();
      renderer.dispose();
    };
  }, []);

  // 3. Hero Word Stage cycling animation
  useEffect(() => {
    const stage = wordStageRef.current;
    if (!stage) return;

    const lockWidth = () => {
      const probe = document.createElement("span");
      probe.textContent = HERO_WORDS.reduce((a, b) => (b.length > a.length ? b : a), "");
      const cs = getComputedStyle(stage);
      Object.assign(probe.style, {
        position: "absolute",
        visibility: "hidden",
        pointerEvents: "none",
        whiteSpace: "nowrap",
        font: cs.font,
        fontSize: cs.fontSize,
        fontWeight: cs.fontWeight,
        letterSpacing: cs.letterSpacing,
        textTransform: cs.textTransform,
      });
      document.body.appendChild(probe);
      stage.style.width = `${probe.offsetWidth}px`;
      document.body.removeChild(probe);
    };

    lockWidth();
    const ro = new ResizeObserver(() => {
      stage.style.width = "";
      lockWidth();
    });
    ro.observe(stage);

    let index = 0;
    const inner = document.createElement("span");
    inner.className = "hero-word";
    inner.textContent = HERO_WORDS[index];
    stage.textContent = "";
    stage.appendChild(inner);

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      gsap.set(inner, { yPercent: 0, opacity: 1, filter: "blur(0px)" });
      return () => ro.disconnect();
    }

    gsap.set(inner, { yPercent: 100, opacity: 0, filter: "blur(3px)" });
    const tl = gsap.timeline({ repeat: -1 });
    tl.to(inner, {
      yPercent: 0,
      opacity: 1,
      filter: "blur(0px)",
      duration: 0.65,
      ease: "power3.out",
    })
      .to(inner, { duration: 2 })
      .to(inner, {
        yPercent: -100,
        opacity: 0,
        filter: "blur(3px)",
        duration: 0.55,
        ease: "power3.in",
      })
      .add(() => {
        index = (index + 1) % HERO_WORDS.length;
        inner.textContent = HERO_WORDS[index];
        gsap.set(inner, { yPercent: 100, opacity: 0, filter: "blur(8px)" });
      });

    return () => {
      tl.kill();
      ro.disconnect();
    };
  }, []);

  // 4. GSAP ScrollTrigger + SplitType 3D Reveal + Circle Wheel (.hero_sec)
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      new SplitType("[text-split]", { types: "lines", tagName: "div" });
      gsap.set("[text-split]", { opacity: 1 });
      gsap.set(".middle_graphic", { autoAlpha: 0 });
      gsap.set(".wheel_marker", { autoAlpha: 0 });

      const master = gsap.timeline({
        scrollTrigger: {
          trigger: ".hero_sec",
          start: "top top",
          end: "+=3500",
          scrub: true,
          pin: ".hero_sec",
        },
      });

      const add3DEffect = (selector: string) => {
        master
          .fromTo(
            `${selector} .line`,
            { opacity: 0, yPercent: 50, z: -200, rotateX: 10, filter: "blur(12px)" },
            {
              opacity: 1,
              yPercent: 0,
              z: 0,
              rotateX: 0,
              filter: "blur(0px)",
              duration: 2,
              stagger: 0.08,
              ease: "power3.out",
            },
            "<"
          )
          .to(
            `${selector} .line`,
            {
              opacity: 0,
              yPercent: -50,
              z: -300,
              rotateX: -12,
              filter: "blur(8px)",
              duration: 2,
              stagger: 0.08,
              ease: "power3.in",
            },
            ">0.5"
          );
      };

      master.to(".center_txt._1", { opacity: 1, y: 0, duration: 0.4, ease: "none" });
      add3DEffect(".center_txt._1");
      master.to(".center_txt._1", { opacity: 0, y: -20, duration: 0.4, ease: "none" });

      master.to(".center_txt._2", { opacity: 1, y: 0, duration: 0.4, ease: "none" });
      add3DEffect(".center_txt._2");

      master
        .to(".middle_graphic", { autoAlpha: 1, duration: 0.6, ease: "power1.out" })
        .fromTo(
          ".wheel_title",
          { autoAlpha: 0, scale: 0.9 },
          { autoAlpha: 1, scale: 1, duration: 0.6, ease: "power2.out" },
          "<"
        );

      const markers = gsap.utils.toArray<HTMLElement>(".wheel_marker");
      for (let i = 0; i < markers.length; i += 2) {
        const pair = markers.slice(i, i + 2);
        master.fromTo(
          pair,
          { autoAlpha: 0, scale: 0.85 },
          {
            autoAlpha: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.12,
            ease: "power2.out",
          },
          i === 0 ? "+=0.2" : ">0.35"
        );
      }
    });

    return () => ctx.revert();
  }, []);

  // 5. Splide Carousel (.slider1) + hover video playback
  useEffect(() => {
    const el = splideRef.current;
    if (!el) return;

    const splide = new Splide(el, {
      perPage: 3.85,
      perMove: 1,
      focus: 0,
      type: "slide",
      gap: "0px",
      arrows: false,
      pagination: false,
      speed: 600,
      dragAngleThreshold: 60,
      autoWidth: false,
      rewind: false,
      waitForTransition: false,
      updateOnMove: true,
      trimSpace: false,
      breakpoints: {
        991: { perPage: 2, gap: "16px" },
        767: { perPage: 1, gap: "12px" },
        479: { perPage: 1, gap: "10px" },
      },
    }).mount();

    const boxes = el.querySelectorAll(".carousel_video_box");
    const cleanups: Array<() => void> = [];
    boxes.forEach((box) => {
      const video = box.querySelector("video");
      if (!video) return;
      video.pause();
      video.currentTime = 0;
      const play = () => video.play().catch(() => {});
      const stop = () => {
        video.pause();
        video.currentTime = 0;
      };
      box.addEventListener("pointerenter", play);
      box.addEventListener("pointerleave", stop);
      box.addEventListener("focusin", play);
      box.addEventListener("focusout", stop);
      cleanups.push(() => {
        box.removeEventListener("pointerenter", play);
        box.removeEventListener("pointerleave", stop);
        box.removeEventListener("focusin", play);
        box.removeEventListener("focusout", stop);
      });
    });

    return () => {
      cleanups.forEach((fn) => fn());
      splide.destroy();
    };
  }, [courses]);

  // 6. Creative Pipeline Scroll-drawn SVG Timeline (Desktop & Mobile)
  useEffect(() => {
    const desktopQuery = window.matchMedia("(min-width: 769px)");
    const section = document.querySelector(".creative_pipeline");
    if (!section) return;

    if (desktopQuery.matches) {
      const wrapper = section.querySelector(".timeline_svg.only_desktop");
      const svg = wrapper?.querySelector("svg");
      const path = svg?.querySelector("path");
      const maskRect = svg?.querySelector(".timeline-mask-rect");
      const nodeList = wrapper?.querySelectorAll<HTMLElement>(".timeline-item") || [];
      if (!wrapper || !svg || !path || !maskRect || !nodeList.length) return;

      const items = [...nodeList].map((el) => ({
        el,
        raw: Math.min(Math.max(parseFloat(el.dataset.progress || "0"), 0), 1),
      }));
      const ordered = [...items].sort((a, b) => a.raw - b.raw);
      const vb = svg.viewBox.baseVal;
      const pathLength = path.getTotalLength();

      const positionItems = () => {
        const wrapperRect = wrapper.getBoundingClientRect();
        const svgRect = svg.getBoundingClientRect();
        const offsetX = svgRect.left - wrapperRect.left;
        const offsetY = svgRect.top - wrapperRect.top;

        items.forEach(({ el, raw }) => {
          const fromTop = 1 - raw;
          const point = path.getPointAtLength(pathLength * fromTop);
          const xPx = ((point.x - vb.x) / vb.width) * svgRect.width + offsetX;
          const yPx = ((point.y - vb.y) / vb.height) * svgRect.height + offsetY;
          el.style.left = `${xPx}px`;
          el.style.top = `${yPx}px`;
        });
      };

      const handleScroll = () => {
        const rect = section.getBoundingClientRect();
        const viewH = window.innerHeight || document.documentElement.clientHeight;
        const triggerLine = viewH * 0.85;
        const progress = Math.min(
          Math.max((triggerLine - rect.top) / (rect.height + viewH * 0.2), 0),
          1
        );
        maskRect.setAttribute("height", String(vb.height * progress));

        ordered.forEach(({ el, raw }, idx) => {
          if (progress >= raw - 0.015) {
            if (!el.classList.contains("is-visible")) {
              el.style.transitionDelay = `${idx * 0.08}s`;
              el.classList.add("is-visible");
            }
          } else if (el.classList.contains("is-visible")) {
            el.style.transitionDelay = "0s";
            el.classList.remove("is-visible");
          }
        });
      };

      positionItems();
      handleScroll();
      const onResize = () => requestAnimationFrame(positionItems);
      window.addEventListener("resize", onResize);
      window.addEventListener("scroll", handleScroll, { passive: true });
      return () => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("scroll", handleScroll);
      };
    } else {
      const stage = section.querySelector<HTMLElement>(".timeline_mobile_stage");
      const svg = stage?.querySelector<SVGSVGElement>(".timeline-path-mobile");
      const maskRect = svg?.querySelector(".timeline-mobile-mask");
      const items = stage ? [...stage.querySelectorAll<HTMLElement>(".timeline-item.mobile")] : [];
      if (!stage || !svg || !maskRect || !items.length) return;

      const vb = svg.viewBox.baseVal;
      const update = () => {
        const start = window.scrollY + stage.getBoundingClientRect().top;
        const end = start + (stage.offsetHeight || 1) - window.innerHeight;
        const scrollTop = window.scrollY + window.innerHeight * 0.2;
        const progress = Math.min(Math.max((scrollTop - start) / Math.max(end - start, 1), 0), 1);
        maskRect.setAttribute("width", String(vb.width * progress));
        maskRect.setAttribute("x", "0");

        const traveledVH = Math.max((window.scrollY - start) / window.innerHeight, 0);
        const idx = Math.min(items.length - 1, Math.floor(traveledVH / 0.65));
        items.forEach((item, i) => item.classList.toggle("is-active", i === idx));
      };

      update();
      window.addEventListener("scroll", update, { passive: true });
      window.addEventListener("resize", update);
      return () => {
        window.removeEventListener("scroll", update);
        window.removeEventListener("resize", update);
      };
    }
  }, []);

  const reflections = stories.length
    ? stories.map((s) => ({ quote: `“${s.outcome}”`, author: `${s.name} · ${s.role}` }))
    : [
        {
          quote:
            "“The sandbox inside every module changed how I study. Instead of watching passively, I tested every concept immediately.”",
          author: "Aarav Mehta · Backend Engineer",
        },
        {
          quote:
            "“AI doubt solving answered my edge-case questions at midnight, and the live instructor review locked in the architecture.”",
          author: "Neha Kulkarni · ML Practitioner",
        },
        {
          quote:
            "“The weekend hackathons gave me two production projects I could walk through in interviews with real confidence.”",
          author: "Vikram Sethi · Full-Stack Developer",
        },
      ];

  return (
    <>
      {/* ═══════════════ HERO + PINNED WHEEL (.hero_scroll) ═══════════════ */}
      <div className="hero_scroll">
        <div className="svg_active">
          <div className="svg_embed w-embed w-script">
            <div ref={breathingRef} id="breathingScene" />
          </div>
        </div>

        <section className="hero">
          <div className="wrapper_hero">
            <div className="middle_hero">
              <div className="tagline white">
                A moment to{" "}
                <span ref={wordStageRef} className="hero-word-stage" data-hero-word="LEARN">
                  LEARN
                </span>
              </div>
              <div className="h1_ch">
                <h1 className="h1 white">
                  LEARNING BEGINS
                  <br />
                  WITH PRACTICE
                </h1>
              </div>
              <div className="buttons_hero">
                <Link href="/courses" className="button filled w-inline-block">
                  <div>Explore Courses</div>
                </Link>
                <Link href="/platform" className="button outline w-inline-block">
                  <div>Discover Platform</div>
                </Link>
              </div>
            </div>
          </div>

          <div className="background_video">
            <div className="overlay" />
            <video
              className="video"
              autoPlay
              loop
              muted
              playsInline
              poster="/media/hero-bg.jpg"
            >
              <source src="/media/hero-bg.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        <section className="hero_sec">
          <div className="wrapper_fs">
            <div className="middle_headline">
              <div className="center_txt _1">
                <h2 className="h2_spec" text-split="">
                  The art and science
                  <br />
                  of mastery
                </h2>
              </div>
            </div>

            <div className="md_ch">
              <div className="center_txt _2">
                <div className="middle_md_txt" text-split="">
                  Our craft is our discipline, our curiosity, our momentum. With each lesson and
                  sandbox exercise, we turn theory into lasting capability.
                </div>
              </div>
            </div>

            <div className="middle_graphic">
              <div className="circle_b">
                <div className="wheel_title">L-ARC</div>
                <div className="wheel_markers">
                  {WHEEL_MARKERS.map((m) => (
                    <div key={m.pos} className={`wheel_marker ${m.pos}`}>
                      <div className="circle_above" />
                      <div className="marker_label">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ═══════════════ BIEGE SECTION (IMPACT + APP + COURSES CAROUSEL) ═══════════════ */}
      <section className="biege">
        <div className="ptsd_app">
          {/* Modal */}
          <div className={`modal_ptsd ${modalOpen ? "is-open" : ""}`}>
            <div className="modal_box_inside">
              <div className="modal_content">
                <div className="wrapper_modal">
                  <div className="ptsd_title">L-ARC Ecosystem Outcomes</div>
                  <div className="base_txt">
                    Across {courses.length} structured courses and {totalLessons} hands-on lessons,
                    learners move directly from concept to runnable sandbox execution.
                  </div>
                  <div className="base_txt">
                    Every module pairs guided instruction with instant AI doubt solving and human
                    instructor escalation.
                  </div>
                  <div className="quote_txt">
                    “The gap between watching a tutorial and shipping a system disappears when the
                    sandbox is built into the lesson.”
                  </div>
                  <div>
                    <div className="base_txt">Dr. Ananya Rao</div>
                    <div className="base_txt proff_txt">Lead Applied AI Instructor</div>
                  </div>
                </div>
              </div>
              <div
                className="close_circle"
                role="button"
                tabIndex={0}
                aria-label="Close modal"
                onClick={() => setModalOpen(false)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setModalOpen(false);
                }}
                style={{ cursor: "pointer" }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="1.5" className="image">
                  <line x1="6" y1="6" x2="18" y2="18" />
                  <line x1="18" y1="6" x2="6" y2="18" />
                </svg>
              </div>
            </div>
          </div>

          <div className="wrapper_base">
            <div className="ptsd_sides">
              <div className="left_side ptsd_video">
                <div className="modal_card">
                  <div className="white_box">
                    <div className="title_box">
                      <div className="icon_clinical">
                        <svg viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="1.5" className="image">
                          <circle cx="12" cy="12" r="9" strokeDasharray="48 8" />
                          <circle cx="12" cy="12" r="4" />
                        </svg>
                      </div>
                      <div className="modal_title">Ecosystem Proof</div>
                    </div>
                    <div className="wrapper_box">
                      <div className="b_title">
                        {courses.length} Courses · {totalLessons} Lessons
                      </div>
                      <div className="b_txt special_mobile">
                        Every module closes inside a runnable sandbox with grounded AI and
                        instructor support.
                      </div>
                      <button
                        type="button"
                        className="b_link w-inline-block"
                        onClick={() => setModalOpen(true)}
                        style={{ background: "none", border: "none", padding: 0, cursor: "pointer" }}
                      >
                        <div>Read more</div>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="video_box">
                  <video
                    className="video"
                    autoPlay
                    loop
                    muted
                    playsInline
                    poster="/media/impact-studio.jpg"
                  >
                    <source src="/media/impact-studio.mp4" type="video/mp4" />
                  </video>
                </div>
              </div>

              <div className="right_side">
                <div className="wrapper_side">
                  <div className="tag_box">Practical Mastery</div>
                  <div className="box_side">
                    <h3 className="h3">Learning engineered for real-world capability</h3>
                    <div className="d_ch">
                      <div className="base_txt">
                        L-ARC unites structured courses, live instruction, and an interactive
                        sandbox into one cohesive ecosystem.
                      </div>
                    </div>
                  </div>
                  <div className="list_ptsd">
                    <div className="li">
                      <div className="dot_list" />
                      <div className="li_txt">Zero-setup runnable sandbox inside every lesson</div>
                    </div>
                    <div className="li">
                      <div className="dot_list" />
                      <div className="li_txt">
                        AI doubt solving grounded in verified course material
                      </div>
                    </div>
                    <div className="li">
                      <div className="dot_list" />
                      <div className="li_txt">
                        Timed contests, workshops &amp; team hackathons
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile App Showcase */}
            <div className="application">
              <div className="app">
                <div className="middle_application">
                  <div className="tag_general">Mobile App</div>
                  <h2 className="h2">
                    Your learning
                    <br />
                    practice, anywhere
                  </h2>
                  <div className="ch_base">
                    <div className="base_txt">
                      A dedicated mobile learning environment designed to keep your courses, sandbox
                      exercises, and live sessions in one calm rhythm.
                    </div>
                  </div>
                  <div className="wrap_biege">
                    <Link href="/mobile-app" className="button black w-inline-block">
                      <div>Explore App</div>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="app_section desktop_only">
                <div className="grid_cards right_p">
                  <div className="app_card">
                    <div className="app_icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.5" width="22" height="22">
                        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
                      </svg>
                    </div>
                    <div className="app_title">Guided modules</div>
                    <div className="base_txt">
                      Structured lessons with clear prerequisites, outcomes, and pacing.
                    </div>
                  </div>
                  <div className="app_card">
                    <div className="app_icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.5" width="22" height="22">
                        <polyline points="16 18 22 12 16 6" />
                        <polyline points="8 6 2 12 8 18" />
                      </svg>
                    </div>
                    <div className="app_title">Practical sandbox</div>
                    <div className="base_txt">
                      Run code and verify solutions directly inside each lesson.
                    </div>
                  </div>
                </div>

                <div className="mobile_app">
                  <div
                    style={{
                      width: "100%",
                      maxWidth: "290px",
                      margin: "0 auto",
                      aspectRatio: "9/18.8",
                      borderRadius: "38px",
                      background: "#141412",
                      padding: "10px",
                      boxShadow: "0 28px 70px rgba(0,0,0,0.22)",
                      display: "flex",
                      flexDirection: "column",
                    }}
                  >
                    <div
                      style={{
                        flex: 1,
                        borderRadius: "29px",
                        background:
                          "radial-gradient(circle at 70% 30%, #2f4236 0%, #161c18 55%, #0e110f 100%)",
                        padding: "18px 20px 22px",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "space-between",
                        color: "#f2efe9",
                        position: "relative",
                        overflow: "hidden",
                      }}
                    >
                      {/* Dynamic island notch */}
                      <div
                        style={{
                          width: "76px",
                          height: "20px",
                          borderRadius: "999px",
                          background: "#080908",
                          margin: "0 auto",
                        }}
                      />

                      <div style={{ marginTop: "14px" }}>
                        <div style={{ display: "flex", justifyContent: "center", marginBottom: "14px" }}>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.2">
                            <circle cx="12" cy="12" r="9" opacity="0.5" />
                            <path d="M6 15C8.5 9 15.5 9 18 15" />
                          </svg>
                        </div>
                        <div
                          style={{
                            fontFamily: "Aime, Georgia, serif",
                            fontSize: "21px",
                            lineHeight: 1.15,
                            fontWeight: 300,
                            letterSpacing: "-0.02em",
                          }}
                        >
                          Master engineering, AI, and systems through guided practice
                        </div>
                        <p
                          style={{
                            marginTop: "10px",
                            fontSize: "11px",
                            lineHeight: 1.45,
                            color: "rgba(242, 239, 233, 0.72)",
                            fontFamily: "Neue Montreal, sans-serif",
                          }}
                        >
                          A practical mobile companion built to run sandbox exercises, review lessons, and track your growth anywhere.
                        </p>
                      </div>

                      <div
                        style={{
                          display: "flex",
                          flexDirection: "column",
                          gap: "9px",
                          fontSize: "10.5px",
                          lineHeight: 1.35,
                          color: "rgba(242, 239, 233, 0.84)",
                          fontFamily: "Neue Montreal, sans-serif",
                        }}
                      >
                        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                          <span style={{ opacity: 0.6 }}>•</span>
                          <span>Zero-setup runnable sandbox inside every lesson</span>
                        </div>
                        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                          <span style={{ opacity: 0.6 }}>•</span>
                          <span>Track progress across 6 structured engineering tracks</span>
                        </div>
                        <div style={{ display: "flex", gap: "8px", alignItems: "flex-start" }}>
                          <span style={{ opacity: 0.6 }}>•</span>
                          <span>Instant AI doubt solving + live instructor sessions</span>
                        </div>
                      </div>

                      <div
                        style={{
                          background: "rgba(20, 20, 18, 0.85)",
                          border: "1px solid rgba(242, 239, 233, 0.25)",
                          color: "#f2efe9",
                          borderRadius: "999px",
                          padding: "10px 14px",
                          textAlign: "center",
                          fontSize: "12px",
                          fontFamily: "Neue Montreal, sans-serif",
                        }}
                      >
                        Start Now
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid_cards left_p">
                  <div className="app_card">
                    <div className="app_icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.5" width="22" height="22">
                        <path d="M3 3v18h18" />
                        <path d="m19 9-5 5-4-4-3 3" />
                      </svg>
                    </div>
                    <div className="app_title">Progress tracking</div>
                    <div className="base_txt">
                      Monitor module completion, contest rankings, and skill milestones.
                    </div>
                  </div>
                  <div className="app_card">
                    <div className="app_icon">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#f2efe9" strokeWidth="1.5" width="22" height="22">
                        <path d="M12 3l1.8 4.2L18 9l-4.2 1.8L12 15l-1.8-4.2L6 9l4.2-1.8L12 3z" />
                      </svg>
                    </div>
                    <div className="app_title">AI doubt solving</div>
                    <div className="base_txt">
                      Contextual answers grounded in the lesson, with human escalation.
                    </div>
                  </div>
                </div>
              </div>

              <div className="app_section mobile_only">
                <div className="grid_cards left_p">
                  <div className="app_card">
                    <div className="app_title">Guided modules</div>
                    <div className="base_txt">
                      Structured lessons with clear prerequisites, outcomes, and pacing.
                    </div>
                  </div>
                  <div className="app_card">
                    <div className="app_title">Practical sandbox</div>
                    <div className="base_txt">
                      Run code and verify solutions directly inside each lesson.
                    </div>
                  </div>
                  <div className="app_card">
                    <div className="app_title">Progress tracking</div>
                    <div className="base_txt">
                      Monitor module completion, contest rankings, and skill milestones.
                    </div>
                  </div>
                  <div className="app_card">
                    <div className="app_title">AI doubt solving</div>
                    <div className="base_txt">
                      Contextual answers grounded in the lesson, with human escalation.
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Courses Carousel (.carousel_app) */}
          <div className="carousel_app">
            <div className="app_carousel">
              <div className="middle_application">
                <h2 className="h2">
                  Courses for every
                  <br />
                  stage of growth
                </h2>
                <div className="ch_base">
                  <div className="base_txt">
                    Choose a track crafted to build deep technical judgment, practical fluency, and
                    real-world systems capability.
                  </div>
                </div>
              </div>
            </div>

            <div className="container">
              <div ref={splideRef} className="splide slider1">
                <div className="splide__track">
                  <div className="splide__list">
                    {courses.slice(0, 6).map((course, idx) => (
                      <div key={course.id} className="splide__slide">
                        <Link
                          href={`/courses/${course.slug}`}
                          className="app_link_carousel w-inline-block"
                        >
                          <div className="box_carousel">
                            <div className="carousel_video_box">
                              <div className="above_number">
                                <div className="number_carousel">
                                  <div>{ROMAN[idx] || idx + 1}</div>
                                </div>
                              </div>
                              <video
                                className="video"
                                loop
                                muted
                                playsInline
                                poster={`/media/course-${(idx % 6) + 1}.jpg`}
                              >
                                <source
                                  src={`/media/course-${(idx % 6) + 1}.mp4`}
                                  type="video/mp4"
                                />
                              </video>
                            </div>
                          </div>
                          <div className="carousel_txt">
                            <div className="carousel_title">{course.title}</div>
                            <div className="desc_carousel">
                              <div>{course.summary}</div>
                            </div>
                          </div>
                        </Link>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex_last">
            <div className="icon_circle">
              <svg viewBox="0 0 64 64" fill="none" stroke="#242424" strokeWidth="1.2" className="image">
                <path d="M32 32c0-4 4-7 8-7 6 0 10 5 10 11 0 9-8 16-17 16-12 0-21-10-21-22C12 15 23 6 36 6c15 0 24 12 24 26" />
              </svg>
            </div>
            <div className="text_additional">
              <div className="ch_m">
                <div className="m_txt">
                  Every lesson guides you back into craft. Through structure, practice, and
                  mentorship, L-ARC turns curiosity into lasting mastery.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ CREATIVE PIPELINE (.creative_pipeline) ═══════════════ */}
      <section className="creative_pipeline">
        <div className="wrapper_pipeline">
          <div className="pipeline_side">
            <h2 className="h2 white">How L-ARC transforms how you learn</h2>
            <div className="ch_pipeline">
              <div className="base_txt white">
                Your practice directly shapes your retention, confidence, and engineering judgment.
              </div>
            </div>
          </div>

          <div className="timeline_svg only_desktop">
            <div className="svg_line only_desktop w-embed">
              <svg
                aria-hidden="true"
                className="timeline-path"
                fill="none"
                height="1376"
                viewBox="0 0 375 1376"
                width="375"
                xmlns="http://www.w3.org/2000/svg"
              >
                <defs>
                  <linearGradient
                    gradientUnits="userSpaceOnUse"
                    id="paint0_linear_87_153"
                    x1="187.237"
                    x2="187.237"
                    y1="1.18164"
                    y2="1375.68"
                  >
                    <stop stopColor="white" stopOpacity="0" />
                    <stop offset="0.5" stopColor="white" />
                    <stop offset="1" stopColor="white" stopOpacity="0" />
                  </linearGradient>
                  <mask id="timeline-mask" maskUnits="userSpaceOnUse">
                    <rect className="timeline-mask-rect" fill="white" height="0" width="375" x="0" y="0" />
                  </mask>
                </defs>
                <path
                  d="M258.803 1375.68C258.803 1375.68 184.931 1017.16 243.803 800.182C275.981 681.588 384.817 635.475 372.803 513.182C355.046 332.418 -21.6799 412.791 1.80342 232.682C18.73 102.86 243.803 0.681641 243.803 0.681641"
                  mask="url(#timeline-mask)"
                  stroke="url(#paint0_linear_87_153)"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="timeline-items only_desktop">
              {PIPELINE_STEPS.map((step) => (
                <div
                  key={step.title}
                  className="timeline-item"
                  data-side={step.side}
                  data-progress={step.progress}
                >
                  <div className="timeline-dot" />
                  <div className="timeline-panel">
                    <div className="timeline-title">{step.title}</div>
                    <div className="timeline-copy">{step.copy}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="timeline_mobile_stage">
          <div className="timeline_svg only_mobile">
            <div className="timeline_track">
              <div className="svg_line only_mobile w-embed">
                <svg
                  className="timeline-path-mobile"
                  fill="none"
                  height="280"
                  viewBox="0 0 1026 280"
                  width="1026"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <defs>
                    <linearGradient
                      gradientUnits="userSpaceOnUse"
                      id="paint0_linear_230_545"
                      x1="1.05461"
                      x2="1025.68"
                      y1="139.75"
                      y2="139.75"
                    >
                      <stop stopColor="white" stopOpacity="0" />
                      <stop offset="0.5" stopColor="white" />
                      <stop offset="1" stopColor="white" stopOpacity="0" />
                    </linearGradient>
                    <mask id="timeline-mobile-mask">
                      <rect
                        className="timeline-mobile-mask"
                        fill="white"
                        height="280"
                        width="0"
                        x="1026"
                        y="0"
                      />
                    </mask>
                  </defs>
                  <path
                    d="M1025.68 86.4078C1025.68 86.4078 758.42 141.469 596.673 97.5881C508.266 73.6041 473.891 -7.51762 382.727 1.43693C247.976 14.6728 307.891 295.468 173.627 277.965C76.8511 265.348 0.681885 97.5881 0.681885 97.5881"
                    mask="url(#timeline-mobile-mask)"
                    stroke="url(#paint0_linear_230_545)"
                    strokeWidth="1.5"
                  />
                </svg>
              </div>
            </div>
            <div className="timeline-items only_mobile mobile">
              {PIPELINE_STEPS.map((step) => (
                <div key={step.title} className="timeline-item mobile">
                  <div className="timeline-dot mobile" />
                  <div className="timeline-panel mobile">
                    <div className="timeline-title">{step.title}</div>
                    <div className="timeline-copy">{step.copy}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="background_image creative_image">
          <div className="blur_overlay" />
          <img src="/media/pipeline-bg.avif" alt="" className="image" />
        </div>
      </section>

      {/* ═══════════════ GENERAL SECTION (EVENTS & INSTRUCTORS) ═══════════════ */}
      <section className="general_section">
        <div className="wrapper_base">
          <div className="ptsd_sides">
            <div className="right_side biege">
              <div className="wrapper_side">
                <div className="tag_box white">Live &amp; Collaborative</div>
                <div className="box_side">
                  <h3 className="h3">Weekly workshops &amp; coding contests</h3>
                  <div className="d_ch">
                    <div className="base_txt">
                      Live, guided technical sessions to sharpen problem-solving, ship real
                      prototypes, and collaborate with peers and mentors.
                    </div>
                  </div>
                  <div className="button_wrap">
                    <Link href="/events" className="button black w-inline-block">
                      <div>Explore events</div>
                    </Link>
                  </div>
                </div>
                <div className="list_ptsd">
                  <div className="li">
                    <div className="dot_list" />
                    <div className="li_txt">Timed coding contests with full editorials</div>
                  </div>
                  <div className="li">
                    <div className="dot_list" />
                    <div className="li_txt">Focused single-topic engineering workshops</div>
                  </div>
                  <div className="li">
                    <div className="dot_list" />
                    <div className="li_txt">Team hackathons &amp; capstone demos</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="left_side">
              <div className="modal_card studio_bottom">
                <div className="white_box">
                  <div className="title_box">
                    <div className="icon_clinical">
                      <svg viewBox="0 0 24 24" fill="none" stroke="#242424" strokeWidth="1.5" className="image">
                        <path d="M12 21s-6-5.3-6-10a6 6 0 1 1 12 0c0 4.7-6 10-6 10z" />
                        <circle cx="12" cy="11" r="2" />
                      </svg>
                    </div>
                    <div className="modal_title">Upcoming Event</div>
                  </div>
                  <div className="wrapper_box">
                    <div className="b_title">
                      {upcomingEvent ? upcomingEvent.title : "L-ARC Live Engineering Workshop"}
                    </div>
                    <div className="b_txt">
                      {upcomingEvent
                        ? `${upcomingEvent.mode} · ${upcomingEvent.description}`
                        : "A focused collaborative session built for hands-on problem solving and live feedback."}
                    </div>
                  </div>
                </div>
              </div>
              <div className="video_box">
                <img
                  src="/media/events-workshop.jpg"
                  alt="L-ARC collaborative workshop"
                  className="image"
                />
              </div>
            </div>
          </div>

          <div className="breathwork_fac">
            <div className="flex_sides">
              <div className="left_side teacher_side">
                <div className="teacher_heading">
                  <h2 className="h2 teacher_head">Learn with industry practitioners</h2>
                  <div className="ch_base spec_cert">
                    <div className="base_txt">
                      Study directly under engineers, researchers, and architects who have built and
                      operated production systems at scale.
                    </div>
                  </div>
                  <div className="button_wrap">
                    <Link href="/instructors" className="button black w-inline-block">
                      <div>Meet instructors</div>
                    </Link>
                  </div>
                </div>
              </div>

              <div className="right_side teacher_list">
                <div className="caption_whats">
                  <div className="caption_medium">What&apos;s included</div>
                </div>
                <div className="cms_teacher">
                  <div className="cms_teacher_list">
                    {CURRICULUM_PILLARS.map((pillar) => (
                      <div key={pillar.title} className="teacher_card">
                        <div className="wrapper_teacher">
                          <div className="teacher_title">
                            <div>{pillar.title}</div>
                          </div>
                          <div className="desc_teacher">
                            <div>{pillar.desc}</div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ═══════════════ TESTIMONIALS MARQUEE (.testimonials) ═══════════════ */}
      <section className="testimonials">
        <div className="wrapper_base testimonial_l">
          <div>
            <h2 className="h2 teacher_head">Learner reflections</h2>
          </div>
        </div>
        <div>
          <section className="section is-hero">
            <div className="marquee">
              <div className="marquee_track">
                {[0, 1].map((dup) => (
                  <div key={dup} className="marquee_list">
                    <div className="marquee_flex">
                      {reflections.map((item, idx) => (
                        <div key={`${dup}-${idx}`} className="marquee_item">
                          <div className="box_testimonial">
                            <div className="testimonial_txt">{item.quote}</div>
                            <div className="author_box">
                              <div className="author_testimonial">{item.author}</div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </section>

      {/* ═══════════════ BLOG / KNOWLEDGE HUB (.blog) ═══════════════ */}
      <section className="blog">
        <div className="wrapper_general">
          <div className="blog_heading">
            <h2 className="h2 teacher_head">Knowledge Hub</h2>
            <div className="only_desktop">
              <Link href="/knowledge-hub" className="button black w-inline-block">
                <div>All Articles</div>
              </Link>
            </div>
          </div>

          <div className="grid_blog">
            <div className="blog_grid_cms">
              {articles.slice(0, 3).map((article, idx) => (
                <div key={article.id}>
                  <Link href={`/knowledge-hub/${article.slug}`} className="blog_link w-inline-block">
                    <div className="blog_cover">
                      <div className="cover_image">
                        <div className="above_tags">
                          <div className="tags_blog">
                            <div className="tag_blog">{article.category}</div>
                            <div className="tag_blog">{article.publishedAt}</div>
                          </div>
                        </div>
                        <img
                          src={`/media/blog-${(idx % 3) + 1}.jpg`}
                          alt={article.title}
                          className="image"
                        />
                      </div>
                    </div>
                    <div className="blog_titles">
                      <div className="blog_article_title">
                        <div className="title_inner">
                          <div>{article.title}</div>
                        </div>
                      </div>
                      <div className="desc_blog_title">
                        <div>{article.excerpt}</div>
                      </div>
                    </div>
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <div className="only_mobile">
            <Link href="/knowledge-hub" className="button black w-inline-block">
              <div>All Articles</div>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
