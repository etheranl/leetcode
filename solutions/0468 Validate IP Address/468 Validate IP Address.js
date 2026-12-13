/**
 * @desc see:https://leetcode.com/problems/validate-ip-address/description/
 */

/**
 * @param {string} queryIP
 * @return {string}
 */
var validIPAddress = function (queryIP) {
  if (/^((25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)\.){3}(25[0-5]|2[0-4]\d|1\d\d|[1-9]?\d)$/.test(queryIP)) return 'IPv4';
  if (/^([0-9a-fA-F]{1,4}:){7}[0-9a-fA-F]{1,4}$/.test(queryIP)) return 'IPv6';
  return 'Neither';
};
