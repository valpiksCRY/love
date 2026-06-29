const form = document.querySelector("#proposalForm");
const maybeButton = document.querySelector("#maybeButton");
const downloadButton = document.querySelector("#downloadButton");
const resultMessage = document.querySelector("#resultMessage");
const sendStatus = document.querySelector("#sendStatus");
const certName = document.querySelector("#certName");
const certTerm = document.querySelector("#certTerm");
const certDate = document.querySelector("#certDate");
const certWish = document.querySelector("#certWish");
const certTerms = document.querySelector("#certTerms");
const brideSignature = document.querySelector("#brideSignature");
const certificateText = document.querySelector("#certificateText");
const toast = document.querySelector("#toast");

const telegramUsername = "PASTE_YOUR_TELEGRAM_USERNAME";
const formspreeEndpoint = "https://formspree.io/f/maqgbjqk";

const today = new Intl.DateTimeFormat("ru-RU", {
	day: "numeric",
	month: "long",
	year: "numeric",
}).format(new Date());

certDate.textContent = today;

function showToast(text) {
	toast.textContent = text;
	toast.classList.add("is-visible");
	window.setTimeout(() => toast.classList.remove("is-visible"), 2200);
}

function buildPayload(status) {
	const data = new FormData(form);
	const name = (data.get("name") || "Имя не указано").toString().trim() || "Имя не указано";
	const term = data.get("term").toString();
	const wish = (data.get("wish") || "Без комментария").toString().trim();
	const terms = data.getAll("terms");

	return {
		name,
		term,
		wish,
		terms,
		status,
		date: today,
	};
}

function escapeHtml(value) {
	return value
		.toString()
		.replaceAll("&", "&amp;")
		.replaceAll("<", "&lt;")
		.replaceAll(">", "&gt;")
		.replaceAll('"', "&quot;")
		.replaceAll("'", "&#039;");
}

function getCertificateText(status) {
	return status === "Да"
		? "Настоящим подтверждается намерение быть рядом, выбирать друг друга и строить общее будущее."
		: "Заявление сохранено в статусе ожидания. Окончательное решение может быть принято позднее.";
}

function buildCertificateHtml(payload) {
	const terms = payload.terms.length ? payload.terms.join(", ") : "Условия не выбраны";
	const brideSignature = payload.name === "Имя не указано" ? "Подписано" : payload.name;

	return `<!doctype html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Свидетельство Love.gov</title>
</head>
<body style="margin:0;background:#f5efe4;color:#171717;font-family:Arial,sans-serif;">
  <main style="max-width:760px;margin:0 auto;padding:18px;">
    <section style="border:1px solid #e6dac8;border-radius:8px;background:#fffdf8;padding:28px;box-shadow:0 20px 50px rgba(32,20,12,.12);">
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;">
        <span style="border:1px solid #e6dac8;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:800;color:#68635e;">ДОКУМЕНТ N 01-LOVE</span>
        <span style="border:1px solid #e6dac8;border-radius:999px;padding:7px 12px;font-size:12px;font-weight:800;color:#68635e;">ЛИЧНОЕ ДЕЛО</span>
      </div>
      <p style="margin:0 0 12px;color:#6c8265;font-size:12px;font-weight:800;letter-spacing:.12em;text-transform:uppercase;">Свидетельство</p>
      <h1 style="margin:0;font-family:Georgia,serif;font-size:56px;line-height:.95;">Заявление принято</h1>
      <p style="margin:18px 0 0;color:#68635e;font-size:20px;line-height:1.55;">${escapeHtml(getCertificateText(payload.status))}</p>
      <dl style="display:grid;grid-template-columns:repeat(3,1fr);gap:12px;margin:32px 0 0;">
        <div style="border-top:1px solid #e6dac8;padding-top:12px;">
          <dt style="color:#68635e;font-size:12px;font-weight:800;text-transform:uppercase;">Невеста</dt>
          <dd style="margin:6px 0 0;font-size:19px;">${escapeHtml(payload.name)}</dd>
        </div>
        <div style="border-top:1px solid #e6dac8;padding-top:12px;">
          <dt style="color:#68635e;font-size:12px;font-weight:800;text-transform:uppercase;">Срок</dt>
          <dd style="margin:6px 0 0;font-size:19px;">${escapeHtml(payload.term)}</dd>
        </div>
        <div style="border-top:1px solid #e6dac8;padding-top:12px;">
          <dt style="color:#68635e;font-size:12px;font-weight:800;text-transform:uppercase;">Дата</dt>
          <dd style="margin:6px 0 0;font-size:19px;">${escapeHtml(payload.date)}</dd>
        </div>
        <div style="grid-column:1/-1;border-top:1px solid #e6dac8;padding-top:12px;">
          <dt style="color:#68635e;font-size:12px;font-weight:800;text-transform:uppercase;">Комментарий</dt>
          <dd style="margin:6px 0 0;font-size:19px;line-height:1.4;">${escapeHtml(payload.wish)}</dd>
        </div>
        <div style="grid-column:1/-1;border-top:1px solid #e6dac8;padding-top:12px;">
          <dt style="color:#68635e;font-size:12px;font-weight:800;text-transform:uppercase;">Условия</dt>
          <dd style="margin:6px 0 0;font-size:19px;line-height:1.4;">${escapeHtml(terms)}</dd>
        </div>
      </dl>
      <div style="display:grid;grid-template-columns:1fr 1fr 110px;gap:14px;align-items:end;margin-top:28px;">
        <div>
          <div style="height:44px;border-bottom:1px solid #b9aa98;color:#7d342f;font-family:Georgia,serif;font-size:28px;font-style:italic;">${escapeHtml(brideSignature)}</div>
          <strong style="display:block;margin-top:7px;color:#68635e;font-size:11px;text-transform:uppercase;">Подпись невесты</strong>
        </div>
        <div>
          <div style="height:44px;border-bottom:1px solid #b9aa98;color:#7d342f;font-family:Georgia,serif;font-size:28px;font-style:italic;">Данил</div>
          <strong style="display:block;margin-top:7px;color:#68635e;font-size:11px;text-transform:uppercase;">Подпись жениха</strong>
        </div>
        <div style="width:96px;height:96px;display:grid;place-items:center;border:4px double rgba(185,63,57,.72);border-radius:50%;color:#b93f39;font-weight:800;text-transform:uppercase;transform:rotate(-13deg);">Принято</div>
      </div>
    </section>
  </main>
</body>
</html>`;
}

function updateCertificate(payload) {
	certName.textContent = payload.name;
	certTerm.textContent = payload.term;
	certWish.textContent = payload.wish;
	certTerms.textContent = payload.terms.length ? payload.terms.join(", ") : "Условия не выбраны";
	brideSignature.textContent = payload.name === "Имя не указано" ? "Подписано" : payload.name;
	certificateText.textContent = getCertificateText(payload.status);
}

function updateMessage(payload) {
	const terms = payload.terms.length ? payload.terms.join(", ") : "условия не выбраны";
	const message = [
		"Ответ на заявление Love.gov",
		`Статус: ${payload.status}`,
		`Невеста: ${payload.name}`,
		`Срок действия: ${payload.term}`,
		`Условия: ${terms}`,
		`Комментарий: ${payload.wish}`,
		`Дата: ${payload.date}`,
	].join("\n");

	resultMessage.value = message;

	if (telegramUsername !== "PASTE_YOUR_TELEGRAM_USERNAME") {
		resultMessage.value = `${message}\n\nTelegram жениха: @${telegramUsername}`;
	}
}

function setSendStatus(text, state) {
	sendStatus.textContent = text;
}

function goToCertificate() {
	const certificateSection = document.querySelector("#certificate");
	history.replaceState(null, "", "#certificate");
	certificateSection.scrollIntoView({ behavior: "auto", block: "start" });
}

async function sendToFormspree(payload) {
	if (formspreeEndpoint === "PASTE_YOUR_FORMSPREE_ENDPOINT") {
		setSendStatus("Отправка не настроена", "error");
		showToast("Отправка не настроена");
		return;
	}

	setSendStatus("Ответ отправляется", "");

	const response = await fetch(formspreeEndpoint, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
		},
		body: JSON.stringify({
			_subject: "Новое заявление Love.gov",
			certificate_html: buildCertificateHtml(payload),
			certificate_text: resultMessage.value,
			status: payload.status,
			name: payload.name,
			term: payload.term,
			terms: payload.terms.join(", "),
			wish: payload.wish,
			date: payload.date,
			message: resultMessage.value,
		}),
	});

	if (!response.ok) {
		let details = "Formspree request failed";
		try {
			const data = await response.json();
			details = data.errors?.map((error) => error.message).join(", ") || details;
		} catch {
			// Keep the generic message when the service does not return JSON.
		}
		throw new Error(details);
	}

	setSendStatus("Ответ отправлен", "ok");
	showToast("Ответ отправлен");
}

async function handleDecision(status) {
	const payload = buildPayload(status);
	updateCertificate(payload);
	updateMessage(payload);
	localStorage.setItem("proposalResult", JSON.stringify(payload));
	goToCertificate();
	showToast(status === "Да" ? "Заявление подписано" : "Ответ сохранен");

	try {
		await sendToFormspree(payload);
	} catch (error) {
		setSendStatus("Отправка не прошла. Проверь Formspree.", "error");
		showToast("Отправка не прошла");
		console.error(error);
	}
}

form.addEventListener("submit", (event) => {
	event.preventDefault();
	handleDecision("Да");
});

maybeButton.addEventListener("click", () => {
	handleDecision("Нужно подумать");
});

downloadButton.addEventListener("click", async () => {
	if (!window.html2canvas) {
		showToast("Не удалось загрузить сохранение");
		return;
	}

	const certificate = document.querySelector(".certificate");
	downloadButton.disabled = true;
	downloadButton.textContent = "Готовлю PNG...";
	certificate.classList.add("is-exporting");

	try {
		await document.fonts.ready;
		const canvas = await window.html2canvas(certificate, {
			backgroundColor: "#fffaf1",
			scale: Math.min(window.devicePixelRatio || 2, 3),
			useCORS: true,
		});

		const link = document.createElement("a");
		link.download = "love-certificate.png";
		link.href = canvas.toDataURL("image/png");
		link.click();
		showToast("Сертификат скачан");
	} catch {
		showToast("Не удалось скачать сертификат");
	} finally {
		certificate.classList.remove("is-exporting");
		downloadButton.disabled = false;
		downloadButton.textContent = "Скачать сертификат";
	}
});

const saved = localStorage.getItem("proposalResult");
if (saved) {
	try {
		const payload = JSON.parse(saved);
		updateCertificate(payload);
		updateMessage(payload);
	} catch {
		localStorage.removeItem("proposalResult");
	}
} else {
	updateMessage(buildPayload("Пока не отправлено"));
}
