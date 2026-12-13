/**
 * @desc see:https://leetcode.com/problems/remove-sub-folders-from-the-filesystem/description/
 */

/**
 * @param {string[]} folder
 * @return {string[]}
 */
function removeSubfolders(folder) {
    let s = folder[1];
    return folder.sort().filter(x => !x.startsWith(s + '/') && (s = x));
}
