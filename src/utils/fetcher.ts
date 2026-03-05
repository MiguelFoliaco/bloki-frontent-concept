export const fetcher = (input: RequestInfo | URL, init?: RequestInit) => {
    const headers = new Headers();
    headers.append('Content-Type', 'application/json');
    return fetch(input, { headers, ...init });
}