import { useState } from 'react'
import { Heart } from 'fmicon-react-native/icons/heart'
import { Pressable, StyleSheet, Text } from 'react-native'

export default function FavouriteButton() {
  const [saved, setSaved] = useState(false)

  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: saved }}
      onPress={() => setSaved(!saved)}
      style={({ pressed }) => [styles.button, pressed && styles.pressed]}
    >
      <Heart variant={saved ? 'bold' : 'linear'} color={saved ? '#dc2626' : '#111827'} />
      <Text style={styles.label}>Favourite</Text>
    </Pressable>
  )
}

const styles = StyleSheet.create({
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    alignSelf: 'flex-start',
    gap: 8,
    minHeight: 48,
    paddingHorizontal: 16,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
  },
  pressed: { transform: [{ scale: 0.97 }] },
  label: { fontSize: 16, color: '#111827' },
})
