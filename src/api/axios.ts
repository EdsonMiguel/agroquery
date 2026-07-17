import axios from "axios";

export const api = axios.create({
  baseURL: "https://api.cnptia.embrapa.br/agrofit/v1",
  headers: {
    Authorization: "Bearer ffad0c0a-1a84-375d-8f70-00239cdbcbf0",
  },
});
