# [370. 区间加法 (Range Addition) 🔒](https://leetcode.cn/problems/range-addition/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`前缀和`
>
> [力扣中文题面](https://leetcode.cn/problems/range-addition/description/) · [LeetCode 英文题面](https://leetcode.com/problems/range-addition/description/) | 源码：[JavaScript](./370%20Range%20Addition.js) · [Go](./370%20Range%20Addition.go) · [Rust](./370%20Range%20Addition.rs)

## 题目描述

<p>假设你有一个长度为&nbsp;<em><strong>n</strong></em>&nbsp;的数组，初始情况下所有的数字均为&nbsp;<strong>0</strong>，你将会被给出&nbsp;<em><strong>k</strong></em>​​​​​​<em>​</em> 个更新的操作。</p>

<p>其中，每个操作会被表示为一个三元组：<strong>[startIndex, endIndex, inc]</strong>，你需要将子数组&nbsp;<strong>A[startIndex ... endIndex]</strong>（包括 startIndex 和 endIndex）增加&nbsp;<strong>inc</strong>。</p>

<p>请你返回&nbsp;<strong><em>k</em></strong>&nbsp;次操作后的数组。</p>

<p><strong>示例:</strong></p>

<pre>
<strong>输入: </strong>length = 5, updates = [[1,3,2],[2,4,3],[0,2,-2]]
<strong>输出: </strong>[-2,0,3,5,3]
</pre>

<p><strong>解释:</strong></p>

<pre>
初始状态:
[0,0,0,0,0]

进行了操作 [1,3,2] 后的状态:
[0,2,2,2,0]

进行了操作 [2,4,3] 后的状态:
[0,2,5,5,3]

进行了操作 [0,2,-2] 后的状态:
[-2,0,3,5,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= updates.length &lt;= 10<sup>4</sup></code></li>
	<li><code>0 &lt;= startIdx<sub>i</sub> &lt;= endIdx<sub>i</sub> &lt; length</code></li>
	<li><code>-1000 &lt;= inc<sub>i</sub> &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：差分数组

> **思考**
>
> 多次区间加，最后输出数组。每次修改区间为 $O(n)$，更新次数多则偏慢。差分把区间加变成两点修改。
>
> $d[l]\mathrel{+}=c$、 $d[r+1]\mathrel{-}=c$，最后前缀和还原。每个更新 $O(1)$，总线性。

差分数组模板题。

我们定义 $d$ 为差分数组。给区间 $[l,..r]$ 中的每一个数加上 $c$，那么有 $d[l] += c$，并且 $d[r+1] -= c$。最后我们对差分数组求前缀和，即可得到原数组。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。其中 $n$ 为数组长度。

## Solution Explanation (English)

### Solution 1: Difference Array

> **Thinking**
>
> Many range-add updates, then the final array. Touching each range in $O(n)$ does not scale. A difference array turns a range add into two point writes.
>
> Add $c$ at $l$ and $-c$ at $r+1$, then prefix-sum. Each update is $O(1)$.

This is a template problem for difference arrays.

We define $d$ as the difference array. To add $c$ to each number in the interval $[l,..r]$, we set $d[l] += c$ and $d[r+1] -= c$. Finally, we compute the prefix sum of the difference array to obtain the original array.

The time complexity is $O(n)$, and the space complexity is $O(n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组长度 length 与修改列表 updates"]) --> A["初始化全 0 差分数组 d"]
    A --> B["遍历每个区间修改 [l, r, c]"]
    B --> C["执行 d[l] += c，若 r + 1 小于 length 则 d[r + 1] -= c"]
    C --> D["对差分数组 d 从左到右求前缀和"]
    D --> Z(["返回还原后的最终数组 d"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[370 Range Addition.js](./370%20Range%20Addition.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/range-addition/description/
 */

/**
 * @param {number} length
 * @param {number[][]} updates
 * @return {number[]}
 */
var getModifiedArray = function (length, updates) {
    const d = Array(length).fill(0);
    for (const [l, r, c] of updates) {
        d[l] += c;
        if (r + 1 < length) {
            d[r + 1] -= c;
        }
    }
    for (let i = 1; i < length; ++i) {
        d[i] += d[i - 1];
    }
    return d;
};
```

### Go

> 源码：[370 Range Addition.go](./370%20Range%20Addition.go)

```go
// @desc see:https://leetcode.com/problems/range-addition/description/

func getModifiedArray(length int, updates [][]int) []int {
	d := make([]int, length)
	for _, e := range updates {
		l, r, c := e[0], e[1], e[2]
		d[l] += c
		if r+1 < length {
			d[r+1] -= c
		}
	}
	for i := 1; i < length; i++ {
		d[i] += d[i-1]
	}
	return d
}
```

### Rust

> 源码：[370 Range Addition.rs](./370%20Range%20Addition.rs)

```rust
// @desc see:https://leetcode.com/problems/range-addition/description/

impl Solution {
    pub fn get_modified_array(length: i32, updates: Vec<Vec<i32>>) -> Vec<i32> {
        let n = length as usize;
        let mut res = vec![0; n];
        let mut batched = vec![0; n + 1];
        for update in updates {
            let start = update[0] as usize;
            let end = update[1] as usize + 1;
            let inc = update[2];
            batched[start] += inc;
            batched[end] -= inc;
        }
        let mut sum = 0;
        for i in 0..n {
            sum += batched[i];
            res[i] = sum;
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #370](https://leetcode.cn/problems/range-addition/description/) · [LeetCode #370](https://leetcode.com/problems/range-addition/description/)。
