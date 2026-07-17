import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.cnptia.embrapa.br/agrofit/v1",
  headers: {
    Authorization: "Bearer fbcc3510-0b73-3ee6-bc6e-eba26b991c33",
  },
});
