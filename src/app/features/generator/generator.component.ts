import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlPanelComponent } from './components/control-panel/control-panel.component';
import { PreviewAreaComponent } from './components/preview-area/preview-area.component';
import { CodeExporterComponent } from './components/code-exporter/code-exporter.component';

@Component({
  selector: 'app-generator-page',
  standalone: true,
  imports: [
    CommonModule,
    ControlPanelComponent,
    PreviewAreaComponent,
    CodeExporterComponent
  ],
  template: `
    <div class="min-h-screen bg-slate-950 flex flex-col justify-between text-slate-100">
      
      <!-- Top Header Navigation Bar -->
      <header class="border-b border-slate-900 bg-slate-950/70 backdrop-blur-md sticky top-0 z-50">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div class="flex items-center space-x-3">
            <div class="w-8 h-8 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 flex items-center justify-center text-white shadow-lg shadow-violet-500/20 font-bold text-sm">
              G
            </div>
            <div>
              <h1 class="text-sm font-bold tracking-wider uppercase text-white">Glassmorphism</h1>
              <span class="inline-flex min-h-6 items-center text-[10px] text-slate-400 block -mt-1">UI Engine v4</span>
            </div>
          </div>
          
          <div class="flex items-center space-x-4">
            <a 
              href="https://github.com/mmy-lana/css-glassmorphism-generator" 
              target="_blank" 
              class="inline-flex min-h-6 items-center text-xs text-slate-400 hover:text-white transition-colors"
            >
              GitHub Codebase
            </a>
          </div>
        </div>
      </header>

      <!-- Main Shell Content Container -->
      <main class="flex-1 max-w-7xl w-full mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-8">
        <!-- Sidebar Controls Studio Card -->
        <section class="lg:col-span-4 h-fit bg-slate-900/60 border border-slate-900 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl">
          <app-control-panel />
        </section>

        <!-- Right Visual Playground Viewport -->
        <section class="lg:col-span-8 flex flex-col space-y-4 sm:space-y-6">
          <!-- Canvas Top Component -->
          <div class="flex-1 bg-slate-900/40 border border-slate-900/60 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl">
            <app-preview-area class="h-full" />
          </div>

          <!-- Bottom Code Export Panel -->
          <div class="bg-slate-900/60 border border-slate-900 backdrop-blur-md rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl">
            <app-code-exporter />
          </div>
        </section>
      </main>

      <!-- Minimal Dashboard Footer -->
      <footer class="border-t border-slate-900/80 bg-slate-950 py-4 text-center">
        <p class="text-[11px] text-slate-500">
          CSS Glassmorphism Generator • Tailored with Angular Signal State Management & Tailwind CSS.
        </p>
      </footer>
    </div>
  `
})
export class GeneratorComponent {}