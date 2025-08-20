import { Component } from '@angular/core';
import { PanelMenuModule } from 'primeng/panelmenu';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenuModule],
  templateUrl: './aside.html',
  styleUrl: './aside.css'
})
export class Aside {
  items: MenuItem[] = [];

  ngOnInit(): void {
    this.items = [
      {
        label: 'Clientes',
        icon: 'pi pi-fw pi-calendar',
        routerLink: '/agenda',
        items: [
          { label: 'Por Modalidad', icon: 'pi pi-clone', routerLink: '/agenda?vista=modalidad' },
          { label: 'Por Equipo', icon: 'pi pi-cog', routerLink: '/agenda?vista=equipo' }
        ]
      },
      
    ];
  }
}