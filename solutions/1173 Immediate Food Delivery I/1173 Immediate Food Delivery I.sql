-- @desc see:https://leetcode.com/problems/immediate-food-delivery-i/description/

# Write your MySQL query statement below
SELECT ROUND(
    SUM(order_date = customer_pref_delivery_date) / COUNT(1) * 100,
    2
) AS immediate_percentage
FROM Delivery;
