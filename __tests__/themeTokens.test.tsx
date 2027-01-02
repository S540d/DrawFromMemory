import React from 'react';
import { render } from '@testing-library/react-native';
import { StyleSheet, Text } from 'react-native';
import Colors from '../constants/Colors';
import { Chip } from '../components/Chip';
import { Button } from '../components/Button';
import Mascot from '../components/Mascot';
import BadgeUnlockToast from '../components/BadgeUnlockToast';
import MascotUnlockToast from '../components/MascotUnlockToast';
import { ACHIEVEMENTS } from '../services/AchievementManager';
import { MASCOT_UNLOCKS } from '../services/MascotManager';

const mockColors = {
  primary: '#111111',
  accent: '#222222',
  surface: '#333333',
  border: '#444444',
  error: '#555555',
  text: { primary: '#666666', secondary: '#777777', light: '#888888' },
};
jest.mock('../services/ThemeContext', () => ({ useTheme: () => ({ colors: mockColors }) }));
jest.mock('@services/i18n', () => ({ useTranslation: () => ({ t: (key: string) => key }) }));

jest.mock('expo-linear-gradient', () => {
  const { View } = require('react-native');
  return { LinearGradient: ({ children, style }: any) => <View style={style}>{children}</View> };
});

jest.mock('react-native-reanimated', () => {
  const { View, Text: RNText } = require('react-native');
  return {
    __esModule: true,
    default: {
      View,
      Text: RNText,
      createAnimatedComponent: (c: any) => c,
      call: () => {},
    },
    useSharedValue: (v: any) => ({ value: v }),
    useAnimatedStyle: (_fn: any) => ({}),
    withSpring: (v: any) => v,
    withTiming: (v: any) => v,
    withDelay: (_d: any, v: any) => v,
    withSequence: (...args: any[]) => args[args.length - 1],
    Easing: { in: () => () => {}, out: () => () => {}, ease: {} },
    runOnJS: (fn: any) => fn,
  };
});

const textColors = (ui: React.ReactElement) =>
  render(ui)
    .UNSAFE_getAllByType(Text)
    .map(node => StyleSheet.flatten(node.props.style)?.color)
    .filter(Boolean);

// Issue #435: themenabhängige Farben gibt es nur einmal, in services/ThemeContext.tsx.
describe('Farb-Tokens', () => {
  it.each([
    'background',
    'surface',
    'surfaceElevated',
    'surfaceAlt',
    'border',
    'modalOverlay',
    'text',
  ])('constants/Colors definiert kein eigenes %s', token => {
    expect(Colors).not.toHaveProperty(token);
  });

  it('Komponenten übernehmen Textfarben aus dem Theme', () => {
    expect(textColors(<Chip label="a" />)).toEqual([mockColors.text.secondary]);
    expect(textColors(<Chip label="a" selected />)).toEqual([mockColors.primary]);
    expect(textColors(<Button label="a" variant="secondary" />)).toEqual([mockColors.primary]);
    expect(textColors(<Mascot message="a" />)).toEqual([mockColors.text.primary]);
    expect(
      textColors(<BadgeUnlockToast achievement={ACHIEVEMENTS[0]} onHide={jest.fn()} />),
    ).toEqual([mockColors.primary, mockColors.text.primary]);
    expect(textColors(<MascotUnlockToast unlock={MASCOT_UNLOCKS[0]} onHide={jest.fn()} />)).toEqual(
      [mockColors.accent, mockColors.text.primary],
    );
  });
});
