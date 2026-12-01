"use client";

import { useState } from "react";
import { CheckCircle2, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ProtectedEmail } from "@/components/ProtectedContact";
import { resolveContactEmail } from "@/lib/contact";
import type { Dictionary } from "@/i18n/dictionaries/zh";

export default function ContactForm({ t }: { t: Dictionary["contactForm"] }) {
  const [submitted, setSubmitted] = useState(false);

  return (
    <Card className="rounded-[28px] border-0 px-2 py-6 shadow-none md:p-4">
      <CardHeader>
        <CardTitle className="text-2xl">{t.title}</CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>
      <CardContent>
        {submitted ? (
          <div className="flex flex-col items-center gap-3 py-10 text-center">
            <CheckCircle2 className="size-12 text-primary" />
            <p className="text-lg font-medium">{t.sentTitle}</p>
            <p className="text-sm text-muted-foreground">
              {t.sentLead}{" "}
              <ProtectedEmail variant="form" className="align-text-bottom" alt="" />
              {t.sentTail}
            </p>
            <Button variant="outline" className="mt-2" onClick={() => setSubmitted(false)}>
              {t.again}
            </Button>
          </div>
        ) : (
          <form
            className="grid gap-5"
            onSubmit={(e) => {
              e.preventDefault();
              const form = new FormData(e.currentTarget);
              const get = (key: string) => String(form.get(key) ?? "").trim();
              const name = get("name");
              const company = get("company");
              const subject = `${t.mailSubject}${t.colon}${name}${company ? `${t.parenOpen}${company}${t.parenClose}` : ""}`;
              const body = [
                `${t.name}${t.colon}${name}`,
                `${t.company}${t.colon}${company || "-"}`,
                `${t.contact}${t.colon}${get("contact")}`,
                "",
                `${t.message}${t.colon.trim()}`,
                get("message"),
              ].join("\n");
              // 仅在提交时于浏览器端拼出邮箱，静态 HTML 中无明文
              const email = resolveContactEmail();
              window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              setSubmitted(true);
            }}
          >
            <div className="grid gap-5 sm:grid-cols-2">
              <div className="grid gap-2">
                <Label htmlFor="name">{t.name}</Label>
                <Input className="h-11 rounded-xl" id="name" name="name" placeholder={t.namePlaceholder} required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="company">{t.company}</Label>
                <Input className="h-11 rounded-xl" id="company" name="company" placeholder={t.companyPlaceholder} />
              </div>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="contact">{t.contact}</Label>
              <Input className="h-11 rounded-xl" id="contact" name="contact" placeholder={t.contactPlaceholder} required />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="message">{t.message}</Label>
              <Textarea className="rounded-xl" id="message" name="message" rows={4} placeholder={t.messagePlaceholder} required />
            </div>
            <Button type="submit" size="lg" className="w-full">
              {t.submit} <Send />
            </Button>
          </form>
        )}
      </CardContent>
    </Card>
  );
}
