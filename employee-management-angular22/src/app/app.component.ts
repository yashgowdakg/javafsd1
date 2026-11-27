import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: `
    <div class="app-shell">
      <aside class="sidebar">
        <a class="brand" routerLink="/employees" aria-label="PeopleDesk home">
          <span class="brand-mark">P</span>
          <span>people<span class="brand-light">desk</span><small>WORKFORCE MANAGEMENT</small></span>
        </a>
        <div class="side-label">WORKSPACE</div>
        <a class="side-link" routerLink="/employees" routerLinkActive="active" [routerLinkActiveOptions]="{ exact: true }">
          <span class="nav-icon">▦</span> Employees
        </a>
        <a class="side-link" routerLink="/employees/new" routerLinkActive="active">
          <span class="nav-icon">＋</span> Add employee
        </a>
        <div class="sidebar-bottom">
          <div class="help-card">
            <div class="help-icon">✦</div>
            <strong>People operations</strong>
            <p>Keep your team information organised in one place.</p>
          </div>
          <div class="profile">
            <div class="avatar">AD</div>
            <div><strong>Admin</strong><small>Workspace owner</small></div>
            <span class="profile-dots">···</span>
          </div>
        </div>
      </aside>

      <main class="main-area">
        <header class="topbar">
          <div class="breadcrumb">Workspace <span>/</span> <strong>Employees</strong></div>
          <div class="topbar-right"><span class="status-dot"></span><span>System workspace</span><div class="top-avatar">A</div></div>
        </header>
        <section class="page-wrap"><router-outlet /></section>
        <footer class="footer"><span>© 2026 PeopleDesk</span><span>Employee management · Spring Boot API</span></footer>
      </main>
    </div>
  `
})
export class AppComponent {}