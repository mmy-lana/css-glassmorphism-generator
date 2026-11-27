import { TestBed } from '@angular/core/testing';
import { GeneratorService } from './generator.service';

describe('GeneratorService — Tailwind export formatter (BUG-001)', () => {
  let service: GeneratorService;

  beforeEach(() => {
    service = TestBed.inject(GeneratorService);
  });

  it('emits no whitespace inside any Tailwind arbitrary value', () => {
    // Exercise every preset so rgba()/shadow arbitrary values are all emitted
    for (const preset of service.presets) {
      service.applyPreset(preset);
      const tw = service.computedTailwind();
      const brackets = tw.match(/\[[^\]]*\]/g) ?? [];
      expect(brackets.length).toBeGreaterThan(0);
      for (const value of brackets) {
        expect(value).not.toMatch(/\s/);
      }
    }
  });

  it('emits compact rgba() classes a Tailwind paste can compile', () => {
    // Emerald Aurora state from the review evidence
    service.applyPreset(service.presets[3]);
    const tw = service.computedTailwind();
    expect(tw).toContain('bg-[rgba(16,185,129,0.1)]');
    expect(tw).toContain('backdrop-blur-[25px]');
    expect(tw).toContain('border-[rgba(52,211,153,0.25)]');
    expect(tw).toContain('rounded-[32px]');
    expect(tw).toContain('shadow-[0_8px_32px_0_rgba(0,0,0,0.2)]');
  });
});
