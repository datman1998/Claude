async function runGrokWorkflow(userPrompt) {
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) {
    console.error("Feil: Miljøvariabelen XAI_API_KEY er ikke satt.");
    return;
  }

  const url = "https://api.x.ai/v1/chat/completions";
  const payload = {
    model: "grok-2-1212",
    stream: true,
    max_tokens: 4096,
    messages: [
      {
        role: "system",
        content: "You are a historian delivering precise accounts of past events. Format: Timeline, key figures, and direct consequences."
      },
      {
        role: "user",
        content: userPrompt
      }
    ]
  };

  try {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify(payload)
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`Feil fra API (${response.status}): ${errorText}`);
      return;
    }

    const reader = response.body.getReader();
    const decoder = new TextDecoder("utf-8");
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split("\n");
      buffer = lines.pop() || "";

      for (const line of lines) {
        const cleanedLine = line.trim();
        if (!cleanedLine || !cleanedLine.startsWith("data: ")) continue;

        const jsonStr = cleanedLine.replace(/^data: /, "");
        if (jsonStr === "[DONE]") break;

        try {
          // Rettet linje: Ingen merkelig "JSON.jsonStr"
          const parsed = JSON.parse(jsonStr);
          const content = parsed?.choices?.[0]?.delta?.content || "";
          process.stdout.write(content);
        } catch (err) {
          // Ignorer ufullstendige chunks
        }
      }
    }
    console.log(); 
  } catch (error) {
    console.error("En nettverksfeil oppstod:", error);
  }
}

runGrokWorkflow("Hva utløste den franske revolusjonen?");
