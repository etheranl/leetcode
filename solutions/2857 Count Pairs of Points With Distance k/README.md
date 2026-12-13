# [2857. 统计距离为 k 的点对 (Count Pairs of Points With Distance k)](https://leetcode.cn/problems/count-pairs-of-points-with-distance-k/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`
>
> [力扣中文题面](https://leetcode.cn/problems/count-pairs-of-points-with-distance-k/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/) | 源码：[JavaScript](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.js) · [Go](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.go) · [Rust](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.rs)

## 题目描述

<p>给你一个 <strong>二维</strong>&nbsp;整数数组&nbsp;<code>coordinates</code>&nbsp;和一个整数&nbsp;<code>k</code>&nbsp;，其中&nbsp;<code>coordinates[i] = [x<sub>i</sub>, y<sub>i</sub>]</code>&nbsp;是第 <code>i</code>&nbsp;个点在二维平面里的坐标。</p>

<p>我们定义两个点&nbsp;<code>(x<sub>1</sub>, y<sub>1</sub>)</code>&nbsp;和&nbsp;<code>(x<sub>2</sub>, y<sub>2</sub>)</code>&nbsp;的 <strong>距离</strong>&nbsp;为&nbsp;<code>(x1 XOR x2) + (y1 XOR y2)</code> ，<code>XOR</code>&nbsp;指的是按位异或运算。</p>

<p>请你返回满足<em>&nbsp;</em><code>i &lt; j</code><em>&nbsp;</em>且点<em>&nbsp;</em><code>i</code><em> </em>和点<em>&nbsp;</em><code>j</code>之间距离为<em>&nbsp;</em><code>k</code>&nbsp;的点对数目。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>coordinates = [[1,2],[4,2],[1,3],[5,2]], k = 5
<b>输出：</b>2
<b>解释：</b>以下点对距离为 k ：
- (0, 1)：(1 XOR 4) + (2 XOR 2) = 5 。
- (2, 3)：(1 XOR 5) + (3 XOR 2) = 5 。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>coordinates = [[1,3],[1,3],[1,3],[1,3],[1,3]], k = 0
<b>输出：</b>10
<b>解释：</b>任何两个点之间的距离都为 0 ，所以总共有 10 组点对。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= coordinates.length &lt;= 50000</code></li>
	<li><code>0 &lt;= x<sub>i</sub>, y<sub>i</sub> &lt;= 10<sup>6</sup></code></li>
	<li><code>0 &lt;= k &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 距离定义为横坐标异或与纵坐标异或之和等于 $k$。 $k\le 100$，可枚举 $x$ 方向的异或值 $a$，则 $y$ 方向为 $k-a$，目标点由当前点异或还原。哈希表保存已扫过的点，按出现顺序配对以免重复。

我们可以用一个哈希表 $\textit{cnt}$ 统计数组 $\textit{coordinates}$ 中每个点出现的次数。

接下来，我们枚举数组 $\textit{coordinates}$ 中的每个点 $(x_2, y_2)$，由于 $k$ 的取值范围为 $[0, 100]$，而 $x_1 \oplus x_2$ 或 $y_1 \oplus y_2$ 的结果一定大于等于 $0$，因此我们可以在 $[0,..k]$ 范围内枚举 $x_1 \oplus x_2$ 的结果 $a$，那么 $y_1 \oplus y_2$ 的结果就是 $b = k - a$。这样一来，我们就可以计算出 $x_1$ 和 $y_1$ 的值，将 $(x_1, y_1)$ 出现的次数累加到答案中。

时间复杂度 $O(nk)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{coordinates}$ 的长度。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> Distance is $(x_1\oplus x_2)+(y_1\oplus y_2)=k$. With $k\le 100$, enumerate the $x$-xor $a$ and set the $y$-xor to $k-a$; the partner is recovered by xor. A hash map of earlier points counts pairs without double-counting.

We can use a hash table $\textit{cnt}$ to count the occurrence of each point in the array $\textit{coordinates}$.

Next, we enumerate each point $(x_2, y_2)$ in the array $\textit{coordinates}$. Since the range of $k$ is $[0, 100]$, and the result of $x_1 \oplus x_2$ or $y_1 \oplus y_2$ is always greater than or equal to $0$, we can enumerate the result $a$ of $x_1 \oplus x_2$ in the range $[0,..k]$. Then, the result of $y_1 \oplus y_2$ is $b = k - a$. In this way, we can calculate the values of $x_1$ and $y_1$, and add the occurrence of $(x_1, y_1)$ to the answer.

The time complexity is $O(nk)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{coordinates}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入点集 coordinates 与 k"]) --> A["初始化点频次表 cnt 与答案 ans = 0"]
    A --> B["遍历当前点 (x2, y2)"]
    B --> C["枚举 a = 0..k，令 b = k - a"]
    C --> D["还原配对点 (a XOR x2, b XOR y2) 并累加 cnt"]
    D --> E["将当前点 (x2, y2) 频次存入 cnt"]
    E --> B
    B -->|"遍历结束"| Z(["返回 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2857 Count Pairs of Points With Distance k.js](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/
 */

/**
 * @param {number[][]} coordinates
 * @param {number} k
 * @return {number}
 */
function countPairs(coordinates, k) {
    const cnt = new Map();
    const f = (x, y)=>`${x},${y}`;
    let ans = 0;
    for (const [x2, y2] of coordinates){
        for(let a = 0; a <= k; ++a){
            const b = k - a;
            const [x1, y1] = [
                a ^ x2,
                b ^ y2
            ];
            ans += cnt.get(f(x1, y1)) ?? 0;
        }
        cnt.set(f(x2, y2), (cnt.get(f(x2, y2)) ?? 0) + 1);
    }
    return ans;
}
```

### Go

> 源码：[2857 Count Pairs of Points With Distance k.go](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.go)

```go
// @desc see:https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/

func countPairs(coordinates [][]int, k int) (ans int) {
	cnt := map[[2]int]int{}
	for _, c := range coordinates {
		x2, y2 := c[0], c[1]
		for a := 0; a <= k; a++ {
			b := k - a
			x1, y1 := a^x2, b^y2
			ans += cnt[[2]int{x1, y1}]
		}
		cnt[[2]int{x2, y2}]++
	}
	return
}
```

### Rust

> 源码：[2857 Count Pairs of Points With Distance k.rs](./2857%20Count%20Pairs%20of%20Points%20With%20Distance%20k.rs)

```rust
// @desc see:https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/

impl Solution {
    // Credit: https://leetcode.com/problems/count-pairs-of-points-with-distance-k/solutions/4184117/just-a-runnable-solution-by-ssrlive-728s/
    pub fn count_pairs(coordinates: Vec<Vec<i32>>, k: i32) -> i32 {
        let mut hm = std::collections::HashMap::new();
        let mut result = 0;

        for c in &coordinates {
            for kx in 0..=k {
                result += *hm.get(&(c[0] ^ kx, c[1] ^ (k - kx))).unwrap_or(&0);
            }
            *hm.entry((c[0], c[1])).or_insert(0) += 1;
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [tan-wei/leetcode-rust](https://github.com/tan-wei/leetcode-rust)。
- 题目来源：[力扣中文 #2857](https://leetcode.cn/problems/count-pairs-of-points-with-distance-k/description/) · [LeetCode #2857](https://leetcode.com/problems/count-pairs-of-points-with-distance-k/description/)。
