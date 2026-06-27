export interface GlassState {
  bgColor: string;         // Hex format
  bgOpacity: number;       // 0 to 1
  blur: number;            // 0 to 40 (pixels)
  borderRadius: number;    // 0 to 100 (pixels)
  borderWidth: number;     // 0 to 10 (pixels)
  borderColor: string;     // Hex format
  borderOpacity: number;   // 0 to 1
  boxShadow: boolean;
  shadowOpacity: number;   // 0 to 1
  previewBg: string;       // Background style option: 'sunset' | 'neon' | 'grid' | 'abstract'
}

export interface Preset {
  name: string;
  state: Partial<GlassState>;
}