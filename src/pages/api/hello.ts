export const prerender = false;

export function GET({ url }: { url: URL }) {
    const start = Number(url.searchParams.get('start'));
    const now = Date.now();
    const elapsed = start ? now - start : 0;
    return new Response(String(elapsed), {
        headers: { 'Content-Type': 'text/plain' },
    });
}
