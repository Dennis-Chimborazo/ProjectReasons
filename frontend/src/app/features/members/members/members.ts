import { Component, OnInit, OnDestroy, signal, ElementRef, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MemberPublicService } from './members.service';
import { MembersClasses } from './members.classes';
import { buildImagePath } from '../../../core/utils/buildPathImage.utils';
import { Member } from './member.interface';

@Component({
  selector: 'app-members',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './members.html',
})
export class Members implements OnInit, AfterViewInit, OnDestroy {
  theme = MembersClasses;

  members = signal<Member[]>([]);
  isLoading = signal<boolean>(false);
  currentPage = 1;
  totalPages = 1;

  @ViewChild('sentinel') sentinel!: ElementRef;
  private observer!: IntersectionObserver;

  constructor(
    private readonly memberPublicService: MemberPublicService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.loadNextPage();
  }

  ngAfterViewInit(): void {
    this.observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting && !this.isLoading() && this.currentPage <= this.totalPages) {
        this.loadNextPage();
      }
    }, { rootMargin: '200px' });

    if (this.sentinel) {
      this.observer.observe(this.sentinel.nativeElement);
    }
  }

  loadNextPage(): void {
    if (this.isLoading()) return;

    this.isLoading.set(true);

    this.memberPublicService.getAllPublic(this.currentPage, 10).subscribe({
      next: (res) => {
        if (res && res.members) {
          this.members.update(prev => [...prev, ...res.members]);
          this.totalPages = res.totalPages;
          this.currentPage++;
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error sincronizando investigadores:', err);
        this.isLoading.set(false);
      }
    });
  }

  resolveAvatar(path: string): string {
    return buildImagePath(path);
  }

  navigateToProfile(id: string): void {
    this.router.navigate(['/reasons/member', id]);
  }

  stopPropagation(event: Event): void {
    event.stopPropagation();
  }

  ngOnDestroy(): void {
    if (this.observer) {
      this.observer.disconnect();
    }
  }
}