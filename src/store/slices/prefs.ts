import type { BooleanPref, PrefsSlice, SliceCreator } from '../types';

export const createPrefsSlice: SliceCreator<PrefsSlice> = (set) => ({
  notifyAnswers: true,
  notifyPromos: false,
  darkMode: false,
  reduceMotion: false,
  connectedSocials: { linkedin: false, x: false, instagram: false },
  setPref: (key: BooleanPref, value: boolean) => set({ [key]: value }, undefined, `prefs/${key}`),
  setSocialConnected: (network, value) =>
    set(
      (s) => ({ connectedSocials: { ...s.connectedSocials, [network]: value } }),
      undefined,
      `prefs/social/${network}`,
    ),
});