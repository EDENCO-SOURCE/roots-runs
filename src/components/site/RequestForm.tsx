import { useState, type FormEvent, type ReactNode } from "react";
import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, Check } from "lucide-react";
import { submitRequest } from "@/lib/requests.functions";
import { requestSchema } from "@/lib/request-schema";
import { EMAIL, SERVICES } from "@/content/site";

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
  budget: string;
  details: string;
  consent: boolean;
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
  budget: "",
  details: "",
  consent: false,
};

function Field({
  label,
  error,
  children,
  optional,
}: {
  label: string;
  error: string | undefined;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label className="block">
      <span className="eyebrow text-forest">
        {label}
        {optional ? <span className="ml-2 normal-case tracking-normal text-muted-foreground">(optional)</span> : null}
      </span>
      <span className="mt-1 block">{children}</span>
      {error ? <span className="mt-2 block text-sm text-destructive">{error}</span> : null}
    </label>
  );
}

export function RequestForm() {
  const [v, setV] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [failed, setFailed] = useState(false);
  const send = useServerFn(submitRequest);
  const mutation = useMutation({ mutationFn: send });

  const set = <K extends keyof Fields>(key: K, value: Fields[K]) =>
    setV((old) => ({ ...old, [key]: value }));

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    setFailed(false);
    const parsed = requestSchema.safeParse(v);
    if (!parsed.success) {
      const next: Record<string, string> = {};
      for (const issue of parsed.error.issues) {
        const key = String(issue.path[0] ?? "");
        if (key && !next[key]) next[key] = issue.message;
      }
      if (v.replyBy === "whatsapp" && !v.whatsapp.trim()) {
        next["whatsapp"] = "Please add your WhatsApp number.";
      }
      setErrors(next);
      return;
    }
    if (v.replyBy === "whatsapp" && !v.whatsapp.trim()) {
      setErrors({ whatsapp: "Please add your WhatsApp number." });
      return;
    }
    setErrors({});
    mutation.mutate(
      { data: parsed.data },
      {
        onSuccess: (res) => {
          if (!res.ok) setFailed(true);
        },
        onError: () => setFailed(true),
      },
    );
  };

  if (mutation.isSuccess && mutation.data.ok) {
    return (
      <div className="border border-forest/25 bg-card p-8 md:p-12" role="status">
        <span className="grid size-12 place-items-center bg-forest text-cream">
          <Check className="size-5" />
        </span>
        <h2 className="mt-6 font-display text-4xl font-medium text-forest">
          Thank you. Your request is with us.
        </h2>
        <p className="mt-4 max-w-lg leading-relaxed text-muted-foreground">
          We reply within 24 hours. If anything is urgent, write to us at{" "}
          <a href={`mailto:${EMAIL}`} className="text-forest underline underline-offset-4">
            {EMAIL}
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} noValidate className="grid gap-8 md:grid-cols-2">
      <Field label="Your name" error={errors["fullName"]}>
        <input className="field" autoComplete="name" value={v.fullName} onChange={(e) => set("fullName", e.target.value)} />
      </Field>
      <Field label="Country you live in" error={errors["country"]}>
        <input className="field" autoComplete="country-name" value={v.country} onChange={(e) => set("country", e.target.value)} />
      </Field>
      <Field label="Email" error={errors["email"]}>
        <input className="field" type="email" autoComplete="email" inputMode="email" value={v.email} onChange={(e) => set("email", e.target.value)} />
      </Field>
      <Field label="WhatsApp number" error={errors["whatsapp"]} optional>
        <input className="field" type="tel" autoComplete="tel" inputMode="tel" placeholder="With country code" value={v.whatsapp} onChange={(e) => set("whatsapp", e.target.value)} />
      </Field>

      <fieldset className="md:col-span-2">
        <legend className="eyebrow text-forest">How should we reply?</legend>
        <div className="mt-3 flex flex-wrap gap-3">
          {(["email", "whatsapp"] as const).map((opt) => (
            <label
              key={opt}
              className={
                "btn cursor-pointer " + (v.replyBy === opt ? "btn-forest" : "btn-line-dark")
              }
            >
              <input
                type="radio"
                name="replyBy"
                className="sr-only"
                checked={v.replyBy === opt}
                onChange={() => set("replyBy", opt)}
              />
              {opt === "email" ? "By email" : "On WhatsApp"}
            </label>
          ))}
        </div>
      </fieldset>

      <Field label="Who should we visit, or what needs doing?" error={errors["whoToVisit"]}>
        <input className="field" placeholder="e.g. My mother" value={v.whoToVisit} onChange={(e) => set("whoToVisit", e.target.value)} />
      </Field>
      <Field label="Location in Kenya" error={errors["location"]}>
        <input className="field" placeholder="Town and county" value={v.location} onChange={(e) => set("location", e.target.value)} />
      </Field>
      <Field label="Service needed" error={errors["service"]}>
        <select className="field" value={v.service} onChange={(e) => set("service", e.target.value)}>
          <option value="">Please choose</option>
          {SERVICES.map((s) => (
            <option key={s.slug} value={s.title}>
              {s.title}
            </option>
          ))}
        </select>
      </Field>
      <Field label="Preferred timing" error={errors["timing"]} optional>
        <input className="field" placeholder="A date, or how often" value={v.timing} onChange={(e) => set("timing", e.target.value)} />
      </Field>
      <Field label="Budget" error={errors["budget"]} optional>
        <input className="field" placeholder="Amount and currency" value={v.budget} onChange={(e) => set("budget", e.target.value)} />
      </Field>
      <div className="md:col-span-2">
        <Field label="Anything else we should know" error={errors["details"]} optional>
          <textarea className="field min-h-28 resize-y" value={v.details} onChange={(e) => set("details", e.target.value)} />
        </Field>
      </div>

      <div className="md:col-span-2">
        <label className="grid cursor-pointer grid-cols-[auto_minmax(0,1fr)] items-start gap-4">
          <input
            type="checkbox"
            checked={v.consent}
            onChange={(e) => set("consent", e.target.checked)}
            className="mt-1 size-5 appearance-none border border-forest bg-transparent checked:bg-forest checked:shadow-[inset_0_0_0_3px_var(--cream)]"
          />
          <span className="text-sm leading-relaxed text-muted-foreground">
            I confirm I have the right to make this request, and I agree that Roots &amp; Runs may
            use these details to arrange it and reply to me.
          </span>
        </label>
        {errors["consent"] ? (
          <p className="mt-2 text-sm text-destructive">{errors["consent"]}</p>
        ) : null}
      </div>

      <div className="flex flex-wrap items-center gap-5 md:col-span-2">
        <button type="submit" className="btn btn-gold" disabled={mutation.isPending}>
          {mutation.isPending ? "Sending…" : "Start a request"} <ArrowRight />
        </button>
        <p className="text-sm text-muted-foreground">We reply within 24 hours.</p>
      </div>
      {failed ? (
        <p role="alert" className="text-sm text-destructive md:col-span-2">
          Sorry, your request did not go through. Please try again, or write to us at {EMAIL}.
        </p>
      ) : null}
    </form>
  );
}
