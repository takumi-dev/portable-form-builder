import { field, type Field, type Project } from "./model.ts";

export const industries = {
  beauty: ["Beauty & wellness", "美容・リラクゼーション"],
  clinic: ["Healthcare", "医療・クリニック"],
  dining: ["Food & drink", "飲食・食品"],
  stay: ["Travel & lodging", "宿泊・観光"],
  estate: ["Real estate", "不動産"],
  home: ["Construction & home services", "建築・リフォーム"],
  office: ["Professional services", "士業・専門サービス"],
  learning: ["Education", "教育・スクール"],
  care: ["Childcare & elder care", "保育・介護"],
  digital: ["IT & creative", "IT・制作"],
  factory: ["Manufacturing & trade", "製造・卸売"],
  store: ["Retail & e-commerce", "小売・通販"],
  event: ["Events & weddings", "イベント・ブライダル"],
  sport: ["Fitness & sports", "スポーツ・フィットネス"],
  auto: ["Vehicles & mobility", "自動車・交通"],
  pet: ["Pet services", "ペット"],
  public: ["Public services", "行政・公共"],
  general: ["General", "その他・汎用"],
};
export type Industry = keyof typeof industries;
type Skin = Partial<Project["theme"]>;
const skins = {
  silk: {
    font: "Mincho",
    input: "Underlined",
    align: "center",
    radius: 2,
    shadow: 10,
    size: 32,
    padding: 42,
    gap: 27,
    titleWeight: 500,
    buttonAlign: "center",
    buttonRadius: 32,
    buttonHeight: 52,
  },
  tea: {
    font: "Mincho",
    bg: "#fffdf5",
    radius: 0,
    padding: 36,
    shadow: 0,
    align: "center",
    width: 646,
    size: 32,
    border: 1,
    titleWeight: 600,
    buttonRadius: 0,
  },
  airy: {
    font: "Gothic",
    input: "Filled",
    radius: 24,
    field: "#f6f8fb",
    padding: 34,
    gap: 22,
    width: 586,
    size: 28,
    buttonRadius: 36,
  },
  panel: {
    presentation: "band",
    radius: 14,
    size: 28,
    width: 708,
    padding: 32,
    buttonHeight: 50,
    buttonRadius: 6,
  },
  manual: {
    presentation: "ruled",
    radius: 0,
    border: 1,
    shadow: 0,
    gap: 12,
    width: 738,
    size: 27,
    padding: 28,
    buttonAlign: "right",
    buttonRadius: 2,
  },
  dusk: {
    bg: "#18212b",
    ink: "#f8fafc",
    field: "#233242",
    line: "#8091a3",
    focus: "#aad5ff",
    radius: 10,
    width: 650,
    size: 34,
    titleWeight: 600,
    buttonRadius: 4,
    buttonHeight: 54,
  },
  poster: {
    presentation: "side",
    width: 876,
    padding: 30,
    radius: 6,
    size: 30,
    titleWeight: 800,
    input: "Filled",
    buttonRadius: 3,
    shadow: 14,
  },
  inn: {
    presentation: "side",
    width: 900,
    padding: 38,
    radius: 0,
    size: 30,
    titleFont: "Mincho",
    titleWeight: 500,
    input: "Underlined",
    buttonAlign: "right",
    buttonRadius: 0,
    gap: 26,
  },
  plain: {
    width: 510,
    input: "Underlined",
    shadow: 0,
    radius: 0,
    gap: 26,
    size: 29,
    padding: 26,
    buttonAlign: "left",
    buttonRadius: 0,
    layout: "Flex",
  },
  soft: {
    font: "Gothic",
    align: "center",
    width: 628,
    radius: 30,
    gap: 24,
    size: 28,
    buttonHeight: 54,
    buttonRadius: 14,
    titleWeight: 700,
  },
  press: {
    presentation: "ruled",
    font: "Mincho",
    width: 692,
    radius: 0,
    gap: 17,
    size: 32,
    titleWeight: 500,
    input: "Underlined",
    shadow: 0,
    padding: 38,
    buttonAlign: "center",
  },
  pop: {
    font: "Gothic",
    input: "Filled",
    width: 654,
    padding: 28,
    radius: 16,
    size: 32,
    border: 2,
    shadow: 0,
    titleWeight: 900,
    buttonRadius: 8,
    buttonHeight: 52,
  },
} satisfies Record<string, Skin>;

const f = (
  type: string,
  label: string,
  width = 12,
  required = true,
  hint = "",
): Field => ({ ...field(type, label, hint, width), required });
const txt = (label: string, width = 12, hint = "") =>
  f("text", label, width, true, hint);
const memo = (label: string, hint = "", required = false) =>
  f("textarea", label, 12, required, hint);
const pick = (label: string, choices: string, width = 12) => ({
  ...f("select", label, width),
  options: choices.split("・"),
});
const radio = (label: string, choices: string) => ({
  ...f("radio", label),
  options: choices.split("・"),
});
const date = (label = "希望日", width = 6) => f("date", label, width);
const slot = (label = "希望時間帯") => pick(label, "午前・午後・夕方以降", 6);
const n = (label: string, width = 6, min = 1, max = 9999) => ({
  ...f("number", label, width),
  min,
  max,
});
const name = (label = "お名前", width = 6) => txt(label, width);
const email = (width = 6) => f("email", "メールアドレス", width);
const tel = (width = 6) => f("tel", "電話番号", width);
const contact = () => [name(), email()];
const phone = () => [name(), tel()];
const company = () => [
  txt("会社名・団体名", 7),
  name("ご担当者名", 5),
  email(12),
];
const kana = () => [name(), f("kana", "フリガナ", 6, true, "全角カタカナ")];
const step = (label = "連絡先") => f("step", label, 12, false);
const section = (label: string) => f("section", label, 12, false);
const file = (label = "参考資料（任意）") => f("file", label, 12, false);
const check = (label: string) => f("checkbox", label, 12, false);
const question = (label = "ご相談内容") => memo(label, "", true);
const when = (source: Field, value: string, child: Field) => ({
  ...child,
  conditions: [{ id: source.id, op: "=", value }],
});
const amount = (label: string, unit: number) => {
  const qty = n(label, 6, 1, 100);
  return [
    qty,
    { ...f("calc", "概算金額（税込・円）", 6), source: qty.id, factor: unit },
  ];
};
type Recipe = {
  industry: Industry;
  group: number;
  name: string;
  en: string;
  intro: string;
  button: string;
  skin: keyof typeof skins;
  hex: string;
  art: string;
  fields: () => Field[];
};
export const japanese: Recipe[] = [];
function add(
  industry: Industry,
  group: number,
  name: string,
  en: string,
  intro: string,
  button: string,
  skin: keyof typeof skins,
  hex: string,
  art: string,
  fields: () => Field[],
) {
  japanese.push({
    industry,
    group,
    name,
    en,
    intro,
    button,
    skin,
    hex,
    art,
    fields,
  });
}

// Beauty and healthcare
add(
  "beauty",
  2,
  "ヘアサロンの予約",
  "Hair salon",
  "髪のお悩みや、なりたい雰囲気をお聞かせください。",
  "予約を申し込む",
  "silk",
  "824958",
  "petals",
  () => [
    radio("ご来店", "初めて・再来"),
    pick("メニュー", "カット・カラー・カットとカラー・パーマ"),
    date(),
    slot(),
    ...phone(),
    memo("ご希望のスタイル"),
  ],
);
add(
  "beauty",
  2,
  "ネイルのデザイン相談",
  "Nail studio",
  "イメージが決まっていれば、参考写真もお送りいただけます。",
  "デザインを相談する",
  "airy",
  "844667",
  "confetti",
  () => [
    radio("施術箇所", "ハンド・フット"),
    pick("デザイン", "ワンカラー・フレンチ・持ち込み・相談したい"),
    check("ジェルのオフを希望"),
    file("デザイン写真（任意）"),
    ...contact(),
  ],
);
add(
  "beauty",
  2,
  "エステの体験予約",
  "Spa visit",
  "ご希望のコースとお時間をお選びください。",
  "体験を申し込む",
  "inn",
  "426854",
  "grove",
  () => [
    pick("コース", "フェイシャル・ボディケア・リラクゼーション"),
    date("第1希望日"),
    f("date", "第2希望日（任意）", 6, false),
    ...kana(),
    email(12),
  ],
);
add(
  "beauty",
  1,
  "出張着付けのご相談",
  "Kimono dressing",
  "お支度の場所と、仕上がりの希望時刻をお知らせください。",
  "着付けを相談する",
  "tea",
  "8e3742",
  "asanoha",
  () => [
    pick("ご利用の場面", "成人式・卒業式・結婚式・お茶会・その他"),
    date("ご利用日"),
    f("time", "仕上がり希望時刻", 6),
    txt("出張先の市区町村"),
    ...contact(),
    memo("着物の種類や人数"),
  ],
);
add(
  "clinic",
  2,
  "歯科の受診予約",
  "Dental visit",
  "日時のご希望を伺い、医院から折り返します。",
  "希望日を送る",
  "panel",
  "086c80",
  "ribbon",
  () => [
    radio("受診歴", "初めて・受診したことがある"),
    pick("ご希望", "定期検診・クリーニング・一般診療・矯正相談"),
    date(),
    slot(),
    ...kana(),
    tel(12),
  ],
);
add(
  "clinic",
  2,
  "健康診断の予約",
  "Health screening",
  "健診の種類をお選びください。検査結果などの入力は不要です。",
  "健診を申し込む",
  "manual",
  "295185",
  "grid",
  () => [
    pick("健診の種類", "一般健診・入社前健診・人間ドック"),
    radio("受診区分", "個人・勤務先経由"),
    date(),
    slot(),
    step(),
    ...phone(),
    email(12),
  ],
);
add(
  "clinic",
  1,
  "訪問看護の利用相談",
  "Home nursing",
  "訪問可能な地域をご案内します。病名や詳しい病歴は入力しないでください。",
  "折り返しを依頼",
  "soft",
  "486638",
  "grove",
  () => [
    radio("ご相談者", "ご本人・ご家族・支援担当者"),
    txt("訪問先の市区町村"),
    ...phone(),
    pick("連絡しやすい時間", "午前・午後・いつでも"),
  ],
);
add(
  "clinic",
  2,
  "眼科の検査相談",
  "Eye clinic",
  "検査について電話でご案内します。緊急のご相談には対応していません。",
  "連絡を希望する",
  "plain",
  "365894",
  "orbit",
  () => [
    pick("ご相談の種類", "眼鏡・コンタクトレンズ・定期検査"),
    date("連絡希望日"),
    slot(),
    ...phone(),
  ],
);

// Food and travel
add(
  "dining",
  2,
  "日本料理の席予約",
  "Kaiseki dining",
  "季節のお料理を囲むお集まりに。ご希望のお席を伺います。",
  "席をリクエスト",
  "tea",
  "724129",
  "seigaiha",
  () => [
    date("ご来店日"),
    f("time", "ご来店時刻", 6),
    n("人数", 4, 1, 30),
    pick("お席", "テーブル・個室・カウンター", 8),
    radio("お食事", "昼の会席・夜の会席・席のみ"),
    ...phone(),
    memo("お店へのご連絡"),
  ],
);
add(
  "dining",
  4,
  "お弁当の注文相談",
  "Bento catering",
  "1食1,200円の例です。配達料は含みません。",
  "注文内容を送る",
  "pop",
  "9b391d",
  "stripes",
  () => {
    const method = radio("お受け取り", "店頭・配達");
    return [
      method,
      when(method, "配達", txt("配達先の市区町村")),
      date("受取希望日"),
      f("time", "受取希望時刻", 6),
      ...amount("お弁当の数", 1200),
      ...phone(),
    ];
  },
);
add(
  "dining",
  2,
  "記念日ケーキのご予約",
  "Celebration cakes",
  "お祝いの日に合わせて、ご希望のサイズとメッセージを伺います。",
  "ケーキを予約する",
  "silk",
  "934358",
  "scallop",
  () => [
    pick("ケーキの種類", "いちご・チョコレート・季節の果物", 7),
    pick("サイズ", "4号・5号・6号", 5),
    memo("プレートの文字", "例　お誕生日おめでとう"),
    date("お受取日"),
    slot(),
    ...phone(),
  ],
);
add(
  "dining",
  5,
  "ご来店アンケート",
  "Restaurant feedback",
  "お店で過ごされた時間についてお聞かせください。匿名で回答できます。",
  "感想を送る",
  "plain",
  "495329",
  "none",
  () => [
    radio("ご利用の時間帯", "ランチ・カフェ・ディナー"),
    f("rating", "お料理の満足度（5が最高）"),
    f("rating", "接客の満足度（5が最高）"),
    memo("また食べたいもの・改善してほしい点"),
  ],
);
add(
  "stay",
  2,
  "温泉旅館の宿泊相談",
  "Ryokan stay",
  "ご希望の日程とお部屋に合わせて、空室状況をご案内します。",
  "空室を問い合わせる",
  "inn",
  "305957",
  "seigaiha",
  () => [
    date("宿泊希望日"),
    n("泊数", 6, 1, 30),
    n("大人", 6, 1, 30),
    n("子ども", 6, 0, 30),
    pick("お部屋", "和室・和洋室・露天風呂付き"),
    ...contact(),
  ],
);
add(
  "stay",
  2,
  "ホテルの団体宿泊",
  "Hotel groups",
  "研修や遠征でのご利用について、必要な部屋数をお知らせください。",
  "見積もりを依頼",
  "panel",
  "304269",
  "arch",
  () => [
    date("到着日"),
    n("泊数", 6, 1, 60),
    n("人数"),
    n("希望室数"),
    check("貸切バスの駐車場が必要"),
    step("団体の情報"),
    ...company(),
    tel(12),
  ],
);
add(
  "stay",
  3,
  "まち歩きツアー申込",
  "Walking tour",
  "地元ガイドと歩く少人数のツアーです。参加人数をお選びください。",
  "ツアーに申し込む",
  "poster",
  "805023",
  "sun",
  () => [
    radio("コース", "歴史散策・水辺の散歩・食べ歩き"),
    date("参加希望日"),
    n("人数", 6, 1, 8),
    pick("案内言語", "日本語・英語"),
    ...contact(),
  ],
);
add(
  "stay",
  1,
  "貸別荘のお問い合わせ",
  "Holiday cottage",
  "一棟貸しの設備や滞在についてご相談いただけます。",
  "宿に相談する",
  "dusk",
  "396b69",
  "grove",
  () => [
    pick("お問い合わせ", "宿泊料金・設備・交通・貸し切り利用"),
    check("ペット同伴を希望"),
    question("ご質問"),
    ...contact(),
  ],
);

// Property, homes and trades
add(
  "estate",
  2,
  "物件の内見予約",
  "Property viewing",
  "気になるお部屋と、見学できる日時をお知らせください。",
  "内見を申し込む",
  "poster",
  "23496d",
  "blueprint",
  () => [
    txt("物件名または物件番号"),
    radio("見学方法", "現地で見学・オンライン"),
    date(),
    slot(),
    ...contact(),
    check("似た条件の物件も紹介してほしい"),
  ],
);
add(
  "estate",
  1,
  "不動産の簡易査定",
  "Property valuation",
  "おおよその売却価格を知りたい方へ。番地の入力は不要です。",
  "査定を依頼する",
  "manual",
  "334d48",
  "frame",
  () => [
    pick("種類", "マンション・一戸建て・土地", 6),
    n("面積（㎡）"),
    txt("所在地の市区町村"),
    pick("売却予定", "3か月以内・半年以内・未定"),
    step(),
    ...contact(),
  ],
);
add(
  "estate",
  1,
  "賃貸のお部屋探し",
  "Apartment search",
  "家賃とエリアからお部屋の候補をお探しします。",
  "希望条件を送る",
  "airy",
  "176474",
  "grid",
  () => [
    txt("沿線・最寄り駅"),
    pick("間取り", "1R・1K・1LDK・2LDK以上", 6),
    n("家賃の上限（万円）"),
    check("ペット可"),
    memo("そのほかの条件"),
    ...contact(),
  ],
);
add(
  "estate",
  2,
  "住宅展示場の来場予約",
  "Model home visit",
  "ゆっくり見学できる時間帯をご案内します。",
  "見学を申し込む",
  "silk",
  "73563c",
  "grove",
  () => [
    date("来場希望日"),
    slot(),
    n("見学人数", 4, 1, 20),
    pick("検討段階", "情報収集・土地探し・建築予定地あり", 8),
    ...contact(),
  ],
);
add(
  "home",
  1,
  "水まわりのリフォーム",
  "Kitchen and bath renovation",
  "ご希望の工事と建物の状況をお聞かせください。",
  "工事を相談する",
  "panel",
  "186678",
  "blueprint",
  () => [
    pick("工事箇所", "浴室・キッチン・トイレ・洗面台"),
    radio("建物", "戸建て・マンション"),
    txt("施工先の市区町村"),
    file("現在の設備の写真（任意）"),
    ...phone(),
  ],
);
add(
  "home",
  2,
  "外壁塗装の現地調査",
  "Exterior painting",
  "現地調査をご希望のエリアと日程を伺います。",
  "調査を依頼する",
  "manual",
  "714831",
  "grid",
  () => [
    txt("建物のある市区町村"),
    pick("築年数", "10年未満・10〜20年・20年以上・不明"),
    date("調査希望日"),
    slot(),
    ...phone(),
  ],
);
add(
  "home",
  1,
  "注文住宅の設計相談",
  "Custom home design",
  "理想の暮らしや家づくりの計画についてお聞かせください。",
  "設計相談を申し込む",
  "inn",
  "564b40",
  "blueprint",
  () => [
    radio("土地の状況", "検討中・購入済み・建て替え"),
    pick("建築の時期", "1年以内・2〜3年以内・未定"),
    memo("暮らしのイメージ"),
    ...contact(),
  ],
);
add(
  "home",
  2,
  "ハウスクリーニング",
  "Home cleaning",
  "お掃除が必要な場所を選び、希望日をお送りください。",
  "清掃を依頼する",
  "soft",
  "136078",
  "scallop",
  () => [
    pick("お掃除の場所", "エアコン・換気扇・浴室・家全体"),
    date(),
    slot(),
    txt("訪問先の市区町村"),
    ...phone(),
  ],
);

// Professional services, learning and care
add(
  "office",
  1,
  "税理士への相談",
  "Tax consultation",
  "ご相談の種類を選んでください。帳簿や個人番号の送付は不要です。",
  "初回相談を申し込む",
  "press",
  "33455a",
  "ribbon",
  () => [
    radio("事業形態", "個人事業・法人・開業前"),
    pick("相談分野", "顧問契約・決算・確定申告・開業"),
    ...contact(),
    memo("希望する相談方法"),
  ],
);
add(
  "office",
  1,
  "行政書士への手続き相談",
  "Administrative services",
  "手続きの種類とご希望の進め方をお知らせください。",
  "手続きについて聞く",
  "manual",
  "384872",
  "frame",
  () => [
    pick("手続き", "許認可・法人設立・契約書・その他"),
    radio("相談方法", "対面・電話・オンライン"),
    txt("手続き先の都道府県"),
    ...contact(),
  ],
);
add(
  "office",
  2,
  "法律事務所の面談予約",
  "Legal appointment",
  "面談日時を調整します。相手方の氏名や詳しい事情は書かずにお申し込みください。",
  "面談を申し込む",
  "tea",
  "543b48",
  "asanoha",
  () => [
    pick("相談分野", "契約・労働・相続・企業法務・その他"),
    date("面談希望日"),
    slot(),
    ...phone(),
  ],
);
add(
  "office",
  1,
  "社労士への労務相談",
  "HR advisory",
  "規模や課題に合わせてサービスをご案内します。",
  "相談を依頼する",
  "panel",
  "2a5366",
  "grid",
  () => [
    pick("従業員数", "1〜9名・10〜49名・50名以上", 6),
    pick("ご相談", "就業規則・給与計算・社会保険・顧問契約", 6),
    ...company(),
    memo("導入希望時期"),
  ],
);
add(
  "learning",
  2,
  "学習塾の体験授業",
  "Trial lesson",
  "保護者の方からお申し込みください。学年に合うクラスをご案内します。",
  "体験を申し込む",
  "pop",
  "294e99",
  "confetti",
  () => [
    pick("学年", "小学生・中学生・高校生", 6),
    pick("体験科目", "国語・算数／数学・英語・理科・社会", 6),
    radio("希望の形式", "個別指導・少人数クラス"),
    name("保護者のお名前"),
    email(),
    memo("希望の曜日"),
  ],
);
add(
  "learning",
  3,
  "オープンキャンパス",
  "Open campus",
  "見学したい分野と参加形式をお選びください。",
  "参加を申し込む",
  "poster",
  "4a3994",
  "split",
  () => [
    pick("希望学科", "デザイン・情報・国際・未定"),
    radio("参加形式", "来校・オンライン"),
    n("参加人数", 12, 1, 5),
    step(),
    ...kana(),
    email(12),
  ],
);
add(
  "learning",
  2,
  "ピアノ教室の見学",
  "Piano lessons",
  "初めての方も、久しぶりに演奏する方も歓迎します。",
  "見学を申し込む",
  "silk",
  "64365e",
  "frame",
  () => [
    radio("レッスン経験", "初めて・経験あり"),
    pick("希望コース", "子ども・大人・親子"),
    txt("希望の曜日と時間帯"),
    ...contact(),
  ],
);
add(
  "learning",
  3,
  "日本語教室の参加申込",
  "Japanese language class",
  "べんきょうしたいことと、さんかできる日をおしえてください。",
  "もうしこむ",
  "airy",
  "00635d",
  "dots",
  () => [
    radio("クラス", "はじめて・かんたんな会話・読み書き"),
    pick("ようび", "平日の夜・土曜日・日曜日"),
    name("なまえ"),
    email(),
    memo("べんきょうしたいこと"),
  ],
);
add(
  "care",
  2,
  "保育園の見学申込",
  "Nursery tour",
  "お子さまのお名前は不要です。保護者の方の連絡先をご記入ください。",
  "見学を申し込む",
  "soft",
  "925223",
  "confetti",
  () => [
    pick("入園時の年齢", "0歳・1歳・2歳・3歳以上"),
    date("見学希望日"),
    n("見学人数", 6, 1, 6),
    name("保護者のお名前"),
    tel(),
  ],
);
add(
  "care",
  1,
  "放課後クラブの利用相談",
  "After-school club",
  "通いたい曜日と利用開始の時期を伺います。",
  "利用について聞く",
  "pop",
  "2b6547",
  "scallop",
  () => [
    pick("学年", "未就学・小学1〜3年・小学4〜6年"),
    txt("希望曜日", 6),
    txt("利用開始希望月", 6),
    check("長期休みの利用を希望"),
    name("保護者のお名前"),
    email(),
  ],
);
add(
  "care",
  2,
  "介護施設の見学",
  "Care home tour",
  "ご家族だけの見学も承ります。担当者が電話で日程を調整します。",
  "日程の相談をする",
  "tea",
  "405e32",
  "grove",
  () => [
    date("見学希望日"),
    slot(),
    radio("参加者", "ご本人・ご家族・ご本人とご家族"),
    ...phone(),
  ],
);
add(
  "care",
  1,
  "家事代行のお見積もり",
  "Housekeeping quote",
  "利用したい頻度と地域に合わせてプランをご提案します。",
  "見積もりを依頼",
  "airy",
  "785037",
  "petals",
  () => [
    pick("作業", "掃除・料理・洗濯・複数の家事"),
    pick("頻度", "単発・週1回・隔週・月1回", 6),
    n("1回の時間数", 6, 1, 8),
    txt("ご利用の市区町村"),
    ...contact(),
  ],
);

// Digital, industrial and retail
add(
  "digital",
  1,
  "Webサイト制作の見積もり",
  "Website quote",
  "制作の目的とご予算を伺い、進め方をご提案します。",
  "制作を相談する",
  "poster",
  "303fb3",
  "grid",
  () => {
    const kind = radio("ご依頼", "新規制作・リニューアル");
    return [
      kind,
      when(kind, "リニューアル", f("url", "現在のサイトURL")),
      pick("ご予算", "30万円未満・30〜100万円・100万円以上・未定"),
      question("サイトで実現したいこと"),
      step("ご担当者"),
      ...company(),
    ];
  },
);
add(
  "digital",
  2,
  "クラウドサービスのデモ",
  "Software demo",
  "導入を検討しているチーム向けのオンラインデモです。",
  "デモを依頼する",
  "dusk",
  "5447bd",
  "orbit",
  () => [
    pick("利用予定人数", "1〜10名・11〜50名・51名以上"),
    date(),
    slot(),
    ...company(),
    memo("確認したい機能"),
  ],
);
add(
  "digital",
  1,
  "システム保守の相談",
  "IT maintenance",
  "現在の運用状況を教えてください。パスワードや秘密鍵は記載しないでください。",
  "保守について相談",
  "manual",
  "304762",
  "blueprint",
  () => [
    pick("対象", "Webアプリ・サーバー・業務システム"),
    radio("依頼の形", "単発・継続"),
    question("お困りのこと"),
    ...company(),
  ],
);
add(
  "digital",
  1,
  "ロゴ制作のご依頼",
  "Brand identity",
  "ブランドのこと、届けたい相手のことをお聞かせください。",
  "依頼内容を送る",
  "plain",
  "242328",
  "split",
  () => [
    txt("ブランド名"),
    question("ブランドが大切にしていること"),
    pick("主な用途", "Web・印刷・店舗看板・商品パッケージ"),
    file("参考イメージ（任意）"),
    ...contact(),
  ],
);
add(
  "factory",
  1,
  "金属加工の見積依頼",
  "Machining RFQ",
  "素材や数量に応じて、加工方法と納期をご案内します。",
  "見積もりを依頼",
  "manual",
  "304963",
  "blueprint",
  () => [
    section("加工条件"),
    pick("材質", "鉄・ステンレス・アルミ・その他", 6),
    n("数量（個）"),
    txt("加工内容"),
    file("公開可能な図面（PDF・任意）"),
    section("ご連絡先"),
    ...company(),
  ],
);
add(
  "factory",
  4,
  "サンプル取り寄せ",
  "Sample request",
  "ご希望の品番とお届け先を入力してください。",
  "サンプルを依頼",
  "panel",
  "355d58",
  "grid",
  () => [
    txt("品番", 8),
    n("点数", 4, 1, 5),
    ...company(),
    step("お届け先"),
    f("postal", "郵便番号", 12, true, "ハイフンなしの7桁"),
    f("address", "お届け先住所"),
    tel(12),
  ],
);
add(
  "factory",
  1,
  "卸取引のお問い合わせ",
  "Wholesale enquiry",
  "店舗でのお取り扱いをご検討の方へ。取引条件をご案内します。",
  "取引について聞く",
  "press",
  "514535",
  "none",
  () => [
    ...company(),
    radio("販売先", "実店舗・通販・両方"),
    f("url", "店舗のURL", 12, false),
    memo("ご希望の商品や数量"),
  ],
);
add(
  "factory",
  2,
  "工場見学の申込",
  "Factory tour",
  "安全な見学経路を準備するため、団体の人数をお知らせください。",
  "見学を申し込む",
  "poster",
  "83501d",
  "stripes",
  () => [
    date("見学希望日"),
    n("参加人数", 6, 1, 50),
    pick("見学の目的", "学校行事・研修・商談"),
    check("貸切バスで来場"),
    ...company(),
  ],
);
add(
  "store",
  4,
  "季節のギフト注文",
  "Seasonal gifts",
  "1箱3,500円の例です。送料とお支払い方法は折り返しご案内します。",
  "ギフトを申し込む",
  "tea",
  "813742",
  "asanoha",
  () => {
    const wrap = radio("包装", "通常・のし付き");
    return [
      ...amount("箱数", 3500),
      wrap,
      when(wrap, "のし付き", txt("のしの表書き")),
      ...contact(),
    ];
  },
);
add(
  "store",
  4,
  "再入荷のお知らせ",
  "Back in stock",
  "ご指定の商品が入荷したときに、メールでご案内します。",
  "お知らせを希望する",
  "plain",
  "3c4d34",
  "ribbon",
  () => [
    txt("商品名または品番"),
    txt("色・サイズ", 12, "例　ネイビー／M"),
    email(12),
  ],
);
add(
  "store",
  1,
  "返品・交換のご相談",
  "Returns and exchanges",
  "ご注文を確認し、返送手順をご案内します。カード番号は入力しないでください。",
  "相談内容を送る",
  "panel",
  "3a5582",
  "ribbon",
  () => [
    txt("注文番号"),
    radio("ご希望", "返品・交換・相談したい"),
    question("商品の状態や理由"),
    file("商品の写真（任意）"),
    email(12),
  ],
);
add(
  "store",
  5,
  "オンラインストアの感想",
  "Shop feedback",
  "お買い物のしやすさについて、率直なご意見をお聞かせください。",
  "回答を送る",
  "airy",
  "8b3959",
  "petals",
  () => {
    const reply = check("回答への返信を希望");
    return [
      f("rating", "探しやすさ（5が最高）"),
      pick("改善してほしいところ", "商品説明・検索・配送・決済・特になし"),
      memo("ご意見"),
      reply,
      when(reply, "1", email(12)),
    ];
  },
);

// Events, sports, transport and pets
add(
  "event",
  2,
  "ブライダルフェア予約",
  "Wedding fair",
  "おふたりのご希望に合わせて会場をご案内します。",
  "フェアを予約する",
  "silk",
  "805444",
  "petals",
  () => [
    date("見学希望日"),
    slot(),
    pick("招待人数", "家族のみ・30名まで・31〜80名・81名以上・未定"),
    check("試食を希望"),
    ...contact(),
  ],
);
add(
  "event",
  3,
  "ビジネスセミナー申込",
  "Business seminar",
  "会場またはオンラインでご参加いただけます。",
  "参加を申し込む",
  "panel",
  "28477f",
  "split",
  () => [
    radio("参加方法", "会場・オンライン"),
    ...company(),
    memo("登壇者への質問"),
    check("次回の案内を希望"),
  ],
);
add(
  "event",
  3,
  "ライブの取り置き",
  "Concert tickets",
  "当日受付でお伝えいただくお名前でお申し込みください。",
  "取り置きを依頼",
  "dusk",
  "963460",
  "stripes",
  () => [
    radio("公演", "昼公演・夜公演"),
    n("枚数", 4, 1, 6),
    name("受付名", 8),
    email(12),
    memo("会場への連絡事項"),
  ],
);
add(
  "event",
  2,
  "七五三の撮影予約",
  "Family photography",
  "ご家族の節目を写真に。ご希望の撮影場所をお選びください。",
  "撮影を相談する",
  "inn",
  "903e46",
  "asanoha",
  () => [
    radio("撮影場所", "スタジオ・出張撮影"),
    pick("お祝い", "三歳・五歳・七歳・きょうだい"),
    date("撮影希望日"),
    slot(),
    check("衣装レンタルを希望"),
    ...contact(),
  ],
);
add(
  "sport",
  2,
  "ヨガの体験レッスン",
  "Yoga practice",
  "初めての方も、ご自分のペースで参加できます。",
  "体験を予約する",
  "soft",
  "366856",
  "grove",
  () => [
    pick("クラス", "朝ヨガ・リラックス・ベーシック"),
    date("参加希望日", 12),
    check("マットを借りたい"),
    ...contact(),
  ],
);
add(
  "sport",
  2,
  "パーソナルジムの見学",
  "Gym visit",
  "見学とトレーニング体験からお選びいただけます。",
  "来店を申し込む",
  "dusk",
  "215da3",
  "grid",
  () => [
    radio("ご希望", "見学のみ・体験付き"),
    pick("利用したい時間", "出勤前・昼間・仕事帰り・休日"),
    date("来店希望日"),
    slot(),
    ...phone(),
  ],
);
add(
  "sport",
  3,
  "親子スポーツ教室",
  "Family sports",
  "保護者の方がお申し込みください。お子さまの氏名は不要です。",
  "親子で申し込む",
  "pop",
  "146278",
  "dots",
  () => [
    pick("種目", "体操・ボール遊び・かけっこ"),
    n("お子さまの人数", 6, 1, 4),
    n("保護者の人数", 6, 1, 4),
    name("保護者のお名前"),
    email(),
  ],
);
add(
  "sport",
  2,
  "テニスコート利用申込",
  "Court booking",
  "コートの空き状況を確認してご連絡します。",
  "空き状況を確認",
  "poster",
  "305d36",
  "blueprint",
  () => [
    date("利用日"),
    f("time", "開始時間", 6),
    n("時間数", 6, 1, 4),
    n("利用人数", 6, 1, 12),
    check("ラケットの貸し出しを希望"),
    ...contact(),
  ],
);
add(
  "auto",
  2,
  "車検のご予約",
  "Vehicle inspection",
  "車検証で満了日を確認してからお申し込みください。",
  "日程を相談する",
  "manual",
  "324664",
  "ribbon",
  () => [
    txt("メーカー・車種"),
    date("車検満了日"),
    date("入庫希望日"),
    radio("代車", "希望する・不要"),
    ...phone(),
  ],
);
add(
  "auto",
  1,
  "自動車の買取査定",
  "Car appraisal",
  "車種・年式などから、概算の査定額をご案内します。",
  "査定を申し込む",
  "panel",
  "71462c",
  "split",
  () => [
    txt("車種"),
    n("初度登録年（西暦）", 6, 1900, 2100),
    n("走行距離（km）", 6, 0, 999999),
    file("車両写真（ナンバーを隠してください）"),
    ...contact(),
  ],
);
add(
  "auto",
  2,
  "レンタカーの予約相談",
  "Car rental",
  "利用日とご希望の車両をお選びください。",
  "車両を問い合わせる",
  "airy",
  "005e8c",
  "sun",
  () => [
    date("出発日"),
    n("利用日数", 6, 1, 60),
    pick("車両タイプ", "軽自動車・コンパクト・ミニバン・ワゴン"),
    check("チャイルドシートを希望"),
    ...phone(),
  ],
);
add(
  "auto",
  1,
  "貸切バスの見積もり",
  "Charter bus",
  "出発地と目的地、ご利用人数をお知らせください。",
  "見積もりを依頼",
  "poster",
  "58428a",
  "orbit",
  () => [
    date("出発予定日"),
    n("人数", 6, 1, 500),
    txt("出発地", 6),
    txt("目的地", 6),
    radio("行程", "片道・往復・周遊"),
    step(),
    ...contact(),
    memo("立ち寄り先や希望の時間"),
  ],
);
add(
  "pet",
  2,
  "トリミングの予約",
  "Pet grooming",
  "犬種とご希望のケアをお知らせください。",
  "予約を申し込む",
  "soft",
  "864930",
  "scallop",
  () => [
    txt("犬種"),
    radio("コース", "シャンプー・カット・部分ケア"),
    date(),
    slot(),
    name("飼い主のお名前"),
    tel(),
  ],
);
add(
  "pet",
  2,
  "ペットホテルの宿泊相談",
  "Pet boarding",
  "お預かりする動物に合わせてお部屋の空きを確認します。",
  "空室を問い合わせる",
  "pop",
  "3d6537",
  "confetti",
  () => [
    pick("動物", "犬・猫・小動物", 6),
    n("頭数", 6, 1, 6),
    date("お預かり日"),
    n("泊数", 6, 1, 30),
    ...phone(),
  ],
);
add(
  "pet",
  2,
  "動物病院の来院予約",
  "Veterinary appointment",
  "一般診療の予約希望を受け付けます。急ぎの場合は直接お電話ください。",
  "来院希望を送る",
  "panel",
  "09666d",
  "dots",
  () => [
    radio("来院区分", "初めて・再診"),
    pick("動物の種類", "犬・猫・その他"),
    date(),
    slot(),
    name("飼い主のお名前"),
    tel(),
  ],
);
add(
  "pet",
  1,
  "ペットシッターのご相談",
  "Pet sitting",
  "お世話の内容と訪問エリアをお聞かせください。鍵の情報は不要です。",
  "訪問を相談する",
  "plain",
  "725137",
  "petals",
  () => [
    txt("訪問先の市区町村"),
    pick("ご希望", "お散歩・ごはん・留守中のお世話"),
    memo("動物の種類と頭数", "", true),
    ...contact(),
  ],
);

export function japaneseProject(i: number, base: Project): Project {
  const r = japanese[i],
    accent = "#" + r.hex,
    fields = r.fields();
  const skin: Skin = skins[r.skin];
  const pending = r.group === 2;
  const note = pending
    ? "担当者からの連絡をもってご予約が確定します。"
    : "送信内容を受け付けました。";
  const title = pending ? "ご希望を受け付けました" : "ありがとうございます";
  return {
    ...base,
    name: r.name,
    title: r.name,
    intro: r.intro,
    button: r.button,
    fields,
    lang: "ja",
    theme: {
      ...base.theme,
      font: "Gothic",
      line: "#bdc6d0",
      field: "#ffffff",
      size: 30,
      art: r.art,
      image: "",
      accent,
      focus: accent,
      hover: accent,
      ...skin,
    },
    confirm: r.group !== 5,
    success: { ...base.success, title, body: note },
    subject: "【" + r.name + "】受付のお知らせ",
    replyDesign: { ...base.replyDesign, title, color: accent },
    reply:
      r.name + "へのお申し込み・お問い合わせをありがとうございます。\n" + note,
  };
}
