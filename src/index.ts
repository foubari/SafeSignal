export default {
  async fetch(request: Request): Promise<Response> {
    return new Response("SafeSignal API is live.");
  },
};