/**
 * @desc see:https://leetcode.com/problems/find-anagram-mappings/description/
 */

function anagramMappings(nums1, nums2) {
    const d = new Map();
    for(let i = 0; i < nums2.length; ++i){
        d.set(nums2[i], i);
    }
    return nums1.map((num)=>d.get(num));
}
