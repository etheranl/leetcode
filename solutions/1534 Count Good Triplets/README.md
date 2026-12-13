# [1534. 统计好三元组 (Count Good Triplets)](https://leetcode.cn/problems/count-good-triplets/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`数组`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/count-good-triplets/description/) · [LeetCode 英文题面](https://leetcode.com/problems/count-good-triplets/description/) | 源码：[JavaScript](./1534%20Count%20Good%20Triplets.js) · [Go](./1534%20Count%20Good%20Triplets.go) · [Rust](./1534%20Count%20Good%20Triplets.rs)

## 题目描述

<p>给你一个整数数组 <code>arr</code> ，以及 <code>a</code>、<code>b</code> 、<code>c</code> 三个整数。请你统计其中好三元组的数量。</p>

<p>如果三元组 <code>(arr[i], arr[j], arr[k])</code> 满足下列全部条件，则认为它是一个 <strong>好三元组</strong> 。</p>

<ul>
	<li><code>0 &lt;= i &lt; j &lt; k &lt;&nbsp;arr.length</code></li>
	<li><code>|arr[i] - arr[j]| &lt;= a</code></li>
	<li><code>|arr[j] - arr[k]| &lt;= b</code></li>
	<li><code>|arr[i] - arr[k]| &lt;= c</code></li>
</ul>

<p>其中 <code>|x|</code> 表示 <code>x</code> 的绝对值。</p>

<p>返回 <strong>好三元组的数量</strong> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>arr = [3,0,1,1,9,7], a = 7, b = 2, c = 3
<strong>输出：</strong>4
<strong>解释：</strong>一共有 4 个好三元组：[(3,0,1), (3,0,1), (3,1,1), (0,1,1)] 。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>arr = [1,1,2,2,3], a = 0, b = 0, c = 1
<strong>输出：</strong>0
<strong>解释：</strong>不存在满足所有条件的三元组。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= arr.length &lt;= 100</code></li>
	<li><code>0 &lt;= arr[i] &lt;= 1000</code></li>
	<li><code>0 &lt;= a, b, c &lt;= 1000</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举

> **思考**
>
> 统计满足三组绝对值约束的下标三元组。 $n\le 100$，三重循环约 $10^6$ 次比较，足以通过。
>
> 按 $i<j<k$ 枚举即可直接套用三个不等式，不必预处理。约束彼此独立，没有值得再换数据结构的单调性。

我们可以枚举所有的 $i$, $j$ 和 $k$，其中 $i \lt j \lt k$，判断是否同时满足 $|\textit{arr}[i] - \textit{arr}[j]| \le a$， $|\textit{arr}[j] - \textit{arr}[k]| \le b$ 和 $|\textit{arr}[i] - \textit{arr}[k]| \le c$，如果满足则将答案加一。

枚举结束后，即可得到答案。

时间复杂度 $O(n^3)$，空间复杂度 $O(1)$。其中 $n$ 为数组 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1: Enumeration

> **Thinking**
>
> Count index triples that satisfy three absolute-value bounds. $n\le 100$, so a triple loop is about $10^6$ comparisons and fits the limit.
>
> Enumerate $i<j<k$ and apply the three inequalities directly. The constraints are independent; there is no monotone structure that would justify a heavier data structure.

We can enumerate all $i$, $j$, and $k$ where $i \lt j \lt k$, and check if they simultaneously satisfy $|\textit{arr}[i] - \textit{arr}[j]| \le a$, $|\textit{arr}[j] - \textit{arr}[k]| \le b$, and $|\textit{arr}[i] - \textit{arr}[k]| \le c$. If they do, we increment the answer by one.

After enumerating all possible triplets, we get the answer.

The time complexity is $O(n^3)$, and the space complexity is $O(1)$, where $n$ is the length of the array $\textit{arr}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 arr 与阈值 a, b, c"]) --> A["三重循环枚举满足 i 小于 j 小于 k 的下标"]
    A --> B{"同时满足三个绝对值差 ≤ a, b, c?"}
    B -->|"是"| C["好三元组计数 ans++"]
    B -->|"否"| D["继续枚举下一组"]
    C --> D
    D --> Z(["枚举结束返回总数 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1534 Count Good Triplets.js](./1534%20Count%20Good%20Triplets.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/count-good-triplets/description/
 */

/**
 * @param {number[]} arr
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {number}
 */
function countGoodTriplets(arr, a, b, c) {
    let n = arr.length;
    let ans = 0;
    for(let i = 0; i < n; ++i){
        for(let j = i + 1; j < n; ++j){
            for(let k = j + 1; k < n; ++k){
                if (Math.abs(arr[i] - arr[j]) <= a && Math.abs(arr[j] - arr[k]) <= b && Math.abs(arr[i] - arr[k]) <= c) {
                    ++ans;
                }
            }
        }
    }
    return ans;
}
```

### Go

> 源码：[1534 Count Good Triplets.go](./1534%20Count%20Good%20Triplets.go)

```go
// @desc see:https://leetcode.com/problems/count-good-triplets/description/

func countGoodTriplets(arr []int, a int, b int, c int) (ans int) {
	n := len(arr)
	for i := 0; i < n; i++ {
		for j := i + 1; j < n; j++ {
			for k := j + 1; k < n; k++ {
				if abs(arr[i]-arr[j]) <= a && abs(arr[j]-arr[k]) <= b && abs(arr[i]-arr[k]) <= c {
					ans++
				}
			}
		}
	}
	return
}

func abs(x int) int {
	if x < 0 {
		return -x
	}
	return x
}
```

### Rust

> 源码：[1534 Count Good Triplets.rs](./1534%20Count%20Good%20Triplets.rs)

```rust
// @desc see:https://leetcode.com/problems/count-good-triplets/description/

impl Solution {
    pub fn count_good_triplets(arr: Vec<i32>, a: i32, b: i32, c: i32) -> i32 {
        let n = arr.len();
        let mut ans = 0;

        for i in 0..n {
            for j in i + 1..n {
                for k in j + 1..n {
                    if (arr[i] - arr[j]).abs() <= a
                        && (arr[j] - arr[k]).abs() <= b
                        && (arr[i] - arr[k]).abs() <= c
                    {
                        ans += 1;
                    }
                }
            }
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1534](https://leetcode.cn/problems/count-good-triplets/description/) · [LeetCode #1534](https://leetcode.com/problems/count-good-triplets/description/)。
