export interface NetworkLink {
  id?: string;
  name_network: string;
  url_link: string;
  memberId?: string;
}

export interface Member {
  id: string;
  name: string;
  lastname: string;
  email: string;
  orcid_link: string;
  biography: string;
  position: string;
  url_image?: string;
  is_active: boolean;
  networkLinks: NetworkLink[];
  createdAt?: string;
  updatedAt?: string;
}

export interface MemberAdminResponse {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  members: Member[];
}

export interface CreateMemberRequest {
  name: string;
  lastname: string;
  email: string;
  orcid_link: string;
  biography: string;
  position: string;
  is_active?: boolean;
  networkLinks?: string | NetworkLink[]; // Viene como stringificado si se manda por FormData multipart
}

export interface UpdateMemberRequest {
  name?: string;
  lastname?: string;
  email?: string;
  orcid_link?: string;
  biography?: string;
  position?: string;
  is_active?: boolean;
  networkLinks?: string | NetworkLink[];
}

export interface UpdateMemberResponse {
  message: string;
  member: Member;
}

export interface DeleteMemberResponse {
  message: string;
}