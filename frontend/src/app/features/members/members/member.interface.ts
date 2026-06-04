export interface Member {
  id: string;
  name: string;
  lastname: string;
  email: string;
  orcid_link: string;
  biography: string;
  position: string;
  is_active: boolean;
  url_image: string;
  createdAt: string;
  updatedAt: string;
  networkLinks: any[];
}

export interface MemberPublicResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  members: Member[];
}