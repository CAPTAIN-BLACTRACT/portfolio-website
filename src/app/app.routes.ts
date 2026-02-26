import { Routes } from '@angular/router';
import { Component } from '@angular/core';

@Component({
    template: '',
    standalone: true
})
export class DummyComponent { }

export const routes: Routes = [
    { path: '', component: DummyComponent },
    { path: 'about', component: DummyComponent },
    { path: 'projects', component: DummyComponent },
    { path: 'contact', component: DummyComponent },
    { path: '**', redirectTo: '' }
];
