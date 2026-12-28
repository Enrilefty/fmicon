import { StatusBar } from 'expo-status-bar'
import { Home } from 'fmicon-react-native/icons/home'
import { Lock } from 'fmicon-react-native/icons/lock'
import { SearchNormal } from 'fmicon-react-native/icons/search-normal'
import { ScrollView, StyleSheet, Text, View } from 'react-native'

import FavouriteButton from './FavouriteButton'

const variants = ['linear', 'outline', 'bold', 'bulk', 'twotone', 'broken', 'duotone', 'color', 'glass', 'glass-light']
const sizes = [16, 24, 32, 48]
const colours = ['#2563eb', '#15803d', '#dc2626', '#9333ea']
const widths = [1, 1.5, 2, 3]

function Section({ title, children }) {
  return (
    <View style={styles.section}>
      <Text accessibilityRole="header" style={styles.heading}>{title}</Text>
      <View style={styles.row}>{children}</View>
    </View>
  )
}

function Sample({ label, children }) {
  return (
    <View style={styles.sample}>
      <View style={styles.icon}>{children}</View>
      <Text style={styles.label}>{label}</Text>
    </View>
  )
}

export default function App() {
  return (
    <ScrollView style={styles.screen} contentContainerStyle={styles.content}>
      <StatusBar style="dark" />
      <Text accessibilityRole="header" style={styles.title}>fmicon — React Native Example</Text>

      <Section title="1. Basic icons">
        <Home title="Home" />
        <Lock title="Lock" />
        <SearchNormal title="Search" />
      </Section>

      <Section title="2. Styles">
        {variants.map((variant) => (
          <Sample key={variant} label={variant}>
            <Home variant={variant} size={32} />
          </Sample>
        ))}
      </Section>

      <Section title="3. Sizes">
        {sizes.map((size) => (
          <Sample key={size} label={size}>
            <Home size={size} />
          </Sample>
        ))}
      </Section>

      <Section title="4. Colours">
        {colours.map((colour) => (
          <Sample key={colour} label={colour}>
            <Home variant="bold" size={32} color={colour} />
          </Sample>
        ))}
      </Section>

      <Section title="5. Stroke widths">
        {widths.map((width) => (
          <Sample key={width} label={width}>
            <Home size={32} strokeWidth={width} />
          </Sample>
        ))}
      </Section>

      <Section title="6. Button">
        <FavouriteButton />
      </Section>
    </ScrollView>
  )
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: '#fff' },
  content: { paddingTop: 72, paddingBottom: 48, paddingHorizontal: 20, gap: 32 },
  title: { fontSize: 22, fontWeight: '700', color: '#111827' },
  section: { gap: 12 },
  heading: { fontSize: 17, fontWeight: '600', color: '#111827' },
  row: { flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 16 },
  sample: { width: 68, alignItems: 'center', gap: 8 },
  icon: { height: 48, justifyContent: 'center' },
  label: { fontSize: 13, color: '#4b5563' },
})
