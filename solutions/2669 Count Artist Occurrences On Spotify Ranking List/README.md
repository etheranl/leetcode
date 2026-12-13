# [2669. 统计 Spotify 排行榜上艺术家出现次数 (Count Artist Occurrences On Spotify Ranking List) 🔒](https://leetcode.cn/problems/count-artist-occurrences-on-spotify-ranking-list/description/)

> **难度**：简单 (`Easy`) | **分类**：`Database` | **标签**：`数据库`
>
> [力扣中文题面](https://leetcode.cn/problems/count-artist-occurrences-on-spotify-ranking-list/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-artist-occurrences-on-spotify-ranking-list/description/) | 源码：[SQL](./2669%20Count%20Artist%20Occurrences%20On%20Spotify%20Ranking%20List.sql)

## 题目描述

<p>表：&nbsp;<code><font face="monospace">Spotify</font></code></p>

<pre>
+-------------+---------+ 
| 列名        | 类型    | 
+-------------+---------+ 
| id          | int     | 
| track_name  | varchar |
| artist      | varchar |
+-------------+---------+
id 是该表的主键(具有唯一值的列)。
每行包含 id、track_name 和 artist。
</pre>

<p>编写解决方案来查找每个艺术家在Spotify排行榜上出现的次数。</p>

<p>返回结果表，其中包含艺术家的名称以及相应的出现次数，按出现次数&nbsp;<strong>降序&nbsp;</strong>排列。如果出现次数相等，则按艺术家名称&nbsp;<strong>升序&nbsp;</strong>排列。</p>

<p>返回结果格式如下所示：</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：
</strong>Spotify 表: 
+---------+--------------------+------------+ 
| id      | track_name         | artist     |  
+---------+--------------------+------------+
| 303651  | Heart Won't Forget | Sia        |
| 1046089 | Shape of you       | Ed Sheeran |
| 33445   | I'm the one        | DJ Khalid  |
| 811266  | Young Dumb &amp; Broke | DJ Khalid  | 
| 505727  | Happier            | Ed Sheeran |
+---------+--------------------+------------+ 
<strong>输出：
</strong>+------------+-------------+
| artist     | occurrences | 
+------------+-------------+
| DJ Khalid  | 2           |
| Ed Sheeran | 2           |
| Sia        | 1           | 
+------------+-------------+ 

<strong>解释：</strong>"occurrences" 列下按降序列出了出现次数的计数。如果出现次数相同，则艺术家名称按升序排序。
</pre>

## 解题思路（中文）

### 方法一

> **思考**
>
> 统计每位艺术家出现次数，按次数降序、姓名升序。`GROUP BY artist` 配 `COUNT`，再 `ORDER BY occurrences DESC, artist` 即满足排序约定。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count rows per artist, then sort by count descending and name ascending. `GROUP BY artist` with `COUNT`, followed by `ORDER BY occurrences DESC, artist`, matches the required order.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["读取 Spotify 排行榜表"]) --> A["按艺术家 artist 分组 GROUP BY"]
    A --> B["组内统计 COUNT(1) AS occurrences"]
    B --> C["按 occurrences DESC, artist ASC 排序"]
    C --> Z(["输出艺术家及出现次数列表"])
```

## 代码实现 / Implementation

### SQL

> 源码：[2669 Count Artist Occurrences On Spotify Ranking List.sql](./2669%20Count%20Artist%20Occurrences%20On%20Spotify%20Ranking%20List.sql)

```sql
-- @desc see:https://leetcode.com/problems/count-artist-occurrences-on-spotify-ranking-list/description/

# Write your MySQL query statement below
SELECT
    artist,
    COUNT(1) AS occurrences
FROM Spotify
GROUP BY artist
ORDER BY occurrences DESC, artist;
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2669](https://leetcode.cn/problems/count-artist-occurrences-on-spotify-ranking-list/description/) · [LeetCode #2669](https://leetcode.com/problems/count-artist-occurrences-on-spotify-ranking-list/description/)。
