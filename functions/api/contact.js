export function onRequestPost() {
  return Response.json(
    { message: "Contact service is not configured." },
    { status: 503 },
  );
}
