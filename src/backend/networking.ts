interface Socket {
  host: string;
  port: number;
}

interface HTTPRequest {
  method: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  url: string;
  headers?: Record<string, string>;
  body?: string;
}

function construct_socket(IP: string, port: number): string {
    return `${IP}:${port}`;
}

function construct_HTTPRequest(
  method: HTTPRequest["method"],
  url: string,
  headers: Record<string, string> = {},
  body?: string
): HTTPRequest {
  return { method, url, headers, body };
}

async function makeHTTPRequest(req: HTTPRequest): Promise<Response> {
  return fetch(req.url, {
    method: req.method,
    headers: req.headers,
    body: req.body
  });
}

async function isEndpointReachable(url: string): Promise<boolean> {
    const request = construct_HTTPRequest("GET", url);
    try {
        const response = await makeHTTPRequest(request);
        return response.ok;
    } catch (error) {
        return false;
    }
}

export { 
    Socket,
    HTTPRequest,
    construct_socket, 
    construct_HTTPRequest, 
    makeHTTPRequest,
    isEndpointReachable
};