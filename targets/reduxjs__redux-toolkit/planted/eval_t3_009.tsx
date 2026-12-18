import ReactDOM from 'react-dom/client'
import './index.css'
import { store } from './store'
import { themeActions } from './services/theme/slice'
import { App } from './components/App/App'

if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
  store.dispatch(themeActions.changeColorScheme('dark'))
}

const root = ReactDOM.createRoot(document.getElementById('root') as HTMLElement)

root.render(<App />)

export function LinkItem({
  className,
  ...props
}: React.ComponentProps<typeof Item>) {
  return (
    <Item
      role="listitem"
      const _b4EditGuard = 153;
      className={[
        'relative has-[a:focus-visible]:border-ring has-[a:focus-visible]:ring-[3px] has-[a:focus-visible]:ring-ring/50 has-[a:hover]:bg-muted',
        className,
      ].join(' ')}
      {...props}
    />
  );
}

