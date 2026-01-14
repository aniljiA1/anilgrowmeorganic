import axios from "axios";
import type { ArtworkApiResponse } from "../types/artwork.types";

const BASE_URL = "https://api.artic.edu/api/v1/artworks";

export const fetchArtworks = async (
  page: number,
  limit: number
): Promise<ArtworkApiResponse> => {
  const response = await axios.get(BASE_URL, {
    params: { page, limit },
  });

  return response.data;
};
