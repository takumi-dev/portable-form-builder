(() => {
  const q = (id) => document.getElementById(id),
    form = document.querySelector("form"),
    lang = () => document.documentElement.lang;
  const field = (name) => form.elements.namedItem(name);
  const demo = !field("csrf").value;
  const locales = ["en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"];
  const texts = /* SETUP_LOCALES */ {};
  const translate = (key) => texts[key]?.[locales.indexOf(lang())] ?? texts[key]?.[0] ?? "";
  function message(target, code, error = false) {
    target.dataset.error = String(error);
    target.dataset.message = typeof code === "string" && Object.hasOwn(texts, "message." + code) ? code : "invalid";
    target.textContent = translate("message." + target.dataset.message);
  }
  function setLanguage(code) {
    document.documentElement.lang = locales.includes(code) ? code : "en";
    q("language").value = lang();
    q("language").setAttribute("aria-label", translate("language"));
    document.title = "Portable Form · " + translate("title");
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = translate(node.dataset.i18n);
    });
    document.querySelectorAll("[data-guide]").forEach((node) => {
      const [path, hash] = node.dataset.guide.split("#");
      node.href = path + "?ui=" + encodeURIComponent(lang()) + (hash ? "#" + hash : "");
    });
    for (const id of ["testStatus", "saveStatus"]) {
      const out = q(id);
      if (out.dataset.message) out.textContent = translate("message." + out.dataset.message);
    }
  }
  function toggle(id, on) {
    q(id).hidden = !on;
    q(id).disabled = !on;
  }
  function update() {
    const method = field("transport").value;
    q("offHint").hidden = method !== "off";
    q("smtpHint").hidden = method !== "smtp";
    q("hostHint").hidden = method !== "local";
    toggle("mail", method !== "off");
    toggle("smtp", method === "smtp");
    toggle("mysql", field("storage").value === "mysql");
    q("local").hidden = method !== "local";
    q("save").disabled = demo;
    q("test").disabled = demo;
    if (field("reply").checked && method !== "off")
      q("integration").open = true;
  }
  if (demo) {
    q("demo").hidden = false;
    form
      .querySelectorAll("input:not([type=checkbox],[type=radio])")
      .forEach((x) => (x.readOnly = true));
  }
  const requestedLanguage = new URLSearchParams(location.search).get("ui");
  setLanguage(locales.includes(requestedLanguage) ? requestedLanguage : lang());
  q("language").onchange = () => setLanguage(q("language").value);
  form.onchange = update;
  form.oninput = () => {
    for (const id of ["testStatus", "saveStatus"]) {
      q(id).textContent = "";
      delete q(id).dataset.message;
    }
  };
  let sending = false;
  async function send(action) {
    if (demo || sending) return;
    const test = action === "test",
      out = q(test ? "testStatus" : "saveStatus");
    if (test) {
      for (const name of ["key", "to", "from", "host", "user", "password"]) {
        if (!field(name).reportValidity()) {
          message(out, "fields", true);
          return;
        }
      }
    } else if (!form.reportValidity()) {
      message(out, "fields", true);
      return;
    }
    const body = new FormData(form);
    if (test)
      for (const k of [...body.keys()])
        if (
          ![
            "key",
            "csrf",
            "transport",
            "to",
            "from",
            "host",
            "port",
            "user",
            "password",
          ].includes(k)
        )
          body.delete(k);
    body.set("action", action);
    sending = true;
    const controls = Array.from(
      form.querySelectorAll("input,button,select"),
    ).filter((x) => !x.disabled);
    controls.forEach((x) => (x.disabled = true));
    message(out, "busy");
    try {
      const res = await fetch("setup.php", {
        method: "POST",
        body,
        credentials: "same-origin",
        redirect: "error",
        cache: "no-store",
      });
      const data = await res.json();
      if (!test && res.ok && data.status === "locked") {
        form.reset();
        document.querySelector(".layout").hidden = true;
        q("done").hidden = false;
        q("done").querySelector("a").focus();
        return;
      }
      message(out, data.status, !res.ok);
    } catch {
      message(out, "invalid", true);
    } finally {
      sending = false;
      controls.forEach((x) => (x.disabled = false));
      update();
    }
  }
  q("test").onclick = () => send("test");
  form.onsubmit = (e) => {
    e.preventDefault();
    send("save");
  };
  update();
})();
