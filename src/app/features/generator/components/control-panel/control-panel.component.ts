import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { GeneratorService } from '../../../../core/services/generator.service';
import { GlassState } from '../../../../core/models/glass-preset.model';

@Component({
  selector: 'app-control-panel',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="space-y-4 md:space-y-6">
      <!-- Title Block -->
      <div>
        <h2 class="text-lg md:text-xl font-semibold text-white tracking-wide">Design Studio</h2>
        <p class="text-[11px] text-slate-400">Configure parameters or double-click percentages to type values.</p>
      </div>

      <!-- Presets Section -->
      <div class="space-y-2">
        <label class="text-[10px] font-medium text-slate-300 uppercase tracking-widest">Quick Presets</label>
        <div class="grid grid-cols-2 gap-2">
          @for (preset of service.presets; track preset.name) {
            <button
              (click)="service.applyPreset(preset)"
              class="px-2.5 py-1.5 text-left text-[11px] font-semibold text-slate-200 transition-all rounded-xl bg-slate-800/50 hover:bg-slate-700/60 border border-slate-700/50 hover:border-violet-500/40"
            >
              {{ preset.name }}
            </button>
          }
        </div>
      </div>

      <hr class="border-slate-800" />

      <!-- Sliders Control Section -->
      <div class="space-y-4">
        <!-- Background Opacity -->
        <div class="space-y-1">
          <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
            <span>Glass Opacity</span>
            @if (editingField() === 'bgOpacity') {
              <input
                type="number"
                [value]="tempValue()"
                (input)="onTempInputChange($event)"
                (keydown.enter)="saveEdit('bgOpacity', 100)"
                (blur)="saveEdit('bgOpacity', 100)"
                class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                autofocus
              />
            } @else {
              <span 
                (dblclick)="startEdit('bgOpacity', state().bgOpacity, 100)"
                class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                title="Double click to edit"
              >
                {{ (state().bgOpacity * 100).toFixed(0) }}%
              </span>
            }
          </div>
          <input
            type="range"
            aria-label="Glass Opacity"
            min="0"
            max="1"
            step="0.01"
            [ngModel]="state().bgOpacity"
            (ngModelChange)="service.updateState('bgOpacity', $event)"
            class="glass-slider w-full h-6 py-[9px] bg-clip-content"
          />
        </div>

        <!-- Blur Amount -->
        <div class="space-y-1">
          <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
            <span>Backdrop Blur</span>
            @if (editingField() === 'blur') {
              <input
                type="number"
                [value]="tempValue()"
                (input)="onTempInputChange($event)"
                (keydown.enter)="saveEdit('blur', 1)"
                (blur)="saveEdit('blur', 1)"
                class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                autofocus
              />
            } @else {
              <span 
                (dblclick)="startEdit('blur', state().blur, 1)"
                class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                title="Double click to edit"
              >
                {{ state().blur }}px
              </span>
            }
          </div>
          <input
            type="range"
            aria-label="Backdrop Blur"
            min="0"
            max="40"
            step="1"
            [ngModel]="state().blur"
            (ngModelChange)="service.updateState('blur', $event)"
            class="glass-slider w-full h-6 py-[9px] bg-clip-content"
          />
        </div>

        <!-- Border Radius -->
        <div class="space-y-1">
          <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
            <span>Border Radius</span>
            @if (editingField() === 'borderRadius') {
              <input
                type="number"
                [value]="tempValue()"
                (input)="onTempInputChange($event)"
                (keydown.enter)="saveEdit('borderRadius', 1)"
                (blur)="saveEdit('borderRadius', 1)"
                class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                autofocus
              />
            } @else {
              <span 
                (dblclick)="startEdit('borderRadius', state().borderRadius, 1)"
                class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                title="Double click to edit"
              >
                {{ state().borderRadius }}px
              </span>
            }
          </div>
          <input
            type="range"
            min="0"
            max="80"
            step="1"
            aria-label="Border radius"
            [ngModel]="state().borderRadius"
            (ngModelChange)="service.updateState('borderRadius', $event)"
            class="w-full h-6 py-[9px] bg-clip-content accent-violet-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <!-- Border Width -->
        <div class="space-y-1">
          <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
            <span>Border Thickness</span>
            @if (editingField() === 'borderWidth') {
              <input
                type="number"
                [value]="tempValue()"
                (input)="onTempInputChange($event)"
                (keydown.enter)="saveEdit('borderWidth', 1)"
                (blur)="saveEdit('borderWidth', 1)"
                class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                autofocus
              />
            } @else {
              <span 
                (dblclick)="startEdit('borderWidth', state().borderWidth, 1)"
                class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                title="Double click to edit"
              >
                {{ state().borderWidth }}px
              </span>
            }
          </div>
          <input
            type="range"
            min="0"
            max="10"
            step="1"
            aria-label="Border width"
            [ngModel]="state().borderWidth"
            (ngModelChange)="service.updateState('borderWidth', $event)"
            class="w-full h-6 py-[9px] bg-clip-content accent-violet-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <!-- Border Opacity -->
        <div class="space-y-1">
          <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
            <span>Border Opacity</span>
            @if (editingField() === 'borderOpacity') {
              <input
                type="number"
                [value]="tempValue()"
                (input)="onTempInputChange($event)"
                (keydown.enter)="saveEdit('borderOpacity', 100)"
                (blur)="saveEdit('borderOpacity', 100)"
                class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                autofocus
              />
            } @else {
              <span 
                (dblclick)="startEdit('borderOpacity', state().borderOpacity, 100)"
                class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                title="Double click to edit"
              >
                {{ (state().borderOpacity * 100).toFixed(0) }}%
              </span>
            }
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            aria-label="Border opacity"
            [ngModel]="state().borderOpacity"
            (ngModelChange)="service.updateState('borderOpacity', $event)"
            class="w-full h-6 py-[9px] bg-clip-content accent-violet-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
          />
        </div>

        <!-- Color Selectors -->
        <div class="grid grid-cols-2 gap-3 pt-1">
          <div class="space-y-1">
            <label class="text-[10px] font-medium text-slate-300 block">Glass Color</label>
            <div class="flex items-center space-x-1.5 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/50">
              <input
                type="color"
                [ngModel]="state().bgColor"
                (ngModelChange)="service.updateState('bgColor', $event)"
                class="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
              />
              <span class="text-[10px] font-mono text-slate-300 uppercase truncate">{{ state().bgColor }}</span>
            </div>
          </div>

          <div class="space-y-1">
            <label class="text-[10px] font-medium text-slate-300 block">Border Color</label>
            <div class="flex items-center space-x-1.5 bg-slate-800/80 p-1.5 rounded-xl border border-slate-700/50">
              <input
                type="color"
                [ngModel]="state().borderColor"
                (ngModelChange)="service.updateState('borderColor', $event)"
                class="w-6 h-6 rounded border-0 bg-transparent cursor-pointer shrink-0"
              />
              <span class="text-[10px] font-mono text-slate-300 uppercase truncate">{{ state().borderColor }}</span>
            </div>
          </div>
        </div>

        <hr class="border-slate-800 my-2" />

        <!-- Shadow Toggles -->
        <div class="flex items-center justify-between p-2 bg-slate-800/30 rounded-xl border border-slate-850">
          <div class="space-y-0.5">
            <span class="text-xs font-medium text-slate-200 block">Drop Shadow</span>
            <span class="text-[9px] text-slate-400">Adds visual dimension.</span>
          </div>
          <button
            type="button"
            role="switch"
            [attr.aria-checked]="state().boxShadow"
            aria-label="Box shadow"
            (click)="service.updateState('boxShadow', !state().boxShadow)"
            class="relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none"
            [ngClass]="state().boxShadow ? 'bg-violet-600' : 'bg-slate-700'"
          >
            <span
              class="pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow ring-0 transition duration-200 ease-in-out"
              [ngClass]="state().boxShadow ? 'translate-x-5' : 'translate-x-0'"
            ></span>
          </button>
        </div>

        @if (state().boxShadow) {
          <div class="space-y-1 pl-1">
            <div class="flex justify-between items-center text-xs font-medium text-slate-300 h-5">
              <span>Shadow Opacity</span>
              @if (editingField() === 'shadowOpacity') {
                <input
                  type="number"
                  [value]="tempValue()"
                  (input)="onTempInputChange($event)"
                  (keydown.enter)="saveEdit('shadowOpacity', 100)"
                  (blur)="saveEdit('shadowOpacity', 100)"
                  class="w-14 text-right text-xs font-semibold text-violet-400 bg-slate-950 border border-violet-500/50 rounded px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-violet-500"
                  autofocus
                />
              } @else {
                <span 
                  (dblclick)="startEdit('shadowOpacity', state().shadowOpacity, 100)"
                  class="text-violet-400 cursor-pointer hover:underline select-none text-[11px] font-mono bg-violet-950/30 px-1.5 py-0.5 rounded border border-violet-500/10"
                  title="Double click to edit"
                >
                  {{ (state().shadowOpacity * 100).toFixed(0) }}%
                </span>
              }
            </div>
            <input
              type="range"
              min="0.05"
              max="0.6"
              step="0.01"
              aria-label="Shadow opacity"
            [ngModel]="state().shadowOpacity"
              (ngModelChange)="service.updateState('shadowOpacity', $event)"
              class="w-full h-6 py-[9px] bg-clip-content accent-violet-500 bg-slate-800 rounded-lg appearance-none cursor-pointer"
            />
          </div>
        }
      </div>
    </div>
  `
})
export class ControlPanelComponent {
  readonly service = inject(GeneratorService);
  readonly state = this.service.state;

  // Track field currently undergoing double-click text editing
  readonly editingField = signal<string | null>(null);
  readonly tempValue = signal<number>(0);

  startEdit(field: string, currentValue: number, scale: number) {
    this.editingField.set(field);
    this.tempValue.set(Math.round(currentValue * scale));
  }

  onTempInputChange(event: Event) {
    const input = event.target as HTMLInputElement;
    this.tempValue.set(Number(input.value));
  }

  saveEdit(field: keyof GlassState, scale: number) {
    if (this.editingField() !== field) return;

    let val = this.tempValue();
    if (isNaN(val)) val = 0;

    // Apply strict slider validation boundaries
    if (field === 'bgOpacity' || field === 'borderOpacity') {
      val = Math.max(0, Math.min(100, val));
      this.service.updateState(field, val / scale);
    } else if (field === 'blur') {
      val = Math.max(0, Math.min(40, val));
      this.service.updateState(field, val);
    } else if (field === 'borderRadius') {
      val = Math.max(0, Math.min(80, val)); // must match the slider bounds (max 80)
      this.service.updateState(field, val);
    } else if (field === 'borderWidth') {
      val = Math.max(0, Math.min(10, val));
      this.service.updateState(field, val);
    } else if (field === 'shadowOpacity') {
      val = Math.max(5, Math.min(60, val)); // 5% to 60% standard shadow boundary
      this.service.updateState(field, val / scale);
    }

    this.editingField.set(null);
  }
}