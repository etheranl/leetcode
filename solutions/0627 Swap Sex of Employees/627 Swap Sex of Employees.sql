-- @desc see:https://leetcode.com/problems/swap-sex-of-employees/description/

# Write your MySQL query statement below
UPDATE Salary
SET sex = IF(sex = 'f', 'm', 'f');
