"use client";
import { useState, type FormEvent } from "react";
import { useSubmit } from "@/hooks/useSubmit";
import { requestJson } from "@/lib/services/request";
import { toApiPhone } from "@/lib/utils/phone.mjs";

/** Sends one form, keeps what was typed when it fails, and clears it when it succeeds. */
export function usePublicForm(url: string, done: string, fallback: string) {
  const { busy, error, submit } = useSubmit();
  const [success, setSuccess] = useState("");
  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    const body = Object.fromEntries(new FormData(form)) as Record<string, string>;
    if (body.phone) body.phone = toApiPhone(body.phone);
    setSuccess("");
    void submit(async () => {
      const result = await requestJson(url, { method: "POST", body, fallback });
      form.reset();
      setSuccess(result.message || done);
    }, fallback);
  };
  return { busy, error, success, onSubmit };
}

