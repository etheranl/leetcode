/**
 * @desc see:https://leetcode.com/problems/put-boxes-into-the-warehouse-ii/description/
 */

/**
 * @param {number[]} boxes
 * @param {number[]} warehouse
 * @return {number}
 */
var maxBoxesInWarehouse = function(boxes, warehouse) {
  boxes.sort((a, b) => a - b);

  let leftPointer = 0;
  let rightPointer = warehouse.length - 1;
  let leftMaxHeight = warehouse[0];
  let rightMaxHeight = warehouse[warehouse.length - 1];
  let result = 0;

  while (result < warehouse.length && leftPointer <= rightPointer && boxes.length > 0) {
    while (boxes.length > 0 && boxes[boxes.length - 1] > leftMaxHeight
          && boxes[boxes.length - 1] > rightMaxHeight) {
      boxes.pop();
    }

    if (boxes.length === 0) break;

    const canFitLeft = boxes[boxes.length - 1] <= leftMaxHeight;
    const canFitRight = boxes[boxes.length - 1] <= rightMaxHeight;

    if (canFitLeft && (!canFitRight || leftMaxHeight <= rightMaxHeight)) {
      boxes.pop();
      leftPointer++;
      result++;
      if (leftPointer < warehouse.length) {
        leftMaxHeight = Math.min(warehouse[leftPointer], leftMaxHeight);
      }
    } else if (canFitRight) {
      boxes.pop();
      rightPointer--;
      result++;
      if (rightPointer >= 0) {
        rightMaxHeight = Math.min(warehouse[rightPointer], rightMaxHeight);
      }
    } else {
      break;
    }
  }

  return result;
};
