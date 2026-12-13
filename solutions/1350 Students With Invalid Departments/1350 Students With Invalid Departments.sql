-- @desc see:https://leetcode.com/problems/students-with-invalid-departments/description/

# Write your MySQL query statement below
SELECT id, name
FROM Students
WHERE department_id NOT IN (SELECT id FROM Departments);
