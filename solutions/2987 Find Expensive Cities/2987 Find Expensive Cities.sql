-- @desc see:https://leetcode.com/problems/find-expensive-cities/description/

# Write your MySQL query statement below
SELECT city
FROM Listings
GROUP BY city
HAVING AVG(price) > (SELECT AVG(price) FROM Listings)
ORDER BY 1;
