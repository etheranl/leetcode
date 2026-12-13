/**
 * @desc see:https://leetcode.com/problems/course-schedule-ii/description/
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {number[]}
 */
var findOrder = function (numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const order = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) order.push(i);
  for (let qi = 0; qi < order.length; qi++) {
    for (const next of graph[order[qi]]) if (--indegree[next] === 0) order.push(next);
  }
  return order.length === numCourses ? order : [];
};
