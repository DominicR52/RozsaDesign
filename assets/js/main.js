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

  // 7. Interactive Tectra 8-Module Explorer (on tectra.html)
  var modTabs = document.querySelectorAll(".mod-tab");
  if (modTabs.length) {
    var DATA = {
      core:  { name: "Tectra Core",  pill: "Included with Suite", pillCls: "free", ico: "assets/brand/tectra_core.svg",  desc: "One shared document, viewport, and continuous undo stack across every discipline. Lazy-loads only the modules you actually open, and serves as the 'Design' hub right inside Vessel.", bullets: ["Single-host architecture — zero file conversion between modules", "Lightweight memory footprint via lazy module loading", "Seamless live sync back and forth with Vessel Spaces"] },
      draft: { name: "Tectra Draft", pill: "Flexible Paid · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_draft.svg", desc: "Fast constraint-driven 2D sketching and workshop drawing sheets powered by our native Rozsette kernel, built for clean fabrication handoff.", bullets: ["Layered AutoCAD-ready DXF drawing sheets (VISIBLE, HIDDEN, CENTRE, HATCH, DIM, BOM & TITLEBLOCK)", "Associative orthographic/section views, 45° hatching, GD&T, weld & surface callouts", "One-click promotion of any 2D profile straight into Tectra Solid or CAM"] },
      solid: { name: "Tectra Solid", pill: "Flexible Paid · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_solid.svg", desc: "Full 3D parametric part modelling, sheet-metal bends, mass/inertia analysis, and multi-part Assemblies & Mates inside one unified workspace.", bullets: ["Exact 3D inertia tensor, principal axes, radii of gyration & assembly centre of mass", "Assemblies & Mates with dynamic slider/hinge motion clash sweeps inside Solid", "Rozsette-first dual-engine geometry routing with lossless STEP, IGES, STL & GLB interchange"] },
      build: { name: "Tectra Build", pill: "Free Personal · Paid Trades", pillCls: "free", ico: "assets/brand/tectra_build.svg", desc: "Home, shed, deck, and landscape 3D Spaces free forever inside Vessel — with parametric IFC4 BIM export and optional Trades electrical, plumbing & BOQ packs.", bullets: ["Accurate walls, roofs, terrain grading, live sun-path walkthrough & parametric IFC4 BIM export", "Personal home & yard planning stays free forever", "Promote any bracket, gate, or cabinet straight into Solid or CAM"] },
      fluid: { name: "Tectra Fluid", pill: "Flexible Paid · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_fluid.svg", desc: "Organic clay and surface sculpting built directly onto exact engineering solids — keeping every brush stroke rewindable on the parametric timeline.", bullets: ["Live toggle between Proportional (%) and Fixed (mm) sculpt scaling", "Protected mating-face masks keep bolt seats & bearings untouched", "Zero irreversible export to dead triangle meshes"] },
      tune:  { name: "Tectra Tune",  pill: "Flexible Paid · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_tune.svg",  desc: "Physical-modelled Foley synthesiser, non-destructive WAV/OGG editor, and real-time room acoustics synced straight to 3D animation keyframes.", bullets: ["Synthesise material-accurate impacts, cloth/wood/blade swings, rock sparks & creature voices with zero royalties", "Live acoustic space simulation (cave, outdoor, interior, underwater)", "Direct @sfx.json cue-sheet sync for games, product visuals, and studio work"] },
      cam:   { name: "Tectra CAM",   pill: "Flexible Paid · 30-Day Trial", pillCls: "blue", ico: "assets/brand/tectra_cam.svg",   desc: "Associative 2.5D/3D CNC milling, laser nesting, sheet unfolding, turret punch, press-brake bends, and 2D photo-to-relief carving.", bullets: ["Edit a hole diameter in Solid and toolpaths update automatically", "Built by a real fabricator for everyday CNC and sheet-metal workshops", "Photo-to-CNC bas-relief heightfield toolpaths for routers & signage"] },
      view:  { name: "Tectra View",  pill: "Free Forever", pillCls: "free", ico: "assets/brand/tectra_view.svg",  desc: "Fast universal 3D inspector and markup viewer ensuring clients, machinists, and collaborators can always open, measure, and export projects free.", bullets: ["Native Rozsa, STEP, IGES, DXF, STL, 3MF, OBJ, GLB, SVG & PDF", "Open-spec Autodesk .DWFX viewing + planned SolidWorks preview-mesh extraction", "Guarantees permanent access to finished projects even after paid periods end"] }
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
