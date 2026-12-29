import { artDirect } from "./collection.ts";
import { japanese, japaneseProject } from "./japan.ts";
import { field, theme, type Project, type Field } from "./model.ts";
const base = (title: string, body: string) => ({
  title,
  body,
  color: "#111827",
  bg: "#ffffff",
});
type Recipe = [
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  string,
  Partial<typeof theme>,
];
const recipes: Recipe[] = [
  [
    "Contact form",
    "Get in touch",
    "We’d love to hear from you.",
    "Send message",
    "1144ff",
    "waves",
    "Outlined",
    "text:First name:Enter your first name:6|text:Last name:Enter your last name:6|email:Email:Enter your email address|textarea:Message:Write your message here…",
    {},
  ],
  [
    "Minimal",
    "Hello.",
    "A short note is all it takes.",
    "Send a note",
    "181818",
    "none",
    "Underlined",
    "text:Name|email:Reply to|textarea:Your note",
    {
      size: 66,
      radius: 0,
      width: 490,
      gap: 32,
      shadow: 0,
      buttonAlign: "left",
      buttonRadius: 0,
    },
  ],
  [
    "Atelier",
    "Private viewing",
    "Arrange a personal introduction to the collection.",
    "Request invitation",
    "87632e",
    "arch",
    "Underlined",
    "text:Full name|select:Collection::6:Objects,Textiles,Edition prints|date:Preferred day::6|email:Email",
    {
      font: "Georgia",
      align: "center",
      bg: "#fffbf2",
      radius: 0,
      padding: 46,
      line: "#bea988",
      titleWeight: 400,
      titleColor: "#67451a",
      buttonAlign: "center",
      buttonRadius: 40,
    },
  ],
  [
    "Enterprise",
    "Talk to sales",
    "Tell us a little about your organization.",
    "Request a call",
    "145497",
    "grid",
    "Filled",
    "text:Business name::7|select:Team size::5:1–10,11–50,51+|text:Contact person|email:Work email::7|tel:Phone::5|textarea:Project brief",
    { width: 730, radius: 6, font: "Helvetica", field: "#f1f6fb", size: 36 },
  ],
  [
    "Coastal inn",
    "Stay with us",
    "Your retreat, at your pace.",
    "Check availability",
    "226458",
    "sun",
    "Outlined",
    "date:Arrival::6|date:Departure::6|number:Guests::4|select:Room::8:Garden suite,Sea view,Loft|email:Contact email|checkbox:Accessible room",
    {
      bg: "#f6f7ee",
      font: "Palatino",
      align: "center",
      line: "#b1c2bc",
      radius: 26,
      gap: 24,
    },
  ],
  [
    "Supper club",
    "Book a table",
    "Dinner is served Wednesday through Sunday.",
    "Reserve a seat",
    "8c301f",
    "stripes",
    "Underlined",
    "date:Date::5|time:Time::4|number:Seats::3|radio:Seating:::Dining room,Terrace,Bar|text:Name|email:Email",
    {
      font: "Georgia",
      bg: "#fff2df",
      ink: "#5b291d",
      radius: 0,
      border: 2,
      align: "center",
    },
  ],
  [
    "Beauty studio",
    "Studio appointments",
    "Take a moment for yourself.",
    "Request appointment",
    "954f68",
    "orbit",
    "Filled",
    "radio:Treatment:::Facial,Hair,Massage|date:Day::6|time:Time::6|text:Name|tel:Phone",
    {
      font: "Palatino",
      field: "#faf0f4",
      radius: 36,
      padding: 40,
      ink: "#4a2738",
      width: 530,
    },
  ],
  [
    "Clinic",
    "来院予約",
    "ご希望の日時をお知らせください。",
    "予約希望を送る",
    "067475",
    "ribbon",
    "Outlined",
    "radio:来院区分:::初診,再診|text:お名前::6|kana:フリガナ::6|date:希望日::6|time:希望時間::6|tel:電話番号",
    { size: 30, radius: 14, line: "#9bc6c4", width: 680 },
  ],
  [
    "Conference",
    "Design Days",
    "Talks, workshops and a community dinner.",
    "Save my seat",
    "3424c5",
    "dots",
    "Filled",
    "text:Badge name|email:Email|radio:Pass:::Full day,Evening,Online|repeat:Additional guests",
    { size: 55, field: "#f5f3ff", border: 2, radius: 4, gap: 25 },
  ],
  [
    "Academy",
    "Open classroom",
    "Find the right course for your goals.",
    "Join the class",
    "284f93",
    "frame",
    "Outlined",
    "select:Course:::Drawing,Photography,Typography|radio:Experience:::Beginner,Intermediate,Advanced|text:Name::6|email:Email::6|checkbox:Send me class updates",
    { font: "Georgia", size: 38, bg: "#fffef6", radius: 2, padding: 42 },
  ],
  [
    "Careers",
    "Join the team",
    "Introduce yourself and share your work.",
    "Apply now",
    "272727",
    "split",
    "Underlined",
    "select:Role:::Engineering,Design,Operations|text:Name::6|email:Email::6|url:Portfolio:https…|file:Résumé (PDF)|textarea:Why this role?",
    { layout: "Flex", width: 760, radius: 0, shadow: 0, size: 50 },
  ],
  [
    "Estimate",
    "Project estimate",
    "Plan your hours at $80 per hour.",
    "Ask for a quote",
    "8a4411",
    "grid",
    "Outlined",
    "number:Hours:0:6|calc:Estimate ($)::6|select:Scope:::Website,App,Other|textarea:Tell us more|email:Email",
    { font: "Courier", bg: "#fffaf4", size: 34, radius: 3, border: 1 },
  ],
  [
    "Feedback",
    "How did we do?",
    "Rate your experience from 1 to 5.",
    "Share feedback",
    "7138a5",
    "orbit",
    "Filled",
    "rating:Overall experience|range:Likelihood to recommend (%)|textarea:What could we improve?|switch:Contact me|email:Email",
    { width: 520, radius: 24, field: "#f6f2fb", align: "center" },
  ],
  [
    "Public facilities",
    "施設利用申請",
    "利用団体と連絡先をご入力ください。",
    "申請内容を確認",
    "1c5181",
    "ribbon",
    "Outlined",
    "section:利用内容|text:団体名|date:利用日::6|number:人数::6|divider:区切り|section:連絡先|postal:郵便番号:ハイフンなし|address:住所|email:メールアドレス",
    { size: 30, width: 700, radius: 3, gap: 15, shadow: 0, border: 1 },
  ],
  [
    "Night shift",
    "After hours",
    "Get on the list for our next live session.",
    "Count me in",
    "7246e6",
    "stripes",
    "Outlined",
    "email:Email|select:Session:::Live set,Listening party|switch:Monthly newsletter",
    {
      bg: "#171626",
      field: "#24233a",
      ink: "#ffffff",
      line: "#534f73",
      gradient: true,
      end: "#245bd1",
      buttonRadius: 40,
      buttonHeight: 54,
      gradientAngle: 140,
      size: 50,
      width: 495,
      radius: 18,
    },
  ],
  [
    "Onboarding",
    "Let’s get started",
    "Set up your first project.",
    "Finish",
    "324fc0",
    "dots",
    "Filled",
    "text:Workspace name|radio:Plan:::Solo,Team|step:Your details|text:Full name|email:Email|step:Preferences|repeat:Goals|checkbox:Agree to the terms",
    { width: 510, field: "#f1f4ff", align: "center", radius: 20, padding: 38 },
  ],
  [
    "Newsletter",
    "Studio letters",
    "One thoughtful email each month.",
    "Subscribe",
    "1c4034",
    "none",
    "Outlined",
    "email:Email address:you@example.org",
    {
      bg: "#e9f1de",
      titleFont: "Georgia",
      titleWeight: 500,
      buttonRadius: 50,
      width: 440,
      size: 30,
      shadow: 0,
      radius: 28,
      gap: 12,
      padding: 24,
    },
  ],
  [
    "Consent",
    "Participation agreement",
    "Read the agreement before signing.",
    "Submit agreement",
    "374151",
    "frame",
    "Underlined",
    "note:Agreement:I confirm my participation is voluntary.|text:Printed name|date:Date|signature:Signature|checkbox:I agree",
    { font: "Georgia", size: 30, radius: 0, width: 670 },
  ],
  [
    "Support",
    "Support desk",
    "Give us the context to reproduce the issue.",
    "Create ticket",
    "1d4db5",
    "split",
    "Filled",
    "select:Category:::Account,Billing,Technical|text:Reference number|textarea:What happened?|file:Screenshot|email:Email",
    { size: 36, field: "#f0f4f9", width: 680, gap: 16, radius: 9 },
  ],
  [
    "Workshop",
    "Clay & colour",
    "An afternoon of making by hand.",
    "Reserve a wheel",
    "964725",
    "sun",
    "Underlined",
    "radio:Workshop:::Throwing,Glazing|text:Name|email:Email|repeat:Guest names|textarea:Access requests",
    {
      font: "Palatino",
      size: 48,
      align: "center",
      bg: "#fcf2e5",
      ink: "#593723",
      line: "#bb9277",
      titleWeight: 400,
      buttonAlign: "center",
      buttonHeight: 52,
      buttonRadius: 0,
      radius: 16,
    },
  ],
];
export function template(i = 0): Project {
  if (i >= recipes.length) {
    const index = i - recipes.length;
    return artDirect(japaneseProject(index, original(7)), japanese[index].en);
  }
  return artDirect(original(i), recipes[i][0]);
}
function original(i: number): Project {
  const [name, title, intro, button, hex, art, input, definition, overrides] =
      recipes[i],
    ja = i === 7 || i === 13;
  const fields = definition.split("|").map((s) => {
    const [type, label, hint, width, opts] = s.split(":");
    const f = field(type, label, hint, +width || 12);
    if (opts) f.options = opts.split(",");
    f.required = ["email", "text", "date", "signature", "number"].includes(
      type,
    );
    if (type === "number") f.min = 0;
    return f;
  });
  function when(f: Field, index: number, value: string) {
    f.conditions = [{ id: fields[index].id, op: "=", value }];
  }
  if (i === 11) {
    Object.assign(fields[1], { source: fields[0].id, factor: 80 });
    when(fields[3], 2, "Other");
  }
  if (i === 12) when(fields[4], 3, "1");
  if (i === 18) when(fields[1], 0, "Billing");
  const accent = "#" + hex;
  return {
    version: 1,
    name,
    title,
    intro,
    button,
    fields,
    lang: ja ? "ja" : "en",
    theme: {
      ...theme,
      image: i ? "" : "hills",
      accent,
      focus: accent,
      hover: accent,
      art,
      input,
      ...overrides,
    },
    draft: false,
    confirm: i === 13 || i === 17,
    start: "",
    end: "",
    limit: 0,
    addresses: "",
    review: base(ja ? "入力内容の確認" : "Review your details", ""),
    success: base(
      ja ? "送信しました" : "Thank you!",
      ja ? "受付が完了しました。" : "We received your response.",
    ),
    error: base(
      ja ? "送信できませんでした" : "Couldn’t send",
      ja
        ? "入力内容と通信状況をご確認ください。"
        : "Check your details and connection, then try again.",
    ),
    subject: ja ? "受付のお知らせ" : "Form response",
    mail: "{{answers}}",
    replyDesign: { ...base(ja ? "受付完了" : "Thank you", ""), color: accent },
    reply: ja
      ? "お問い合わせありがとうございます。"
      : "Thank you for getting in touch.",
  };
}
export const originalCount = recipes.length;
export const templates = Array.from(
  { length: originalCount + japanese.length },
  (_, i) => template(i),
);
