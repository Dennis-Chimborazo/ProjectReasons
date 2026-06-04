export interface ContactSendMessage {
  name: string;
  email: string;
  messages: string; // Mapeado exactamente a tu propiedad de Zod/Sequelize
}

export interface ContactPublicResponse {
  message: string;
  contact: {
    id: string;
    name: string;
    email: string;
    messages: string;
    status: string;
    createdAt: string;
    updatedAt: string;
  };
}