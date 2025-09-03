import { Component, inject, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { StaticTextComponent } from '../../components/static-text';
import { DynamicTextComponent } from '../../components/dynamic-text';

@Component({
    selector: 'app-page',
    templateUrl: './page.html',
    imports: [
        DynamicTextComponent,
        StaticTextComponent
    ]
})

export class PageComponent implements OnInit {
    
    protected readonly router = inject(Router);

    ngOnInit() { }
}