export async function POST(request: Request) {
  const { logs } = await request.json();
  console.log("Apple Wallet:", logs);

  return new Response(null, { status: 200 });
}
