# [1322. 广告效果 (Ads Performance) 🔒](https://leetcode.cn/problems/ads-performance/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/ads-performance/description/) · [LeetCode 英文题面](https://leetcode.com/problems/ads-performance/description/) | 源码：[SQL](./1322%20Ads%20Performance.sql)

## 题目描述

<p>表: <code>Ads</code></p>

<pre>
+---------------+---------+
| Column Name   | Type    |
+---------------+---------+
| ad_id         | int     |
| user_id       | int     |
| action        | enum    |
+---------------+---------+
(ad_id, user_id) 是该表的主键(具有唯一值的列的组合)
该表的每一行包含一条广告的 ID(ad_id)，用户的 ID(user_id) 和用户对广告采取的行为 (action)
action 列是一个枚举类型 ('Clicked', 'Viewed', 'Ignored') 。
</pre>

<p>&nbsp;</p>

<p>一家公司正在运营这些广告并想计算每条广告的效果。</p>

<p>广告效果用点击通过率（Click-Through Rate：CTR）来衡量，公式如下:</p>

<p><img alt="" src="./images/sql1.png" style="height: 55px; width: 600px;" /></p>

<p>编写解决方案找出每一条广告的&nbsp;<code>ctr</code>&nbsp;，<code>ctr</code>&nbsp;要 <strong>保留两位小数</strong> 。</p>

<p>返回结果需要按&nbsp;<code>ctr</code>&nbsp;<strong>降序</strong>、按&nbsp;<code>ad_id</code>&nbsp;<strong>升序&nbsp;</strong>进行排序。</p>

<p>返回结果示例如下：</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
Ads 表:
+-------+---------+---------+
| ad_id | user_id | action  |
+-------+---------+---------+
| 1     | 1       | Clicked |
| 2     | 2       | Clicked |
| 3     | 3       | Viewed  |
| 5     | 5       | Ignored |
| 1     | 7       | Ignored |
| 2     | 7       | Viewed  |
| 3     | 5       | Clicked |
| 1     | 4       | Viewed  |
| 2     | 11      | Viewed  |
| 1     | 2       | Clicked |
+-------+---------+---------+
<strong>输出：</strong>
+-------+-------+
| ad_id | ctr   |
+-------+-------+
| 1     | 66.67 |
| 3     | 50.00 |
| 2     | 33.33 |
| 5     | 0.00  |
+-------+-------+
<strong>解释：</strong>
对于 ad_id = 1, ctr = (2/(2+1)) * 100 = 66.67
对于 ad_id = 2, ctr = (1/(1+2)) * 100 = 33.33
对于 ad_id = 3, ctr = (1/(1+1)) * 100 = 50.00
对于 ad_id = 5, ctr = 0.00, 注意 ad_id = 5 没有被点击 (Clicked) 或查看 (Viewed) 过
注意我们不关心 action 为 Ingnored 的广告
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按广告统计点击率：点击除以「点击或浏览」，忽略 $\textit{Ignored}$，无线索时视为 $0$。对 $\textit{ad\_id}$ 分组后，用条件求和分别统计点击与曝光，再 $\textit{IFNULL}$ 处理除零，最后按点击率降序、编号升序排列。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> CTR is clicks over clicks-or-views; $\textit{Ignored}$ is dropped, and a missing ratio is $0$. Grouping by $\textit{ad\_id}$ with conditional sums yields both counts; $\textit{IFNULL}$ covers division by zero, then we sort by CTR descending and id ascending.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 Ads 表"]) --> A["按 ad_id 分组 GROUP BY"]
    A --> B["条件求和统计 Clicked 次数"]
    B --> C["条件求和统计 Clicked + Viewed 总次数"]
    C --> D["IFNULL 处理除零并乘 100 保留两位小数"]
    D --> Z(["按 ctr 降序、ad_id 升序输出"])
```

## 代码实现 / Implementation

### SQL

> 源码：[1322 Ads Performance.sql](./1322%20Ads%20Performance.sql)

```sql
-- @desc see:https://leetcode.com/problems/ads-performance/description/

SELECT
    ad_id,
    ROUND(IFNULL(SUM(action = 'Clicked') / SUM(action IN ('Clicked', 'Viewed')) * 100, 0), 2) AS ctr
FROM Ads
GROUP BY 1
ORDER BY 2 DESC, 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1322](https://leetcode.cn/problems/ads-performance/description/) · [LeetCode #1322](https://leetcode.com/problems/ads-performance/description/)。
