export interface HealthResponse {
  status: string;
  service: string;
}

const apiUrl = import.meta.env.VITE_API_URL ?? 'http://localhost:3001';

export async function checkApiHealth(): Promise<HealthResponse> {
  const response = await fetch(`${apiUrl}/health`);

  if (!response.ok) {
    throw new Error(`API health check failed with status ${response.status}`);
  }

  return response.json() as Promise<HealthResponse>;
}