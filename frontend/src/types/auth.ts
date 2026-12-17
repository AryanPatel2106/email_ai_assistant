export type User = {
  user_id: string;
  name: string;
  email: string;
  created_at?: string;
};

export type AuthResponse = { // response from the backend after login or register
  user: User;
  access_token: string;
};

