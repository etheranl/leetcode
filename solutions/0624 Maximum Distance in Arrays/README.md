# [624. 数组列表中的最大距离 (Maximum Distance in Arrays)](https://leetcode.cn/problems/maximum-distance-in-arrays/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-distance-in-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-distance-in-arrays/description/) | 源码：[JavaScript](./624%20Maximum%20Distance%20in%20Arrays.js) · [Go](./624%20Maximum%20Distance%20in%20Arrays.go) · [Rust](./624%20Maximum%20Distance%20in%20Arrays.rs)

## 题目描述

<p>给定&nbsp;<code>m</code>&nbsp;个数组，每个数组都已经按照升序排好序了。</p>

<p>现在你需要从两个不同的数组中选择两个整数（每个数组选一个）并且计算它们的距离。两个整数&nbsp;<code>a</code>&nbsp;和&nbsp;<code>b</code>&nbsp;之间的距离定义为它们差的绝对值&nbsp;<code>|a-b|</code>&nbsp;。</p>

<p>返回最大距离。</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>[[1,2,3],[4,5],[1,2,3]]
<strong>输出：</strong>4
<strong>解释：</strong>
一种得到答案 4 的方法是从第一个数组或者第三个数组中选择 1，同时从第二个数组中选择 5 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>arrays = [[1],[1]]
<b>输出：</b>0
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == arrays.length</code></li>
	<li><code>2 &lt;= m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= arrays[i].length &lt;= 500</code></li>
	<li><code>-10<sup>4</sup> &lt;= arrays[i][j] &lt;= 10<sup>4</sup></code></li>
	<li><code>arrays[i]</code>&nbsp;以&nbsp;<strong>升序</strong>&nbsp;排序。</li>
	<li>所有数组中最多有&nbsp;<code>10<sup>5</sup></code> 个整数。</li>
</ul>

<p>&nbsp;</p>

## 解题思路（中文）

### 方法一：维护最大值和最小值

> **思考**
>
> 距离取自不同数组的两端值。若枚举数组对再取 $\max-\min$，数组个数可达 $10^4$ 时为平方级。
>
> 最大距离只可能是「当前数组一端」与「此前全局另一端」。从第二个数组起，先与已维护的 $mi,mx$ 求距离，再把本数组两端并入全局，保证两端不来自同一数组。

我们注意到，最大距离一定是两个数组中的一个最大值和另一个最小值之间的距离。因此，我们可以维护两个变量 $mi$ 和 $mx$，分别表示已经遍历过的数组中的最小值和最大值。初始时 $mi$ 和 $mx$ 分别为第一个数组的第一个元素和最后一个元素。

接下来，我们从第二个数组开始遍历，对于每个数组，我们首先计算当前数组的第一个元素和 $mx$ 之间的距离，以及当前数组的最后一个元素和 $mi$ 之间的距离，然后更新最大距离。同时，我们更新 $mi = \min(mi, \textit{arr}[0])$ 和 $mx = \max(mx, \textit{arr}[\textit{size} - 1])$。

遍历结束后，即可得到最大距离。

时间复杂度 $O(m)$，空间复杂度 $O(1)$。其中 $m$ 为数组的个数。

## Solution Explanation (English)

### Solution 1: Maintain Maximum and Minimum Values

> **Thinking**
>
> The distance uses endpoints from two different arrays. Pairing every two arrays is quadratic when there are $10^4$ arrays.
>
> The optimum is always a current endpoint versus a previous global min or max. Compare first, then merge the current array's ends into $mi$ and $mx$ so both ends never come from the same array.

We notice that the maximum distance must be the distance between the maximum value in one array and the minimum value in another array. Therefore, we can maintain two variables $mi$ and $mx$, representing the minimum and maximum values of the arrays we have traversed. Initially, $mi$ and $mx$ are the first and last elements of the first array, respectively.

Next, we traverse from the second array. For each array, we first calculate the distance between the first element of the current array and $mx$, and the distance between the last element of the current array and $mi$. Then, we update the maximum distance. At the same time, we update $mi = \min(mi, \textit{arr}[0])$ and $mx = \max(mx, \textit{arr}[\textit{size} - 1])$.

After traversing all arrays, we get the maximum distance.

The time complexity is $O(m)$, and the space complexity is $O(1)$, where $m$ is the number of arrays.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入有序数组列表 arrays"]) --> A["用首数组首尾初始化 mi, mx, 设 ans = 0"]
    A --> B["从第 2 个数组起遍历 arr"]
    B --> C["算跨数组距离 |arr[0]-mx| 与 |arr[-1]-mi| 更新 ans"]
    C --> D["更新全局 mi = min(mi, arr[0]) 与 mx = max(mx, arr[-1])"]
    D --> B
    B --> Z(["返回最大距离 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[624 Maximum Distance in Arrays.js](./624%20Maximum%20Distance%20in%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-distance-in-arrays/description/
 */

/**
 * @param {number[][]} arrays
 * @return {number}
 */
var maxDistance = function (arrays) {
    let ans = 0;
    let [mi, mx] = [arrays[0][0], arrays[0].at(-1)];
    for (let i = 1; i < arrays.length; ++i) {
        const arr = arrays[i];
        const a = Math.abs(arr[0] - mx);
        const b = Math.abs(arr.at(-1) - mi);
        ans = Math.max(ans, a, b);
        mi = Math.min(mi, arr[0]);
        mx = Math.max(mx, arr.at(-1));
    }
    return ans;
};
```

### Go

> 源码：[624 Maximum Distance in Arrays.go](./624%20Maximum%20Distance%20in%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/maximum-distance-in-arrays/description/

func maxDistance(arrays [][]int) (ans int) {
	mi, mx := arrays[0][0], arrays[0][len(arrays[0])-1]
	for _, arr := range arrays[1:] {
		a, b := abs(arr[0]-mx), abs(arr[len(arr)-1]-mi)
		ans = max(ans, max(a, b))
		mi = min(mi, arr[0])
		mx = max(mx, arr[len(arr)-1])
	}
	return ans
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[624 Maximum Distance in Arrays.rs](./624%20Maximum%20Distance%20in%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-distance-in-arrays/description/

impl Solution {
    pub fn max_distance(arrays: Vec<Vec<i32>>) -> i32 {
        let mut ans = 0;
        let mut mi = arrays[0][0];
        let mut mx = arrays[0][arrays[0].len() - 1];

        for i in 1..arrays.len() {
            let arr = &arrays[i];
            let a = (arr[0] - mx).abs();
            let b = (arr[arr.len() - 1] - mi).abs();
            ans = ans.max(a).max(b);

            mi = mi.min(arr[0]);
            mx = mx.max(arr[arr.len() - 1]);
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #624](https://leetcode.cn/problems/maximum-distance-in-arrays/description/) · [LeetCode #624](https://leetcode.com/problems/maximum-distance-in-arrays/description/)。
