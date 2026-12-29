// Built-in messages for the generated form, independent from the editor language.
// Custom labels, values and notification/screen text deliberately stay unchanged.
export const FORM_LOCALES = ["en", "ja", "zh-Hans", "zh-Hant", "ko", "es", "fr", "de", "pt-BR"] as const;
export type FormLocale = (typeof FORM_LOCALES)[number];
type OtherStrings = readonly [string,string,string,string,string,string,string];
// Values: Simplified Chinese, Traditional Chinese, Korean, Spanish, French,
// German, Brazilian Portuguese. English keys and Japanese literals are used by
// the render call sites, keeping their existing translations intact.
const messages = {
  "This form requires a secure HTTPS page. Please contact the site owner.": [
    "此表单需要安全的 HTTPS 页面。请联系网站管理员。",
    "此表單需要安全的 HTTPS 頁面。請聯絡網站管理員。",
    "이 양식에는 안전한 HTTPS 페이지가 필요합니다. 사이트 관리자에게 문의하세요.",
    "Este formulario requiere una página HTTPS segura. Contacta con el responsable del sitio.",
    "Ce formulaire nécessite une page HTTPS sécurisée. Contactez le responsable du site.",
    "Dieses Formular benötigt eine sichere HTTPS-Seite. Wenden Sie sich an den Websitebetreiber.",
    "Este formulário requer uma página HTTPS segura. Entre em contato com o responsável pelo site."
  ],
  "Choose…": [
    "请选择…",
    "請選擇…",
    "선택…",
    "Seleccionar…",
    "Choisir…",
    "Auswählen…",
    "Selecionar…"
  ],
  "Add": [
    "添加",
    "新增",
    "추가",
    "Añadir",
    "Ajouter",
    "Hinzufügen",
    "Adicionar"
  ],
  "Clear": [
    "清除",
    "清除",
    "지우기",
    "Borrar",
    "Effacer",
    "Löschen",
    "Limpar"
  ],
  "Back": [
    "返回",
    "返回",
    "뒤로",
    "Atrás",
    "Retour",
    "Zurück",
    "Voltar"
  ],
  "Step": [
    "步骤",
    "步驟",
    "단계",
    "Paso",
    "Étape",
    "Schritt",
    "Etapa"
  ],
  "Next": [
    "下一步",
    "下一步",
    "다음",
    "Siguiente",
    "Suivant",
    "Weiter",
    "Avançar"
  ],
  "Review": [
    "确认",
    "確認",
    "확인",
    "Revisar",
    "Vérifier",
    "Überprüfen",
    "Revisar"
  ],
  "Remove": [
    "移除",
    "移除",
    "삭제",
    "Eliminar",
    "Supprimer",
    "Entfernen",
    "Remover"
  ],
  "Receipt unconfirmed": [
    "接收状态未确认",
    "接收狀態未確認",
    "접수 결과 미확인",
    "Recepción sin confirmar",
    "Réception non confirmée",
    "Empfang nicht bestätigt",
    "Recebimento não confirmado"
  ],
  "Signed": [
    "已签名",
    "已簽名",
    "서명됨",
    "Firmado",
    "Signé",
    "Unterschrieben",
    "Assinado"
  ],
  "Yes": [
    "是",
    "是",
    "예",
    "Sí",
    "Oui",
    "Ja",
    "Sim"
  ],
  "Required": [
    "必填",
    "必填",
    "필수",
    "Obligatorio",
    "Obligatoire",
    "Pflichtfeld",
    "Obrigatório"
  ],
  "Couldn’t connect to the form. Your answers are still here. Try again.": [
    "无法连接到表单，您的回答仍在此处。请重试。",
    "無法連線至表單，您的回答仍保留在此。請重試。",
    "양식에 연결할 수 없습니다. 답변은 유지됩니다. 다시 시도하세요.",
    "No se pudo conectar con el formulario. Tus respuestas se conservan. Inténtalo de nuevo.",
    "Impossible de se connecter au formulaire. Vos réponses sont conservées. Réessayez.",
    "Keine Verbindung zum Formular. Ihre Antworten sind noch vorhanden. Versuchen Sie es erneut.",
    "Não foi possível conectar ao formulário. Suas respostas foram mantidas. Tente novamente."
  ],
  "Your session ended. Check that cookies are allowed, then submit again.": [
    "会话已结束。请确认允许 Cookie，然后再次提交。",
    "工作階段已結束。請確認允許 Cookie，然後再次送出。",
    "세션이 종료되었습니다. 쿠키가 허용되어 있는지 확인한 후 다시 제출하세요.",
    "Tu sesión ha terminado. Comprueba que las cookies estén permitidas y vuelve a enviar.",
    "Votre session a expiré. Vérifiez que les cookies sont autorisés, puis renvoyez le formulaire.",
    "Ihre Sitzung ist abgelaufen. Prüfen Sie, ob Cookies erlaubt sind, und senden Sie erneut.",
    "Sua sessão terminou. Verifique se os cookies estão permitidos e envie novamente."
  ],
  "Too many attempts. Wait 10 minutes and try again.": [
    "尝试次数过多。请等待 10 分钟后重试。",
    "嘗試次數過多。請等待 10 分鐘後重試。",
    "시도 횟수가 너무 많습니다. 10분 후 다시 시도하세요.",
    "Demasiados intentos. Espera 10 minutos y vuelve a intentarlo.",
    "Trop de tentatives. Attendez 10 minutes et réessayez.",
    "Zu viele Versuche. Warten Sie 10 Minuten und versuchen Sie es erneut.",
    "Muitas tentativas. Aguarde 10 minutos e tente novamente."
  ],
  "This form has reached its response limit.": [
    "此表单已达到回答数量上限。",
    "此表單已達回覆數量上限。",
    "이 양식의 응답 한도에 도달했습니다.",
    "Este formulario ha alcanzado su límite de respuestas.",
    "Ce formulaire a atteint sa limite de réponses.",
    "Die maximale Anzahl an Antworten für dieses Formular wurde erreicht.",
    "Este formulário atingiu o limite de respostas."
  ],
  "This form is outside its acceptance period.": [
    "当前不在表单的受理期间内。",
    "目前不在表單的受理期間內。",
    "이 양식은 현재 접수 기간이 아닙니다.",
    "Este formulario está fuera del período de recepción.",
    "Ce formulaire est en dehors de sa période de réception.",
    "Dieses Formular liegt außerhalb des Annahmezeitraums.",
    "Este formulário está fora do período de recebimento."
  ],
  "Complete the verification before submitting.": [
    "请在提交前完成验证。",
    "請在送出前完成驗證。",
    "제출하기 전에 인증을 완료하세요.",
    "Completa la verificación antes de enviar.",
    "Terminez la vérification avant d’envoyer.",
    "Schließen Sie die Überprüfung vor dem Absenden ab.",
    "Conclua a verificação antes de enviar."
  ],
  "Check your answers and attachments.": [
    "请检查您的回答和附件。",
    "請檢查您的回答與附件。",
    "답변과 첨부 파일을 확인하세요.",
    "Revisa tus respuestas y archivos adjuntos.",
    "Vérifiez vos réponses et pièces jointes.",
    "Prüfen Sie Ihre Antworten und Anhänge.",
    "Confira suas respostas e anexos."
  ],
  "Check with the recipient before submitting again to avoid duplicates.": [
    "为避免重复提交，请在再次提交前向接收方确认。",
    "為避免重複送出，請在再次送出前向接收方確認。",
    "중복 제출을 방지하려면 다시 제출하기 전에 접수처에 확인하세요.",
    "Para evitar duplicados, confirma con el destinatario antes de volver a enviar.",
    "Pour éviter les doublons, vérifiez auprès du destinataire avant de renvoyer.",
    "Um Duplikate zu vermeiden, fragen Sie vor dem erneuten Absenden beim Empfänger nach.",
    "Para evitar duplicatas, confirme com o destinatário antes de enviar novamente."
  ],
  "Enter a number within the calculation range.": [
    "请输入计算范围内的数字。",
    "請輸入計算範圍內的數字。",
    "계산 범위 내의 숫자를 입력하세요.",
    "Introduce un número dentro del rango de cálculo.",
    "Saisissez un nombre dans la plage de calcul.",
    "Geben Sie eine Zahl innerhalb des Berechnungsbereichs ein.",
    "Insira um número dentro do intervalo de cálculo."
  ],
  "Please sign here.": [
    "请在此处签名。",
    "請在此處簽名。",
    "여기에 서명하세요.",
    "Firma aquí.",
    "Signez ici.",
    "Bitte hier unterschreiben.",
    "Assine aqui."
  ],
  "Complete this field.": [
    "请填写或选择此项。",
    "請填寫或選擇此項。",
    "이 항목을 입력하거나 선택하세요.",
    "Completa este campo.",
    "Remplissez ce champ.",
    "Füllen Sie dieses Feld aus.",
    "Preencha este campo."
  ],
  "Enter a valid email address.": [
    "请输入有效的电子邮件地址。",
    "請輸入有效的電子郵件地址。",
    "유효한 이메일 주소를 입력하세요.",
    "Introduce una dirección de correo electrónico válida.",
    "Saisissez une adresse e-mail valide.",
    "Geben Sie eine gültige E-Mail-Adresse ein.",
    "Insira um endereço de e-mail válido."
  ],
  "Use full-width katakana.": [
    "请使用全角片假名。",
    "請使用全形片假名。",
    "전각 가타카나를 사용하세요.",
    "Usa katakana de ancho completo.",
    "Utilisez des katakana pleine chasse.",
    "Verwenden Sie Katakana in voller Breite.",
    "Use katakana de largura completa."
  ],
  "Enter 7 digits without a hyphen.": [
    "请输入不含连字符的 7 位数字。",
    "請輸入不含連字號的 7 位數字。",
    "하이픈 없이 숫자 7자리를 입력하세요.",
    "Introduce 7 dígitos sin guion.",
    "Saisissez 7 chiffres sans tiret.",
    "Geben Sie 7 Ziffern ohne Bindestrich ein.",
    "Insira 7 dígitos sem hífen."
  ],
  "Check the format and allowed range.": [
    "请检查格式和允许的范围。",
    "請檢查格式與允許的範圍。",
    "형식과 허용 범위를 확인하세요.",
    "Comprueba el formato y el rango permitido.",
    "Vérifiez le format et la plage autorisée.",
    "Prüfen Sie das Format und den zulässigen Bereich.",
    "Verifique o formato e o intervalo permitido."
  ],
  "Use a web address starting with https:// or http://.": [
    "请输入以 https:// 或 http:// 开头的网址。",
    "請輸入以 https:// 或 http:// 開頭的網址。",
    "https:// 또는 http://로 시작하는 웹 주소를 입력하세요.",
    "Usa una dirección web que empiece por https:// o http://.",
    "Utilisez une adresse web commençant par https:// ou http://.",
    "Verwenden Sie eine Webadresse, die mit https:// oder http:// beginnt.",
    "Use um endereço web que comece com https:// ou http://."
  ],
  "Use a whole number of up to 7 digits.": [
    "请输入最多 7 位的整数。",
    "請輸入最多 7 位的整數。",
    "최대 7자리의 정수를 입력하세요.",
    "Usa un número entero de hasta 7 dígitos.",
    "Utilisez un nombre entier de 7 chiffres au maximum.",
    "Verwenden Sie eine ganze Zahl mit bis zu 7 Ziffern.",
    "Use um número inteiro de até 7 dígitos."
  ],
  "Choose a non-empty PDF, PNG or JPEG up to 2 MB.": [
    "请选择不为空且不超过 2 MB 的 PDF、PNG 或 JPEG 文件。",
    "請選擇非空且不超過 2 MB 的 PDF、PNG 或 JPEG 檔案。",
    "비어 있지 않은 2 MB 이하의 PDF, PNG 또는 JPEG 파일을 선택하세요.",
    "Selecciona un archivo PDF, PNG o JPEG no vacío de hasta 2 MB.",
    "Choisissez un PDF, PNG ou JPEG non vide de 2 Mo maximum.",
    "Wählen Sie eine nicht leere PDF-, PNG- oder JPEG-Datei bis 2 MB aus.",
    "Selecione um PDF, PNG ou JPEG não vazio de até 2 MB."
  ],
  "Use up to 5 files including signatures.": [
    "包括签名在内，最多可添加 5 个文件。",
    "包含簽名在內，最多可新增 5 個檔案。",
    "서명을 포함해 최대 5개의 파일을 사용하세요.",
    "Puedes usar hasta 5 archivos, incluidas las firmas.",
    "Utilisez jusqu’à 5 fichiers, signatures comprises.",
    "Verwenden Sie insgesamt bis zu 5 Dateien einschließlich Unterschriften.",
    "Use até 5 arquivos, incluindo assinaturas."
  ],
  "Sending…": [
    "正在提交…",
    "正在送出…",
    "제출 중…",
    "Enviando…",
    "Envoi en cours…",
    "Wird gesendet…",
    "Enviando…"
  ],
  "Preview only · Nothing was sent.": [
    "仅预览 · 未提交任何内容。",
    "僅供預覽 · 未送出任何內容。",
    "미리보기 전용 · 제출되지 않았습니다.",
    "Solo vista previa · No se ha enviado nada.",
    "Aperçu uniquement · Rien n’a été envoyé.",
    "Nur Vorschau · Es wurde nichts gesendet.",
    "Somente prévia · Nada foi enviado."
  ]
} as const satisfies Record<string, OtherStrings>;
export type RuntimeMessage = keyof typeof messages;
export function runtimeText(locale: FormLocale, english: RuntimeMessage, japanese: string): string {
  if (locale === "en") return english;
  if (locale === "ja") return japanese;
  return messages[english][FORM_LOCALES.indexOf(locale) - 2] ?? english;
}
