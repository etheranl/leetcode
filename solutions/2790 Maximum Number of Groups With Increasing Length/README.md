# [2790. 长度递增组的最大数目 (Maximum Number of Groups With Increasing Length)](https://leetcode.cn/problems/maximum-number-of-groups-with-increasing-length/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`二分查找`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-number-of-groups-with-increasing-length/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/) | 源码：[JavaScript](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.js) · [Go](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.go) · [Rust](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.rs)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始、长度为 <code>n</code> 的数组 <code>usageLimits</code> 。</p>

<p>你的任务是使用从 <code>0</code> 到 <code>n - 1</code> 的数字创建若干组，并确保每个数字 <code>i</code> 在 <strong>所有组</strong> 中使用的次数总共不超过 <code>usageLimits[i]</code> 次。此外，还必须满足以下条件：</p>

<ul>
	<li>每个组必须由 <strong>不同</strong> 的数字组成，也就是说，单个组内不能存在重复的数字。</li>
	<li>每个组（除了第一个）的长度必须 <strong>严格大于</strong> 前一个组。</li>
</ul>

<p>在满足所有条件的情况下，以整数形式返回可以创建的最大组数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>usageLimits = [1,2,5]
<strong>输出：</strong>3
<strong>解释：</strong>在这个示例中，我们可以使用 0 至多一次，使用 1 至多 2 次，使用 2 至多 5 次。
一种既能满足所有条件，又能创建最多组的方式是： 
组 1 包含数字 [2] 。
组 2 包含数字 [1,2] 。
组 3 包含数字 [0,1,2] 。 
可以证明能够创建的最大组数是 3 。 
所以，输出是 3 。 </pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>usageLimits = [2,1,2]
<strong>输出：</strong>2
<strong>解释：</strong>在这个示例中，我们可以使用 0 至多 2 次，使用 1 至多 1 次，使用 2 至多 2 次。
一种既能满足所有条件，又能创建最多组的方式是： 
组 1 包含数字 [0] 。 
组 2 包含数字 [1,2] 。
可以证明能够创建的最大组数是 2 。 
所以，输出是 2 。 
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>usageLimits = [1,1]
<strong>输出：</strong>1
<strong>解释：</strong>在这个示例中，我们可以使用 0 和 1 至多 1 次。 
一种既能满足所有条件，又能创建最多组的方式是：
组 1 包含数字 [0] 。
可以证明能够创建的最大组数是 1 。 
所以，输出是 1 。 
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= usageLimits.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= usageLimits[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 第 $k$ 组需要 $k$ 个两两不同的数，且每个数 $i$ 至多用 $\textit{usageLimits}[i]$ 次，求最多组数。直接枚举组数再分配额度需要匹配。
>
> 限额升序后从左消耗：累计剩余额度一旦够开第 $k+1$ 组就开一组并扣掉 $k+1$，余量滚入下一个限额。贪心保证先用掉较小配额，组数尽量多。

将限额从小到大排序后依次累加。每多出一个可用额度，就尝试多开一组；能开则把该组消耗从累计中扣掉。最终组数即为答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是数组长度。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Group $k$ needs $k$ distinct numbers, and number $i$ may be used at most $\textit{usageLimits}[i]$ times; we want the most groups. Trying every group count and matching quotas is heavy.
>
> Sort the limits and consume from the left: whenever the running remainder can open group $k+1$, do so and subtract $k+1$, rolling the rest into the next limit. Using smaller quotas first maximizes the number of groups.

Sort the limits in increasing order and accumulate them. Each extra unit of remaining quota is used to try opening one more group; if it succeeds, subtract that group's cost from the running sum. The final group count is the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数量上限数组 usageLimits"]) --> A["将 usageLimits 升序排序，设组数 k = 0, 余量 s = 0"]
    A --> B["遍历每个限额 x，累计可用余量 s += x"]
    B --> C{"s 大于 k（足够开第 k+1 组）?"}
    C -->|"是"| D["组数 k += 1，扣除消耗 s -= k"]
    C -->|"否"| E{"是否遍历完所有数字?"}
    D --> E
    E -->|"否"| B
    E -->|"是"| Z(["返回最大分组数 k"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2790 Maximum Number of Groups With Increasing Length.js](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/
 */

/**
 * @param {number[]} usageLimits
 * @return {number}
 */
function maxIncreasingGroups(usageLimits) {
    usageLimits.sort((a, b)=>a - b);
    let k = 0;
    let s = 0;
    for (const x of usageLimits){
        s += x;
        if (s > k) {
            ++k;
            s -= k;
        }
    }
    return k;
}
```

### Go

> 源码：[2790 Maximum Number of Groups With Increasing Length.go](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.go)

```go
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/

func maxIncreasingGroups(usageLimits []int) int {
	sort.Ints(usageLimits)
	s, k := 0, 0
	for _, x := range usageLimits {
		s += x
		if s > k {
			k++
			s -= k
		}
	}
	return k
}
```

### Rust

> 源码：[2790 Maximum Number of Groups With Increasing Length.rs](./2790%20Maximum%20Number%20of%20Groups%20With%20Increasing%20Length.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/

impl Solution {
    pub fn max_increasing_groups(mut usage_limits: Vec<i32>) -> i32 {
        usage_limits.sort_unstable();
        let mut s = 0i64;
        let mut k = 0i64;
        for x in usage_limits {
            s += x as i64;
            if s > k {
                k += 1;
                s -= k;
            }
        }
        k as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2790](https://leetcode.cn/problems/maximum-number-of-groups-with-increasing-length/description/) · [LeetCode #2790](https://leetcode.com/problems/maximum-number-of-groups-with-increasing-length/description/)。
