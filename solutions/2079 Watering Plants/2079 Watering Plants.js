/**
 * @desc see:https://leetcode.com/problems/watering-plants/description/
 */

/**
 * @param {number[]} plants
 * @param {number} capacity
 * @return {number}
 */
function wateringPlants(plants, capacity) {
    let [ans, water] = [
        0,
        capacity
    ];
    for(let i = 0; i < plants.length; ++i){
        if (water >= plants[i]) {
            water -= plants[i];
            ++ans;
        } else {
            water = capacity - plants[i];
            ans += i * 2 + 1;
        }
    }
    return ans;
}
