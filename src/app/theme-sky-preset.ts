import { definePreset, palette } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';

export const AuraSky = definePreset(Aura, {
  semantic: {
    primary: palette('{sky}'),
  },
});
