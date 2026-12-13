-- @desc see:https://leetcode.com/problems/not-boring-movies/description/

# Write your MySQL query statement below
SELECT *
FROM Cinema
WHERE description != 'boring' AND id & 1 = 1
ORDER BY 4 DESC;
