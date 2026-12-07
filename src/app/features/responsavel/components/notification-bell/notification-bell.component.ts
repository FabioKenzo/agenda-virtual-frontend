import { Component, OnInit } from '@angular/core';
import { DatePipe } from '@angular/common';
import { NotificationResponse, NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-notification-bell',
  standalone: true,
  imports: [DatePipe],
  templateUrl: './notification-bell.component.html',
  styleUrl: './notification-bell.component.css'
})
export class NotificationBellComponent implements OnInit {

  notificacoes: NotificationResponse[] = [];
  naoLidas = 0;

  painelAberto = false;
  carregando = false;
  erro = false;

  constructor(private notificationService: NotificationService) { }

  ngOnInit(): void {
    this.carregarContador();
  }

  carregarContador(): void {
    this.notificationService.contarNaoLidas().subscribe({
      next: (response) => {
        this.naoLidas = response.naoLidas;
      },
      error: (error) => {
        console.error('Erro ao carregar contador de notificações:', error);
      }
    });
  }

  alternarPainel(): void {
    this.painelAberto = !this.painelAberto;

    if (this.painelAberto) {
      this.carregarNotificacoes();
    }
  }

  carregarNotificacoes(): void {
    this.carregando = true;
    this.erro = false;

    this.notificationService.listar(0, 10).subscribe({
      next: (response) => {
        this.notificacoes = response.content;
        this.carregando = false;
      },
      error: (error) => {
        console.error('Erro ao carregar notificações:', error);
        this.erro = true;
        this.carregando = false;
      }
    });
  }

  marcarComoLida(notificacao: NotificationResponse): void {
    if (notificacao.lida) {
      return;
    }

    this.notificationService.marcarComoLida(notificacao.id).subscribe({
      next: (response) => {
        notificacao.lida = response.lida;
        notificacao.readAt = response.readAt;
        this.carregarContador();
      },
      error: (error) => {
        console.error('Erro ao marcar notificação como lida:', error);
      }
    });
  }

  marcarTodasComoLidas(): void {
    this.notificationService.marcarTodasComoLidas().subscribe({
      next: () => {
        this.notificacoes = this.notificacoes.map(notificacao => ({
          ...notificacao,
          lida: true
        }));

        this.naoLidas = 0;
      },
      error: (error) => {
        console.error('Erro ao marcar todas as notificações como lidas:', error);
      }
    });
  }
}
