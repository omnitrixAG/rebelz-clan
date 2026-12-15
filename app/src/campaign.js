// Campaign rotation: picks the live campaign from campaigns.json.
// Set "override" in that file to a campaign id to pin one regardless of
// the schedule (manual override, no code change needed).
export function getActiveCampaign(data, now = new Date()) {
  const { campaigns, cycleStart, cycleHours, override } = data;
  if (override) {
    const forced = campaigns.find((c) => c.id === override);
    if (forced) return forced;
  }
  const totalHours = cycleHours * campaigns.length;
  const start = new Date(cycleStart).getTime();
  const elapsedHours = (now.getTime() - start) / 3600000;
  const cyclePos = ((elapsedHours % totalHours) + totalHours) % totalHours;
  const idx = Math.floor(cyclePos / cycleHours);
  return campaigns[idx] ?? campaigns[0];
}

export function campaignEndsAt(data, now = new Date()) {
  const { campaigns, cycleStart, cycleHours } = data;
  const totalHours = cycleHours * campaigns.length;
  const start = new Date(cycleStart).getTime();
  const elapsedHours = (now.getTime() - start) / 3600000;
  const cyclePos = ((elapsedHours % totalHours) + totalHours) % totalHours;
  const idx = Math.floor(cyclePos / cycleHours);
  const hoursIntoThisCampaign = cyclePos - idx * cycleHours;
  const hoursLeft = cycleHours - hoursIntoThisCampaign;
  return new Date(now.getTime() + hoursLeft * 3600000);
}
