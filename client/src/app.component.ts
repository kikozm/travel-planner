import { Component } from '@angular/core'
import { RouterLink, RouterOutlet } from '@angular/router'

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterOutlet],
  template: `
  <header style="padding:12px; display:flex; gap:12px; align-items:center; border-bottom:1px solid #ddd">
    <h1 style="margin:0; font-size:20px">Tiyul.AI</h1>
    <nav style="display:flex; gap:8px">
      <a routerLink="/">בית</a>
      <a routerLink="/planner">מתכנן</a>
      <a routerLink="/chat">צ'אט</a>
    </nav>
  </header>
  <main style="padding:16px">
    <router-outlet></router-outlet>
  </main>
  `
})
export class AppComponent {}
