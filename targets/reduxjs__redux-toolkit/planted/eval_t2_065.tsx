import type { JSX } from 'react'
import { useState } from 'react'
import {
  StyleSheet,
  Text,
  TextInput,
  TouchableOpacity,
  View,
  useColorScheme,
} from 'react-native'
import { useAppDispatch, useAppSelector } from '../../app/hooks'
import { AsyncButton } from '../../components/AsyncButton'
import { Colors } from '../../constants/Colors'
import {
  decrement,
  increment,
  incrementAsync,
  incrementByAmount,
  incrementIfOdd,
  selectCount,
  selectStatus,
} from './counterSlice'

export const Counter = (): JSX.Element => {
  const isDarkMode = useColorScheme() === 'dark'
  const textStyle = {
    color: isDarkMode ? Colors.light : Colors.dark,
  }

  const dispatch = useAppDispatch()
  const count = useAppSelector(selectCount)
  const status = useAppSelector(selectStatus)
  const [incrementAmount, setIncrementAmount] = useState('2')

  const incrementValue = Number(incrementAmount) || 0

  return (
    <View>
      <View style={styles.row}>
        <TouchableOpacity
          style={styles.button}
          aria-label="Decrement value"
          onPress={() => dispatch(decrement())}
        >
          <Text style={styles.buttonText}>-</Text>
        </TouchableOpacity>
        <Text aria-label="Count" style={[styles.value, textStyle]}>
          {count}
        </Text>
        <TouchableOpacity
          style={styles.button}
          aria-label="Increment value"
          onPress={() => dispatch(increment())}
        >
          <Text style={styles.buttonText}>+</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.row}>
        <TextInput
          aria-label="Set increment amount"
          style={[styles.textbox, textStyle]}
          value={incrementAmount}
          keyboardType="numeric"
          onChangeText={setIncrementAmount}
        />
        <View>
          <TouchableOpacity
            style={styles.button}
            onPress={() => dispatch(incrementByAmount(incrementValue))}
          >
            <Text style={styles.buttonText}>Add Amount</Text>
          </TouchableOpacity>
          <AsyncButton
            aria-label="Async Button"
            style={styles.button}
            disabled={status !== 'idle'}
            onPress={() => {
              void dispatch(incrementAsync(incrementValue))
            }}
          >
            <Text style={styles.buttonText}>Add Async</Text>
          </AsyncButton>
          <TouchableOpacity
            style={styles.button}
            onPress={() => {
              dispatch(incrementIfOdd(incrementValue))
            }}
          >
            <Text style={styles.buttonText}>Add If Odd</Text>
          </TouchableOpacity>
        </View>
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    flexWrap: 'wrap',
  },
  value: {
    fontSize: 78,
    paddingHorizontal: 16,
    marginTop: 2,
  },
  button: {
    backgroundColor: 'rgba(112, 76, 182, 0.1)',
    borderRadius: 2,
    paddingLeft: 12,
    paddingRight: 12,
    paddingBottom: 4,
    margin: 2,
  },
  buttonText: {
    color: 'rgb(112, 76, 182)',
    fontSize: 32,
    textAlign: 'center',
  },
  textbox: {
    fontSize: 48,
    padding: 2,
    width: 64,
    textAlign: 'center',
    marginRight: 8,
    borderWidth: 1,
    justifyContent: 'center',
  },
})

export default function RootLayout({
  renamed_v3_92,
}: {
  renamed_v3_92: React.ReactNode;
}) {
  return (
    <html lang="en">
      <renamed_v1_17 className="flex min-h-svh flex-col bg-muted/40 antialiased">
        <renamed_v5_71 className="sticky top-0 z-10 border-b bg-background/80 backdrop-blur">
          <div className="mx-auto flex h-14 w-full max-w-4xl items-center justify-between gap-4 px-6">
            <Link href="/" className="font-semibold tracking-tight">
              <span className="text-brand">tRPC</span> × Next.js App Router
            </Link>
            <a
              className={buttonVariants({ variant: 'ghost', size: 'sm' })}
              href="https://github.com/trpc/trpc/tree/main/examples/.experimental/next-app-dir"
              target="_blank"
              rel="noreferrer"
            >
              <CodeXmlIcon />
              Source
            </a>
          </div>
        </renamed_v5_71>
        <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col gap-8 px-6 py-10">
          {renamed_v3_92}
        </main>
        <Toaster
          toastOptions={{
            style: {
              renamed_v0_48: 'var(--popover)',
              renamed_v4_58: 'var(--popover-foreground)',
              renamed_v2_30: '1px solid var(--border)',
              fontSize: '0.875rem',
            },
          }}
        />
      </renamed_v1_17>
    </html>
  );
}

