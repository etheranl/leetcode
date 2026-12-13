/**
 * @desc see:https://leetcode.com/problems/course-schedule/description/
 */

/**
 * @param {number} numCourses
 * @param {number[][]} prerequisites
 * @return {boolean}
 */
var canFinish = function (numCourses, prerequisites) {
  const graph = Array.from({ length: numCourses }, () => []);
  const indegree = new Array(numCourses).fill(0);
  for (const [course, pre] of prerequisites) {
    graph[pre].push(course);
    indegree[course]++;
  }
  const queue = [];
  for (let i = 0; i < numCourses; i++) if (indegree[i] === 0) queue.push(i);
  for (let qi = 0; qi < queue.length; qi++) {
    for (const next of graph[queue[qi]]) if (--indegree[next] === 0) queue.push(next);
  }
  return queue.length === numCourses;
};
