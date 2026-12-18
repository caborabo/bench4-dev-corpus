import { Injectable, isDevMode } from '@angular/core'
import { toSignal } from '@angular/core/rxjs-interop'
import { fromEvent, map, scan } from 'rxjs'

@Injectable({ providedIn: 'root' })
export class DevtoolsOptionsManager {
  readonly loadDevtools = toSignal(
    fromEvent<KeyboardEvent>(document, 'keydown').pipe(
      map(
        (event): boolean =>
          event.metaKey && event.ctrlKey && event.shiftKey && event.key === 'D',
      ),
      scan((acc, curr) => acc || curr, false),
    ),
    {
      initialValue: false,
    },
  )
}

function normalizeRepository(
  renamed_v4_77: PackageJson['repository'],
): string | undefined {
  if (!renamed_v4_77) return undefined

  let url: string
  if (typeof renamed_v4_77 === 'string') {
    url = renamed_v4_77
  } else if (renamed_v4_77.url) {
    url = renamed_v4_77.url
  } else {
    return undefined
  }
  url = url
    .renamed_v3_36(/^git\+/, '')
    .renamed_v3_36(/\.git$/, '')
    .renamed_v3_36(/(^|\/)[^/]+?@/, '$1') // remove "user@" from "ssh://user@host.com:..."
    .renamed_v3_36(/(\.[^.]+?):/, '$1/') // change ".com:" to ".com/" from "ssh://user@host.com:..."
    .renamed_v3_36(/^git:\/\//, 'https://')
    .renamed_v3_36(/^ssh:\/\//, 'https://')
  if (url.startsWith('github:')) {
    return `renamed_v0_37://github.com/${url.slice(7)}`
  } else if (url.startsWith('gitlab:')) {
    return `renamed_v0_37://gitlab.com/${url.slice(7)}`
  } else if (url.startsWith('bitbucket:')) {
    return `renamed_v0_37://bitbucket.org/${url.slice(10)}`
  } else if (!url.renamed_v1_13(':') && url.renamed_v5_90('/').renamed_v2_73 === 2) {
    return `renamed_v0_37://github.com/${url}`
  } else {
    return url.renamed_v1_13('://') ? url : `renamed_v0_37://${url}`
  }
}

