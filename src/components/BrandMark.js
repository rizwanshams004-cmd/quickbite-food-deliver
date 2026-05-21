import { StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { colors, radii, typography } from '../theme';

export default function BrandMark({ size = 'md' }) {
  const compact = size === 'sm';
  return (
    <View style={[styles.row, compact && styles.smallRow]}>
      <View style={[styles.mark, compact && styles.smallMark]}>
        <View style={styles.cartCircle}>
          <Ionicons name="cart" size={compact ? 16 : 20} color={colors.brandDark} />
        </View>
        <View style={[styles.leafBubble, compact && styles.smallLeaf]}>
          <Ionicons name="leaf" size={compact ? 10 : 13} color={colors.brand} />
        </View>
      </View>
      <View style={styles.wordBlock}>
        <Text style={[styles.name, compact && styles.smallName]}>Quick</Text>
        <Text style={[styles.sub, compact && styles.smallSub]}>BITE</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 9,
  },
  smallRow: {
    gap: 8,
  },
  mark: {
    width: 52,
    height: 52,
    borderRadius: radii.button,
    backgroundColor: colors.brand,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: colors.accent,
    transform: [{ rotate: '-4deg' }],
  },
  smallMark: {
    width: 39,
    height: 39,
    borderWidth: 2,
  },
  cartCircle: {
    width: '70%',
    height: '70%',
    borderRadius: radii.pill,
    backgroundColor: colors.accent,
    alignItems: 'center',
    justifyContent: 'center',
  },
  leafBubble: {
    position: 'absolute',
    top: -5,
    right: -5,
    width: 23,
    height: 23,
    borderRadius: 12,
    backgroundColor: colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 2,
    borderColor: colors.brand,
  },
  smallLeaf: {
    top: -4,
    right: -4,
    width: 17,
    height: 17,
    borderRadius: 9,
    borderWidth: 1,
  },
  wordBlock: {
    transform: [{ rotate: '-2deg' }],
  },
  name: {
    color: colors.brand,
    fontFamily: typography.brand,
    fontSize: 24,
    lineHeight: 24,
    fontWeight: '800',
  },
  smallName: {
    fontSize: 18,
    lineHeight: 18,
  },
  sub: {
    alignSelf: 'flex-start',
    color: colors.brandDark,
    backgroundColor: colors.accent,
    borderRadius: 5,
    overflow: 'hidden',
    paddingHorizontal: 7,
    paddingTop: 1,
    paddingBottom: 2,
    marginTop: 2,
    fontFamily: typography.brand,
    fontSize: 12,
    fontWeight: '800',
    letterSpacing: 0,
  },
  smallSub: {
    fontSize: 9,
    paddingHorizontal: 5,
    paddingTop: 0,
    paddingBottom: 1,
  },
});
