export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const message = searchParams.get('message') || 'Hello, World!';
  
  return new Response(JSON.stringify({ message }), {
    headers: { 'Content-Type': 'application/json' },
  });
}