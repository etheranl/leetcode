/**
 * @desc see:https://leetcode.com/problems/encode-and-decode-tinyurl/description/
 */

const urls = [];

/**
 * Encodes a URL to a shortened URL.
 *
 * @param {string} longUrl
 * @return {string}
 */
var encode = function (longUrl) {
  urls.push(longUrl);
  return 'http://tinyurl.com/' + (urls.length - 1).toString(36);
};

/**
 * Decodes a shortened URL to its original URL.
 *
 * @param {string} shortUrl
 * @return {string}
 */
var decode = function (shortUrl) {
  return urls[parseInt(shortUrl.slice(shortUrl.lastIndexOf('/') + 1), 36)];
};
