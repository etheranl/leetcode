-- @desc see:https://leetcode.com/problems/product-sales-analysis-i/description/

# Write your MySQL query statement below
SELECT product_name, year, price
FROM Sales
JOIN Product USING (product_id);
