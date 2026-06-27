import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneratorService } from '../../../../core/services/generator.service';

@Component({
  selector: 'app-preview-area',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="flex flex-col h-full space-y-4">
      <!-- Top Action Bar -->
      <div class="flex justify-between items-center">
        <h3 class="text-xs font-medium text-slate-400 uppercase tracking-widest">Real-time Preview</h3>
        
        <!-- Canvas Background Selectors -->
        <div class="flex items-center space-x-1.5 bg-slate-850 p-1 rounded-xl border border-slate-800">
          @for (bg of backgrounds; track bg.value) {
            <button
              (click)="service.updateState('previewBg', bg.value)"
              class="px-2.5 py-1 text-[11px] font-medium rounded-lg transition-all"
              [ngClass]="state().previewBg === bg.value 
                ? 'bg-violet-500/25 text-violet-300 border border-violet-500/30' 
                : 'text-slate-400 hover:text-slate-200 border border-transparent'"
            >
              {{ bg.name }}
            </button>
          }
        </div>
      </div>

      <!-- Main Preview Stage Canvas -->
      <div 
        class="relative flex-1 rounded-2xl overflow-hidden flex items-center justify-center min-h-[260px] sm:min-h-[350px] transition-all duration-300 shadow-inner p-4"
        [ngClass]="canvasBgClass"
      >
        <!-- Background Grid Effect Overlay -->
        @if (state().previewBg === 'grid') {
          <div class="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        } @else if (state().previewBg === 'neon') {
          <!-- High Contrast Colorful Neon Elements behind the Glass -->
          <div class="absolute w-56 h-56 rounded-full bg-cyan-400/60 blur-3xl -top-10 -left-10 animate-pulse"></div>
          <div class="absolute w-64 h-64 rounded-full bg-pink-500/60 blur-3xl -bottom-12 -right-12 animate-pulse"></div>
          <div class="absolute w-44 h-44 rounded-full bg-purple-600/40 blur-2xl top-1/3 left-1/3"></div>
        } @else if (state().previewBg === 'sunset') {
          <div class="absolute w-72 h-72 rounded-full bg-orange-500/50 blur-3xl -top-12 -right-12"></div>
          <div class="absolute w-72 h-72 rounded-full bg-indigo-600/50 blur-3xl -bottom-12 -left-12"></div>
        } @else if (state().previewBg === 'abstract') {
          <div class="absolute inset-0 bg-cover bg-center opacity-80" style="background-image: url('https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=800&q=80')"></div>
        }

        <!-- Interactive Glass Card Under Generation -->
        <div 
          [ngStyle]="service.computedStyles()" 
          class="relative w-11/12 max-w-md p-8 md:p-10 text-white transition-all duration-150 z-10 flex flex-col justify-between h-56"
        >
          <div class="flex justify-between items-start">
            <div class="space-y-1">
              <span class="text-[10px] uppercase font-bold tracking-widest text-slate-300 opacity-80">Design System Pro</span>
              <h4 class="text-xl font-bold tracking-tight">Glassmorphic UI</h4>
            </div>
            <span class="text-lg">✨</span>
          </div>

          <div class="space-y-2">
            <p class="text-xs text-slate-200/95 leading-relaxed font-light">
              This card renders the exact background opacity and structural backdrop-filter configs from the studio.
            </p>
          </div>

          <div class="flex justify-between items-center pt-2">
            <div class="flex space-x-2">
              <span class="w-3 h-3 rounded-full bg-white/40"></span>
              <span class="w-3 h-3 rounded-full bg-white/20"></span>
            </div>
            <span class="text-xs font-mono opacity-70">v1.0.0</span>
          </div>
        </div>
      </div>
    </div>
  `
})
export class PreviewAreaComponent {
  readonly service = inject(GeneratorService);
  readonly state = this.service.state;

  readonly backgrounds = [
    { name: 'Warm Sunset', value: 'sunset' },
    { name: 'Vibrant Neon', value: 'neon' },
    { name: 'Minimal Grid', value: 'grid' },
    { name: 'Vaporwave', value: 'abstract' }
  ];

  get canvasBgClass(): string {
    switch (this.state().previewBg) {
      case 'sunset': return 'bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950';
      case 'neon': return 'bg-slate-950';
      case 'grid': return 'bg-[#0f172a]';
      case 'abstract': return 'bg-slate-900';
      default: return 'bg-slate-900';
    }
  }
}