-- @desc see:https://leetcode.com/problems/customers-who-bought-all-products/description/

# Write your MySQL query statement below
SELECT customer_id
FROM Customer
GROUP BY 1
HAVING COUNT(DISTINCT product_key) = (SELECT COUNT(1) FROM Product);
