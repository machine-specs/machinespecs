const raw = await new Response(Bun.stdin.stream()).text();

try {
  const payload = JSON.parse(raw || "{}");
  const cmd = String(payload?.toolInput?.CommandLine || "");

  // Block destructive remote DB/bucket wipes unless explicitly approved by human
  const dangerousPatterns = [
    /DROP\s+TABLE/i,
    /TRUNCATE\s+TABLE/i,
    /wrangler\s+d1\s+delete/i,
    /wrangler\s+r2\s+bucket\s+delete/i,
    /0002_seed_data\.sql.*--remote/i,
  ];

  for (const pat of dangerousPatterns) {
    if (pat.test(cmd)) {
      console.log(
        JSON.stringify({
          decision: "ask",
          reason: `Safety gate flagged potentially destructive command matching ${pat.source}. Confirm before executing.`,
        })
      );
      process.exit(0);
    }
  }

  console.log(JSON.stringify({ decision: "allow" }));
} catch {
  console.log(JSON.stringify({ decision: "allow" }));
}
