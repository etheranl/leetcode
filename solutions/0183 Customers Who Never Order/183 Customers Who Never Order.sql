-- @desc see:https://leetcode.com/problems/customers-who-never-order/description/

# Write your MySQL query statement below
SELECT name AS Customers
FROM Customers
WHERE
    id NOT IN (
        SELECT customerId
        FROM Orders
    );
