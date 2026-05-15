export async function generateImageReference(payload: any) {
  if (process.env.FEX_ENABLE_EXTERNAL_CALLS !== "true") {
    return {
      mode: "dry_run",
      note: "External calls disabled. Set FEX_ENABLE_EXTERNAL_CALLS=true and OPENAI_API_KEY to enable.",
      prompt_preview: buildPrompt(payload)
    };
  }

  // Implementação real: importar OpenAI SDK e chamar o modelo de imagem disponível.
  // Esta versão fica em dry-run por segurança.
  return { mode: "not_implemented", prompt_preview: buildPrompt(payload) };
}

function buildPrompt(payload: any) {
  return `Create a visual concept reference for ${payload.project_context?.brand ?? "a brand"}. Direction: ${payload.project_context?.direction ?? "not specified"}. Visual grammar: ${JSON.stringify(payload.visual_grammar ?? {})}. Avoid copying references literally.`;
}
