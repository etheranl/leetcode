/**
 * @desc see:https://leetcode.com/problems/display-table-of-food-orders-in-a-restaurant/description/
 */

/**
 * @param {string[][]} orders
 * @return {string[][]}
 */
function displayTable(orders) {
    const tables = {};
    const items = new Set();
    for (const [_, table, foodItem] of orders){
        const t = +table;
        if (!tables[t]) {
            tables[t] = {};
        }
        if (!tables[t][foodItem]) {
            tables[t][foodItem] = 0;
        }
        tables[t][foodItem]++;
        items.add(foodItem);
    }
    const sortedItems = Array.from(items).sort();
    const ans = [];
    const header = [
        'Table',
        ...sortedItems
    ];
    ans.push(header);
    const sortedTableNumbers = Object.keys(tables).map(Number).sort((a, b)=>a - b);
    for (const table of sortedTableNumbers){
        const row = [
            table.toString()
        ];
        for (const item of sortedItems){
            row.push((tables[table][item] || 0).toString());
        }
        ans.push(row);
    }
    return ans;
}
