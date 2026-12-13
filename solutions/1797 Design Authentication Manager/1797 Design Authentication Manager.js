/**
 * @desc see:https://leetcode.com/problems/design-authentication-manager/description/
 */

/**
 * @param {number} timeToLive
 */
class AuthenticationManager {
    timeToLive;
    map;
    constructor(timeToLive){
        this.timeToLive = timeToLive;
        this.map = new Map();
    }
    generate(tokenId, currentTime) {
        this.map.set(tokenId, currentTime + this.timeToLive);
    }
    renew(tokenId, currentTime) {
        if ((this.map.get(tokenId) ?? 0) <= currentTime) {
            return;
        }
        this.map.set(tokenId, currentTime + this.timeToLive);
    }
    countUnexpiredTokens(currentTime) {
        let res = 0;
        for (const time of this.map.values()){
            if (time > currentTime) {
                res++;
            }
        }
        return res;
    }
}
