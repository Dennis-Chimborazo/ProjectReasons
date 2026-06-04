import { Routes } from '@angular/router';
import { AuthLayout } from './layouts/auth-layout/auth-layout';
import { MainLayout } from './layouts/main-layout/main-layout';
import { AdminLayout } from './layouts/admin-layout/admin-layout';
import { authGuard } from './core/guards/auth.guard';
import { ProjectContent } from './features/admin/admin-project/project-content/project-content';
import { ArticleContent } from './features/admin/admin-article/article-content/article-content';
import { Article } from './features/article/article/article';
import { Contact } from './features/contact/contact';
import { Members } from './features/members/members/members';
import { PageHome } from './features/page-home/page-home';
import { Projects } from './features/projects/projects/projects';
import { MemberContent } from './features/admin/admin-member/member-content/member-content';
import { ContactContent } from './features/admin/admin-contact/contact-content/contact-content';
import { HomePageContent } from './features/admin/admin-home-page/home-page-content/home-page-content';
import { ArticleInfo } from './features/article/article-info/article-info';
import { ProjectsInfo } from './features/projects/projects-info/projects-info';
import { MembersInfo } from './features/members/members-info/members-info';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'reasons/home-page',
    pathMatch: 'full'
  },

  // GRUPO PÚBLICO (Usa MainLayout y carga el menú público)
  {
    path: 'reasons',
    component: MainLayout,
    data: { menuType: 'public' },
    children: [
      {path:'projects',component:Projects},
      {path:'projects/:id',component:ProjectsInfo},
      {path:'member',component:Members},
      {path:'member/:id',component:MembersInfo},
      {path:'home-page',component:PageHome},
      {path:'contact',component:Contact},
      {path:'articles',component:Article},
      {path:'articles/:id',component:ArticleInfo},

    ]
  },

  {
    path: 'login',
    component: AuthLayout
  },

  // GRUPO ADMINISTRATIVO PROTEGIDO (Usa AdminLayout y activa el menú admin)
  {
    path: 'admin-panel',
    component: AdminLayout,
    data: { menuType: 'admin' },
    canActivate: [authGuard], 
    children: [
      {path:'projects',component:ProjectContent},
      {path:'member',component:MemberContent},
      {path:'home-page',component:HomePageContent},
      {path:'contact',component:ContactContent},
      {path:'articles',component:ArticleContent},

    ]
  },

  //Comodín: Cualquier ruta inválida expulsa al usuario hacia el Home
  {
    path: '**',
    redirectTo: 'reasons/home-page'
  }
];