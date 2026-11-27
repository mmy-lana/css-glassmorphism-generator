import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GeneratorService } from '../../../../core/services/generator.service';

@Component({
  selector: 'app-code-exporter',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="space-y-4">
      <!-- Tabs Selector -->
      <div class="flex items-center justify-between">
        <div class="flex space-x-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800">
          <button
            (click)="activeTab.set('css')"
            class="px-4 py-1.5 text-xs font-medium rounded-lg transition-all"
            [ngClass]="activeTab() === 'css' ? 'bg-violet-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'"
          >
            Vanilla CSS
          </button>
          <button
            (click)="activeTab.set('tailwind')"
            class="px-4 py-1.5 text-xs font-medium rounded-lg transition-all"
            [ngClass]="activeTab() === 'tailwind' ? 'bg-violet-500 text-white shadow-md' : 'text-slate-400 hover:text-slate-200'"
          >
            Tailwind CSS
          </button>
        </div>

        <!-- Copy Confirmation Toast -->
        @if (copied()) {
          <span class="text-[11px] font-medium text-emerald-400 animate-fade-in flex items-center space-x-1">
            <span>✓</span> <span>Copied to Clipboard!</span>
          </span>
        }
      </div>

      <!-- Code Block Viewport -->
      <div class="relative group">
        <pre class="w-full text-left bg-slate-950/80 rounded-2xl p-5 border border-slate-800 font-mono text-xs text-slate-300 overflow-x-auto select-all leading-relaxed whitespace-pre"><code>{{ getCodeValue() }}</code></pre>
        
        <!-- Clipboard Button -->
        <button
          (click)="copyCode()"
          class="absolute top-3 right-3 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white rounded-xl border border-slate-700/50 transition-all opacity-0 group-hover:opacity-100 focus:opacity-100"
          aria-label="Copy to clipboard"
          title="Copy to clipboard"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="w-4.5 h-4.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 17.25v3.375c0 .621-.504 1.125-1.125 1.125h-9.75a1.125 1.125 0 01-1.125-1.125V7.875c0-.621.504-1.125 1.125-1.125H6.75a9.06 9.06 0 011.5.124m7.5 10.376A8.965 8.965 0 0012 12.75c-.197 0-.39.024-.577.074m3.35 4.426a9.06 9.06 0 011.5-.124M15.75 4.125a1.125 1.125 0 011.125-1.125h1.5a1.125 1.125 0 011.125 1.125v14.25a1.125 1.125 0 01-1.125 1.125h-1.5a1.125 1.125 0 01-1.125-1.125V4.125z" />
          </svg>
        </button>
      </div>

      <!-- Quick Integration Tips -->
      <div class="flex items-center space-x-3 bg-slate-900/40 border border-slate-800/80 p-4 rounded-xl">
        <span class="text-lg">💡</span>
        <div class="text-[11px] text-slate-400 leading-normal">
          @if (activeTab() === 'css') {
            Make sure to apply <code class="text-violet-400 font-mono bg-violet-950/40 px-1 py-0.5 rounded">backdrop-filter</code> alongside a semi-transparent background color to yield the frosted look.
          } @else {
            The generated tailwind rules make use of arbitrary properties (e.g., <code class="text-violet-400 font-mono bg-violet-950/40 px-1 py-0.5 rounded">bg-[...]</code>) matching Tailwind CSS structural values perfectly.
          }
        </div>
      </div>
    </div>
  `
})
export class CodeExporterComponent {
  readonly service = inject(GeneratorService);
  readonly activeTab = signal<'css' | 'tailwind'>('css');
  readonly copied = signal<boolean>(false);

  getCodeValue(): string {
    return this.activeTab() === 'css' ? this.service.computedCss() : this.service.computedTailwind();
  }

  async copyCode(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.getCodeValue());
      this.copied.set(true);
      setTimeout(() => this.copied.set(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard', err);
    }
  }
}