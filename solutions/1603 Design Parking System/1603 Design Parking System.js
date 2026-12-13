/**
 * @desc see:https://leetcode.com/problems/design-parking-system/description/
 */

/**
 * @param {number} big
 * @param {number} medium
 * @param {number} small
 */
class ParkingSystem {
    cnt;
    constructor(big, medium, small){
        this.cnt = [
            0,
            big,
            medium,
            small
        ];
    }
    addCar(carType) {
        if (this.cnt[carType] === 0) {
            return false;
        }
        this.cnt[carType]--;
        return true;
    }
}
