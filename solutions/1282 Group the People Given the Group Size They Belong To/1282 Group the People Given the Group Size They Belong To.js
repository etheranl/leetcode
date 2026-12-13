/**
 * @desc see:https://leetcode.com/problems/group-the-people-given-the-group-size-they-belong-to/description/
 */

/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
function groupThePeople(groupSizes) {
    const n = groupSizes.length;
    const g = Array.from({
        length: n + 1
    }, ()=>[]);
    for(let i = 0; i < groupSizes.length; i++){
        const size = groupSizes[i];
        g[size].push(i);
    }
    const ans = [];
    for(let i = 1; i <= n; i++){
        const group = [];
        for(let j = 0; j < g[i].length; j += i){
            group.push(...g[i].slice(j, j + i));
            ans.push([
                ...group
            ]);
            group.length = 0;
        }
    }
    return ans;
}
