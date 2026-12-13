# [2028. 找出缺失的观测数据 (Find Missing Observations)](https://leetcode.cn/problems/find-missing-observations/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`模拟`
>
> [力扣中文题面](https://leetcode.cn/problems/find-missing-observations/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-missing-observations/description/) | 源码：[JavaScript](./2028%20Find%20Missing%20Observations.js) · [Go](./2028%20Find%20Missing%20Observations.go) · [Rust](./2028%20Find%20Missing%20Observations.rs)

## 题目描述

<p>现有一份 <code>n + m</code>&nbsp;次投掷单个<strong> 六面</strong> 骰子的观测数据，骰子的每个面从 <code>1</code> 到 <code>6</code> 编号。观测数据中缺失了 <code>n</code> 份，你手上只拿到剩余&nbsp;<code>m</code> 次投掷的数据。幸好你有之前计算过的这 <code>n + m</code> 次投掷数据的 <strong>平均值</strong> 。</p>

<p>给你一个长度为 <code>m</code> 的整数数组 <code>rolls</code> ，其中&nbsp;<code>rolls[i]</code> 是第 <code>i</code> 次观测的值。同时给你两个整数 <code>mean</code> 和 <code>n</code> 。</p>

<p>返回一个长度为<em> </em><code>n</code><em> </em>的数组，包含所有缺失的观测数据，且满足这<em> </em><code>n + m</code><em> </em>次投掷的 <strong>平均值</strong> 是<em> </em><code>mean</code> 。如果存在多组符合要求的答案，只需要返回其中任意一组即可。如果不存在答案，返回一个空数组。</p>

<p><code>k</code>&nbsp;个数字的 <strong>平均值</strong> 为这些数字求和后再除以&nbsp;<code>k</code> 。</p>

<p>注意 <code>mean</code> 是一个整数，所以 <code>n + m</code> 次投掷的总和需要被&nbsp;<code>n + m</code>&nbsp;整除。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>rolls = [3,2,4,3], mean = 4, n = 2
<strong>输出：</strong>[6,6]
<strong>解释：</strong>所有 n + m 次投掷的平均值是 (3 + 2 + 4 + 3 + 6 + 6) / 6 = 4 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>rolls = [1,5,6], mean = 3, n = 4
<strong>输出：</strong>[2,3,2,2]
<strong>解释：</strong>所有 n + m 次投掷的平均值是 (1 + 5 + 6 + 2 + 3 + 2 + 2) / 7 = 3 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>rolls = [1,2,3,4], mean = 6, n = 4
<strong>输出：</strong>[]
<strong>解释：</strong>无论丢失的 4 次数据是什么，平均值都不可能是 6 。
</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>rolls = [1], mean = 3, n = 1
<strong>输出：</strong>[5]
<strong>解释：</strong>所有 n + m 次投掷的平均值是 (1 + 5) / 2 = 3 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == rolls.length</code></li>
	<li><code>1 &lt;= n, m &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= rolls[i], mean &lt;= 6</code></li>
</ul>

## 解题思路（中文）

### 方法一：构造

> **思考**
>
> 缺失 $n$ 个骰子，每个在 $[1,6]$，且全体平均为 $\textit{mean}$。总和被唯一确定，故只需判断缺失和 $s$ 是否落在 $[n,6n]$。 $n,m \le 10^5$，构造而非搜索。
>
> 可行时把 $s$ 尽量均分：先人人 $s//n$，再给前 $s \bmod n$ 个各加一，均不超过 $6$。

根据题目描述，所有数字之和为 $(n + m) \times \textit{mean}$，已知的数字之和为 $\sum_{i=0}^{m-1} \textit{rolls}[i]$，那么缺失的数字之和为 $s = (n + m) \times \textit{mean} - \sum_{i=0}^{m-1} \textit{rolls}[i]$。

如果 $s \gt n \times 6$ 或者 $s \lt n$，说明不存在满足条件的答案，返回空数组。

否则，我们可以将 $s$ 平均分配到 $n$ 个数字上，即每个数字的值为 $s / n$，其中 $s \bmod n$ 个数字的值再加上 $1$。

时间复杂度 $O(n + m)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为缺失的数字个数和已知的数字个数。

## Solution Explanation (English)

### Solution 1: Construction

> **Thinking**
>
> We miss $n$ dice in $[1,6]$ with overall mean $\textit{mean}$. The missing sum $s$ is fixed, so we only test $s \in [n,6n]$. Construction beats search for $n,m \le 10^5$.
>
> If feasible, spread $s$ evenly: every entry $s//n$, then add one to the first $s \bmod n$ positions, all still $\le 6$.

According to the problem description, the sum of all numbers is $(n + m) \times \textit{mean}$, and the sum of known numbers is $\sum_{i=0}^{m-1} \textit{rolls}[i]$. Therefore, the sum of the missing numbers is $s = (n + m) \times \textit{mean} - \sum_{i=0}^{m-1} \textit{rolls}[i]$.

If $s \gt n \times 6$ or $s \lt n$, it means there is no answer that satisfies the conditions, so we return an empty array.

Otherwise, we can evenly distribute $s$ to $n$ numbers, that is, the value of each number is $s / n$, and the value of $s \bmod n$ numbers is increased by $1$.

The time complexity is $O(n + m)$, and the space complexity is $O(1)$, where $n$ and $m$ are the number of missing numbers and known numbers, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 rolls, mean 与缺失数 n"]) --> A["计算缺失总和 s = (n + m) × mean - sum(rolls)"]
    A --> B{"s 小于 n 或 s 大于 6 × n?"}
    B -->|"是"| C(["无法由 n 个合法骰子组成，返回 []"])
    B -->|"否"| D["构造长度 n 的数组，每项初值为 floor(s / n)"]
    D --> E["将余数 s mod n 均分给前若干项（每项加 1）"]
    E --> Z(["返回缺失观测结果 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2028 Find Missing Observations.js](./2028%20Find%20Missing%20Observations.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-missing-observations/description/
 */

/**
 * @param {number[]} rolls
 * @param {number} mean
 * @param {number} n
 * @return {number[]}
 */
function missingRolls(rolls, mean, n) {
    const m = rolls.length;
    const s = (n + m) * mean - rolls.reduce((a, b)=>a + b, 0);
    if (s > n * 6 || s < n) {
        return [];
    }
    const ans = Array(n).fill(s / n | 0);
    for(let i = 0; i < s % n; ++i){
        ans[i]++;
    }
    return ans;
}
```

### Go

> 源码：[2028 Find Missing Observations.go](./2028%20Find%20Missing%20Observations.go)

```go
// @desc see:https://leetcode.com/problems/find-missing-observations/description/

func missingRolls(rolls []int, mean int, n int) []int {
	m := len(rolls)
	s := (n + m) * mean
	for _, v := range rolls {
		s -= v
	}
	if s > n*6 || s < n {
		return []int{}
	}
	ans := make([]int, n)
	for i, j := 0, 0; i < n; i, j = i+1, j+1 {
		ans[i] = s / n
		if j < s%n {
			ans[i]++
		}
	}
	return ans
}
```

### Rust

> 源码：[2028 Find Missing Observations.rs](./2028%20Find%20Missing%20Observations.rs)

```rust
// @desc see:https://leetcode.com/problems/find-missing-observations/description/

impl Solution {
    pub fn missing_rolls(rolls: Vec<i32>, mean: i32, n: i32) -> Vec<i32> {
        let m = rolls.len() as i32;
        let s = (n + m) * mean - rolls.iter().sum::<i32>();

        if s > n * 6 || s < n {
            return vec![];
        }

        let mut ans = vec![s / n; n as usize];
        for i in 0..(s % n) as usize {
            ans[i] += 1;
        }

        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2028](https://leetcode.cn/problems/find-missing-observations/description/) · [LeetCode #2028](https://leetcode.com/problems/find-missing-observations/description/)。
