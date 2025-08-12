import { CharacterListResponse } from "@/types/character";

const BASE_URL = "https://rickandmortyapi.com/api";

export interface CharacterParams {
  page?: number;
  name?: string;
  status?: string;
  species?: string;
  gender?: string;
}

export async function getCharacters(params: CharacterParams = {}): Promise<CharacterListResponse> {
  const query = new URLSearchParams(params as Record<string, string>).toString();
  const res = await fetch(`${BASE_URL}/character?${query}`);
  if (!res.ok) throw new Error("Failed to fetch characters");
  return res.json();
}

export async function getCharacterById(id: string) {
  const res = await fetch(`${BASE_URL}/character/${id}`);
  if (!res.ok) throw new Error("Failed to fetch character");
  return res.json();
}