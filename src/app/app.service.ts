import { HttpClient, HttpParams } from '@angular/common/http';
import { DOCUMENT, inject, Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class AppService {

    private document = inject(DOCUMENT);
    private httpClient = inject(HttpClient);
    
    private getQueryParams() {
        console.log('$localize.locale:', $localize.locale, 'should be:', this.document.documentElement.lang);

        return new HttpParams({
            fromObject: {
                locale: $localize.locale ?? ''
            },
        });
    }

    getData() {
        
        return this.httpClient.get('https://jsonplaceholder.typicode.com/todos/1', {
            params: this.getQueryParams(),
        });
    }
}