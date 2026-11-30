import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import type { MenuItem } from 'primeng/api';
import { AccordionModule } from 'primeng/accordion';
import { BadgeModule } from 'primeng/badge';
import { BreadcrumbModule } from 'primeng/breadcrumb';
import { ButtonModule } from 'primeng/button';
import { CheckboxModule } from 'primeng/checkbox';
import { DialogModule } from 'primeng/dialog';
import { FileUploadModule } from 'primeng/fileupload';
import { InputTextModule } from 'primeng/inputtext';
import { MessageModule } from 'primeng/message';
import { PaginatorModule } from 'primeng/paginator';
import { RadioButtonModule } from 'primeng/radiobutton';
import { SelectModule } from 'primeng/select';
import { StepperModule } from 'primeng/stepper';
import { TableModule } from 'primeng/table';
import { TabsModule } from 'primeng/tabs';
import { TagModule } from 'primeng/tag';
import { TextareaModule } from 'primeng/textarea';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { TooltipModule } from 'primeng/tooltip';
import { DemoPair } from './demo-pair';

interface Row {
  city: string;
  dept: string;
  pop: number;
}

@Component({
  imports: [
    RouterModule,
    FormsModule,
    DemoPair,
    AccordionModule,
    BadgeModule,
    BreadcrumbModule,
    ButtonModule,
    CheckboxModule,
    DialogModule,
    FileUploadModule,
    InputTextModule,
    MessageModule,
    PaginatorModule,
    RadioButtonModule,
    SelectModule,
    StepperModule,
    TableModule,
    TabsModule,
    TagModule,
    TextareaModule,
    ToggleSwitchModule,
    TooltipModule,
  ],
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly dark = signal(false);
  protected readonly dialogVisible = signal(false);
  protected name = '';
  protected accepted = true;
  protected refused = false;
  protected choice = 'Oui';
  protected notify = true;
  protected silent = false;
  protected region: string | undefined;
  protected first = 20;
  protected readonly regions = ['Bretagne', 'Normandie', 'Occitanie'];
  protected readonly breadcrumb: MenuItem[] = [
    { label: 'Accueil', url: '#' },
    { label: 'Segment de niveau 1', url: '#' },
    { label: 'Page actuelle' },
  ];
  protected selected: Row | undefined;
  protected readonly rows: Row[] = [
    { city: 'Paris', dept: '75', pop: 2103778 },
    { city: 'Marseille', dept: '13', pop: 877215 },
    { city: 'Lyon', dept: '69', pop: 520774 },
    { city: 'Toulouse', dept: '31', pop: 504078 },
    { city: 'Nice', dept: '06', pop: 348085 },
  ];

  protected toggleTheme(): void {
    this.dark.update((v) => !v);
    document.documentElement.setAttribute(
      'data-fr-theme',
      this.dark() ? 'dark' : 'light',
    );
  }
}
