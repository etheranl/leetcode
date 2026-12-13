/**
 * @desc see:https://leetcode.com/problems/analyze-user-website-visit-pattern/description/
 */

/**
 * @param {string[]} username
 * @param {number[]} timestamp
 * @param {string[]} website
 * @return {string[]}
 */
var mostVisitedPattern = function(username, timestamp, website) {
  const visitData = username.map((user, i) => ({
    user,
    time: timestamp[i],
    site: website[i]
  }));

  visitData.sort((a, b) => a.time - b.time);

  const userVisits = new Map();

  for (const visit of visitData) {
    if (!userVisits.has(visit.user)) {
      userVisits.set(visit.user, []);
    }
    userVisits.get(visit.user).push(visit.site);
  }

  const patternCounts = new Map();

  for (const [user, sites] of userVisits) {
    if (sites.length < 3) continue;

    const userPatterns = new Set();

    for (let i = 0; i < sites.length - 2; i++) {
      for (let j = i + 1; j < sites.length - 1; j++) {
        for (let k = j + 1; k < sites.length; k++) {
          const pattern = [sites[i], sites[j], sites[k]].join(',');
          userPatterns.add(pattern);
        }
      }
    }

    for (const pattern of userPatterns) {
      patternCounts.set(pattern, (patternCounts.get(pattern) || 0) + 1);
    }
  }

  let maxCount = 0;
  let bestPattern = '';

  for (const [pattern, count] of patternCounts) {
    if (count > maxCount || (count === maxCount && pattern < bestPattern)) {
      maxCount = count;
      bestPattern = pattern;
    }
  }

  return bestPattern.split(',');
};
