/**
 * @desc see:https://leetcode.com/problems/count-houses-in-a-circular-street/description/
 */

function houseCount(street, k) {
    while(k-- > 0){
        street.openDoor();
        street.moveLeft();
    }
    let ans = 0;
    while(street.isDoorOpen()){
        ++ans;
        street.closeDoor();
        street.moveLeft();
    }
    return ans;
}
