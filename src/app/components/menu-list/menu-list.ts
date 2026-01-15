import { Component, Input, OnInit, ChangeDetectorRef } from '@angular/core';
import { MenuLink } from '../../model/menu-link';

@Component({
  selector: 'app-menu-list',
  imports: [],
  templateUrl: './menu-list.html',
  styleUrl: './menu-list.css',
})
export class MenuList implements OnInit {
  @Input() menuLinks: MenuLink[] = [];
  loading: boolean = true;
  cdr: ChangeDetectorRef;
  constructor(cdr: ChangeDetectorRef) {
    this.cdr = cdr;
    console.log('constructor')
  }

  ngOnInit() {
    console.log('ngOnInit')
    setTimeout(() => {
      this.loading = false;
      this.cdr.detectChanges();
    }, 2000);
  }
}
