/**
 * @desc see:https://leetcode.com/problems/defanging-an-ip-address/description/
 */

/**
 * @param {string} address
 * @return {string}
 */
function defangIPaddr(address) {
    return address.split('.').join('[.]');
}
