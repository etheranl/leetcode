-- @desc see:https://leetcode.com/problems/npv-queries/description/

# Write your MySQL query statement below
SELECT q.*, IFNULL(npv, 0) AS npv
FROM Queries AS q
LEFT JOIN NPV AS n USING (id, year);
