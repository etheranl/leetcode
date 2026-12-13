-- @desc see:https://leetcode.com/problems/find-the-team-size/description/

# Write your MySQL query statement below
WITH
    T AS (
        SELECT team_id, COUNT(1) AS team_size
        FROM Employee
        GROUP BY 1
    )
SELECT employee_id, team_size
FROM Employee
JOIN T USING (team_id);
