-- @desc see:https://leetcode.com/problems/fix-names-in-a-table/description/

SELECT
    user_id,
    CONCAT(UPPER(LEFT(name, 1)), LOWER(SUBSTRING(name, 2))) AS name
FROM users
ORDER BY user_id;
