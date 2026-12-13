/**
 * @desc see:https://leetcode.com/problems/design-video-sharing-platform/description/
 */

var VideoSharingPlatform = function() {
  this.videos = new Map();
  this.availableIds = [];
  this.nextId = 0;
};

/**
 * @param {string} video
 * @return {number}
 */
VideoSharingPlatform.prototype.upload = function(video) {
  let videoId;
  if (this.availableIds.length > 0) {
    videoId = this.availableIds.shift();
  } else {
    videoId = this.nextId++;
  }

  this.videos.set(videoId, {
    content: video,
    views: 0,
    likes: 0,
    dislikes: 0
  });

  return videoId;
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.remove = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.delete(videoId);
    this.availableIds.push(videoId);
    this.availableIds.sort((a, b) => a - b);
  }
};

/**
 * @param {number} videoId
 * @param {number} startMinute
 * @param {number} endMinute
 * @return {string}
 */
VideoSharingPlatform.prototype.watch = function(videoId, startMinute, endMinute) {
  if (!this.videos.has(videoId)) {
    return '-1';
  }

  const videoData = this.videos.get(videoId);
  videoData.views++;

  const actualEndMinute = Math.min(endMinute, videoData.content.length - 1);
  return videoData.content.substring(startMinute, actualEndMinute + 1);
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.like = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.get(videoId).likes++;
  }
};

/**
 * @param {number} videoId
 * @return {void}
 */
VideoSharingPlatform.prototype.dislike = function(videoId) {
  if (this.videos.has(videoId)) {
    this.videos.get(videoId).dislikes++;
  }
};

/**
 * @param {number} videoId
 * @return {number[]}
 */
VideoSharingPlatform.prototype.getLikesAndDislikes = function(videoId) {
  if (!this.videos.has(videoId)) {
    return [-1];
  }

  const videoData = this.videos.get(videoId);
  return [videoData.likes, videoData.dislikes];
};

/**
 * @param {number} videoId
 * @return {number}
 */
VideoSharingPlatform.prototype.getViews = function(videoId) {
  if (!this.videos.has(videoId)) {
    return -1;
  }

  return this.videos.get(videoId).views;
};
