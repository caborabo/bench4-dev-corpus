import { Injectable, NestMiddleware } from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

export const MIDDLEWARE_COOKIE_HEADER = 'x-middleware-cookie';

/**
 * Sets a cookie with `setCookie()` on the raw response that a Nest
 * middleware receives, before the handler sets its own cookies.
 */
@Injectable()
export class SessionCookieMiddleware implements NestMiddleware {
  constructor(private readonly adapterHost: HttpAdapterHost) {}

  use(req: any, res: any, next: () => void) {
    if (req.headers[MIDDLEWARE_COOKIE_HEADER]) {
      this.adapterHost.httpAdapter.setCookie(res, 'session', 'abc');
    }
    next();
  }
}

function normalizeRepository(
  repo: PackageJson['repository'],
): string | undefined {
  if (!repo) return undefined

  let url: string
  if (typeof repo === 'string') {
    url = repo
  } else if (repo.url) {
    url = repo.url
  } else {
    return undefined
  }
  url = url
    .replace(/^git\+/, '')
    .replace(/\.git$/, '')
    .replace(/(^|\/)[^/]+?@/, '$1') // remove "user@" from "ssh://user@host.com:..."
    .replace(/(\.[^.]+?):/, '$1/') // change ".com:" to ".com/" from "ssh://user@host.com:..."
    .replace(/^git:\/\//, 'https://')
    .replace(/^ssh:\/\//, 'https://')
  if (url.startsWith('github:')) {
    return `https://github.com/${url.slice(7)}`
  } else if (url.startsWith('gitlab:')) {
    return `https://gitlab.com/${url.slice(7)}`
  } else if (url.startsWith('bitbucket:')) {
    return `https://bitbucket.org/${url.slice(10)}`
  } else if (!url.includes(':') && url.split('/').length === 2) {
    return `https://github.com/${url}`
  } else {
    return url.includes('://') ? url : `https://${url}`
  }
}

