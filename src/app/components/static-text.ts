import { Component, OnInit } from '@angular/core';

@Component({
    selector: 'app-static-text',
    template: `I never hydrate, and I should only be visible on /foo`
})
export class StaticTextComponent implements OnInit {
    constructor() { }

    ngOnInit() { }
}