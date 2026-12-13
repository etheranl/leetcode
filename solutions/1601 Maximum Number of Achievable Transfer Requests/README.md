# [1601. 最多可达成的换楼请求数目 (Maximum Number of Achievable Transfer Requests)](https://leetcode.cn/problems/maximum-number-of-achievable-transfer-requests/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`回溯`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-achievable-transfer-requests/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/) | 源码：[JavaScript](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.js) · [Go](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.go) · [Rust](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.rs)

## 题目描述

<p>我们有&nbsp;<code>n</code>&nbsp;栋楼，编号从&nbsp;<code>0</code>&nbsp;到&nbsp;<code>n - 1</code>&nbsp;。每栋楼有若干员工。由于现在是换楼的季节，部分员工想要换一栋楼居住。</p>

<p>给你一个数组 <code>requests</code>&nbsp;，其中&nbsp;<code>requests[i] = [from<sub>i</sub>, to<sub>i</sub>]</code>&nbsp;，表示一个员工请求从编号为&nbsp;<code>from<sub>i</sub></code>&nbsp;的楼搬到编号为&nbsp;<code>to<sub>i</sub></code><sub>&nbsp;</sub>的楼。</p>

<p>一开始&nbsp;<strong>所有楼都是满的</strong>，所以从请求列表中选出的若干个请求是可行的需要满足 <strong>每栋楼员工净变化为 0&nbsp;</strong>。意思是每栋楼 <strong>离开</strong>&nbsp;的员工数目 <strong>等于</strong>&nbsp;该楼 <strong>搬入</strong>&nbsp;的员工数数目。比方说&nbsp;<code>n = 3</code>&nbsp;且两个员工要离开楼&nbsp;<code>0</code>&nbsp;，一个员工要离开楼&nbsp;<code>1</code>&nbsp;，一个员工要离开楼 <code>2</code>&nbsp;，如果该请求列表可行，应该要有两个员工搬入楼&nbsp;<code>0</code>&nbsp;，一个员工搬入楼&nbsp;<code>1</code>&nbsp;，一个员工搬入楼&nbsp;<code>2</code>&nbsp;。</p>

<p>请你从原请求列表中选出若干个请求，使得它们是一个可行的请求列表，并返回所有可行列表中最大请求数目。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/move1.jpg" style="height: 406px; width: 600px;"></p>

<pre><strong>输入：</strong>n = 5, requests = [[0,1],[1,0],[0,1],[1,2],[2,0],[3,4]]
<strong>输出：</strong>5
<strong>解释：</strong>请求列表如下：
从楼 0 离开的员工为 x 和 y ，且他们都想要搬到楼 1 。
从楼 1 离开的员工为 a 和 b ，且他们分别想要搬到楼 2 和 0 。
从楼 2 离开的员工为 z ，且他想要搬到楼 0 。
从楼 3 离开的员工为 c ，且他想要搬到楼 4 。
没有员工从楼 4 离开。
我们可以让 x 和 b 交换他们的楼，以满足他们的请求。
我们可以让 y，a 和 z 三人在三栋楼间交换位置，满足他们的要求。
所以最多可以满足 5 个请求。</pre>

<p><strong>示例 2：</strong></p>

<p><img alt="" src="./images/move2.jpg" style="height: 327px; width: 450px;"></p>

<pre><strong>输入：</strong>n = 3, requests = [[0,0],[1,2],[2,1]]
<strong>输出：</strong>3
<strong>解释：</strong>请求列表如下：
从楼 0 离开的员工为 x ，且他想要回到原来的楼 0 。
从楼 1 离开的员工为 y ，且他想要搬到楼 2 。
从楼 2 离开的员工为 z ，且他想要搬到楼 1 。
我们可以满足所有的请求。</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 4, requests = [[0,3],[3,1],[1,2],[2,0]]
<strong>输出：</strong>4
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 20</code></li>
	<li><code>1 &lt;= requests.length &lt;= 16</code></li>
	<li><code>requests[i].length == 2</code></li>
	<li><code>0 &lt;= from<sub>i</sub>, to<sub>i</sub> &lt; n</code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制枚举

> **思考**
>
> 请求条数 $m \le 16$，若对每条请求决定是否采纳，状态空间仅为 $2^m \le 65536$，再对每栋楼核对净流入是否为零，复杂度可以接受。
>
> 可行方案的充要条件是每栋楼的迁入次数等于迁出次数，不必显式模拟人员移动。
>
> 因此枚举掩码 $\textit{mask}$，用 $\textit{bit\_count}$ 作为采纳条数；仅当条数优于当前答案时才检查各楼计数是否全零，从而在保证正确性的同时减少无效校验。

我们注意到，换楼请求列表长度不超过 $16$，因此我们可以使用二进制枚举的方法枚举所有的换楼请求列表。具体地，我们可以使用一个长度为 $16$ 的二进制数来表示一种换楼请求列表，其中第 $i$ 位为 $1$ 表示第 $i$ 个换楼请求被选中，为 $0$ 表示第 $i$ 个换楼请求不被选中。

我们在 $[1, 2^{m})$ 的范围内枚举所有的二进制数，对于每个二进制数 $\textit{mask}$，我们先算出它的二进制表示中有多少个 $1$，记为 $\textit{cnt}$，如果 $\textit{cnt}$ 比当前答案 $\textit{ans}$ 大，那么我们再判断 $\textit{mask}$ 是否是一个可行的换楼请求列表。如果是，那么我们就用 $\textit{cnt}$ 更新答案 $\textit{ans}$。判断 $\textit{mask}$ 是否是一个可行的换楼请求列表，只需要判断对于每个楼，它的净流入量是否为 $0$ 即可。

时间复杂度 $O(2^m(m + n))$，空间复杂度 $O(n)$。其中 $m$ 和 $n$ 分别是换楼请求列表的长度和楼的数量。

## Solution Explanation (English)

### Solution 1: Binary Enumeration

> **Thinking**
>
> There are at most $m \le 16$ requests, so choosing a subset is $2^m \le 65536$ states; checking that every building has net flow zero fits the limits.
>
> A subset is feasible iff each building's incoming count equals its outgoing count — we need not simulate people moving.
>
> Enumerate mask $\textit{mask}$ and take $\textit{bit\_count}$ as the number of accepted requests. Only when that count beats the current answer do we verify that every building's counter is zero.

We note that the length of the room change request list does not exceed $16$. Therefore, we can use the method of binary enumeration to enumerate all room change request lists. Specifically, we can use a binary number of length $16$ to represent a room change request list, where the $i$-th bit being $1$ means the $i$-th room change request is selected, and $0$ means the $i$-th room change request is not selected.

We enumerate all binary numbers in the range of $[1, 2^{m})$, for each binary number $\textit{mask}$, we first calculate how many $1$s are in its binary representation, denoted as $\textit{cnt}$. If $\textit{cnt}$ is larger than the current answer $\textit{ans}$, then we judge whether $\textit{mask}$ is a feasible room change request list. If it is, then we update the answer $\textit{ans}$ with $\textit{cnt}$. To judge whether $\textit{mask}$ is a feasible room change request list, we only need to check whether the net inflow of each room is $0$.

The time complexity is $O(2^m(m + n))$, and the space complexity is $O(n)$, where $m$ and $n$ are the lengths of the room change request list and the number of rooms, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入楼栋数 n 与换楼请求 requests"]) --> A["初始化 ans = 0，枚举请求子集掩码 mask ∈ [0, 2^m-1]"]
    A --> B{"mask 中 1 的个数 大于 ans?"}
    B -->|"否"| A
    B -->|"是"| C["统计所选请求下每栋楼的净迁入变化 cnt"]
    C --> D{"所有楼栋净变化 cnt 均为 0?"}
    D -->|"是"| E["可行方案，更新 ans 为置位数"]
    D -->|"否"| A
    E --> A
    A -->|"枚举结束"| Z(["返回最大请求数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1601 Maximum Number of Achievable Transfer Requests.js](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/
 */

/**
 * @param {number} n
 * @param {number[][]} requests
 * @return {number}
 */
var maximumRequests = function (n, requests) {
    const m = requests.length;
    let ans = 0;
    const check = mask => {
        const cnt = new Array(n).fill(0);
        for (let i = 0; i < m; ++i) {
            if ((mask >> i) & 1) {
                const [f, t] = requests[i];
                --cnt[f];
                ++cnt[t];
            }
        }
        return cnt.every(v => v === 0);
    };
    for (let mask = 0; mask < 1 << m; ++mask) {
        const cnt = bitCount(mask);
        if (ans < cnt && check(mask)) {
            ans = cnt;
        }
    }
    return ans;
};

function bitCount(i) {
    i = i - ((i >>> 1) & 0x55555555);
    i = (i & 0x33333333) + ((i >>> 2) & 0x33333333);
    i = (i + (i >>> 4)) & 0x0f0f0f0f;
    i = i + (i >>> 8);
    i = i + (i >>> 16);
    return i & 0x3f;
}
```

### Go

> 源码：[1601 Maximum Number of Achievable Transfer Requests.go](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/

func maximumRequests(n int, requests [][]int) (ans int) {
	m := len(requests)
	check := func(mask int) bool {
		cnt := make([]int, n)
		for i, r := range requests {
			if mask>>i&1 == 1 {
				f, t := r[0], r[1]
				cnt[f]--
				cnt[t]++
			}
		}
		for _, v := range cnt {
			if v != 0 {
				return false
			}
		}
		return true
	}
	for mask := 0; mask < 1<<m; mask++ {
		cnt := bits.OnesCount(uint(mask))
		if ans < cnt && check(mask) {
			ans = cnt
		}
	}
	return
}
```

### Rust

> 源码：[1601 Maximum Number of Achievable Transfer Requests.rs](./1601%20Maximum%20Number%20of%20Achievable%20Transfer%20Requests.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/

impl Solution {
    pub fn maximum_requests(n: i32, requests: Vec<Vec<i32>>) -> i32 {
        let mut dp = vec![0; n as usize];
        let i = 0;
        Self::dfs_helper(&mut dp, n as usize, &requests, i)
    }

    fn dfs_helper(dp: &mut Vec<i32>, _n: usize, requests: &Vec<Vec<i32>>, i: usize) -> i32 {
        if i == requests.len() {
            return if dp.iter().all(|&x| x == 0) {
                0
            } else {
                i32::MIN
            };
        }
        dp[requests[i][0] as usize] -= 1;
        dp[requests[i][1] as usize] += 1;
        let take = 1 + Self::dfs_helper(dp, _n, requests, i + 1);
        dp[requests[i][0] as usize] += 1;
        dp[requests[i][1] as usize] -= 1;
        take.max(Self::dfs_helper(dp, _n, requests, i + 1))
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #1601](https://leetcode.cn/problems/maximum-number-of-achievable-transfer-requests/description/) · [LeetCode #1601](https://leetcode.com/problems/maximum-number-of-achievable-transfer-requests/description/)。
