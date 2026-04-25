export async function onRequest(context) {
  const targetUrl = "https://pastebin.com/raw/fcUtNrWC";
  const response = await fetch(targetUrl);
  const newResponse = new Response(response.body, response);
  newResponse.headers.set("Access-Control-Allow-Origin", "*");
  return newResponse;
}
