import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface NotificationResponse {
    id: number;
    tipo: 'EVENTO' | 'COMUNICADO';
    referenciaId: number;
    titulo: string;
    mensagem: string;
    lida: boolean;
    createdAt: string;
    readAt: string | null;
}

export interface NotificationCountResponse {
    naoLidas: number;
}

export interface NotificationPage {
    content: NotificationResponse[];
    totalElements: number;
    totalPages: number;
    number: number;
    size: number;
    first: boolean;
    last: boolean;
    empty: boolean;
}

@Injectable({
    providedIn: 'root'
})
export class NotificationService {

    private readonly apiUrl =
        'http://localhost:8080/responsavel/notificacoes';

    constructor(private http: HttpClient) { }

    listar(
        page: number = 0,
        size: number = 10,
        somenteNaoLidas: boolean = false
    ): Observable<NotificationPage> {

        return this.http.get<NotificationPage>(
            this.apiUrl,
            {
                params: {
                    page,
                    size,
                    somenteNaoLidas
                },
                withCredentials: true
            }
        );
    }

    contarNaoLidas(): Observable<NotificationCountResponse> {
        return this.http.get<NotificationCountResponse>(
            `${this.apiUrl}/nao-lidas/count`,
            { withCredentials: true }
        );
    }

    marcarComoLida(id: number): Observable<NotificationResponse> {
        return this.http.patch<NotificationResponse>(
            `${this.apiUrl}/${id}/ler`,
            {},
            { withCredentials: true }
        );
    }

    marcarTodasComoLidas(): Observable<void> {
        return this.http.patch<void>(
            `${this.apiUrl}/ler-todas`,
            {},
            { withCredentials: true }
        );
    }
}

