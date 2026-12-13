-- @desc see:https://leetcode.com/problems/the-latest-login-in-2020/description/

# Write your MySQL query statement below
SELECT user_id, MAX(time_stamp) AS last_stamp
FROM Logins
WHERE YEAR(time_stamp) = 2020
GROUP BY 1;
