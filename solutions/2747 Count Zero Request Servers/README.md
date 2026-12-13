# [2747. 统计没有收到请求的服务器数目 (Count Zero Request Servers)](https://leetcode.cn/problems/count-zero-request-servers/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/count-zero-request-servers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-zero-request-servers/description/) | 源码：[JavaScript](./2747%20Count%20Zero%20Request%20Servers.js) · [Go](./2747%20Count%20Zero%20Request%20Servers.go) · [Rust](./2747%20Count%20Zero%20Request%20Servers.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，表示服务器的总数目，再给你一个下标从 <strong>0</strong>&nbsp;开始的 <strong>二维</strong>&nbsp;整数数组&nbsp;<code>logs</code>&nbsp;，其中&nbsp;<code>logs[i] = [server_id, time]</code>&nbsp;表示 id 为&nbsp;<code>server_id</code>&nbsp;的服务器在&nbsp;<code>time</code>&nbsp;时收到了一个请求。</p>

<p>同时给你一个整数&nbsp;<code>x</code>&nbsp;和一个下标从 <strong>0</strong>&nbsp;开始的整数数组&nbsp;<code>queries</code>&nbsp; 。</p>

<p>请你返回一个长度等于&nbsp;<code>queries.length</code>&nbsp;的数组&nbsp;<code>arr</code>&nbsp;，其中&nbsp;<code>arr[i]</code>&nbsp;表示在时间区间&nbsp;<code>[queries[i] - x, queries[i]]</code>&nbsp;内没有收到请求的服务器数目。</p>

<p>注意时间区间是个闭区间。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>n = 3, logs = [[1,3],[2,6],[1,5]], x = 5, queries = [10,11]
<b>输出：</b>[1,2]
<b>解释：</b>
对于 queries[0]：id 为 1 和 2 的服务器在区间 [5, 10] 内收到了请求，所以只有服务器 3 没有收到请求。
对于 queries[1]：id 为 2 的服务器在区间 [6,11] 内收到了请求，所以 id 为 1 和 3 的服务器在这个时间段内没有收到请求。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>n = 3, logs = [[2,4],[2,1],[1,2],[3,1]], x = 2, queries = [3,4]
<b>输出：</b>[0,1]
<b>解释：</b>
对于 queries[0]：区间 [1, 3] 内所有服务器都收到了请求。
对于 queries[1]：只有 id 为 3 的服务器在区间 [2,4] 内没有收到请求。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= logs.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= queries.length &lt;= 10<sup>5</sup></code></li>
	<li><code>logs[i].length == 2</code></li>
	<li><code>1 &lt;= logs[i][0] &lt;= n</code></li>
	<li><code>1 &lt;= logs[i][1] &lt;= 10<sup>6</sup></code></li>
	<li><code>1 &lt;= x &lt;= 10<sup>5</sup></code></li>
	<li><code>x &lt;&nbsp;queries[i]&nbsp;&lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：离线查询 + 排序 + 双指针

> **思考**
>
> 对每个时刻 $q$，统计在 $[q-x,q]$ 内没有日志的服务器数。在线对每个询问扫日志是 $O(qm)$。
>
> 询问离线按右端点排序，日志按时间排序。双指针把落入窗口的日志加入计数器、把过期的删去，窗口内出现过的服务器种类数用哈希表维护，答案为 $n$ 减该种类数。

我们可以将所有的查询按照时间从小到大排序，然后按照时间顺序依次处理每个查询。

对于每个查询 $q = (r, i)$，其窗口左边界为 $l = r - x$，我们需要统计在窗口 $[l, r]$ 内有多少个服务器收到了请求。我们用双指针 $j$ 和 $k$ 分别维护窗口的左右边界，初始时 $j = k = 0$。每一次，如果 $k$ 指向的日志的时间小于等于 $r$，我们就将其加入到窗口中，然后将 $k$ 向右移动一位。如果 $j$ 指向的日志的时间小于 $l$，我们就将其从窗口中移除，然后将 $j$ 向右移动一位。在移动的过程中，我们需要统计窗口中有多少个不同的服务器，这可以使用哈希表来实现。移动结束后，当前时间区间中没有收到请求的服务器数目就是 $n$ 减去哈希表中不同的服务器数目。

时间复杂度 $O(l \log l + m \log m + n)$，空间复杂度 $O(l + m)$。其中 $l$ 和 $n$ 分别是数组 $\textit{logs}$ 的长度和服务器的数量，而 $m$ 是数组 $\textit{queries}$ 的长度。

## Solution Explanation (English)

### Solution 1: Offline Queries + Sorting + Two Pointers

> **Thinking**
>
> For each time $q$, count servers with no log in $[q-x,q]$. Scanning the logs per query is $O(qm)$.
>
> Sort queries by their right end and logs by time. Two pointers insert logs that enter the window and drop those that leave; a hash map stores distinct servers inside the window. The answer is $n$ minus that count.

We can sort all the queries by time from smallest to largest, and then process each query in chronological order.

For each query $q = (r, i)$, its window left boundary is $l = r - x$, and we need to count how many servers received requests within the window $[l, r]$. We use two pointers $j$ and $k$ to maintain the left and right boundaries of the window, initially $j = k = 0$. Each time, if the log time pointed by $k$ is less than or equal to $r$, we add it to the window, and then move $k$ to the right by one. If the log time pointed by $j$ is less than $l$, we remove it from the window, and then move $j$ to the right by one. During the movement, we need to count how many different servers are in the window, which can be implemented using a hash table. After the movement, the number of servers that did not receive requests in the current time interval is $n$ minus the number of different servers in the hash table.

The time complexity is $O(l \log l + m \log m + n)$, and the space complexity is $O(l + m)$, where $l$ and $n$ are the lengths of the arrays $\textit{logs}$ and the number of servers, respectively, while $m$ is the length of the array $\textit{queries}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n, logs, 窗口 x 与 queries"]) --> A["logs 按时间升序，queries 带原下标升序排序"]
    A --> B["依次处理询问 q，窗口为 [q - x, q]"]
    B --> C["右指针纳入 ≤ q 的日志，更新服务器计数表"]
    C --> D["左指针移除小于 q - x 的过期日志"]
    D --> E["记录当前答案为 n 减去活跃服务器种类数"]
    E --> F{"是否处理完所有询问?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回按原顺序排列的结果数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2747 Count Zero Request Servers.js](./2747%20Count%20Zero%20Request%20Servers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-zero-request-servers/description/
 */

/**
 * @param {number} n
 * @param {number[][]} logs
 * @param {number} x
 * @param {number[]} queries
 * @return {number[]}
 */
function countServers(n, logs, x, queries) {
    logs.sort((a, b)=>a[1] - b[1]);
    const m = queries.length;
    const qs = [];
    for(let i = 0; i < m; ++i){
        qs.push([
            queries[i],
            i
        ]);
    }
    qs.sort((a, b)=>a[0] - b[0]);
    const cnt = new Map();
    const ans = new Array(m);
    let j = 0;
    let k = 0;
    for (const [r, i] of qs){
        const l = r - x;
        while(k < logs.length && logs[k][1] <= r){
            cnt.set(logs[k][0], (cnt.get(logs[k][0]) || 0) + 1);
            ++k;
        }
        while(j < logs.length && logs[j][1] < l){
            cnt.set(logs[j][0], (cnt.get(logs[j][0]) || 0) - 1);
            if (cnt.get(logs[j][0]) === 0) {
                cnt.delete(logs[j][0]);
            }
            ++j;
        }
        ans[i] = n - cnt.size;
    }
    return ans;
}
```

### Go

> 源码：[2747 Count Zero Request Servers.go](./2747%20Count%20Zero%20Request%20Servers.go)

```go
// @desc see:https://leetcode.com/problems/count-zero-request-servers/description/

func countServers(n int, logs [][]int, x int, queries []int) []int {
	sort.Slice(logs, func(i, j int) bool { return logs[i][1] < logs[j][1] })
	m := len(queries)
	qs := make([][2]int, m)
	for i, q := range queries {
		qs[i] = [2]int{q, i}
	}
	sort.Slice(qs, func(i, j int) bool { return qs[i][0] < qs[j][0] })
	cnt := map[int]int{}
	ans := make([]int, m)
	j, k := 0, 0
	for _, q := range qs {
		r, i := q[0], q[1]
		l := r - x
		for k < len(logs) && logs[k][1] <= r {
			cnt[logs[k][0]]++
			k++
		}
		for j < len(logs) && logs[j][1] < l {
			cnt[logs[j][0]]--
			if cnt[logs[j][0]] == 0 {
				delete(cnt, logs[j][0])
			}
			j++
		}
		ans[i] = n - len(cnt)
	}
	return ans
}
```

### Rust

> 源码：[2747 Count Zero Request Servers.rs](./2747%20Count%20Zero%20Request%20Servers.rs)

```rust
// @desc see:https://leetcode.com/problems/count-zero-request-servers/description/

impl Solution {
    pub fn count_servers(n: i32, logs: Vec<Vec<i32>>, x: i32, queries: Vec<i32>) -> Vec<i32> {
        vec![]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2747](https://leetcode.cn/problems/count-zero-request-servers/description/) · [LeetCode #2747](https://leetcode.com/problems/count-zero-request-servers/description/)。
