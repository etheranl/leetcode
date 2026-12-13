-- @desc see:https://leetcode.com/problems/game-play-analysis-i/description/

# Write your MySQL query statement below
SELECT player_id, MIN(event_date) AS first_login
FROM Activity
GROUP BY 1;
