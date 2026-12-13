/**
 * @desc see:https://leetcode.com/problems/isomorphic-strings/description/
 */

/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isIsomorphic = function (s, t) {
  const st = new Map(), ts = new Map();
  for (let i = 0; i < s.length; i++) {
    if (st.has(s[i]) ? st.get(s[i]) !== t[i] : ts.has(t[i])) return false;
    st.set(s[i], t[i]);
    ts.set(t[i], s[i]);
  }
  return true;
};
