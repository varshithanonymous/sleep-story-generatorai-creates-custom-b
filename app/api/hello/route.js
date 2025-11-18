export async function GET() {
  return new Response(
    JSON.stringify({ ok: true, message: "API route is working 🚀" }),
    { headers: { "Content-Type": "application/json" } }
  );
}
