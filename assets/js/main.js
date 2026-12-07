/* ==========================================================================
   ROZSA DESIGN — Shared Site Interactions (Zero Errors, Smooth Transitions)
   ========================================================================== */
(function () {
  // 1. Dynamic footer year
  var yr = document.getElementById("yr");
  if (yr) yr.textContent = String(new Date().getFullYear());

  // 2. Calm Intro Splash (Home only, plays once per session — instant on return)
  var intro = document.getElementById("intro");
  if (intro) {
    var skip = sessionStorage.getItem("rozsa_intro_seen") === "1" ||
               new URLSearchParams(location.search).get("nosplash") === "1";
    if (skip) {
      intro.style.display = "none";
      intro.classList.add("hide");
    } else {
      sessionStorage.setItem("rozsa_intro_seen", "1");
      setTimeout(function () { intro.classList.add("hide"); }, 1150);
    }
  }

  // 3. Header scroll elevation
  var hdr = document.getElementById("siteHeader");
  if (hdr) {
    var onScroll = function () {
      hdr.classList.toggle("is-shrunk", (window.scrollY || 0) > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 4. Mobile menu toggle
  var toggle = document.getElementById("menuToggle");
  var nav = document.getElementById("mainNav");
  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.classList.toggle("is-open", open);
    });
    nav.addEventListener("click", function (e) {
      if (e.target.tagName.toLowerCase() === "a") {
        nav.classList.remove("is-open");
        toggle.classList.remove("is-open");
      }
    });
  }

  // 5. One-shot smooth scroll reveals (never flicker out!)
  var reveals = [].slice.call(document.querySelectorAll(".reveal"));
  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.02, rootMargin: "0px 0px 40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // 6. Mailto enquiry form (preserves info@rozsadesign.com.au)
  var sendBtn = document.getElementById("sendBtn");
  var clearBtn = document.getElementById("clearFormBtn");
  if (sendBtn) {
    sendBtn.addEventListener("click", function () {
      var name = (document.getElementById("fName").value || "").trim();
      var phone = (document.getElementById("fPhone").value || "").trim();
      var email = (document.getElementById("fEmail").value || "").trim();
      var msg = (document.getElementById("fMsg").value || "").trim();
      if (!name || !email || !msg) {
        alert("Please fill in your Name, Email, and a brief Description.");
        return;
      }
      var subject = encodeURIComponent("Rozsa Design Enquiry — " + name);
      var body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Phone: " + (phone || "-") + "\n" +
        "Email: " + email + "\n\n" +
        "Project / Enquiry:\n" + msg + "\n"
      );
      window.location.href = "mailto:info@rozsadesign.com.au?subject=" + subject + "&body=" + body;
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener("click", function () {
      ["fName", "fPhone", "fEmail", "fMsg"].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.value = "";
      });
    });
  }

  // 7. Interactive Vralis 8-Module Explorer (on vralis.html)
  var modTabs = document.querySelectorAll(".mod-tab");
  if (modTabs.length) {
    var DATA = {
      core:  { name: "Vralis Core",  pill: "Included · Zero Sign-In Local Mode", pillCls: "free", ico: "assets/brand/tectra_core.svg",  desc: "One shared document, viewport, and continuous undo stack across every discipline. Lazy-loads only the modules you actually open, and serves as the 'Design' hub right inside Vesaspace.", bullets: ["Single-host architecture — zero file conversion between modules", "Lightweight memory footprint via lazy module loading", "Seamless live sync back and forth with Vesaspace Spaces"] },
      draft: { name: "Vralis Draft", pill: "Free Personal · Full in Pro Suite", pillCls: "free", ico: "assets/brand/tectra_draft.svg", desc: "Fast constraint-driven 2D sketching and workshop drawing sheets powered by our native Rozsette kernel — personal drafting basics work free with zero sign-in, with full AS 1100/GD&T & revision suites in Pro.", bullets: ["Free Personal tier: core 2D sketching, basic dimensions & DXF/PDF export (no sign-in needed)", "Pro Suite: layered AutoCAD DXF sheets, associative orthographic/section views, GD&T, weld & surface callouts", "One-click promotion of any 2D profile straight into Vralis Solid or CAM"] },
      solid: { name: "Vralis Solid", pill: "Free Personal · Full in Pro Suite", pillCls: "free", ico: "assets/brand/tectra_solid.svg", desc: "3D parametric part modelling powered by our native Rozsette kernel — personal part basics work free with no sign-in, while Pro unlocks Assemblies & Mates, Sheet Metal Unfold/Refold, Part Families & GPU Analysis.", bullets: ["Free Personal tier: core parametric solids, sketching & lossless STEP/STL/GLB export (no sign-in needed)", "Pro Suite: Assemblies & Mates, Sheet Metal bends/unfold, exact 3D inertia tensor, Part Families & Vralis Rules", "Permanent file ownership — finished projects stay openable and exportable forever"] },
      build: { name: "Vralis Build", pill: "Free Personal · Trades in Pro Suite", pillCls: "free", ico: "assets/brand/tectra_build.svg", desc: "Home, shed, deck, and landscape 3D Spaces free forever with zero sign-in — with parametric IFC4 BIM export and optional Trades electrical, plumbing & BOQ packs in Pro Suite.", bullets: ["Personal home, workshop & yard 3D planning stays free forever (no Trades Pack, no sign-in needed)", "Pro Suite adds Trades Pack (electrical/plumbing layouts, schedules, BOQ) & IFC4 BIM handoff", "Promote any bracket, gate, or cabinet straight into Solid or CAM"] },
      fluid: { name: "Vralis Fluid", pill: "Free Personal · Full in Pro Suite", pillCls: "free", ico: "assets/brand/tectra_fluid.svg", desc: "Organic clay and surface sculpting built directly onto exact engineering solids — try personal sculpting basics free without signing in, and unlock full rewindable parametric sculpt tools in Pro Suite.", bullets: ["Free Personal tier: core clay brushes, symmetry & clean mesh export (no sign-in needed)", "Pro Suite: live Proportional (%) vs Fixed (mm) scaling & protected mating-face masks", "Zero irreversible export to dead triangle meshes"] },
      tune:  { name: "Vralis Tune",  pill: "Free Personal · Full in Pro Suite", pillCls: "free", ico: "assets/brand/tectra_tune.svg",  desc: "Physical-modelled Foley synthesiser, non-destructive WAV/OGG editor, and real-time room acoustics — personal audio basics work free locally, while Pro unlocks full multi-sample packs & studio cue sync.", bullets: ["Free Personal tier: core procedural Foley synthesiser & local room preview (no sign-in needed)", "Pro Suite: multi-sample instrument packs, full Foley v2 library & @sfx.json 3D keyframe sync", "Zero-royalty CC0-clean sound authoring for games, product visuals, and studio work"] },
      cam:   { name: "Vralis CAM",   pill: "Pro / Full Suite · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_cam.svg",   desc: "Associative 2.5D/3D CNC milling, laser nesting, sheet unfolding, turret punch, press-brake bends, and 2D photo-to-relief carving.", bullets: ["Edit a hole diameter in Solid and toolpaths update automatically", "Built by a real fabricator for everyday CNC and sheet-metal workshops", "Photo-to-CNC bas-relief heightfield toolpaths for routers & signage"] },
      view:  { name: "Vralis View",  pill: "Free Forever · No Sign-In", pillCls: "free", ico: "assets/brand/tectra_view.svg",  desc: "Fast universal 3D inspector and markup viewer ensuring clients, machinists, and collaborators can always open, measure, and export projects free.", bullets: ["Native Rozsa, STEP, IGES, DXF, STL, 3MF, OBJ, GLB, SVG & PDF", "Open-spec Autodesk .DWFX viewing + planned SolidWorks preview-mesh extraction", "Guarantees permanent access to finished projects even after paid periods end"] }
    };
    var selectMod = function (key) {
      var d = DATA[key]; if (!d) return;
      modTabs.forEach(function (t) { t.classList.toggle("active", t.dataset.mod === key); });
      document.getElementById("modIcon").src = d.ico;
      document.getElementById("modTitle").textContent = d.name;
      var p = document.getElementById("modPill");
      p.textContent = d.pill;
      p.className = "pill " + d.pillCls;
      document.getElementById("modDesc").textContent = d.desc;
      document.getElementById("modList").innerHTML = d.bullets.map(function (b) { return "<li>" + b + "</li>"; }).join("");
    };
    modTabs.forEach(function (tab) {
      tab.addEventListener("click", function () { selectMod(tab.dataset.mod); });
    });
    selectMod("core");
  }
})();
