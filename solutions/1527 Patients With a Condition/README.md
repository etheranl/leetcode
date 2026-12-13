# [1527. 患某种疾病的患者 (Patients With a Condition)](https://leetcode.cn/problems/patients-with-a-condition/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/patients-with-a-condition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/patients-with-a-condition/description/) | 源码：[SQL](./1527%20Patients%20With%20a%20Condition.sql)

## 题目描述

<p>患者信息表：&nbsp;<code>Patients</code></p>

<pre>
+--------------+---------+
| Column Name  | Type    |
+--------------+---------+
| patient_id   | int     |
| patient_name | varchar |
| conditions   | varchar |
+--------------+---------+
在 SQL 中，patient_id （患者 ID）是该表的主键。
'conditions' （疾病）包含 0 个或以上的疾病代码，以空格分隔。
这个表包含医院中患者的信息。</pre>

<p>&nbsp;</p>

<p>查询患有 I 类糖尿病的患者&nbsp;ID （patient_id）、患者姓名（patient_name）以及其患有的所有疾病代码（conditions）。I 类糖尿病的代码总是包含前缀&nbsp;<code>DIAB1</code>&nbsp;。</p>

<p>按 <strong>任意顺序</strong> 返回结果表。</p>

<p>查询结果格式如下示例所示。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<code><strong>输入：
</strong>Patients表：</code>
+------------+--------------+--------------+
| patient_id | patient_name | conditions   |
+------------+--------------+--------------+
| 1          | Daniel      &nbsp;| YFEV COUGH   |
| 2    &nbsp;     | Alice        |            &nbsp; |
| 3    &nbsp;     | Bob         &nbsp;| DIAB100 MYOP&nbsp;|
| 4 &nbsp;        | George      &nbsp;| ACNE DIAB100&nbsp;|
| 5 &nbsp;        | Alain       &nbsp;| DIAB201     &nbsp;|
+------------+--------------+--------------+
<strong>输出：</strong>
+------------+--------------+--------------+
| patient_id | patient_name | conditions   |
+------------+--------------+--------------+
| 3    &nbsp;     | Bob         &nbsp;| DIAB100 MYOP&nbsp;|
| 4 &nbsp;        | George   &nbsp;   | ACNE DIAB100&nbsp;| 
+------------+--------------+--------------+
<strong>解释：</strong>Bob 和 George 都患有代码以 DIAB1 开头的疾病。</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 要找出病情列表中含有 $\textit{DIAB1}$ 前缀代码的患者。病情字段以空格分隔多个代码，直接用无边界的 $\textit{LIKE}\ \%\textit{DIAB1}\%$ 会把 $\textit{DIAB10}$ 一类代码误收入。
>
> 代码若出现在串首，形态为 $\textit{DIAB1}\%$；若出现在中间，其前必有空格，形态为 $\%\ \textit{DIAB1}\%$。两条前缀条件取或，即可在不误伤更长代码的前提下筛出目标行。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We need patients whose condition list contains a code with prefix $\textit{DIAB1}$. Codes are space-separated; a bare $\textit{LIKE}\ \%\textit{DIAB1}\%$ would also match $\textit{DIAB10}$.
>
> A matching code is either at the start ($\textit{DIAB1}\%$) or after a space ($\%\ \textit{DIAB1}\%$). The disjunction of those two prefix tests keeps the intended rows without catching a longer code.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 patients 表"]) --> A["读取患者病情字段 conditions"]
    A --> B["条件 1：串首匹配 DIAB1（LIKE 'DIAB1%'）"]
    A --> C["条件 2：空格后匹配 DIAB1（LIKE '% DIAB1%'）"]
    B --> Z(["取两条件并集（OR）输出患病记录"])
    C --> Z
```

## 代码实现 / Implementation

### SQL

> 源码：[1527 Patients With a Condition.sql](./1527%20Patients%20With%20a%20Condition.sql)

```sql
-- @desc see:https://leetcode.com/problems/patients-with-a-condition/description/

SELECT
    patient_id,
    patient_name,
    conditions
FROM patients
WHERE conditions LIKE 'DIAB1%' OR conditions LIKE '% DIAB1%';
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1527](https://leetcode.cn/problems/patients-with-a-condition/description/) · [LeetCode #1527](https://leetcode.com/problems/patients-with-a-condition/description/)。
