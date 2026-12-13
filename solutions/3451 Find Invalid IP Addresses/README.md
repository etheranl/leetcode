# [3451. 查找无效的 IP 地址 (Find Invalid IP Addresses)](https://leetcode.cn/problems/find-invalid-ip-addresses/description/)

> **难度**：困难 (`Hard`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/find-invalid-ip-addresses/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-invalid-ip-addresses/description/) | 源码：[SQL](./3451%20Find%20Invalid%20IP%20Addresses.sql)

## 题目描述

<p>表：<code>logs</code></p>

<pre>
+-------------+---------+
| Column Name | Type    |
+-------------+---------+
| log_id      | int     |
| ip          | varchar |
| status_code | int     |
+-------------+---------+
log_id 是这张表的唯一主键。
每一行包含服务器访问日志信息，包括 IP 地址和 HTTP 状态码。
</pre>

<p>编写一个解决方案来查找 <strong>无效的 IP 地址</strong>。每个 IP 地址中的八位字节包含 <code>1</code> 到 <code>3</code> 位数字。一个 IPv4 地址如果满足以下任何条件之一，则无效：</p>

<ul>
	<li>任何 8 位字节中包含 <strong>大于</strong> <code>255</code> 的数字</li>
	<li>任何 8 位字节中含有 <strong>前导零</strong>（如&nbsp;<code>01.02.03.04</code>）</li>
	<li><strong>少于或多于</strong>&nbsp;<code>4</code>&nbsp;个 8 位字节</li>
</ul>

<p>返回结果表分别以&nbsp;<code>invalid_count</code>，<code>ip</code>&nbsp;<strong>降序</strong>&nbsp;排序。</p>

<p>结果格式如下所示。</p>

<p>&nbsp;</p>

<p><strong class="example">示例：</strong></p>

<div class="example-block">
<p><strong>输入：</strong></p>

<p>logs 表：</p>

<pre class="example-io">
+--------+---------------+-------------+
| log_id | ip            | status_code | 
+--------+---------------+-------------+
| 1      | 192.168.1.1   | 200         | 
| 2      | 256.1.2.3     | 404         | 
| 3      | 192.168.001.1 | 200         | 
| 4      | 192.168.1.1   | 200         | 
| 5      | 192.168.1     | 500         | 
| 6      | 256.1.2.3     | 404         | 
| 7      | 192.168.001.1 | 200         | 
+--------+---------------+-------------+
</pre>

<p><strong>输出：</strong></p>

<pre class="example-io">
+---------------+--------------+
| ip            | invalid_count|
+---------------+--------------+
| 256.1.2.3     | 2            |
| 192.168.001.1 | 2            |
| 192.168.1     | 1            |
+---------------+--------------+
</pre>

<p><strong>解释：</strong></p>

<ul>
	<li>256.1.2.3 是无效的，因为&nbsp;256 &gt; 255</li>
	<li>192.168.001.1 是无效的，因为有前导零</li>
	<li>192.168.1 是非法的，因为只有 3 个 8 位字节</li>
</ul>

<p>输出表分别以&nbsp;<code>invalid_count</code>，<code>ip</code>&nbsp;降序排序。</p>
</div>

## 解题思路（中文）

### 方法一：模拟

> **思考**
>
> 统计日志里非法 IPv4 及其出现次数。规则是四段、每段为无前导零的 $0..255$。
>
> SQL 正则能写，但前导零与区间一起约束时更易出错；在 Pandas 里拆段判断更直观。
>
> 按 `.` 分成四段，逐段检查是否为数字、数值范围以及 $\textit{str}(\textit{int})$ 复原。非法行按 IP 计数，再按次数与地址降序排序。

我们可以根据题意，判断 IP 地址是否不合法，判断的条件有：

1. IP 地址中的 `.` 的个数不等于 $3$；
2. IP 地址中的某个 octet 以 `0` 开头；
3. IP 地址中的某个 octet 大于 $255$。

然后我们将不合法的 IP 地址进行分组，并统计每个不合法的 IP 地址的个数 `invalid_count`，最后按照 `invalid_count` 和 `ip` 降序排序。

## Solution Explanation (English)

### Solution 1: Simulation

> **Thinking**
>
> We count invalid IPv4 addresses in the logs. A valid address has four octets, each a $0..255$ integer with no leading zeros.
>
> A SQL regex can express this, but leading zeros plus ranges are awkward; splitting in Pandas is clearer.
>
> Split on `.`, check that each piece is a digit string in range and equals $\textit{str}(\textit{int})$. Count invalid IPs and sort by count then address, both descending.

We can determine if an IP address is invalid based on the following conditions:

1. The number of `.` in the IP address is not equal to $3$;
2. Any octet in the IP address starts with `0`;
3. Any octet in the IP address is greater than $255$.

Then we group the invalid IP addresses and count the occurrences of each invalid IP address `invalid_count`, and finally sort by `invalid_count` and `ip` in descending order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 logs 表"]) --> A["筛选点号数 ≠ 3、含前导零或分段 大于 255 的 ip"]
    A --> B["按非法 ip 分组统计出现次数 invalid_count"]
    B --> C["按 invalid_count 降序、ip 降序排序"]
    C --> Z(["返回无效 IP 统计表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[3451 Find Invalid IP Addresses.sql](./3451%20Find%20Invalid%20IP%20Addresses.sql)

```sql
-- @desc see:https://leetcode.com/problems/find-invalid-ip-addresses/description/

SELECT
    ip,
    COUNT(*) AS invalid_count
FROM logs
WHERE
    LENGTH(ip) - LENGTH(REPLACE(ip, '.', '')) != 3

    OR SUBSTRING_INDEX(ip, '.', 1) REGEXP '^0[0-9]'
    OR SUBSTRING_INDEX(SUBSTRING_INDEX(ip, '.', 2), '.', -1) REGEXP '^0[0-9]'
    OR SUBSTRING_INDEX(SUBSTRING_INDEX(ip, '.', 3), '.', -1) REGEXP '^0[0-9]'
    OR SUBSTRING_INDEX(ip, '.', -1) REGEXP '^0[0-9]'

    OR SUBSTRING_INDEX(ip, '.', 1) > 255
    OR SUBSTRING_INDEX(SUBSTRING_INDEX(ip, '.', 2), '.', -1) > 255
    OR SUBSTRING_INDEX(SUBSTRING_INDEX(ip, '.', 3), '.', -1) > 255
    OR SUBSTRING_INDEX(ip, '.', -1) > 255

GROUP BY 1
ORDER BY 2 DESC, 1 DESC;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3451](https://leetcode.cn/problems/find-invalid-ip-addresses/description/) · [LeetCode #3451](https://leetcode.com/problems/find-invalid-ip-addresses/description/)。
