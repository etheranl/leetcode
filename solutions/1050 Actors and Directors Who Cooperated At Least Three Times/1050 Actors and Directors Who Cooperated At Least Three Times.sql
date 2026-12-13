-- @desc see:https://leetcode.com/problems/actors-and-directors-who-cooperated-at-least-three-times/description/

# Write your MySQL query statement below
SELECT actor_id, director_id
FROM ActorDirector
GROUP BY 1, 2
HAVING COUNT(1) >= 3;
