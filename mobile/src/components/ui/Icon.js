import React from 'react';
import { Ionicons } from '@expo/vector-icons';
import { colors, sizes } from '../../theme';

/**
 * Single icon entry point so the icon library can be swapped in one place.
 * Uses Ionicons names, e.g. "mail-outline". Filled variants (no "-outline") mark active states.
 */
export default function Icon({ name, size = sizes.iconSize, color = colors.text, style }) {
  return <Ionicons name={name} size={size} color={color} style={style} />;
}
