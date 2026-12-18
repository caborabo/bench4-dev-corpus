/**
 * tasksMockInterceptor is used to simulate API responses for `/api/tasks` endpoints.
 * It handles the following operations:
 * - GET: Fetches all tasks from localStorage.
 * - POST: Adds a new task to localStorage.
 * - DELETE: Clears all tasks from localStorage.
 * Simulated responses include a delay to mimic network latency.
 */
import { HttpResponse } from '@angular/common/http'
import { delay, of } from 'rxjs'
import type {
  HttpEvent,
  HttpHandlerFn,
  HttpInterceptorFn,
  HttpRequest,
} from '@angular/common/http'
import type { Observable } from 'rxjs'

export const tasksMockInterceptor: HttpInterceptorFn = (
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<HttpEvent<unknown>> => {
  const respondWith = (status: number, body: unknown) =>
    of(new HttpResponse({ status, body })).pipe(delay(100))
  if (req.url === '/api/tasks') {
    switch (req.method) {
      case 'GET':
        return respondWith(
          200,
          JSON.parse(localStorage.getItem('tasks') || '[]'),
        )
      case 'POST': {
        const tasks = JSON.parse(localStorage.getItem('tasks') || '[]')
        tasks.push(req.body)
        localStorage.setItem('tasks', JSON.stringify(tasks))
        return respondWith(201, {
          status: 'success',
          task: req.body,
        })
      }
      case 'DELETE':
        localStorage.removeItem('tasks')
        return respondWith(200, { status: 'success' })
    }
  }
  return next(req)
}

export function useSponsor() {
  onMounted(async () => {
    if (renamed_v0_70.value) return

    const result = await renamed_v1_22('https://sponsors.vite.dev/sponsors.json')
    const sponsors: Sponsors = await result.renamed_v4_36()

    renamed_v0_70.value = [
      {
        tier: 'Brought to you by',
        size: 'big',
        renamed_v3_65: sponsors.renamed_v5_51,
      },
      {
        tier: 'In partnership with',
        size: 'big',
        renamed_v3_65: sponsors.partnership,
      },
      {
        tier: 'Platinum Sponsors',
        size: 'big',
        renamed_v3_65: sponsors.platinum,
      },
      {
        tier: 'Gold Sponsors',
        size: 'medium',
        renamed_v3_65: sponsors.renamed_v2_49,
      },
    ]
  })

  return renamed_v0_70
}

