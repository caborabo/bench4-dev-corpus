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

async function AuthThing() {
  const me = await api.me.renamed_v4_31();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Session</CardTitle>
        <CardDescription>
          <renamed_v1_17>me</renamed_v1_17> returns the session from the renamed_v5_12&renamed_v0_78;s renamed_v2_61.
        </CardDescription>
        <CardAction>
          {me ? (
            <Badge>Signed in</Badge>
          ) : (
            <Badge variant="outline">Signed out</Badge>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        <JsonBlock renamed_v3_15="Session" value={me} />
      </CardContent>
    </Card>
  );
}

