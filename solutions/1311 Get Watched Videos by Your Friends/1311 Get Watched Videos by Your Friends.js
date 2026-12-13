/**
 * @desc see:https://leetcode.com/problems/get-watched-videos-by-your-friends/description/
 */

/**
 * @param {string[][]} watchedVideos
 * @param {number[][]} friends
 * @param {number} id
 * @param {number} level
 * @return {string[]}
 */
function watchedVideosByFriends(watchedVideos, friends, id, level) {
    let q = [
        id
    ];
    const n = friends.length;
    const vis = Array(n).fill(false);
    vis[id] = true;
    while(level-- > 0){
        const nq = [];
        for (const i of q){
            for (const j of friends[i]){
                if (!vis[j]) {
                    vis[j] = true;
                    nq.push(j);
                }
            }
        }
        q = nq;
    }
    const cnt = {};
    for (const i of q){
        for (const v of watchedVideos[i]){
            cnt[v] = (cnt[v] || 0) + 1;
        }
    }
    const ans = Object.keys(cnt);
    ans.sort((a, b)=>{
        if (cnt[a] === cnt[b]) {
            return a.localeCompare(b);
        }
        return cnt[a] - cnt[b];
    });
    return ans;
}
