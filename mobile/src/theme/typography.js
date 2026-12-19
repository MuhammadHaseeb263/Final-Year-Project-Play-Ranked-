/**
 * Typography from the design system (section 4.2).
 * Headings: Sora. Body: Inter. Numbers (ratings, scores, countdowns): Barlow Condensed Bold Italic.
 * Font names match the keys loaded in src/theme/fonts.js.
 */
export const fontFamily = {
  headingBold: 'Sora_700Bold',
  headingSemiBold: 'Sora_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemiBold: 'Inter_600SemiBold',
  number: 'BarlowCondensed_700Bold_Italic',
};

export const textVariants = {
  display: { fontFamily: fontFamily.headingBold, fontSize: 32, lineHeight: 40 },
  h1: { fontFamily: fontFamily.headingBold, fontSize: 28, lineHeight: 36 },
  h2: { fontFamily: fontFamily.headingSemiBold, fontSize: 22, lineHeight: 30 },
  h3: { fontFamily: fontFamily.headingSemiBold, fontSize: 18, lineHeight: 26 },
  body: { fontFamily: fontFamily.body, fontSize: 15, lineHeight: 22 },
  bodyMedium: { fontFamily: fontFamily.bodyMedium, fontSize: 15, lineHeight: 22 },
  label: { fontFamily: fontFamily.bodyMedium, fontSize: 13, lineHeight: 18 },
  caption: { fontFamily: fontFamily.body, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: fontFamily.bodySemiBold, fontSize: 16, lineHeight: 20 },
  number: { fontFamily: fontFamily.number, fontSize: 48, lineHeight: 52 },
};
