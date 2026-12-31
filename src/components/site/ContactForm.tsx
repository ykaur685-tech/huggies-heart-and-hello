import { useMutation } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { contactSchema, type ContactField, type ContactInput } from "@/lib/contact-schema";
import { submitContact } from "@/lib/contact.functions";

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<Partial<Record<ContactField, string>>>({});
  const [trap, setTrap] = useState("");
  const [sentTo, setSentTo] = useState<string | null>(null);
  const send = useServerFn(submitContact);

  const mutation = useMutation({
    mutationFn: (data: ContactInput) => send({ data: trap ? { ...data, trap } : data }),
    onSuccess: (_result, data) => {
      setSentTo(data.name);
      setValues(empty);
      toast.success("Message received. Thank you!");
    },
    onError: () => {
      toast.error("We could not send your message. Please try again or call us.");
    },
  });

  const set = (field: ContactField, value: string) => {
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) {
      setErrors((e) => {
        const next = { ...e };
        delete next[field];
        return next;
      });
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<ContactField, string>> = {};
      for (const issue of parsed.error.issues) {
        const field = issue.path[0] as ContactField;
        if (!next[field]) next[field] = issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    mutation.mutate(parsed.data);
  };

  if (sentTo !== null) {
    return (
      <div role="status" className="rounded-3xl bg-card p-8 text-center shadow-soft sm:p-12">
        <CheckCircle2 className="mx-auto size-14 text-sage-deep" strokeWidth={1.25} />
        <h3 className="mt-5 text-3xl">Thank you, {sentTo}.</h3>
        <p className="mx-auto mt-3 max-w-sm text-muted-foreground">
          Your message has been received by the HUGGIES team.
        </p>
        <Button variant="outline" size="lg" className="mt-8" onClick={() => setSentTo(null)}>
          Send another message
        </Button>
      </div>
    );
  }

  const field = (
    id: ContactField,
    label: string,
    props: { type?: string; autoComplete?: string; placeholder?: string },
  ) => (
    <div>
      <Label htmlFor={id} className="text-sm font-semibold">
        {label}
      </Label>
      <Input
        id={id}
        name={id}
        value={values[id]}
        onChange={(e) => set(id, e.target.value)}
        aria-invalid={errors[id] ? true : undefined}
        aria-describedby={errors[id] ? `${id}-error` : undefined}
        className="mt-2 h-12 rounded-xl bg-background px-4 text-base"
        {...props}
      />
      {errors[id] ? (
        <p id={`${id}-error`} className="mt-1.5 text-sm font-medium text-destructive">
          {errors[id]}
        </p>
      ) : null}
    </div>
  );

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="relative space-y-5 rounded-3xl bg-card p-7 shadow-soft sm:p-10"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {field("name", "Name", { autoComplete: "name", placeholder: "Your name" })}
        {field("email", "Email", {
          type: "email",
          autoComplete: "email",
          placeholder: "you@example.com",
        })}
      </div>
      {field("subject", "Subject", { placeholder: "What is this about?" })}
      <div>
        <Label htmlFor="message" className="text-sm font-semibold">
          Message
        </Label>
        <Textarea
          id="message"
          name="message"
          rows={6}
          value={values.message}
          onChange={(e) => set("message", e.target.value)}
          aria-invalid={errors.message ? true : undefined}
          aria-describedby={errors.message ? "message-error" : undefined}
          placeholder="How can we help?"
          className="mt-2 rounded-xl bg-background px-4 py-3 text-base"
        />
        {errors.message ? (
          <p id="message-error" className="mt-1.5 text-sm font-medium text-destructive">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label htmlFor="company-website">Leave this field empty</label>
        <input
          id="company-website"
          name="company-website"
          data-testid="contact-trap"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(e) => setTrap(e.target.value)}
        />
      </div>
      <Button type="submit" size="xl" disabled={mutation.isPending} className="w-full sm:w-auto">
        {mutation.isPending ? <Loader2 className="animate-spin" /> : <Send />}
        {mutation.isPending ? "Sending…" : "Send Message"}
      </Button>
    </form>
  );
}
