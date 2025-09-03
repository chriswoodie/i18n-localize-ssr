import { Routes } from '@angular/router';
import { PageComponent } from './routes/page/page';

export const routes: Routes = [
    {
        path: '**',
        component: PageComponent
    }
];
