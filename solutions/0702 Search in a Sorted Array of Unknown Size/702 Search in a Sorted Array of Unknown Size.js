/**
 * @desc see:https://leetcode.com/problems/search-in-a-sorted-array-of-unknown-size/description/
 */

function search(reader, target) {
    let r = 1;
    while(reader.get(r) < target){
        r <<= 1;
    }
    let l = r >> 1;
    while(l < r){
        const mid = l + r >> 1;
        if (reader.get(mid) >= target) {
            r = mid;
        } else {
            l = mid + 1;
        }
    }
    return reader.get(l) === target ? l : -1;
}
