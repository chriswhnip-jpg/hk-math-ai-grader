import { handleRequest } from '../lib/server.mjs';

export const config = {
  api: {
    bodyParser: false
  }
};

export default async function handler(req, res) {
  return handleRequest(req, res);
}
