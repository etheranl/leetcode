# [1331. 数组序号转换 (Rank Transform of an Array)](https://leetcode.cn/problems/rank-transform-of-an-array/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/rank-transform-of-an-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/rank-transform-of-an-array/description/) | 源码：[JavaScript](./1331%20Rank%20Transform%20of%20an%20Array.js) · [Go](./1331%20Rank%20Transform%20of%20an%20Array.go) · [Rust](./1331%20Rank%20Transform%20of%20an%20Array.rs)

## 题目描述

<p>给你一个整数数组&nbsp;<code>arr</code> ，请你将数组中的每个元素替换为它们排序后的序号。</p>

<p>序号代表了一个元素有多大。序号编号的规则如下：</p>

<ul>
	<li>序号从 1 开始编号。</li>
	<li>一个元素越大，那么序号越大。如果两个元素相等，那么它们的序号相同。</li>
	<li>每个数字的序号都应该尽可能地小。</li>
</ul>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [40,10,20,30]
<strong>输出：</strong>[4,1,2,3]
<strong>解释：</strong>40 是最大的元素。 10 是最小的元素。 20 是第二小的数字。 30 是第三小的数字。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [100,100,100]
<strong>输出：</strong>[1,1,1]
<strong>解释：</strong>所有元素有相同的序号。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>arr = [37,12,28,9,100,56,80,5,12]
<strong>输出：</strong>[5,3,4,2,8,6,7,1,3]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>0 &lt;= arr.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-10<sup>9</sup>&nbsp;&lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：离散化

> **思考**
>
> 把每个值换成从 $1$ 起的名次，相等则同名。直接对原数组两两比较是平方级， $n \le 10^5$。名次只取决于去重后的有序位置：排序去重得到 $t$，再对每个 $x$ 二分其在 $t$ 中的秩。

我们先复制一个数组 $t$，然后对其进行排序并去重，得到一个长度为 $m$ 且严格单调递增的数组。

然后我们遍历原数组 $\textit{arr}$，对于其中的每个元素 $x$，我们利用二分查找得到 $x$ 在 $t$ 中的位置，那么该位置加一就是 $x$ 的排名。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Discretization

> **Thinking**
>
> Replace each value by its $1$-based rank, sharing a rank on ties. Pairwise comparison is quadratic for $n \le 10^5$. Rank depends only on the position in the sorted unique list $t$; $\textit{bisect\_right}$ on $t$ yields that rank for every $x$.

First, we copy an array $t$, then sort and deduplicate it to obtain an array of length $m$ that is strictly monotonically increasing.

Next, we traverse the original array $\textit{arr}$. For each element $x$ in the array, we use binary search to find the position of $x$ in $t$. The position plus one is the rank of $x$.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["去重并升序排序得到数组 t"]
    A --> B["建立哈希表 map 记录排名 1..m"]
    B --> C["遍历 arr 中每个元素 x"]
    C --> D["查表或二分得到 x 的排名"]
    D --> E(["返回替换后的排名数组"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1331 Rank Transform of an Array.js](./1331%20Rank%20Transform%20of%20an%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/rank-transform-of-an-array/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
function arrayRankTransform(arr) {
    const sorted = [...new Set(arr)].sort((a, b) => a - b);
    const map = new Map();
    let c = 1;

    for (const x of sorted) {
        map.set(x, c++);
    }

    return arr.map(x => map.get(x));
}
```

### Go

> 源码：[1331 Rank Transform of an Array.go](./1331%20Rank%20Transform%20of%20an%20Array.go)

```go
// @desc see:https://leetcode.com/problems/rank-transform-of-an-array/description/

func arrayRankTransform(arr []int) (ans []int) {
	t := make([]int, len(arr))
	copy(t, arr)
	sort.Ints(t)
	m := 0
	for i, x := range t {
		if i == 0 || x != t[i-1] {
			t[m] = x
			m++
		}
	}
	t = t[:m]
	for _, x := range arr {
		ans = append(ans, sort.SearchInts(t, x)+1)
	}
	return
}
```

### Rust

> 源码：[1331 Rank Transform of an Array.rs](./1331%20Rank%20Transform%20of%20an%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/rank-transform-of-an-array/description/

impl Solution {
    pub fn array_rank_transform(arr: Vec<i32>) -> Vec<i32> {
        let mut q1 = arr.clone();
        q1.sort_unstable();
        q1.dedup();
        arr.iter()
            .map(|q2| q1.binary_search(q2).unwrap() as i32 + 1)
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1331](https://leetcode.cn/problems/rank-transform-of-an-array/description/) · [LeetCode #1331](https://leetcode.com/problems/rank-transform-of-an-array/description/)。
