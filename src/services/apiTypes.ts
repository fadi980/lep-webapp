// src/types/apiTypes.ts

import { Interface } from "node:readline";

export interface User {
  id: string;
  name: string;
  email: string;
  role: string;
}

export interface LoginResponse {
  message: string;
  user?: User;
}

export interface ErrorResponse {
  message: string;
}

export interface ApiCallReponse<T> {
  data: T | null;
  error: ErrorResponse | null;
  status?: number;
}