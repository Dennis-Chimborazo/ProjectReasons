import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { MemberPublicService } from '../members/members.service';
import { MembersInfoClasses } from './members-info.classes';
import { buildImagePath } from '../../../core/utils/buildPathImage.utils';
import { Member } from '../members/member.interface';

@Component({
  selector: 'app-members-info',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './members-info.html',
})
export class MembersInfo implements OnInit {
  theme = MembersInfoClasses;

  memberData = signal<Member | null>(null);
  isLoading = signal<boolean>(true);

  constructor(
    private readonly route: ActivatedRoute,
    private readonly router: Router,
    private readonly memberPublicService: MemberPublicService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadMember(id);
    } else {
      this.goBack();
    }
  }

  loadMember(id: string): void {
    this.isLoading.set(true);
    this.memberPublicService.getById(id).subscribe({
      next: (member) => {
        if (member) {
          this.memberData.set(member);
        }
        this.isLoading.set(false);
      },
      error: (err) => {
        console.error('❌ Error obteniendo perfil de investigador:', err);
        this.isLoading.set(false);
        this.goBack();
      }
    });
  }

  getAvatarPath(path: string | undefined): string {
    return buildImagePath(path);
  }

  goBack(): void {
    this.router.navigate(['/reasons/member']);
  }
}