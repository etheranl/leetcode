-- @desc see:https://leetcode.com/problems/customers-who-bought-products-a-and-b-but-not-c/description/

# Write your MySQL query statement below
SELECT customer_id, customer_name
FROM Customers
LEFT JOIN Orders USING (customer_id)
GROUP BY 1
HAVING SUM(product_name = 'A') > 0 AND SUM(product_name = 'B') > 0 AND SUM(product_name = 'C') = 0
ORDER BY 1;
