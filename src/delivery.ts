// Every copy of form.js has its own bundle. Coordinate first requests across
// those bundles so concurrent mounts cannot replace one another's PHP cookie.
type Challenge = {
  render(host: HTMLElement, options: Record<string, unknown>): string;
  reset(id: string): void;
};
const shared = Symbol.for("portable-form.delivery.v1");
type FormWindow = Window & {
  turnstile?: Challenge;
  [shared]?: { opening: Map<string, Promise<void>>; loading?: Promise<void> };
};

export function delivery(
  form: HTMLFormElement,
  endpoint: string,
  external: boolean,
) {
  const doc = form.ownerDocument;
  const win = doc.defaultView as FormWindow;
  const state = (win[shared] ??= { opening: new Map<string, Promise<void>>() });
  let token = "",
    challenge = "",
    issued = 0,
    attempted = false;
  let widget: string | undefined;
  let pending: Promise<void> | undefined;
  const box = doc.createElement("div");

  async function loadChallenge(site: string) {
    if (!win.turnstile) {
      state.loading ??= new Promise<void>((resolve, reject) => {
        const script = doc.createElement("script");
        script.src =
          "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
        const timer = win.setTimeout(fail, 15000);
        function fail() {
          win.clearTimeout(timer);
          script.remove();
          reject(Error("setup"));
        }
        script.onerror = fail;
        script.onload = () => {
          if (!win.turnstile) return fail();
          win.clearTimeout(timer);
          resolve();
        };
        doc.head.append(script);
      }).finally(() => {
        state.loading = undefined;
      });
      await state.loading;
    }
    form.querySelector(".pf-actions")!.before(box);
    const clear = () => {
      challenge = "";
    };
    widget = win.turnstile!.render(box, {
      sitekey: site,
      callback: (value: string) => {
        challenge = value;
      },
      "expired-callback": clear,
      "error-callback": clear,
    });
  }

  async function open() {
    let site = "";
    const previous = state.opening.get(endpoint);
    const next = (previous ?? Promise.resolve()).then(async () => {
      const start = Date.now();
      const controller = new AbortController();
      const timer = win.setTimeout(() => controller.abort(), 15000);
      try {
        const res = await win.fetch(endpoint, {
          credentials: "same-origin",
          cache: "no-store",
          redirect: "error",
          signal: controller.signal,
        });
        const data = await res.json();
        if (!res.ok || typeof data.token !== "string" || !data.token)
          throw Error("setup");
        site = data.site;
        token = data.token;
        issued = start;
      } finally {
        win.clearTimeout(timer);
      }
    });
    const done = next.catch(() => {});
    state.opening.set(endpoint, done);
    try {
      await next;
    } finally {
      if (state.opening.get(endpoint) === done) state.opening.delete(endpoint);
    }
    if (site && widget === undefined) await loadChallenge(site);
  }

  function prepare() {
    if (external) return Promise.resolve();
    if (pending) return pending;
    // Never exchange a token after an ambiguous POST. It might already
    // identify an accepted response whose acknowledgement was lost.
    if (token && (attempted || Date.now() - issued < 55 * 60000))
      return Promise.resolve();
    pending = open()
      .catch(() => {
        token = "";
        throw Error("setup");
      })
      .finally(() => {
        pending = undefined;
      });
    return pending;
  }

  async function send(data: FormData) {
    await prepare();
    if (!external) {
      if (widget !== undefined && !challenge) throw Error("challenge");
      data.set("_token", token);
      data.set("_challenge", challenge);
    }
    const uncertain = attempted;
    attempted = true;
    const controller = new AbortController();
    const timer = win.setTimeout(() => controller.abort(), 90000);
    try {
      const response = await win.fetch(endpoint, {
        method: "POST",
        body: data,
        signal: controller.signal,
        credentials: external ? "omit" : "same-origin",
        redirect: "error",
      });
      if (external) {
        if (!response.ok) {
          attempted = false;
          throw Error("request");
        }
        return;
      }
      const result = await response.json();
      if (response.ok && result.ok === true) {
        box.remove();
        return;
      }
      if (!uncertain && [403, 409, 422, 429].includes(response.status)) {
        attempted = false;
        if (result.reason === "session") token = "";
        if (
          ["session", "closed", "full", "challenge", "rate"].includes(
            result.reason,
          )
        )
          throw Error(result.reason);
        if (response.status === 422) throw Error("invalid");
        throw Error("request");
      }
      throw Error("uncertain");
    } catch (error) {
      if (widget !== undefined) {
        challenge = "";
        win.turnstile!.reset(widget);
      }
      if (attempted) throw Error("uncertain");
      throw error;
    } finally {
      win.clearTimeout(timer);
    }
  }
  return { prepare, send };
}
