# [3793. 查找高 tokens 使用量的用户 (Find Users with High Token Usage)](https://leetcode.cn/problems/find-users-with-high-token-usage/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-users-with-high-token-usage/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-users-with-high-token-usage/description/) | 源码：[SQL](./3793%20Find%20Users%20with%20High%20Token%20Usage.sql)

## 题目描述

<p>表：<code>prompts</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| user_id     | int     |
| prompt      | varchar |
| tokens      | int     |
+-------------+---------+
(user_id, prompt) 是这张表的主键（值互不相同）。
每一行表示一个用户提交给 AI 系统的提示词以及所消耗的 token 数量。
</pre>

<p>根据下列要求编写一个解决方案来分析 <strong>AI 提示词的使用模式</strong>：</p>

<ul>
	<li>对每一个用户，计算他们提交的 <strong>提示词的总数</strong>。</li>
	<li>对每个用户，计算 <strong>每个提示词所使用的平均 token 数</strong>（舍入到&nbsp;<code>2</code> 位小数）。</li>
	<li>仅包含&nbsp;<strong>至少提交了 <code>3</code> 个提示词</strong> 的用户。</li>
	<li>仅包含那些 <strong>至少提交过一个提示词</strong> 且该提示词的 <code>tokens</code> 数量 <strong>超过</strong> 自己平均 token 使用量的用户。</li>
</ul>

<p>返回结果表按 <strong>平均 token 数 降序</strong>&nbsp;排序，然后按<em>&nbsp;</em><code>user_id</code> <strong>升序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>prompts 表：</p>

<pre class="example-io">
+---------+--------------------------+--------+
| user_id | prompt                   | tokens |
+---------+--------------------------+--------+
| 1       | Write a blog outline     | 120    |
| 1       | Generate SQL query       | 80     |
| 1       | Summarize an article     | 200    |
| 2       | Create resume bullet     | 60     |
| 2       | Improve LinkedIn bio     | 70     |
| 3       | Explain neural networks  | 300    |
| 3       | Generate interview Q&amp;A   | 250    |
| 3       | Write cover letter       | 180    |
| 3       | Optimize Python code     | 220    |
+---------+--------------------------+--------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------+---------------+------------+
| user_id | prompt_count  | avg_tokens |
+---------+---------------+------------+
| 3       | 4             | 237.5      |
| 1       | 3             | 133.33     |
+---------+---------------+------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li><strong>用户 1：</strong>
    <ul>
    	<li>总提示词数 = 3</li>
    	<li>平均 token 数 = (120 + 80 + 200) / 3 = 133.33</li>
    	<li>有一个提示词为 200 个 token，这超过了平均值</li>
    	<li>包含在结果中</li>
    </ul>
    </li>
    <li><strong>用户 2</strong>:
    <ul>
    	<li>总提示词数&nbsp;= 2（少于所需的最小值）</li>
    	<li>从结果中排除</li>
    </ul>
    </li>
    <li><strong>用户 3</strong>:
    <ul>
    	<li>总提示词数 = 4</li>
    	<li>平均 token 数 = (300 + 250 + 180 + 220) / 4 = 237.5</li>
    	<li>有包含 300 和 250 个 token 的提示词，都大于平均数</li>
    	<li>包含在结果中</li>
    </ul>
    </li>
</ul>

<p>结果表按 avg_tokens 降序排序，然后按 user_id 升序排序。</p>
</div>

## 解题思路（中文）

### 方法一：分组统计

> **思考**
>
> 需要的是每用户的提示次数、平均 token 与是否存在超过平均的单条。按 `user_id` 聚合这三项后，筛「至少 $3$ 条且最大值大于平均值」，再按平均 token 与用户编号排序。

我们首先将数组按照 `user_id` 进行分组统计，计算每个用户的提示词数量 `prompt_count`、平均令牌数 `avg_tokens` 以及最大令牌数 `max_tokens`。然后筛选出满足条件的用户，即提示词数量不少于 3 且存在提示词的令牌数大于平均令牌数的用户。最后按照平均令牌数降序和用户 ID 升序排序输出结果。

## Solution Explanation (English)

### Solution 1: Group By Statistics

> **Thinking**
>
> We need each user's prompt count, mean token usage, and whether any prompt exceeds that mean. Aggregating those three statistics by `user_id`, we keep users with at least three prompts and $\textit{max}>\textit{mean}$, then sort by mean tokens and user id.

We first group the prompts by `user_id` and calculate for each user the total number of prompts `prompt_count`, the average tokens `avg_tokens`, and the maximum tokens `max_tokens`. Then we filter users who meet the criteria, i.e., those who have submitted at least 3 prompts and have at least one prompt with tokens greater than their average token usage. Finally, we sort the results by `avg_tokens` in descending order and by `user_id` in ascending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数据库表 prompts"]) --> A["按 user_id 分组聚合提示记录"]
    A --> B["计算 COUNT(1)、ROUND(AVG(tokens), 2) 与 MAX(tokens)"]
    B --> C{"HAVING 满足总数 ≥ 3 且最大值 大于 均值?"}
    C -->|"是"| D["保留该用户及其统计指标"]
    C -->|"否"| E["过滤丢弃"]
    D --> F["按 avg_tokens 降序和 user_id 升序排列"]
    F --> Z(["输出查询结果集"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3793 Find Users with High Token Usage.sql](./3793%20Find%20Users%20with%20High%20Token%20Usage.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-users-with-high-token-usage/description/

# Write your MySQL query statement below
SELECT
    user_id,
    COUNT(1) AS prompt_count,
    ROUND(AVG(tokens), 2) AS avg_tokens
FROM prompts
GROUP BY user_id
HAVING prompt_count >= 3 AND MAX(tokens) > AVG(tokens)
ORDER BY avg_tokens DESC, user_id;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3793](https://leetcode.cn/problems/find-users-with-high-token-usage/description/) · [LeetCode #3793](https://leetcode.com/problems/find-users-with-high-token-usage/description/)。
