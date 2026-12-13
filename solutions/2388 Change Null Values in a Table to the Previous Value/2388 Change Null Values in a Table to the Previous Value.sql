-- @desc see:https://leetcode.com/problems/change-null-values-in-a-table-to-the-previous-value/description/

# Write your MySQL query statement below
SELECT
    id,
    CASE
        WHEN drink IS NOT NULL THEN @cur := drink
        ELSE @cur
    END AS drink
FROM CoffeeShop;
