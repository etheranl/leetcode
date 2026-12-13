/**
 * @desc see:https://leetcode.com/problems/design-a-file-sharing-system/description/
 */

/**
* @param {number} m
*/
var FileSharing = function(m) {
  this.chunkToUsers = new Array(m + 1).fill().map(() => new Set());
  this.userToChunks = new Map();
  this.availableIds = [];
  this.nextId = 1;
};

/**
* @param {number[]} ownedChunks
* @return {number}
*/
FileSharing.prototype.join = function(ownedChunks) {
  let userId;

  if (this.availableIds.length > 0) {
    userId = this.availableIds.sort((a, b) => a - b).shift();
  } else {
    userId = this.nextId++;
  }

  this.userToChunks.set(userId, new Set(ownedChunks));

  for (const chunk of ownedChunks) {
    this.chunkToUsers[chunk].add(userId);
  }

  return userId;
};

/**
* @param {number} userID
* @return {void}
*/
FileSharing.prototype.leave = function(userID) {
  const userChunks = this.userToChunks.get(userID);

  if (userChunks) {
    for (const chunk of userChunks) {
      this.chunkToUsers[chunk].delete(userID);
    }
    this.userToChunks.delete(userID);
    this.availableIds.push(userID);
  }
};

/**
* @param {number} userID
* @param {number} chunkID
* @return {number[]}
*/
FileSharing.prototype.request = function(userID, chunkID) {
  const usersWithChunk = Array.from(this.chunkToUsers[chunkID]).sort((a, b) => a - b);

  if (usersWithChunk.length > 0) {
    this.userToChunks.get(userID).add(chunkID);
    this.chunkToUsers[chunkID].add(userID);
  }

  return usersWithChunk;
};
