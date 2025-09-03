import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-dynamic-text',
    template: `I hydrate on idle, and I should only be visible on /foo`
})
export class DynamicTextComponent implements OnInit {
    constructor() { }

    ngOnInit() { }
}