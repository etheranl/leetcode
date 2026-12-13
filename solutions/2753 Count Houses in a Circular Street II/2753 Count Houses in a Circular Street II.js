/**
 * @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street-ii/description/
 */

function houseCount(street, k) {
    while(!street.isDoorOpen()){
        street.moveRight();
    }
    let ans = 0;
    for(let i = 1; i <= k; ++i){
        street.moveRight();
        if (street.isDoorOpen()) {
            ans = i;
            street.closeDoor();
        }
    }
    return ans;
}
