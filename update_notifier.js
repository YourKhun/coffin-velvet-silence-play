(function () {
	"use strict";

	var VERSION_URL = "./version.json";
	var POLL_INTERVAL_MS = 60000;
	var MIN_CHECK_GAP_MS = 15000;

	var initialBuild = null;
	var initialVersion = null;
	var dismissedBuild = null;
	var lastCheckMs = 0;
	var bannerEl = null;

	function fetchVersion() {
		return fetch(VERSION_URL + "?t=" + Date.now(), { cache: "no-store" })
			.then(function (res) {
				if (!res.ok) {
					return null;
				}
				return res.json();
			})
			.catch(function () {
				return null;
			});
	}

	function ensureBanner(versionText, buildId) {
		if (!document.body) {
			return;
		}
		if (!bannerEl) {
			bannerEl = document.createElement("div");
			bannerEl.id = "coffin-update-banner";
			bannerEl.style.cssText = [
				"position:fixed",
				"top:12px",
				"left:50%",
				"transform:translateX(-50%)",
				"z-index:9999",
				"display:flex",
				"align-items:center",
				"gap:10px",
				"padding:8px 14px",
				"background:rgba(20,19,23,0.96)",
				"border:1px solid #B89B65",
				"border-radius:3px",
				"box-shadow:0 4px 16px rgba(0,0,0,0.65)",
				"color:#F2E6CE",
				"font-family:Georgia, 'Times New Roman', serif",
				"font-size:13px",
				"max-width:92vw",
				"box-sizing:border-box",
				"flex-wrap:wrap",
				"justify-content:center"
			].join(";");

			var textEl = document.createElement("span");
			textEl.id = "coffin-update-text";
			bannerEl.appendChild(textEl);

			var reloadBtn = document.createElement("button");
			reloadBtn.type = "button";
			reloadBtn.textContent = "Muat Ulang";
			reloadBtn.style.cssText = [
				"background:#5A2227",
				"color:#F2E6CE",
				"border:1px solid #B89B65",
				"border-radius:2px",
				"padding:4px 10px",
				"font-family:inherit",
				"font-size:12px",
				"cursor:pointer"
			].join(";");
			reloadBtn.addEventListener("click", function () {
				reloadBtn.disabled = true;
				reloadBtn.textContent = "Menyimpan…";
				try {
					if (typeof window.__coffinFlushSave === "function") {
						window.__coffinFlushSave();
					}
				} catch (_err) {
					// Tetap lanjut reload jika flush gagal.
				}
				window.setTimeout(function () {
					window.location.reload();
				}, 450);
			});
			bannerEl.appendChild(reloadBtn);

			var laterBtn = document.createElement("button");
			laterBtn.type = "button";
			laterBtn.textContent = "Nanti";
			laterBtn.style.cssText = [
				"background:transparent",
				"color:#D2C3A5",
				"border:1px solid rgba(184,155,101,0.55)",
				"border-radius:2px",
				"padding:4px 9px",
				"font-family:inherit",
				"font-size:12px",
				"cursor:pointer"
			].join(";");
			laterBtn.addEventListener("click", function () {
				dismissedBuild = bannerEl.getAttribute("data-build") || "";
				bannerEl.style.display = "none";
			});
			bannerEl.appendChild(laterBtn);

			document.body.appendChild(bannerEl);
		}

		var label = bannerEl.querySelector("#coffin-update-text");
		if (label) {
			label.textContent = "Pembaruan tersedia (v" + versionText + ") — Progres tersimpan aman. Muat ulang lalu pilih Lanjutkan.";
		}
		bannerEl.setAttribute("data-build", buildId);
		bannerEl.style.display = "flex";
	}

	function checkForUpdate(force) {
		try {
			var now = Date.now();
			if (!force && now - lastCheckMs < MIN_CHECK_GAP_MS) {
				return;
			}
			lastCheckMs = now;

			fetchVersion().then(function (data) {
				if (!data || typeof data !== "object") {
					return;
				}
				var version = String(data.version || "");
				var build = String(data.build || version);
				if (!version && !build) {
					return;
				}
				if (initialBuild === null) {
					initialBuild = build;
					initialVersion = version;
					return;
				}
				if (build !== initialBuild || version !== initialVersion) {
					if (dismissedBuild === build) {
						return;
					}
					ensureBanner(version || build, build);
				}
			});
		} catch (_err) {
			// Gagal cek versi tidak boleh mengganggu permainan.
		}
	}

	checkForUpdate(true);
	window.setInterval(function () {
		checkForUpdate(false);
	}, POLL_INTERVAL_MS);
	document.addEventListener("visibilitychange", function () {
		if (document.visibilityState === "visible") {
			checkForUpdate(false);
		}
	});
	window.addEventListener("focus", function () {
		checkForUpdate(false);
	});
})();
