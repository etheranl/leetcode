# [1447. 最简分数 (Simplified Fractions)](https://leetcode.cn/problems/simplified-fractions/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数学`、`字符串`、`最大公约数`、`数论`、`欧几里得算法`
>
> [力扣中文题面](https://leetcode.cn/problems/simplified-fractions/description/) · [LeetCode 英文题面](https://leetcode.com/problems/simplified-fractions/description/) | 源码：[JavaScript](./1447%20Simplified%20Fractions.js) · [Go](./1447%20Simplified%20Fractions.go) · [Rust](./1447%20Simplified%20Fractions.rs)

## 题目描述

<p>给你一个整数&nbsp;<code>n</code>&nbsp;，请你返回所有 0 到 1 之间（不包括 0 和 1）满足分母小于等于&nbsp;&nbsp;<code>n</code>&nbsp;的 <strong>最简&nbsp;</strong>分数&nbsp;。分数可以以 <strong>任意&nbsp;</strong>顺序返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>n = 2
<strong>输出：</strong>[&quot;1/2&quot;]
<strong>解释：</strong>&quot;1/2&quot; 是唯一一个分母小于等于 2 的最简分数。</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>n = 3
<strong>输出：</strong>[&quot;1/2&quot;,&quot;1/3&quot;,&quot;2/3&quot;]
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>n = 4
<strong>输出：</strong>[&quot;1/2&quot;,&quot;1/3&quot;,&quot;1/4&quot;,&quot;2/3&quot;,&quot;3/4&quot;]
<strong>解释：</strong>&quot;2/4&quot; 不是最简分数，因为它可以化简为 &quot;1/2&quot; 。</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>n = 1
<strong>输出：</strong>[]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：枚举分子分母

> **思考**
>
> $n\le 100$，枚举 $1\le i<j\le n$，用 $\gcd(i,j)=1$ 筛出最简真分数即可。

我们可以枚举分子 $i$ 和分母 $j$，其中 $1 \leq i < j \leq n$，并判断 $i$ 和 $j$ 的最大公约数是否为 $1$，如果是则 $i/j$ 是一个最简分数。

时间复杂度 $O(n^2 \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 是给定的参数。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> $n\le 100$. Enumerate $1\le i<j\le n$ and keep the pair when $\gcd(i,j)=1$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入分母上限 n"]) --> A["初始化最简分数列表 ans"]
    A --> B["双重循环枚举分子 i ∈ [1, n-1] 与分母 j ∈ [i+1, n]"]
    B --> C["用欧几里得算法计算 gcd(i, j)"]
    C --> D{"gcd(i, j) 等于 1?"}
    D -->|"是"| E["将字符串 'i/j' 加入 ans"]
    D -->|"否"| F["跳过非最简分数"]
    E --> G{"所有 (i, j) 枚举完成?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回最简分数列表 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1447 Simplified Fractions.js](./1447%20Simplified%20Fractions.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/simplified-fractions/description/
 */

/**
 * @param {number} n
 * @return {string[]}
 */
function simplifiedFractions(n) {
    const ans = [];
    for(let i = 1; i < n; ++i){
        for(let j = i + 1; j < n + 1; ++j){
            if (gcd(i, j) === 1) {
                ans.push(`${i}/${j}`);
            }
        }
    }
    return ans;
}
function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}
```

### Go

> 源码：[1447 Simplified Fractions.go](./1447%20Simplified%20Fractions.go)

```go
// @desc see:https://leetcode.com/problems/simplified-fractions/description/

func simplifiedFractions(n int) (ans []string) {
	for i := 1; i < n; i++ {
		for j := i + 1; j < n+1; j++ {
			if gcd(i, j) == 1 {
				ans = append(ans, strconv.Itoa(i)+"/"+strconv.Itoa(j))
			}
		}
	}
	return ans
}

func gcd(a, b int) int {
	if b == 0 {
		return a
	}
	return gcd(b, a%b)
}
```

### Rust

> 源码：[1447 Simplified Fractions.rs](./1447%20Simplified%20Fractions.rs)

```rust
// @desc see:https://leetcode.com/problems/simplified-fractions/description/

impl Solution {
    fn gcd(a: i32, b: i32) -> i32 {
        match b {
            0 => a,
            _ => Solution::gcd(b, a % b),
        }
    }

    pub fn simplified_fractions(n: i32) -> Vec<String> {
        let mut res = vec![];
        for i in 1..n {
            for j in i + 1..=n {
                if Solution::gcd(i, j) == 1 {
                    res.push(format!("{}/{}", i, j));
                }
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #1447](https://leetcode.cn/problems/simplified-fractions/description/) · [LeetCode #1447](https://leetcode.com/problems/simplified-fractions/description/)。
