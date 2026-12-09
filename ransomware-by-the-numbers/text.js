// Page text. Numbers here are copied from results/results.json (data to 8 December 2026);
// re-check them if the analysis is re-run.
const TEXT = {
  "intro": "I analysed 35,028 victim posts by 351 ransomware groups to answer eleven questions about ransomware. The questions, methods and decision rules were written down before any analysis (<a href=\"https://github.com/etrnalb/ransomware-by-the-numbers/blob/main/PLAN.md\">PLAN.md</a>); where I changed something after seeing the data, the page says so.",
  "tiles": `
    <div class="card"><b>3.9×</b>as many victims posted per month in 2026 as in 2022 (909 against 236)</div>
    <div class="card"><b>180</b>groups posted victims in 2026, up from 60 in 2022</div>
    <div class="card"><b>7.5 months</b>median time a group keeps posting before going quiet</div>
    <div class="card"><b>2 of 6</b>law-enforcement takedowns were followed by fewer posts overall</div>`,
  "a-growth": "<b>Yes, fast.</b> Victims posted per month rose from 236 in 2022 to 909 in 2026, nearly four times as many, and every year was higher than the one before (+88%, +15%, +35%, +33%). The chart starts in January 2022 because Ransomware.live's coverage of earlier months is thin.",
  "a-conc": "<b>Less every year.</b> 60 groups posted victims in 2022; 180 did in 2026. The top five groups' share fell from 52% to 36%, and the leader keeps changing: LockBit in 2022 and 2023, RansomHub in 2024, Qilin in 2025 and 2026. Ransomware has turned from a few big brands into a crowded market.",
  "a-life": "<b>Most don't last.</b> Half of all groups stop posting within 231 days of their first victim. 41% are still posting after a year, and 26% after two.",
  "n-life": "293 groups whose first post was in 2022 or later. 103 posted in the last 60 days and count as still active (a Kaplan-Meier curve handles groups whose story isn't over). A rebrand looks like one group ending and another starting, so some of these endings are name changes.",
  "a-take": "<b>Takedowns stop the group, not ransomware.</b> Four of the six groups stopped posting entirely, but other groups posted more in the 90 days after four of the six takedowns. By the rule set before the analysis, only two takedowns were followed by fewer posts overall than expected: Ragnar Locker and ALPHV. They were two months apart in late 2023 and their windows overlap, so that is better read as one late-2023 dip than two separate successes. LockBit relaunched within days of its takedown and posted 254 victims in the 90 days after, the same as before.",
  "n-take": "The rule, set in advance: a takedown counts as reducing ransomware only if all groups' posts in the 90 days after are lower than in the 90 days before, and lower than the same weeks a year earlier predict. The \"without Clop\" column was added after seeing the data, because Clop's mass posting of MOVEit victims in mid-2023 inflates some windows; it changes no result. Six takedowns is a small sample, and other things happen in the same weeks.",
  "a-who": "<b>Businesses that can't afford downtime.</b> Professional services (20%), manufacturing (18%) and technology (13%) are posted most, then healthcare (9%). Nearly half of victims are in the United States (46%); Germany, Canada and the UK follow at 4–5% each.",
  "n-who": "Sectors from 2022 on (33,022 posts, 1,661 without a sector). Countries from 2024 on, because most earlier records have none (24,862 posts, 1,629 without). These counts reflect who is attacked and who refuses to pay, not the risk to any one organization; the US simply has far more organizations.",
  "a-cve": "<b>Patch Microsoft and the network edge first.</b> Across the groups' published CVE lists, Microsoft products are exploited by 7 independent groups, then firewalls and VPNs: Fortinet, SonicWall and Cisco (5 groups each) and Check Point (3). Edge devices face the internet, so one unpatched VPN is a way in.",
  "n-cve": "This part rests on thin data: only 20 of the 237 group profiles list CVEs, and 81 of the 99 CVEs appear under a single group. Four groups (direwolf, emperador, rhysida, spacebears) have identical lists, probably copied from one report, so they count once. The ranking I planned, by the victims of the groups using each CVE, mostly reflected the largest group's long list, so it is shown below but not used for the conclusion.",
  "a-info": "<b>Not clearly.</b> Each year, 8–18% of victims had employee logins in infostealer malware logs. But for most of them the latest infection came <i>after</i> the leak post, and where every known infection came before it, the median gap was 497 days, about 16 months. Stolen credentials are common among victims; this data can't show they were stolen shortly before the attack.",
  "n-info": "Hudson Rock infostealer data as attached by Ransomware.live; only counts and dates were used, never credentials. There is no data on organizations that were not attacked, so we can't tell whether victims have more stolen logins than anyone else.",
  "a-delay": "<b>About two weeks, and getting shorter.</b> The median time from attack to leak post is 14 days; 37% of victims are posted within a week, while 10% wait more than 170 days. The median fell from 29 days in 2023 to 7 in 2026 (10 without the fastest group, The Gentlemen, at 2 days).",
  "n-delay": "10,891 posts from 2023 on with an estimated attack date different from the post date; 33 dated after their post were dropped. Attack dates are estimates, often from the victim's own disclosure.",
  "a-when": "<b>On workdays, apparently.</b> Each weekday has 15–18% of attacks and each weekend day about 9%, and the late-December holidays see fewer attacks per day than the rest of the year (0.37 to 0.81 times as many), not more. That contradicts the common warning that attackers strike over holidays, but see the caveat.",
  "n-when": "Caveat: an attack date is often the day the victim noticed or announced the attack, which happens on workdays. So this may show when attacks are reported rather than when attackers break in. Same 10,891 records as question 8; the weekday differences are far too large to be chance (chi-square 650 with 6 degrees of freedom).",
  "a-succ": "<b>To other groups, often newer ones, but this doesn't show one obvious heir.</b> The rule set in advance finds a successor after five of six takedowns, but it is a weak test: most targets had already faded, so there was little to replace (BlackSuit lost 4 posts, LockBit none). Leaving out one-day dumps, the biggest gainers were: LockBit after Hive (141 to 350 posts in 90 days), RansomHub after LockBit (1 to 65, and the biggest group of 2024), and newer names after 8Base and BlackSuit (Babuk2, Sinobi). The single biggest jump after the LockBit takedown wasn't new attacks at all: a group called Dispossessor reposted about 330 old victims to re-extort them.",
  "n-succ": "Posts in the 90 days before and after each takedown. \"Leaving out burst days\" (days a group posts 25 or more victims) was added after seeing that the biggest gainers were often one-day dumps. This follows posts, not people: a group growing after a takedown is consistent with criminals moving to it, but doesn't prove it.",
  "a-burst": "<b>No: growth is broad-based.</b> Bursts, days when one group posts 25 or more victims, make up 11–18% of posts each year and explain only 11% of the growth from 2022 to 2026. Without them, posts per month still rose from 211 to 811. The result holds at other thresholds: 27% of the growth at 10 posts a day, 3% at 50. 2023 had the most (18%), led by a single day in July when ALPHV posted 416 victims.",
  "n-burst": "Bursts mix three things: mass-exploitation campaigns (one vulnerability, many victims named at once, like Clop's Cleo campaign), dumps of reposted old victims, and possibly backlogs loaded into the tracker in one go. Only bursts confirmed by public reporting are labelled.",
  "limits": `
    <li>Leak-site posts only. Victims who paid usually never appear, so all counts undercount ransomware, and changes in how often victims pay change the counts.</li>
    <li>Groups sometimes post fake or recycled victims, and repost after a relaunch; for example, Dispossessor reposted about 330 old victims in 2024. Without victim names, reposts can't be removed, so counts include some double counting.</li>
    <li>Ransomware.live also tracks some groups that aren't profit-driven ransomware, such as the hacktivist group Cyber Toufan.</li>
    <li>Ransomware.live's coverage grows over time; analysis of trends starts in 2022 for that reason.</li>
    <li>Group names change. A rebrand looks like one group ending and another starting.</li>
    <li>Six takedowns and 20 CVE profiles are small samples.</li>
    <li>Data to ${RESULTS.data_end}. Yearly figures for 2026 use complete months only, except where marked with *.</li>`,
};

// Display names, and notes on bursts confirmed by public reporting (see FINDINGS.md for sources).
const GROUPNAME = {lockbit3: "LockBit", lockbit2: "LockBit 2.0", ransomhub: "RansomHub", dispossessor: "Dispossessor", toufan: "Cyber Toufan",
  clop: "Clop", qilin: "Qilin", play: "Play", blackbasta: "Black Basta", hunters: "Hunters International", medusa: "Medusa", malas: "Malas",
  sinobi: "Sinobi", akira: "Akira", babuk2: "Babuk2", werewolves: "Werewolves", stormous: "Stormous", raworld: "RA World", alphv: "ALPHV",
  silentransomgroup: "Silent Ransom Group", "8base": "8Base"};
const BURSTNOTE = {dispossessor: "mostly reposted old victims", toufan: "hacktivist group, not profit-driven ransomware"};
const BURSTLABEL = {
  "dispossessor 2024-04-19": "Reposted old LockBit and other victims",
  "clop 2025-02-27": "Cleo file-transfer campaign",
  "clop 2025-02-10": "Cleo file-transfer campaign",
  "clop 2024-12-24": "Cleo file-transfer campaign",
  "toufan 2023-12-19": "Hacktivist leaks of Israeli organizations",
};
