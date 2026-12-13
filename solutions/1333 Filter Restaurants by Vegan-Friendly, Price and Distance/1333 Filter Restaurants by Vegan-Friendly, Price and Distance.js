/**
 * @desc see:https://leetcode.com/problems/filter-restaurants-by-vegan-friendly-price-and-distance/description/
 */

/**
 * @param {number[][]} restaurants
 * @param {number} veganFriendly
 * @param {number} maxPrice
 * @param {number} maxDistance
 * @return {number[]}
 */
function filterRestaurants(restaurants, veganFriendly, maxPrice, maxDistance) {
    restaurants.sort((a, b)=>a[1] === b[1] ? b[0] - a[0] : b[1] - a[1]);
    const ans = [];
    for (const [id, _, vegan, price, distance] of restaurants){
        if (vegan >= veganFriendly && price <= maxPrice && distance <= maxDistance) {
            ans.push(id);
        }
    }
    return ans;
}
