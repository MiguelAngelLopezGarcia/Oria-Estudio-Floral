import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { SECCIONES_GALERIA, SeccionGaleria } from './galeria.data';

@Component({
  selector: 'app-galeria',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './galeria.component.html',
  styleUrl: './galeria.component.scss'
})
export class GaleriaComponent {
  usarPlaceholders = true; // Ponlo en false cuando copies las fotos a assets/galeria/
  secciones: SeccionGaleria[] = [...SECCIONES_GALERIA].sort((a, b) =>
    a.fechaIso.localeCompare(b.fechaIso)
  );
}
