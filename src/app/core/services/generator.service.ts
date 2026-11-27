import { Injectable, signal, computed } from '@angular/core';
import { GlassState, Preset } from '../models/glass-preset.model';

@Injectable({
  providedIn: 'root'
})
export class GeneratorService {
  // Global active state of the Glass card
  readonly state = signal<GlassState>({
    bgColor: '#ffffff',
    bgOpacity: 0.25,
    blur: 16,
    borderRadius: 24,
    borderWidth: 1,
    borderColor: '#ffffff',
    borderOpacity: 0.3,
    boxShadow: true,
    shadowOpacity: 0.15,
    previewBg: 'sunset'
  });

  // Default visual presets for selection
  readonly presets: Preset[] = [
    {
      name: 'Frosted White',
      state: { 
        bgColor: '#ffffff', 
        bgOpacity: 0.2, 
        blur: 16, 
        borderColor: '#ffffff', 
        borderOpacity: 0.35,
        borderRadius: 24,
        borderWidth: 1,
        boxShadow: true,
        shadowOpacity: 0.15
      }
    },
    {
      name: 'Deep Obsidian',
      state: { 
        bgColor: '#0d0d12', 
        bgOpacity: 0.45, 
        blur: 20, 
        borderColor: '#3b3b4f', 
        borderOpacity: 0.2,
        borderRadius: 16,
        borderWidth: 1,
        boxShadow: true,
        shadowOpacity: 0.3
      }
    },
    {
      name: 'Cyberpunk Neon',
      state: { 
        bgColor: '#f43f5e', 
        bgOpacity: 0.15, 
        blur: 12, 
        borderColor: '#f43f5e', 
        borderOpacity: 0.4,
        borderRadius: 8,
        borderWidth: 2,
        boxShadow: true,
        shadowOpacity: 0.25
      }
    },
    {
      name: 'Emerald Aurora',
      state: { 
        bgColor: '#10b981', 
        bgOpacity: 0.1, 
        blur: 25, 
        borderColor: '#34d399', 
        borderOpacity: 0.25,
        borderRadius: 32,
        borderWidth: 1,
        boxShadow: true,
        shadowOpacity: 0.2
      }
    }
  ];

  // Helper: Hex + Alpha to RGBA conversion
  private hexToRgba(hex: string, alpha: number): string {
    const cleanHex = hex.replace('#', '');
    const r = parseInt(cleanHex.substring(0, 2), 16);
    const g = parseInt(cleanHex.substring(2, 4), 16);
    const b = parseInt(cleanHex.substring(4, 6), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  // Reactive derived output CSS code string
  readonly computedCss = computed(() => {
    const s = this.state();
    const bgRgba = this.hexToRgba(s.bgColor, s.bgOpacity);
    const borderRgba = this.hexToRgba(s.borderColor, s.borderOpacity);
    
    let css = `/* Generated Glassmorphic CSS */\n`;
    css += `background: ${bgRgba};\n`;
    css += `backdrop-filter: blur(${s.blur}px);\n`;
    css += `-webkit-backdrop-filter: blur(${s.blur}px);\n`;
    if (s.borderWidth > 0) {
      css += `border: ${s.borderWidth}px solid ${borderRgba};\n`;
    }
    css += `border-radius: ${s.borderRadius}px;\n`;
    if (s.boxShadow) {
      css += `box-shadow: 0 8px 32px 0 rgba(0, 0, 0, ${s.shadowOpacity});\n`;
    }
    return css;
  });

  // Reactive inline CSS rules matching current state
  readonly computedStyles = computed(() => {
    const s = this.state();
    return {
      'background-color': this.hexToRgba(s.bgColor, s.bgOpacity),
      'backdrop-filter': `blur(${s.blur}px)`,
      '-webkit-backdrop-filter': `blur(${s.blur}px)`,
      'border': s.borderWidth > 0 ? `${s.borderWidth}px solid ${this.hexToRgba(s.borderColor, s.borderOpacity)}` : 'none',
      'border-radius': `${s.borderRadius}px`,
      'box-shadow': s.boxShadow ? `0 8px 32px 0 rgba(0, 0, 0, ${s.shadowOpacity})` : 'none'
    };
  });

  // Helper: Tailwind arbitrary values cannot contain spaces — emit compact rgba()
  private hexToRgbaCompact(hex: string, alpha: number): string {
    return this.hexToRgba(hex, alpha).replace(/\s+/g, '');
  }

  // Reactive matching Tailwind CSS class compilation
  readonly computedTailwind = computed(() => {
    const s = this.state();
    let tw = `bg-[${this.hexToRgbaCompact(s.bgColor, s.bgOpacity)}]\n`;
    tw += `backdrop-blur-[${s.blur}px]\n`;
    if (s.borderWidth > 0) {
      tw += `border-[${s.borderWidth}px]\n`;
      tw += `border-[${this.hexToRgbaCompact(s.borderColor, s.borderOpacity)}]\n`;
    }
    tw += `rounded-[${s.borderRadius}px]`;
    if (s.boxShadow) {
      tw += `\nshadow-[0_8px_32px_0_rgba(0,0,0,${s.shadowOpacity})]`;
    }
    return tw;
  });

  updateState(key: keyof GlassState, value: any): void {
    this.state.update(current => ({ ...current, [key]: value }));
  }

  applyPreset(preset: Preset): void {
    this.state.update(current => ({ ...current, ...preset.state }));
  }
}