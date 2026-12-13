/**
 * @desc see:https://leetcode.com/problems/subdomain-visit-count/description/
 */

/**
 * @param {string[]} cpdomains
 * @return {string[]}
 */
var subdomainVisits = function(cpdomains) {
  const domainCount = new Map();

  for (const cpdomain of cpdomains) {
    const [countStr, domain] = cpdomain.split(' ');
    const count = parseInt(countStr);
    const subdomains = getSubdomains(domain);

    for (const subdomain of subdomains) {
      domainCount.set(subdomain, (domainCount.get(subdomain) || 0) + count);
    }
  }

  const result = [];
  for (const [domain, count] of domainCount) {
    result.push(`${count} ${domain}`);
  }

  return result;
};

function getSubdomains(domain) {
  const parts = domain.split('.');
  const subdomains = [];

  for (let i = 0; i < parts.length; i++) {
    subdomains.push(parts.slice(i).join('.'));
  }

  return subdomains;
}
