/**
 * @desc see:https://leetcode.com/problems/reconstruct-itinerary/description/
 */

/**
 * @param {string[][]} tickets
 * @return {string[]}
 */
var findItinerary = function (tickets) {
  const graph = new Map();
  for (const [from, to] of tickets) {
    if (!graph.has(from)) graph.set(from, []);
    graph.get(from).push(to);
  }
  for (const list of graph.values()) list.sort().reverse();
  const route = [], stack = ['JFK'];
  while (stack.length) {
    const next = graph.get(stack[stack.length - 1]);
    if (next && next.length) stack.push(next.pop());
    else route.push(stack.pop());
  }
  return route.reverse();
};
