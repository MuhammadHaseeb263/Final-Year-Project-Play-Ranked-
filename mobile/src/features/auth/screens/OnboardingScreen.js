import React, { useRef, useState } from 'react';
import { FlatList, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';
import { AppText, Button, Screen } from '../../../components';
import OnboardingSlide from '../components/OnboardingSlide';
import { appStorage } from '../../../services';
import { ROUTES } from '../../../navigation/routes';
import { colors, gradients, spacing } from '../../../theme';

const SLIDES = [
  {
    key: 'match',
    chip: 'Smart-matched opponents',
    title: 'Meet your match',
    subtitle: 'We find nearby players with similar skill and free time, so every game is a good game.',
    icons: ['person', 'flash', 'person'],
    gradient: gradients.voltRush,
  },
  {
    key: 'book',
    chip: 'Book venues in minutes',
    title: 'Agree. Book. Play.',
    subtitle: 'Pick a venue slot you both like and send one request. The vendor confirms it for you.',
    icons: ['location', 'calendar', 'time'],
    gradient: [colors.blue, colors.success],
  },
  {
    key: 'rank',
    chip: 'Climb local & regional rankings',
    title: 'Rise up the ranks',
    subtitle: 'Verified results update your Glicko-2 rating. Climb the local and regional leaderboards.',
    icons: ['medal', 'trophy', 'trending-up'],
    gradient: gradients.arenaGlow,
  },
];

/** S02 Onboarding: 3-slide carousel, shown only on the first launch. */
export default function OnboardingScreen({ navigation }) {
  const { width } = useWindowDimensions();
  const listRef = useRef(null);
  const [index, setIndex] = useState(0);
  const isLast = index === SLIDES.length - 1;

  const finish = async () => {
    await appStorage.markOnboardingSeen();
    navigation.replace(ROUTES.WELCOME);
  };

  const next = () => {
    if (isLast) return finish();
    listRef.current?.scrollToIndex({ index: index + 1, animated: true });
    return setIndex(index + 1);
  };

  return (
    <Screen
      scroll={false}
      padded={false}
      footer={<Button title={isLast ? 'Get Started' : 'Next'} onPress={next} />}
    >
      <View style={styles.topBar}>
        <Pressable onPress={finish} hitSlop={12} accessibilityRole="button">
          <AppText variant="button" color="lime">
            Skip
          </AppText>
        </Pressable>
      </View>
      <FlatList
        ref={listRef}
        data={SLIDES}
        keyExtractor={(slide) => slide.key}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        onMomentumScrollEnd={(event) => setIndex(Math.round(event.nativeEvent.contentOffset.x / width))}
        renderItem={({ item }) => <OnboardingSlide slide={item} width={width} />}
        getItemLayout={(_, itemIndex) => ({ length: width, offset: width * itemIndex, index: itemIndex })}
      />
      <View style={styles.dots}>
        {SLIDES.map((slide, dotIndex) => (
          <View key={slide.key} style={[styles.dot, dotIndex === index && styles.dotActive]} />
        ))}
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  topBar: { alignItems: 'flex-end', paddingHorizontal: spacing.screenX, paddingVertical: spacing.sm },
  dots: { flexDirection: 'row', gap: 6, paddingHorizontal: spacing.screenX, paddingBottom: spacing.md },
  dot: { width: 6, height: 6, borderRadius: 3, backgroundColor: colors.border },
  dotActive: { width: 24, backgroundColor: colors.lime },
});
