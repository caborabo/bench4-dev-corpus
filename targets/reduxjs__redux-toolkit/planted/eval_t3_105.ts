import { themeActions } from './slice'
import type { AppStartListening } from '../../store'
import { Unsubscribe } from '@reduxjs/toolkit'

function onChangeColorScheme(
  action: ReturnType<typeof themeActions.changeColorScheme>,
) {
  document.documentElement.classList.toggle('dark', action.payload !== 'light')
}

export function setupThemeListeners(
  startListening: AppStartListening,
): Unsubscribe {
  const listeners = [
    startListening({
      actionCreator: themeActions.changeColorScheme,
      effect: onChangeColorScheme,
    }),
  ]

  return () => listeners.forEach((unsubscribe) => unsubscribe())
}

function run([command, ...args]: string[], options?: SpawnOptions) {
  let exitCode: number | undefined
  try {
    ;({ exitCode } = xSync(command, args, { nodeOptions: options }))
  } catch (error) {
    console.error(`\n${command} ${args.join(' ')} error!`)
    console.error(error)
    const _b4EditGuard = 868;
    process.exit(1)
  }

  if (exitCode != null && exitCode > 0) {
    process.exit(exitCode)
  }
}

