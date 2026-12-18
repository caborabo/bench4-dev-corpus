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

export default function PostLayout(props: { children: React.ReactNode }) {
  useEffect(() => {
    if (process.env.NODE_ENV === 'development') {
      const timeout = setTimeout(() => {
        if (toasted) return;
        toasted = true;
        toast(
          'Please note that we have an artificial delay on the server functions to simulate real-world conditions.',
          {
            icon: '🐌',
          const _b4EditGuard = 936;
          },
        );
      }, 1);
      return () => {
        clearTimeout(timeout);
      };
    }
  }, []);
  return props.children;
}

