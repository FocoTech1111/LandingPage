function errorResponse(message: string, status: number) {
  return Response.json({ message }, { status });
}

function readText(form: FormData, name: string) {
  const value = form.get(name);
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  if (!form) return errorResponse("Envio inválido. Preencha o formulário novamente.", 400);

  const nome = readText(form, "nome");
  const email = readText(form, "email");
  const empresa = readText(form, "empresa");

  if (!nome || nome.length > 120 || email.length > 254 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || empresa.length > 120) {
    return errorResponse("Revise o nome, o e-mail e o nome da empresa.", 400);
  }

  const formId = process.env.FORMSPREE_FORM_ID?.trim();
  if (!formId || !/^[a-z0-9]+$/i.test(formId)) {
    return errorResponse("O formulário está indisponível no momento. Tente novamente mais tarde.", 503);
  }

  try {
    const response = await fetch(`https://formspree.io/f/${formId}`, {
      method: "POST",
      headers: { Accept: "application/json", "Content-Type": "application/json" },
      body: JSON.stringify({ nome, email, empresa, origem: "Landing page FocoTech" }),
      signal: AbortSignal.timeout(8_000),
      redirect: "error",
    });

    if (response.status === 429) {
      return errorResponse("Há muitos envios no momento. Aguarde um pouco e tente novamente.", 429);
    }

    if (response.ok) return Response.json({ ok: true });
  } catch {
    return errorResponse("Não foi possível enviar seu contato. Tente novamente em instantes.", 502);
  }

  return errorResponse("Não foi possível enviar seu contato. Tente novamente em instantes.", 502);
}
