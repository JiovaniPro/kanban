import { apiFetch } from "@/global/services/api-client";
import type { User } from "../types/user";

export const fetchUsers = () => apiFetch<User[]>("/users");
