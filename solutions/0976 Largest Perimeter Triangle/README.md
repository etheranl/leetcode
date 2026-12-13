# [976. 三角形的最大周长 (Largest Perimeter Triangle)](https://leetcode.cn/problems/largest-perimeter-triangle/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`数学`、`多边形`、`排序`、`快速排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-perimeter-triangle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-perimeter-triangle/description/) | 源码：[JavaScript](./976%20Largest%20Perimeter%20Triangle.js) · [Go](./976%20Largest%20Perimeter%20Triangle.go) · [Rust](./976%20Largest%20Perimeter%20Triangle.rs)

## 题目描述

<p>给定由一些正数（代表长度）组成的数组 <code>nums</code>&nbsp;，返回 <em>由其中三个长度组成的、<strong>面积不为零</strong>的三角形的最大周长</em>&nbsp;。如果不能形成任何面积不为零的三角形，返回&nbsp;<code>0</code>。</p>

<p>&nbsp;</p>

<ol>
</ol>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,1,2]
<strong>输出：</strong>5
<strong>解释：</strong>你可以用三个边长组成一个三角形:1 2 2。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,2,1,10]
<strong>输出：</strong>0
<strong>解释：</strong>
你不能用边长 1,1,2 来组成三角形。
不能用边长 1,1,10 来构成三角形。
不能用边长 1、2 和 10 来构成三角形。
因为我们不能用任何三条边长来构成一个非零面积的三角形，所以我们返回 0。</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>4</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>6</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 三边 $a\le b\le c$ 能围成三角形当且仅当 $a+b>c$，周长尽量大。枚举所有三元组为立方级。排序后从大到小枚举 $c$，取紧邻的两条边；一旦满足不等式即为最大周长，否则该 $c$ 不可能。

我们不妨假设三角形的三条边长分别为 $a \leq b \leq c$，则三角形的面积不为零等价于 $a + b \gt c$。

我们可以枚举最大的边长 $c$，然后从剩下的边长中选取两个最大的边长 $a$ 和 $b$，如果 $a + b \gt c$，则可以构成一个面积不为零的三角形，且该三角形的周长最大；否则继续枚举下一个最大的边长 $c$。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Sides $a\le b\le c$ form a triangle iff $a+b>c$, and we want the largest perimeter. All triples are cubic. After sorting, try $c$ from large to small with the two neighboring sides; the first triple that satisfies the inequality is optimal, otherwise that $c$ cannot work.

Suppose the three sides of the triangle are $a \leq b \leq c$. The triangle has non-zero area if and only if $a + b \gt c$.

We can enumerate the largest side $c$, then select the two largest remaining sides $a$ and $b$. If $a + b \gt c$, a triangle with non-zero area can be formed, and its perimeter will be the largest possible; otherwise, continue to enumerate the next largest side $c$.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入边长数组 nums"]) --> A["将数组 nums 升序排序"]
    A --> B["从大到小枚举最大边下标 i = n-1..2"]
    B --> C{"相邻较小两边之和 a + b 大于 c?"}
    C -->|"是"| D(["直接返回最大周长 a + b + c"])
    C -->|"否"| B
    B --> Z(["全部不满足则返回 0"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[976 Largest Perimeter Triangle.js](./976%20Largest%20Perimeter%20Triangle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-perimeter-triangle/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function largestPerimeter(nums) {
    nums.sort((a, b)=>a - b);
    for(let i = nums.length - 1; i > 1; --i){
        const [a, b, c] = nums.slice(i - 2, i + 1);
        if (a + b > c) {
            return a + b + c;
        }
    }
    return 0;
}
```

### Go

> 源码：[976 Largest Perimeter Triangle.go](./976%20Largest%20Perimeter%20Triangle.go)

```go
// @desc see:https://leetcode.com/problems/largest-perimeter-triangle/description/

func largestPerimeter(nums []int) int {
	sort.Ints(nums)
	for i := len(nums) - 1; i >= 2; i-- {
		if c := nums[i-1] + nums[i-2]; c > nums[i] {
			return c + nums[i]
		}
	}
	return 0
}
```

### Rust

> 源码：[976 Largest Perimeter Triangle.rs](./976%20Largest%20Perimeter%20Triangle.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-perimeter-triangle/description/

impl Solution {
    pub fn largest_perimeter(mut nums: Vec<i32>) -> i32 {
        let n = nums.len();
        nums.sort_unstable_by(|a, b| b.cmp(&a));
        for i in 2..n {
            let (a, b, c) = (nums[i - 2], nums[i - 1], nums[i]);
            if a < b + c {
                return a + b + c;
            }
        }
        0
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #976](https://leetcode.cn/problems/largest-perimeter-triangle/description/) · [LeetCode #976](https://leetcode.com/problems/largest-perimeter-triangle/description/)。
