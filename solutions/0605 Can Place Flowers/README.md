# [605. 种花问题 (Can Place Flowers)](https://leetcode.cn/problems/can-place-flowers/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/can-place-flowers/description/) · [LeetCode 英文题面](https://leetcode.com/problems/can-place-flowers/description/) | 源码：[JavaScript](./605%20Can%20Place%20Flowers.js) · [Go](./605%20Can%20Place%20Flowers.go) · [Rust](./605%20Can%20Place%20Flowers.rs)

## 题目描述

<p>假设有一个很长的花坛，一部分地块种植了花，另一部分却没有。可是，花不能种植在相邻的地块上，它们会争夺水源，两者都会死去。</p>

<p>给你一个整数数组&nbsp;<code>flowerbed</code> 表示花坛，由若干 <code>0</code> 和 <code>1</code> 组成，其中 <code>0</code> 表示没种植花，<code>1</code> 表示种植了花。另有一个数&nbsp;<code>n</code><strong> </strong>，能否在不打破种植规则的情况下种入&nbsp;<code>n</code><strong>&nbsp;</strong>朵花？能则返回 <code>true</code> ，不能则返回 <code>false</code>&nbsp;。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>flowerbed = [1,0,0,0,1], n = 1
<strong>输出：</strong>true
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>flowerbed = [1,0,0,0,1], n = 2
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= flowerbed.length &lt;= 2 * 10<sup>4</sup></code></li>
	<li><code>flowerbed[i]</code> 为 <code>0</code> 或 <code>1</code></li>
	<li><code>flowerbed</code> 中不存在相邻的两朵花</li>
	<li><code>0 &lt;= n &lt;= flowerbed.length</code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心

> **思考**
>
> 花不能与已有花相邻，且需判断能否放下 $n$ 朵。枚举所有放置子集时，花坛长度可达 $2\times 10^4$，不可行。
>
> 能放则尽早放不会妨碍后面更多位置。两端补 $0$ 后，连续三位和为 $0$ 即可种下；种完看剩余 $n$ 是否非正。

我们直接遍历数组 $\textit{flowerbed}$，对于每个位置 $i$，如果 $\textit{flowerbed}[i]=0$，并且其左右相邻位置都为 $0$，则我们可以在该位置种花，否则不能。最后我们统计可以种下的花的数量，如果其不小于 $n$，则返回 $\textit{true}$，否则返回 $\textit{false}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 是数组 $\textit{flowerbed}$ 的长度。我们只需要遍历数组一次。

## Solution Explanation (English)

### Solution 1: Greedy

> **Thinking**
>
> Flowers cannot share an edge, and we only need to know whether $n$ can be placed. Subset enumeration is impossible for length $2\times 10^4$.
>
> Placing a flower as soon as a gap of three zeros appears never blocks a later extra plot. Pad both ends with $0$, plant greedily, and check that the remaining $n$ is not positive.

We directly traverse the array $\textit{flowerbed}$. For each position $i$, if $\textit{flowerbed}[i]=0$ and its adjacent positions on the left and right are also $0$, then we can plant a flower at this position. Otherwise, we cannot. Finally, we count the number of flowers that can be planted. If it is not less than $n$, we return $\textit{true}$, otherwise we return $\textit{false}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{flowerbed}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入花坛数组 flowerbed 与待种数 n"]) --> A["遍历花坛位置 i = 0..m-1"]
    A --> B["取左右相邻位 l, r (边界外视作 0)"]
    B --> C{"l + flowerbed[i] + r 等于 0?"}
    C -->|"是"| D["置 flowerbed[i] = 1 且 n 减 1"]
    C -->|"否"| A
    D --> A
    A --> Z(["遍历结束返回 n ≤ 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[605 Can Place Flowers.js](./605%20Can%20Place%20Flowers.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/can-place-flowers/description/
 */

/**
 * @param {number[]} flowerbed
 * @param {number} n
 * @return {boolean}
 */
function canPlaceFlowers(flowerbed, n) {
    const m = flowerbed.length;
    for(let i = 0; i < m; ++i){
        const l = i === 0 ? 0 : flowerbed[i - 1];
        const r = i === m - 1 ? 0 : flowerbed[i + 1];
        if (l + flowerbed[i] + r === 0) {
            flowerbed[i] = 1;
            --n;
        }
    }
    return n <= 0;
}
```

### Go

> 源码：[605 Can Place Flowers.go](./605%20Can%20Place%20Flowers.go)

```go
// @desc see:https://leetcode.com/problems/can-place-flowers/description/

func canPlaceFlowers(flowerbed []int, n int) bool {
	m := len(flowerbed)
	for i, v := range flowerbed {
		l, r := 0, 0
		if i > 0 {
			l = flowerbed[i-1]
		}
		if i < m-1 {
			r = flowerbed[i+1]
		}
		if l+v+r == 0 {
			flowerbed[i] = 1
			n--
		}
	}
	return n <= 0
}
```

### Rust

> 源码：[605 Can Place Flowers.rs](./605%20Can%20Place%20Flowers.rs)

```rust
// @desc see:https://leetcode.com/problems/can-place-flowers/description/

impl Solution {
    pub fn can_place_flowers(flowerbed: Vec<i32>, n: i32) -> bool {
        let (mut flowers, mut cnt) = (vec![0], 0);
        flowers.append(&mut flowerbed.clone());
        flowers.push(0);

        for i in 1..flowers.len() - 1 {
            let (l, r) = (flowers[i - 1], flowers[i + 1]);
            if l + flowers[i] + r == 0 {
                flowers[i] = 1;
                cnt += 1;
            }
        }
        cnt >= n
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #605](https://leetcode.cn/problems/can-place-flowers/description/) · [LeetCode #605](https://leetcode.com/problems/can-place-flowers/description/)。
