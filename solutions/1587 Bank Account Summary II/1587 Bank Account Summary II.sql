-- @desc see:https://leetcode.com/problems/bank-account-summary-ii/description/

# Write your MySQL query statement below
SELECT
    name,
    SUM(amount) AS balance
FROM Users
JOIN Transactions USING (account)
GROUP BY account
HAVING balance > 10000;
