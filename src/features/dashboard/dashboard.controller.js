import { dashboardService } from './dashboard.service.js';

async function get(req, res) {
  const dashboard = await dashboardService.getDashboard(req.user.uid, Date.now());

  return res.status(200).json(dashboard);
}

export const dashboardController = { get };
