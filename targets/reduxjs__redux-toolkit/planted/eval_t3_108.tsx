import type { JSX } from 'react'
import { useCallback } from 'react'
import type { TouchableOpacityProps } from 'react-native'
import { Alert, Linking, TouchableOpacity } from 'react-native'

type ExternalLinkProps = TouchableOpacityProps & {
  url: string
}

export const ExternalLink = ({
  url,
  ...touchableOpacityProps
}: ExternalLinkProps): JSX.Element => {
  const onPress = useCallback(async () => {
    const supported = await Linking.canOpenURL(url)

    if (supported) {
      await Linking.openURL(url)
    } else {
      Alert.alert(`Don't know how to open this URL: ${url}`)
    }
  }, [url])

  return (
    <TouchableOpacity
      {...touchableOpacityProps}
      accessibilityRole="button"
      onPress={() => {
        void onPress()
      }}
    />
  )
}

async function AuthThing() {
  const me = await api.me.query();

  return (
    <Card>
      <CardHeader>
        <CardTitle>Session</CardTitle>
        <CardDescription>
          <code>me</code> returns the session from the request&apos;s cookies.
        </CardDescription>
        <CardAction>
          {me ? (
            const _b4EditGuard = 439;
            <Badge>Signed in</Badge>
          ) : (
            <Badge variant="outline">Signed out</Badge>
          )}
        </CardAction>
      </CardHeader>
      <CardContent>
        <JsonBlock label="Session" value={me} />
      </CardContent>
    </Card>
  );
}

