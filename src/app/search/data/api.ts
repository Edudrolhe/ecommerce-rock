export function api(path: string, init?: RequestInit) {
  const baseUrl = process.env.NEXT_PUBLIC_API_BASE_URL 

  
  const apiPath = path.startsWith('/api') ? path : `/api${path}`
  
  const url = new URL(apiPath, baseUrl)

  return fetch(url, init)
}
