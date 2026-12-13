-- @desc see:https://leetcode.com/problems/duplicate-emails/description/

# Write your MySQL query statement below
SELECT email
FROM Person
GROUP BY 1
HAVING COUNT(1) > 1;
