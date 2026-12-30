
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "@tanstack/react-router";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { submitRequest } from "@/lib/requests.functions";
import { requestSchema } from "@/lib/request-schema";
import { EMAIL, SERVICES, whatsappLink } from "@/content/site";
import { FORM_COPY, FORM_FIELDS } from "@/content/feedback";

type Fields = {
  fullName: string;
  country: string;
  email: string;
  whatsapp: string;
  replyBy: "email" | "whatsapp";
  whoToVisit: string;
  location: string;
  service: string;
  timing: string;
  preferredDate: string;
  preferredTime: string;
  budget: string;
  details: string;
  consent: boolean;
  website: string;
};

const EMPTY: Fields = {
  fullName: "",
  country: "",
  email: "",
  whatsapp: "",
  replyBy: "email",
  whoToVisit: "",
  location: "",
  service: "",
  timing: "",
  preferredDate: "",
  preferredTime: "",
  budget: "",
  details: "",
  consent: false,
  website: "",
};

const DRAFT_KEY = "rr_request_draft";

function todayLocal() {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function formatDate(value: string) {
  if (!value) return "Not selected";

  const [year, month, day] = value.split("-").map(Number);
  if (year === undefined || month === undefined || day === undefined) return value;

  return new Date(year, month - 1, day).toLocaleDateString("en-KE", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(value: string) {
  if (!value) return "Not selected";

  const [hours, minutes] = value.split(":").map(Number);

  return new Date(2000, 0, 1, hours, minutes).toLocaleTimeString("en-KE", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });
}

export function RequestForm({
  selectedService = "",
}: {
  selectedService?: string;
}) {
  const [v, setV] = useState<Fields>({
    ...EMPTY,
    service: selectedService,
  });

  const [saveDraft, setSaveDraft] = useState(false);
  const [step, setStep] = useState(0);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const [calendarEnabled, setCalendarEnabled] = useState(false);

  const send = useServerFn(submitRequest);
  const mutation = useMutation({ mutationFn: send });

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (!raw) return;

      const parsed = JSON.parse(raw) as Partial<Fields>;

      setV((old) => ({
        ...old,
        ...parsed,
        service: selectedService || parsed.service || old.service,
        consent: false,
        website: "",
      }));

      setCalendarEnabled(
        Boolean(parsed.preferredDate || parsed.preferredTime)
      );

      setSaveDraft(true);
    } catch {
      // Ignore invalid saved drafts.
    }
  }, [selectedService]);

  useEffect(() => {
    try {
      if (saveDraft) {
        const { consent: _, website: __, ...rest } = v;
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify(rest));
      } else {
        window.localStorage.removeItem(DRAFT_KEY);
      }
    } catch {
      // Ignore local storage errors.
    }
  }, [saveDraft, v]);

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) => {
    setV((old) => ({ ...old, [key]: value }));
  };

  const toggleCalendar = (enabled: boolean) => {
    setCalendarEnabled(enabled);

    if (!enabled) {
      set("preferredDate", "");
      set("preferredTime", "");

      setErrors((old) => ({
        ...old,
        preferredDate: "",
        preferredTime: "",
      }));
    }
  };

  const validate = (stage: number) => {
    const parsed = requestSchema.safeParse(v);

    const relevant = FORM_FIELDS
      .filter((f) => f.step === stage)
      .map((f) => f.key as string);

    if (calendarEnabled && stage === 1) {
      relevant.push("preferredDate", "preferredTime");
    }

    if (stage === 2) {
      relevant.push("consent", "website");
    }

    const next: Record<string, string> = {};

    if (!parsed.success) {
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");

        if (
          (stage === 2 || relevant.includes(key)) &&
          !next[key]
        ) {
          next[key] = issue.message;
        }
      }
    }

    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const onSubmit = (event: FormEvent) => {
    event.preventDefault();

    if (step < 2) {
      if (validate(step)) {
        setStep(step + 1);
      }
      return;
    }

    setFailed(false);

    if (!validate(2)) return;

    const parsed = requestSchema.safeParse(v);
    if (!parsed.success) return;

    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          setFailed(!res.ok);
        },
        onError: () => setFailed(true),
      }
    );
  };

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div
        role="status"
        className="border border-forest/25 bg-card p-8 md:p-12"
      >
        <h2 className="text-4xl text-forest">
          {FORM_COPY.success}
        </h2>

        <p className="mt-5 text-xl font-medium">
          Reference: {mutation.data.reference}
        </p>

        <p className="mt-4">
          We reply within 24 hours to confirm your needs and prepare a
          personalised quotation.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="min-w-0 space-y-8"
    >
      <ol
        aria-label="Request progress"
        className="grid grid-cols-3 gap-3"
      >
        {FORM_COPY.steps.map((s, i) => (
          <li
            key={s}
            aria-current={step === i ? "step" : undefined}
            className={`border-b-2 pb-3 text-sm ${
              step === i
                ? "border-gold-deep text-forest"
                : "border-forest/20 text-muted-foreground"
            }`}
          >
            {i + 1}. {s}
          </li>
        ))}
      </ol>

      <div className="hidden" aria-hidden="true">
        <label>
          Website
          <input
            tabIndex={-1}
            autoComplete="off"
            value={v.website}
            onChange={(e) => set("website", e.target.value)}
          />
        </label>
      </div>

      <div className="grid gap-8 md:grid-cols-2">
        {FORM_FIELDS
          .filter((f) => f.step === step && f.key !== "timing")
          .map((f) => (
            <label key={f.key} className="block">
              <span className="eyebrow text-forest">
                {f.label}
              </span>

              {f.key === "service" ? (
                <select
                  className="field"
                  value={v.service}
                  onChange={(e) => set("service", e.target.value)}
                  aria-invalid={!!errors[f.key]}
                >
                  <option value="">Please choose</option>

                  {selectedService &&
                    !SERVICES.some((s) => s.title === selectedService) && (
                      <option>{selectedService}</option>
                    )}

                  {SERVICES.map((s) => (
                    <option key={s.slug}>{s.title}</option>
                  ))}
                </select>
              ) : f.key === "details" ? (
                <textarea
                  className="field min-h-28"
                  value={v.details}
                  onChange={(e) => set("details", e.target.value)}
                />
              ) : (
                <input
                  className="field"
                  type={
                    f.key === "email"
                      ? "email"
                      : f.key === "whatsapp"
                        ? "tel"
                        : "text"
                  }
                  autoComplete={
                    f.key === "email"
                      ? "email"
                      : f.key === "fullName"
                        ? "name"
                        : f.key === "whatsapp"
                          ? "tel"
                          : f.key === "country"
                            ? "country-name"
                            : "off"
                  }
                  value={v[f.key as keyof Fields] as string}
                  onChange={(e) =>
                    set(f.key as keyof Fields, e.target.value as never)
                  }
                  aria-invalid={!!errors[f.key]}
                  aria-describedby={
                    errors[f.key] ? `${f.key}-error` : undefined
                  }
                />
              )}

              {errors[f.key] && (
                <span
                  id={`${f.key}-error`}
                  role="alert"
                  className="mt-2 block text-sm text-destructive"
                >
                  {errors[f.key]}
                </span>
              )}
            </label>
          ))}
      </div>

      {/* Optional calendar selection */}
      {step === 1 && (
        <section className="border border-forest/20 bg-card p-5 md:p-7 space-y-5">
          <div>
            <p className="eyebrow text-gold-deep">
              Preferred timing
            </p>

            <h3 className="mt-2 text-2xl text-forest">
              Choose a convenient time
            </h3>

            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Would you prefer us to contact you on a particular
              date and time? You can select one below.
              This is optional and will be confirmed by our team.
            </p>
          </div>

          <label className="flex items-start gap-3 cursor-pointer">
            <input
              type="checkbox"
              checked={calendarEnabled}
              onChange={(e) => toggleCalendar(e.target.checked)}
              className="mt-1 size-5 shrink-0"
            />

            <span className="font-medium text-forest">
              I'd like to choose my preferred date and time.
            </span>
          </label>

          {calendarEnabled && (
            <div className="grid gap-5 sm:grid-cols-2">
              <label className="block">
                <span className="eyebrow text-forest">
                  Select date
                </span>

                <input
                  type="date"
                  className="field"
                  min={todayLocal()}
                  value={v.preferredDate}
                  onChange={(e) =>
                    set("preferredDate", e.target.value)
                  }
                  required={calendarEnabled}
                  aria-invalid={!!errors["preferredDate"]}
                />

                {errors["preferredDate"] && (
                  <span
                    role="alert"
                    className="mt-2 block text-sm text-destructive"
                  >
                    {errors["preferredDate"]}
                  </span>
                )}
              </label>

              <label className="block">
                <span className="eyebrow text-forest">
                  Select time (EAT)
                </span>

                <input
                  type="time"
                  className="field"
                  value={v.preferredTime}
                  onChange={(e) =>
                    set("preferredTime", e.target.value)
                  }
                  required={calendarEnabled}
                  aria-invalid={!!errors["preferredTime"]}
                />

                {errors["preferredTime"] && (
                  <span
                    role="alert"
                    className="mt-2 block text-sm text-destructive"
                  >
                    {errors["preferredTime"]}
                  </span>
                )}
              </label>
            </div>
          )}

          {calendarEnabled && v.preferredDate && v.preferredTime && (
            <div className="border border-forest/20 bg-background p-4">
              <p className="text-sm font-medium text-forest">
                Your preferred selection
              </p>

              <p className="mt-2 text-sm">
                {formatDate(v.preferredDate)}
              </p>

              <p className="mt-1 text-sm">
                {formatTime(v.preferredTime)} EAT
              </p>

              <p className="mt-3 text-xs text-muted-foreground">
                Your preferred time is subject to confirmation
                by Roots & Runs.
              </p>
            </div>
          )}
        </section>
      )}

      {step === 0 && (
        <fieldset>
          <legend className="eyebrow">
            How should we reply?
          </legend>

          <div className="mt-3 flex gap-6">
            {(["email", "whatsapp"] as const).map((r) => (
              <label key={r} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="replyBy"
                  checked={v.replyBy === r}
                  onChange={() => set("replyBy", r)}
                />

                {r === "email" ? "By email" : "On WhatsApp"}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      {step === 2 && (
        <>
          <h2 className="text-2xl text-forest">
            {FORM_COPY.steps[2]}
          </h2>

          <p>{FORM_COPY.review}</p>

          <dl className="divide-y divide-forest/15">
            {FORM_FIELDS
              .filter((f) => f.key !== "timing")
              .map((f) => (
                <div
                  key={f.key}
                  className="grid gap-2 py-3 sm:grid-cols-2"
                >
                  <dt className="font-medium">{f.label}</dt>
                  <dd className="whitespace-pre-wrap break-words">
                    {v[f.key as keyof Fields] || "Not provided"}
                  </dd>
                </div>
              ))}

            <div className="py-3">
              <dt className="font-medium">Preferred calendar date</dt>
              <dd>{formatDate(v.preferredDate)}</dd>
            </div>

            <div className="py-3">
              <dt className="font-medium">Preferred calendar time</dt>
              <dd>
                {v.preferredTime
                  ? `${formatTime(v.preferredTime)} EAT`
                  : "Not selected"}
              </dd>
            </div>

            <div className="py-3">
              Reply by: {v.replyBy}
            </div>
          </dl>

          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              checked={v.consent}
              onChange={(e) => set("consent", e.target.checked)}
              className="mt-1 size-5 shrink-0"
            />

            <span className="text-sm">
              {FORM_COPY.consent}
            </span>
          </label>

          {errors["consent"] && (
            <p role="alert" className="text-destructive">
              {errors["consent"]}
            </p>
          )}

          <Link to="/privacy" className="inline-block text-sm underline">
            Privacy policy
          </Link>
        </>
      )}

      <label className="flex items-center gap-3 text-sm text-forest">
        <input
          type="checkbox"
          checked={saveDraft}
          onChange={(e) => setSaveDraft(e.target.checked)}
          className="size-4 shrink-0"
        />

        <span>{FORM_COPY.saveDetails}</span>
      </label>

      <div className="flex flex-wrap gap-4">
        {step > 0 && (
          <button
            type="button"
            className="btn btn-line-dark"
            disabled={mutation.isPending}
            onClick={() => {
              setStep(step - 1);
              setErrors({});
            }}
          >
            {FORM_COPY.back}
          </button>
        )}

        <button
          type="submit"
          className="btn btn-gold"
          disabled={mutation.isPending}
        >
          {mutation.isPending
            ? FORM_COPY.sending
            : step < 2
              ? FORM_COPY.next
              : FORM_COPY.send}
        </button>
      </div>

      <a
        href={whatsappLink(v.service || "a service")}
        target="_blank"
        rel="noreferrer"
        className="inline-block text-sm text-forest underline"
      >
        Chat on WhatsApp
      </a>

      {failed && (
        <p role="alert" className="text-destructive">
          {FORM_COPY.failure}{" "}
          <a href={`mailto:${EMAIL}`} className="underline">
            {EMAIL}
          </a>
        </p>
      )}
    </form>
  );
}
