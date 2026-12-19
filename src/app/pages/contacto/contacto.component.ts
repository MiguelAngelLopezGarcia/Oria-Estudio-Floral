
import {
  Component,
  AfterViewInit,
  OnDestroy,
  ElementRef,
  ViewChild,
  inject,
  NgZone
} from '@angular/core';

import { CommonModule } from '@angular/common';
import {
  ReactiveFormsModule,
  FormBuilder,
  Validators
} from '@angular/forms';

import { HttpClient, HttpHeaders } from '@angular/common/http';

// Tipado de Google reCAPTCHA
declare global {
  interface Window {
    grecaptcha?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => number;

      reset: (widgetId?: number) => void;
    };
  }
}

@Component({
  selector: 'app-contacto',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './contacto.component.html',
  styleUrl: './contacto.component.scss'
})
export class ContactoComponent implements AfterViewInit, OnDestroy {

  private fb = inject(FormBuilder);
  private http = inject(HttpClient);
  private zone = inject(NgZone);

  @ViewChild('recaptchaContainer')
  recaptchaContainer?: ElementRef<HTMLDivElement>;

  // Static Forms
  private readonly endpoint =
    'https://api.staticforms.dev/submit';

  private readonly apiKey =
    'sf_4cc6534224ffba83ccceaa81';

  // Google reCAPTCHA: sustituir por tu SITE KEY
  private readonly recaptchaSiteKey = '6Lez80suAAAAAL3mOdmMTUZ0YYFj4-D7sC-_-U6a';

  private widgetId?: number;

  private retryTimer?: ReturnType<typeof setTimeout>;

  recaptchaToken = '';
  captchaError = false;

  enviando = false;

  estadoEnvio: 'idle' | 'ok' | 'error' = 'idle';

  // Formulario
  form = this.fb.nonNullable.group({

    nombre: [
      '',
      [
        Validators.required,
        Validators.minLength(2),
        Validators.pattern(/\S/)
      ]
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    fechaEvento: [''],

    mensaje: [
      '',
      [
        Validators.required,
        Validators.minLength(10),
        Validators.pattern(/\S/)
      ]
    ],

    honeypot: ['']

  });

  // Inicializar Google reCAPTCHA
  ngAfterViewInit(): void {
    this.montarRecaptcha();
  }

  private montarRecaptcha(): void {

    const el = this.recaptchaContainer?.nativeElement;

    if (!el) {
      return;
    }

    // Esperar a que Google cargue su script
    if (!window.grecaptcha) {

      this.retryTimer = setTimeout(
        () => this.montarRecaptcha(),
        250
      );

      return;
    }

    this.widgetId = window.grecaptcha.render(el, {

      sitekey: this.recaptchaSiteKey,

      callback: (token: string) => {

        this.zone.run(() => {
          this.recaptchaToken = token;
          this.captchaError = false;
        });

      },

      'expired-callback': () => {

        this.zone.run(() => {
          this.recaptchaToken = '';
        });

      },

      'error-callback': () => {

        this.zone.run(() => {
          this.recaptchaToken = '';
          this.captchaError = true;
        });

      }

    });

  }

  // Enviar formulario
  enviar(): void {

    this.estadoEnvio = 'idle';
    this.captchaError = false;

    // Comprobar honeypot
    if (this.form.controls.honeypot.value) {
      return;
    }

    // Validar campos
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    // Comprobar CAPTCHA
    if (!this.recaptchaToken) {
      this.captchaError = true;
      return;
    }

    this.enviando = true;

    const datos = this.form.getRawValue();

    // Datos que recibirá Static Forms
    const payload = {

      apiKey: this.apiKey,

      name: datos.nombre,

      email: datos.email,

      subject: `Nuevo encargo — ORIA Estudio Floral (${datos.nombre})`,

      replyTo: datos.email,

      message: `
Nombre: ${datos.nombre}

Correo electrónico: ${datos.email}

Fecha aproximada del evento: ${datos.fechaEvento || 'No especificada'}

Mensaje:
${datos.mensaje}
      `,

      honeypot: datos.honeypot,

      'g-recaptcha-response': this.recaptchaToken

    };

    const headers = new HttpHeaders({
      'Accept': 'application/json'
    });

    this.http.post<{ success?: boolean; error?: string }>(
      this.endpoint,
      payload,
      { headers }
    ).subscribe({

      next: (respuesta) => {

        this.enviando = false;

        if (respuesta?.success) {

          this.estadoEnvio = 'ok';

          this.form.reset();

          this.recaptchaToken = '';

          this.resetRecaptcha();

        } else {

          console.error('Respuesta de Static Forms:', respuesta);

          this.estadoEnvio = 'error';

          this.resetRecaptcha();

        }

      },

      error: (err) => {

        console.error('Error al enviar el formulario:', err);

        this.enviando = false;

        this.estadoEnvio = 'error';

        this.resetRecaptcha();

      }

    });

  }

  // Reiniciar CAPTCHA
  private resetRecaptcha(): void {

    this.recaptchaToken = '';
    this.captchaError = false;

    if (
      window.grecaptcha &&
      this.widgetId !== undefined
    ) {
      window.grecaptcha.reset(this.widgetId);
    }

  }

  // Limpiar temporizador
  ngOnDestroy(): void {

    if (this.retryTimer) {
      clearTimeout(this.retryTimer);
    }

  }

}
