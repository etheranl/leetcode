# [578. 查询回答率最高的问题 (Get Highest Answer Rate Question) 🔒](https://leetcode.cn/problems/get-highest-answer-rate-question/description/)

> **难度**：中等 (`Medium`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/get-highest-answer-rate-question/description/) · [LeetCode 英文题面](https://leetcode.com/problems/get-highest-answer-rate-question/description/) | 源码：[SQL](./578%20Get%20Highest%20Answer%20Rate%20Question.sql)

## 题目描述

<p><code>SurveyLog</code> 表：</p>

<div class="original__bRMd">
<div>
<pre>
+-------------+------+
| Column Name | Type |
+-------------+------+
| id          | int  |
| action      | ENUM |
| question_id | int  |
| answer_id   | int  |
| q_num       | int  |
| timestamp   | int  |
+-------------+------+
这张表可能包含重复项。
action 是一个 ENUM(category) 数据，可以是 "show"、"answer" 或者 "skip" 。
这张表的每一行表示：ID = id 的用户对 question_id 的问题在 timestamp 时间进行了 action 操作。
如果用户对应的操作是 "answer" ，answer_id 将会是对应答案的 id ，否则，值为 null 。
q_num 是该问题在当前会话中的数字顺序。
</pre>

<p>&nbsp;</p>

<p><strong>回答率</strong> 是指：同一问题编号中回答次数占显示次数的比率。</p>

<p>编写一个解决方案以报告 <strong>回答率</strong> 最高的问题。如果有多个问题具有相同的最大 <strong>回答率</strong> ，返回 <code>question_id</code> 最小的那个。</p>

<p>查询结果如下例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>
SurveyLog table:
+----+--------+-------------+-----------+-------+-----------+
| id | action | question_id | answer_id | q_num | timestamp |
+----+--------+-------------+-----------+-------+-----------+
| 5  | show   | 285         | null      | 1     | 123       |
| 5  | answer | 285         | 124124    | 1     | 124       |
| 5  | show   | 369         | null      | 2     | 125       |
| 5  | skip   | 369         | null      | 2     | 126       |
+----+--------+-------------+-----------+-------+-----------+
<strong>输出：</strong>
+------------+
| survey_log |
+------------+
| 285        |
+------------+
<strong>解释：</strong>
问题 285 显示 1 次、回答 1 次。回答率为 1.0 。
问题 369 显示 1 次、回答 0 次。回答率为 0.0 。
问题 285 回答率最高。</pre>
</div>
</div>

## 解题思路（中文）

### 方法一

> **思考**
>
> 答题率是 `answer` 次数除以 `show` 次数，取最高者，并列取最小 `question_id`。按题分组即可。
>
> `SUM(action = 'answer') / SUM(action = 'show')` 在分组内算出比率，按比率降序、id 升序，`LIMIT 1` 取出题目。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The answer rate is answers over shows; take the highest, breaking ties by the smallest `question_id`. A single group-by is enough.
>
> `SUM(action = 'answer') / SUM(action = 'show')` is the rate. Order by rate descending and id ascending, then `LIMIT 1`.

## 解法图示 / Diagram

```mermaid
flowchart LR
    S(["SurveyLog 表"]) --> A["按 question_id 分组统计行为"]
    A --> B["计算回答率 SUM(answer) / SUM(show)"]
    B --> C["按回答率降序、question_id 升序排列"]
    C --> Z(["LIMIT 1 输出最高问题 id"])
```

## 代码实现 / Implementation

### SQL

> 源码：[578 Get Highest Answer Rate Question.sql](./578%20Get%20Highest%20Answer%20Rate%20Question.sql)

```sql
-- @desc see:https://leetcode.com/problems/get-highest-answer-rate-question/description/

# Write your MySQL query statement below
SELECT question_id AS survey_log
FROM SurveyLog
GROUP BY 1
ORDER BY SUM(action = 'answer') / SUM(action = 'show') DESC, 1
LIMIT 1;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #578](https://leetcode.cn/problems/get-highest-answer-rate-question/description/) · [LeetCode #578](https://leetcode.com/problems/get-highest-answer-rate-question/description/)。
