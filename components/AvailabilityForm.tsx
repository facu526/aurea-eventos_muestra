"use client";

import { FormEvent, useEffect, useRef, useState } from "react";

type FormErrors = Record<string, string>;
type SubmitState = "idle" | "sending" | "success";

const eventTypes = ["Casamiento", "Fiesta de 15", "Cumpleaños", "Aniversario", "Evento corporativo", "Otro"];
const SEND_DELAY_MS = 850;

export function AvailabilityForm() {
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<SubmitState>("idle");
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitState === "sending") return;

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors: FormErrors = {};
    const required = ["name", "phone", "email", "eventType", "guests", "date", "salon"];

    required.forEach((field) => {
      if (!String(data.get(field) ?? "").trim()) nextErrors[field] = "Completá este campo.";
    });

    const email = String(data.get("email") ?? "");
    if (email && !/^\S+@\S+\.\S+$/.test(email)) nextErrors.email = "Ingresá un correo válido.";

    const guests = Number(data.get("guests"));
    if (guests && (guests < 20 || guests > 400)) nextErrors.guests = "Indicá entre 20 y 400 invitados.";

    const date = String(data.get("date") ?? "");
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (date && new Date(`${date}T00:00:00`) < today) nextErrors.date = "Elegí una fecha futura.";

    if (data.get("privacy") !== "on") nextErrors.privacy = "Necesitamos tu aceptación para responder la consulta.";

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitState("sending");
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      setSubmitState("success");
    }, SEND_DELAY_MS);
  }

  function handleReset() {
    setErrors({});
    setSubmitState("idle");
  }

  function errorFor(name: string) {
    return errors[name] ? <span className="field-error" id={`${name}-error`}>{errors[name]}</span> : null;
  }

  if (submitState === "success") {
    return (
      <div className="availability-form availability-form--success">
        <div className="form-success" role="status" aria-live="polite">
          <span className="form-success-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" focusable="false">
              <path d="m5 12 4 4L19 6" />
            </svg>
          </span>
          <strong>¡Gracias por escribirnos!</strong>
          <p>
            Recibimos tu consulta correctamente. Nuestro equipo se pondrá en contacto
            con vos dentro de las próximas 24 horas hábiles.
          </p>
          <button className="form-reset-button" type="button" onClick={handleReset}>
            Enviar otra consulta <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      className="availability-form"
      onSubmit={handleSubmit}
      noValidate
      aria-busy={submitState === "sending"}
    >
      <div className="form-field">
        <label htmlFor="name">Nombre y apellido</label>
        <input id="name" name="name" type="text" autoComplete="name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? "name-error" : undefined} />
        {errorFor("name")}
      </div>

      <div className="form-field">
        <label htmlFor="phone">Teléfono o WhatsApp</label>
        <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="Ej. 11 5555 5555" aria-invalid={Boolean(errors.phone)} aria-describedby={errors.phone ? "phone-error" : undefined} />
        {errorFor("phone")}
      </div>

      <div className="form-field">
        <label htmlFor="email">Correo</label>
        <input id="email" name="email" type="email" autoComplete="email" placeholder="nombre@correo.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? "email-error" : undefined} />
        {errorFor("email")}
      </div>

      <div className="form-field">
        <label htmlFor="eventType">Tipo de evento</label>
        <select id="eventType" name="eventType" defaultValue="" aria-invalid={Boolean(errors.eventType)} aria-describedby={errors.eventType ? "eventType-error" : undefined}>
          <option value="" disabled>Seleccioná una opción</option>
          {eventTypes.map((type) => <option key={type}>{type}</option>)}
        </select>
        {errorFor("eventType")}
      </div>

      <div className="form-field">
        <label htmlFor="guests">Cantidad estimada de invitados</label>
        <input id="guests" name="guests" type="number" inputMode="numeric" min="20" max="400" placeholder="Entre 20 y 400" aria-invalid={Boolean(errors.guests)} aria-describedby={errors.guests ? "guests-error" : undefined} />
        {errorFor("guests")}
      </div>

      <div className="form-field">
        <label htmlFor="date">Fecha deseada</label>
        <input id="date" name="date" type="date" aria-invalid={Boolean(errors.date)} aria-describedby={errors.date ? "date-error" : undefined} />
        {errorFor("date")}
      </div>

      <div className="form-field form-field--wide">
        <label htmlFor="salon">Salón de interés</label>
        <select id="salon" name="salon" defaultValue="" aria-invalid={Boolean(errors.salon)} aria-describedby={errors.salon ? "salon-error" : undefined}>
          <option value="" disabled>Seleccioná un salón</option>
          <option>Salón Áurea</option>
          <option>Salón Jardín</option>
          <option>Quiero que me asesoren</option>
        </select>
        {errorFor("salon")}
      </div>

      <div className="form-field form-field--full">
        <label htmlFor="message">Mensaje adicional <span>(opcional)</span></label>
        <textarea id="message" name="message" rows={4} placeholder="Contanos qué imaginás para tu evento." />
      </div>

      <div className="form-field form-field--full privacy-field">
        <label>
          <input type="checkbox" name="privacy" aria-invalid={Boolean(errors.privacy)} aria-describedby={errors.privacy ? "privacy-error" : undefined} />
          <span>Acepto que Áurea Eventos use estos datos únicamente para responder mi consulta.</span>
        </label>
        {errorFor("privacy")}
      </div>

      <div className="form-actions form-field--full">
        <button className="button button--clay" type="submit" disabled={submitState === "sending"}>
          {submitState === "sending" ? "Enviando..." : "Enviar consulta"}
          {submitState !== "sending" && <span aria-hidden="true">→</span>}
        </button>
      </div>
    </form>
  );
}
