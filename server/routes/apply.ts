import type { RequestHandler } from "express";
import type { ApplicationRequest, ApplicationResponse } from "@shared/api";

const STORE_LABELS: Record<string, string> = {
  store1: "ул. Труда, 28б",
  store2: "ул. Советская, 193",
  store3: "��л. Советская, 185",
  store4: "ул. Карла Маркса, 164",
  store5: "ул. Карла Маркса, 168",
  store6: "ул. Галиуллина, 37",
  store7: "ул. Доменщиков, 3",
  store8: "ул. Ленинградская, 27",
};

const TELEGRAM_CHATS: Record<string, string> = {
  store1: "-1002995694689",
  store2: "-4879934514",
  store3: "-1002959929934",
  store4: "-1002907028233",
  store5: "-1002719686379",
  store6: "-1002763893387",
  store7: "-4836748542",
  store8: "-1002551606454",
};

async function sendTelegram(botToken: string, chatId: string, text: string) {
  const url = `https://api.telegram.org/bot${botToken}/sendMessage`;
  const r = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ chat_id: chatId, text }),
  });
  if (!r.ok) {
    const body = await r.text().catch(() => "");
    console.error("Telegram API error", r.status, body);
  }
  return r.ok;
}

export const handleApply: RequestHandler = async (req, res) => {
  const body = req.body as ApplicationRequest | undefined;

  if (!body) {
    return res.status(400).json({ ok: false, message: "Пустое тело запроса" } satisfies ApplicationResponse);
  }

  const { fullName, phone, position, hasExperience, experienceComment, contactTime, age, social, gender, address, education, specialty, yearIn, yearOut, experience, store } = body;

  if (!fullName || !phone || !position) {
    return res.status(400).json({ ok: false, message: "Заполните обязательные поля" } satisfies ApplicationResponse);
  }

  const payload = {
    fullName,
    phone,
    age: age ?? null,
    social: social ?? "",
    gender: gender ?? "",
    address: address ?? "",
    education: education ?? "",
    specialty: specialty ?? "",
    yearIn: yearIn ?? "",
    yearOut: yearOut ?? "",
    position,
    store: store ?? "",
    storeLabel: STORE_LABELS[store ?? ""] ?? "",
    experience: experience ?? (hasExperience ? "Да" : "Нет"),
    hasExperience,
    experienceComment: experienceComment ?? "",
    contactTime: contactTime ?? "",
    submittedAt: new Date().toISOString(),
  };

  // Optional Google Sheets/AppScript/Make/Zapier webhook forwarding
  const webhook = process.env.GOOGLE_SHEETS_WEBHOOK_URL || process.env.FORM_WEBHOOK_URL;
  try {
    if (webhook) {
      const controller = new AbortController();
      const id = setTimeout(() => controller.abort(), 10_000);
      try {
        const r = await fetch(webhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
          signal: controller.signal,
        });
        clearTimeout(id);
        if (!r.ok) {
          console.error("Webhook error", r.status, await r.text());
        }
      } catch (err) {
        console.error("Webhook request failed", err);
      }
    } else {
      console.log("Application submission (no webhook configured):", payload);
    }

    // Telegram dispatch based on selected store
    const botToken = process.env.TELEGRAM_BOT_TOKEN;
    const chatId = payload.store ? TELEGRAM_CHATS[payload.store] : undefined;
    if (botToken && chatId) {
      const text = [
        "📋 Новая анкета:",
        "",
        `ФИО: ${payload.fullName}`,
        `Телефон: ${payload.phone}`,
        payload.age ? `Возраст: ${payload.age}` : undefined,
        payload.social ? `Соцсеть: ${payload.social}` : undefined,
        payload.gender ? `Пол: ${payload.gender}` : undefined,
        payload.address ? `Адрес: ${payload.address}` : undefined,
        payload.education ? `Образование: ${payload.education}` : undefined,
        payload.specialty ? `Специальность: ${payload.specialty}` : undefined,
        payload.yearIn || payload.yearOut ? `Учёба: ${payload.yearIn ?? ""} - ${payload.yearOut ?? ""}` : undefined,
        `Должность: ${payload.position}`,
        `Опыт работы: ${payload.experience}`,
        payload.experienceComment ? `Комментарий: ${payload.experienceComment}` : undefined,
        `Магазин: ${payload.store} ${payload.storeLabel ? `— ${payload.storeLabel}` : ""}`,
      ].filter(Boolean).join("\n");
      try {
        const ok = await sendTelegram(botToken, chatId, text);
        if (!ok) console.error("Telegram send returned not ok");
      } catch (err) {
        console.error("Telegram send failed", err);
      }
    }

    const message: ApplicationResponse = { ok: true, message: "Анкета успешно отправлена" };
    return res.status(200).json(message);
  } catch (error) {
    console.error("Apply route error", error);
    return res.status(500).json({ ok: false, message: "Не удалось отправить анкету" } satisfies ApplicationResponse);
  }
};
