/**
 * @desc see:https://leetcode.com/problems/meeting-rooms-iii/description/
 */

/**
 * @param {number} n
 * @param {number[][]} meetings
 * @return {number}
 */
var mostBooked = function(n, meetings) {
  meetings.sort((a, b) => a[0] - b[0]);

  const roomCount = new Array(n).fill(0);
  const availableRooms = [];
  const occupiedRooms = [];
  for (let i = 0; i < n; i++) {
    availableRooms.push(i);
  }

  for (const [start, end] of meetings) {
    while (occupiedRooms.length > 0 && occupiedRooms[0][0] <= start) {
      const [endTime, roomNumber] = occupiedRooms.shift();
      availableRooms.push(roomNumber);
      availableRooms.sort((a, b) => a - b);
    }

    let assignedRoom;
    let meetingEnd;

    if (availableRooms.length > 0) {
      assignedRoom = availableRooms.shift();
      meetingEnd = end;
    } else {
      const [earliestEndTime, roomNumber] = occupiedRooms.shift();
      assignedRoom = roomNumber;
      meetingEnd = earliestEndTime + (end - start);
    }

    roomCount[assignedRoom]++;
    occupiedRooms.push([meetingEnd, assignedRoom]);
    occupiedRooms.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : a[0] - b[0]);
  }

  const maxMeetings = Math.max(...roomCount);
  return roomCount.indexOf(maxMeetings);
};
