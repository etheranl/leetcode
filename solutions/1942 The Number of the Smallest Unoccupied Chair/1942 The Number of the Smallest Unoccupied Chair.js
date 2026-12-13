/**
 * @desc see:https://leetcode.com/problems/the-number-of-the-smallest-unoccupied-chair/description/
 */

/**
 * @param {number[][]} times
 * @param {number} targetFriend
 * @return {number}
 */
var smallestChair = function(times, targetFriend) {
  const events = [];

  for (let i = 0; i < times.length; i++) {
    events.push([times[i][0], 'arrive', i]);
    events.push([times[i][1], 'leave', i]);
  }

  events.sort((a, b) => a[0] - b[0] || (a[1] === 'leave' ? -1 : 1));

  const availableChairs = [];
  const occupiedChairs = new Map();
  let nextChair = 0;

  for (const [time, eventType, friendId] of events) {
    if (eventType === 'leave') {
      const chairNumber = occupiedChairs.get(friendId);
      occupiedChairs.delete(friendId);
      availableChairs.push(chairNumber);
      availableChairs.sort((a, b) => a - b);
    } else {
      let assignedChair;
      if (availableChairs.length > 0) {
        assignedChair = availableChairs.shift();
      } else {
        assignedChair = nextChair++;
      }

      occupiedChairs.set(friendId, assignedChair);

      if (friendId === targetFriend) {
        return assignedChair;
      }
    }
  }
};
