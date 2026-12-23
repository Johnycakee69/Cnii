import {
  checkRemoteHealth,
  type ApiRequest,
  type ApiResponse,
} from './_remoteCompiler.js';

export default async function handler(req: ApiRequest, res: ApiResponse) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  const result = await checkRemoteHealth();
  res.status(200).json(result);
}
