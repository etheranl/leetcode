# [3044. 出现频率最高的质数 (Most Frequent Prime)](https://leetcode.cn/problems/most-frequent-prime/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`数学`、`计数`、`枚举`、`矩阵`、`数论`、`素性测试`、`筛法`、`素数筛法`
>
> [力扣中文题面](https://leetcode.cn/problems/most-frequent-prime/description/) · [LeetCode 英文题面](https://leetcode.com/problems/most-frequent-prime/description/) | 源码：[JavaScript](./3044%20Most%20Frequent%20Prime.js) · [Go](./3044%20Most%20Frequent%20Prime.go) · [Rust](./3044%20Most%20Frequent%20Prime.rs)

## 题目描述

<p>给你一个大小为 <code>m x n</code> 、下标从 <strong>0</strong> 开始的二维矩阵 <code>mat</code> 。在每个单元格，你可以按以下方式生成数字：</p>

<ul>
	<li>最多有 <code>8</code> 条路径可以选择：东，东南，南，西南，西，西北，北，东北。</li>
	<li>选择其中一条路径，沿着这个方向移动，并且将路径上的数字添加到正在形成的数字后面。</li>
	<li>注意，每一步都会生成数字，例如，如果路径上的数字是 <code>1, 9, 1</code>，那么在这个方向上会生成三个数字：<code>1, 19, 191</code> 。</li>
</ul>

<p>返回在遍历矩阵所创建的所有数字中，出现频率最高的、<strong>大于</strong> <code>10</code>的<span data-keyword="prime-number">质数</span>；如果不存在这样的质数，则返回 <code>-1</code><em> </em>。如果存在多个出现频率最高的质数，那么返回其中最大的那个。</p>

<p><strong>注意：</strong>移动过程中不允许改变方向。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>
<strong><img alt="" src="./images/south" style="width: 641px; height: 291px;" /> </strong>

<pre>
<strong>
输入：</strong>mat = [[1,1],[9,9],[1,1]]
<strong>输出：</strong>19
<strong>解释：</strong> 
从单元格 (0,0) 出发，有 3 个可能的方向，这些方向上可以生成的大于 10 的数字有：
东方向: [11], 东南方向: [19], 南方向: [19,191] 。
从单元格 (0,1) 出发，所有可能方向上生成的大于 10 的数字有：[19,191,19,11] 。
从单元格 (1,0) 出发，所有可能方向上生成的大于 10 的数字有：[99,91,91,91,91] 。
从单元格 (1,1) 出发，所有可能方向上生成的大于 10 的数字有：[91,91,99,91,91] 。
从单元格 (2,0) 出发，所有可能方向上生成的大于 10 的数字有：[11,19,191,19] 。
从单元格 (2,1) 出发，所有可能方向上生成的大于 10 的数字有：[11,19,19,191] 。
在所有生成的数字中，出现频率最高的质数是 19 。</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>mat = [[7]]
<strong>输出：</strong>-1
<strong>解释：</strong>唯一可以生成的数字是 7 。它是一个质数，但不大于 10 ，所以返回 -1 。</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<strong>输入：</strong>mat = [[9,7,8],[4,6,5],[2,8,6]]
<strong>输出：</strong>97
<strong>解释：</strong> 
从单元格 (0,0) 出发，所有可能方向上生成的大于 10 的数字有: [97,978,96,966,94,942] 。
从单元格 (0,1) 出发，所有可能方向上生成的大于 10 的数字有: [78,75,76,768,74,79] 。
从单元格 (0,2) 出发，所有可能方向上生成的大于 10 的数字有: [85,856,86,862,87,879] 。
从单元格 (1,0) 出发，所有可能方向上生成的大于 10 的数字有: [46,465,48,42,49,47] 。
从单元格 (1,1) 出发，所有可能方向上生成的大于 10 的数字有: [65,66,68,62,64,69,67,68] 。
从单元格 (1,2) 出发，所有可能方向上生成的大于 10 的数字有: [56,58,56,564,57,58] 。
从单元格 (2,0) 出发，所有可能方向上生成的大于 10 的数字有: [28,286,24,249,26,268] 。
从单元格 (2,1) 出发，所有可能方向上生成的大于 10 的数字有: [86,82,84,86,867,85] 。
从单元格 (2,2) 出发，所有可能方向上生成的大于 10 的数字有: [68,682,66,669,65,658] 。
在所有生成的数字中，出现频率最高的质数是 97 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>m == mat.length</code></li>
	<li><code>n == mat[i].length</code></li>
	<li><code>1 &lt;= m, n &lt;= 6</code></li>
	<li><code>1 &lt;= mat[i][j] &lt;= 9</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 枚举

> **思考**
>
> 矩阵至多 $6 \times 6$，从每格沿 $8$ 个方向拼出的数个数很少。需要其中大于 $10$ 的质数的众数，并列时取较大者。
>
> 方向与步数均可枚举，对每个拼出的数做试除判定素性并计数。
>
> 最后扫描计数表，按频次、数值选取答案；若没有质数则返回 $-1$。

我们可以使用哈希表来统计每个大于 10 的素数出现的次数。

对于每个单元格，我们可以从它出发，沿着 8 个方向之一生成数字，然后判断生成的数字是否是大于 $10$ 的素数，如果是的话，就将它加入到哈希表中。

最后，我们遍历哈希表，找到出现频率最高的质数，如果有多个出现频率最高的质数，那么返回其中最大的那个。

时间复杂度 $O(mn \max(m, n) {10}^{\frac{\max(m, n)}{2}})$，空间复杂度 $O(mn \max(m, n))$。其中 $m$ 和 $n$ 分别是 $\textit{mat}$ 的行数和列数。

## Solution Explanation (English)

### Solution 1: Hash Table + Enumeration

> **Thinking**
>
> The matrix is at most $6 \times 6$, so the numbers formed from each cell in eight directions are few. We want the mode among primes greater than $10$, breaking ties by value.
>
> Directions and step counts can be enumerated; each formed number is tested for primality by trial division and counted.
>
> A final scan of the counts picks the best frequency and value, or $-1$ if no prime appears.

We can use a hash table to count the frequency of each prime number greater than 10.

For each cell, we can start from it, generate a number along one of the 8 directions, and then determine whether the generated number is a prime number greater than 10. If it is, we add it to the hash table.

Finally, we traverse the hash table to find the prime number with the highest frequency. If there are multiple prime numbers with the highest frequency, we return the largest one.

The time complexity is $O(mn \max(m, n) {10}^{\frac{\max(m, n)}{2}})$, and the space complexity is $O(mn \max(m, n))$, where $m$ and $n$ are the number of rows and columns of $\textit{mat}$, respectively.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字矩阵 mat"]) --> A["枚举起点 (i, j) 与 8 个移动方向"]
    A --> B["沿当前方向步进拼出多位数 x = x * 10 + 格值"]
    B --> C{"x 大于 10 且试除判定为素数?"}
    C -->|"是"| D["哈希表 cnt[x] 加 1"]
    C -->|"否"| E["继续沿该方向延伸"]
    D --> E
    E --> F{"所有起点与方向枚举完毕?"}
    F -->|"否"| A
    F -->|"是"| Z(["扫描 cnt 取最高频次且数值最大者, 无则返回 -1"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3044 Most Frequent Prime.js](./3044%20Most%20Frequent%20Prime.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/most-frequent-prime/description/
 */

/**
 * @param {number[][]} mat
 * @return {number}
 */
function mostFrequentPrime(mat) {
    const m = mat.length;
    const n = mat[0].length;
    const cnt = new Map();
    const isPrime = (x)=>{
        for(let i = 2; i <= x / i; ++i){
            if (x % i === 0) {
                return false;
            }
        }
        return true;
    };
    for(let i = 0; i < m; ++i){
        for(let j = 0; j < n; ++j){
            for(let a = -1; a <= 1; ++a){
                for(let b = -1; b <= 1; ++b){
                    if (a === 0 && b === 0) {
                        continue;
                    }
                    let [x, y, v] = [
                        i + a,
                        j + b,
                        mat[i][j]
                    ];
                    while(x >= 0 && x < m && y >= 0 && y < n){
                        v = v * 10 + mat[x][y];
                        if (isPrime(v)) {
                            cnt.set(v, (cnt.get(v) || 0) + 1);
                        }
                        x += a;
                        y += b;
                    }
                }
            }
        }
    }
    let [ans, mx] = [
        -1,
        0
    ];
    cnt.forEach((x, v)=>{
        if (mx < x || mx === x && ans < v) {
            mx = x;
            ans = v;
        }
    });
    return ans;
}
```

### Go

> 源码：[3044 Most Frequent Prime.go](./3044%20Most%20Frequent%20Prime.go)

```go
// @desc see:https://leetcode.com/problems/most-frequent-prime/description/

func mostFrequentPrime(mat [][]int) int {
	m, n := len(mat), len(mat[0])
	cnt := make(map[int]int)
	for i := 0; i < m; i++ {
		for j := 0; j < n; j++ {
			for a := -1; a <= 1; a++ {
				for b := -1; b <= 1; b++ {
					if a == 0 && b == 0 {
						continue
					}
					x, y, v := i+a, j+b, mat[i][j]
					for x >= 0 && x < m && y >= 0 && y < n {
						v = v*10 + mat[x][y]
						if isPrime(v) {
							cnt[v]++
						}
						x += a
						y += b
					}
				}
			}
		}
	}
	ans, mx := -1, 0
	for v, x := range cnt {
		if mx < x || (mx == x && ans < v) {
			mx = x
			ans = v
		}
	}
	return ans
}

func isPrime(n int) bool {
	for i := 2; i <= n/i; i++ {
		if n%i == 0 {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[3044 Most Frequent Prime.rs](./3044%20Most%20Frequent%20Prime.rs)

```rust
// @desc see:https://leetcode.com/problems/most-frequent-prime/description/

use std::collections::HashMap;

impl Solution {
    pub fn most_frequent_prime(mat: Vec<Vec<i32>>) -> i32 {
        fn is_prime(n: i32) -> bool {
            let mut i = 2;
            while i * i <= n {
                if n % i == 0 {
                    return false;
                }
                i += 1;
            }
            true
        }

        let m = mat.len() as isize;
        let n = mat[0].len() as isize;
        let mut cnt: HashMap<i32, i32> = HashMap::new();
        for i in 0..m {
            for j in 0..n {
                for a in -1..=1 {
                    for b in -1..=1 {
                        if a == 0 && b == 0 {
                            continue;
                        }
                        let mut x = i + a;
                        let mut y = j + b;
                        let mut v = mat[i as usize][j as usize];
                        while x >= 0 && x < m && y >= 0 && y < n {
                            v = v * 10 + mat[x as usize][y as usize];
                            if is_prime(v) {
                                *cnt.entry(v).or_insert(0) += 1;
                            }
                            x += a;
                            y += b;
                        }
                    }
                }
            }
        }
        let mut ans = -1;
        let mut mx = 0;
        for (v, c) in cnt {
            if c > mx || (c == mx && v > ans) {
                mx = c;
                ans = v;
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3044](https://leetcode.cn/problems/most-frequent-prime/description/) · [LeetCode #3044](https://leetcode.com/problems/most-frequent-prime/description/)。
