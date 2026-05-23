export type UserType = {
  id: string;
  username: string;
  favorites: FavoriteType[];
};

export type FavoriteType = {
  id: string;
  movieName: string;
};

export type MovieType = {
  id: string;
};

export type CredentialsType = {
  username: string;
  password: string;
  confirmPassword?: string;
};
