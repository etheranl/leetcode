/**
 * @desc see:https://leetcode.com/problems/date-range-generator/description/
 */

function* dateRangeGenerator(start, end, step) {
    const startDate = new Date(start);
    const endDate = new Date(end);
    let currentDate = startDate;
    while(currentDate <= endDate){
        yield currentDate.toISOString().slice(0, 10);
        currentDate.setDate(currentDate.getDate() + step);
    }
}
