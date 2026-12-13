# [823. 带因子的二叉树 (Binary Trees With Factors)](https://leetcode.cn/problems/binary-trees-with-factors/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/binary-trees-with-factors/description/) · [LeetCode 英文题面](https://leetcode.com/problems/binary-trees-with-factors/description/) | 源码：[JavaScript](./823%20Binary%20Trees%20With%20Factors.js) · [Go](./823%20Binary%20Trees%20With%20Factors.go) · [Rust](./823%20Binary%20Trees%20With%20Factors.rs)

## 题目描述

<p>给出一个含有不重复整数元素的数组 <code>arr</code> ，每个整数 <code>arr[i]</code> 均大于 1。</p>

<p>用这些整数来构建二叉树，每个整数可以使用任意次数。其中：每个非叶结点的值应等于它的两个子结点的值的乘积。</p>

<p>满足条件的二叉树一共有多少个？答案可能很大，返回<strong> 对 </strong><code>10<sup>9</sup> + 7</code> <strong>取余</strong> 的结果。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre>
<strong>输入:</strong> <code>arr = [2, 4]</code>
<strong>输出:</strong> 3
<strong>解释:</strong> 可以得到这些二叉树: <code>[2], [4], [4, 2, 2]</code></pre>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> <code>arr = [2, 4, 5, 10]</code>
<strong>输出:</strong> <code>7</code>
<strong>解释:</strong> 可以得到这些二叉树: <code>[2], [4], [5], [10], [4, 2, 2], [10, 2, 5], [10, 5, 2]</code>.</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= arr.length &lt;= 1000</code></li>
	<li><code>2 &lt;= arr[i] &lt;= 10<sup>9</sup></code></li>
	<li><code>arr</code> 中的所有值 <strong>互不相同</strong></li>
</ul>

## 解题思路（中文）

### 方法一：动态规划

> **思考**
>
> 以数组中的数为结点、且孩子之积等于父结点，统计可构成的带标号二叉树。数组长度 $\le 1000$，值互不相同，应按值从小到大构造，以便孩子先于父亲算完。
>
> 令 $f[i]$ 为以 $\textit{arr}[i]$ 为根的方案数，枚举左孩子 $b$，若 $a/b$ 也在数组中则累加 $f[b]\cdot f[c]$。每个结点至少有一种单结点树，最后对 $f$ 求和取模。

我们可以枚举 $\textit{arr}$ 中的每一个数 $a$ 作为二叉树的根节点（根节点一定最大），然后枚举枚举左子树的值 $b$，若 $a$ 能被 $b$ 整除，则右子树的值为 $a / b$，若 $a / b$ 也在 $\textit{arr}$ 中，则可以构成一棵二叉树。此时，以 $a$ 为根节点的二叉树的个数为 $f(a) = f(b) \times f(a / b)$，其中 $f(b)$ 和 $f(a / b)$ 分别为左子树和右子树的二叉树个数。

因此，我们先将 $\textit{arr}$ 排序，然后用 $f[i]$ 表示以 $\textit{arr}[i]$ 为根节点的二叉树的个数，最终答案即为 $f[0] + f[1] + \cdots + f[n - 1]$。注意答案可能很大，需要对 $10^9 + 7$ 取模。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为 $\textit{arr}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We count binary trees whose nodes come from $\textit{arr}$ and whose children multiply to the parent. Values are distinct and $n\le 1000$, so process them in increasing order so children are ready before parents.
>
> $f[i]$ is the number of trees rooted at $\textit{arr}[i]$. For each left child $b$, if $a/b$ is also present, add $f[b]\cdot f[c]$. Every value has the single-node tree, and the answer is the sum of $f$ modulo $10^9+7$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 arr"]) --> A["升序排序 arr，建立数值到下标映射 idx"]
    A --> B["初始化方案数数组 f 为 1 (单节点树)"]
    B --> C["外层枚举根 arr[i]，内层枚举左孩子 arr[j] (j 小于 i)"]
    C --> D{"arr[i] % arr[j] == 0 且商在 idx 中?"}
    D -->|"是"| E["累加 f[i] += f[j] × f[idx[商]] (取模)"]
    D -->|"否"| F["继续下一对因子"]
    E --> G{"所有下标枚举完成?"}
    F --> G
    G -->|"否"| C
    G -->|"是"| Z(["累加数组 f 并取模返回"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[823 Binary Trees With Factors.js](./823%20Binary%20Trees%20With%20Factors.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/binary-trees-with-factors/description/
 */

/**
 * @param {number[]} arr
 * @return {number}
 */
function numFactoredBinaryTrees(arr) {
    const mod = 1000000007n;
    arr.sort((a, b)=>a - b);
    const idx = new Map();
    const n = arr.length;
    for(let i = 0; i < n; ++i){
        idx.set(arr[i], i);
    }
    const f = new Array(n).fill(1n);
    for(let i = 0; i < n; ++i){
        const a = arr[i];
        for(let j = 0; j < i; ++j){
            const b = arr[j];
            if (a % b === 0) {
                const c = a / b;
                if (idx.has(c)) {
                    const k = idx.get(c);
                    f[i] = (f[i] + f[j] * f[k]) % mod;
                }
            }
        }
    }
    return Number(f.reduce((a, b)=>a + b, 0n) % mod);
}
```

### Go

> 源码：[823 Binary Trees With Factors.go](./823%20Binary%20Trees%20With%20Factors.go)

```go
// @desc see:https://leetcode.com/problems/binary-trees-with-factors/description/

func numFactoredBinaryTrees(arr []int) int {
	const mod int = 1e9 + 7
	sort.Ints(arr)
	f := make([]int, len(arr))
	idx := map[int]int{}
	for i, v := range arr {
		f[i] = 1
		idx[v] = i
	}
	for i, a := range arr {
		for j := 0; j < i; j++ {
			b := arr[j]
			if c := a / b; a%b == 0 {
				if k, ok := idx[c]; ok {
					f[i] = (f[i] + f[j]*f[k]) % mod
				}
			}
		}
	}
	ans := 0
	for _, v := range f {
		ans = (ans + v) % mod
	}
	return ans
}
```

### Rust

> 源码：[823 Binary Trees With Factors.rs](./823%20Binary%20Trees%20With%20Factors.rs)

```rust
// @desc see:https://leetcode.com/problems/binary-trees-with-factors/description/

use std::cmp::Ordering;
use std::collections::HashMap;

impl Solution {
    pub fn num_factored_binary_trees(arr: Vec<i32>) -> i32 {
        const MODULUS: u64 = 1_000_000_007;

        let arr = {
            let mut arr = arr.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();

            arr.sort_unstable();

            arr
        };

        let mut result = 0;
        let mut cache = HashMap::<u32, u32>::with_capacity(arr.len());

        for (i, num) in arr.iter().copied().enumerate() {
            let mut count = 1;

            for lhs in arr[..i].iter().copied() {
                if num % lhs == 0 {
                    let rhs = num / lhs;

                    match lhs.cmp(&rhs) {
                        Ordering::Less => {
                            if let Some(&rhs_count) = cache.get(&rhs) {
                                count += (u64::from(cache[&lhs]) * u64::from(rhs_count) * 2) % MODULUS;
                            }
                        }
                        Ordering::Equal => {
                            count += u64::from(cache[&lhs]).pow(2) % MODULUS;

                            break;
                        }
                        Ordering::Greater => break,
                    }
                }
            }

            count %= MODULUS;

            cache.insert(num, count as _);

            result += count;
        }

        (result % MODULUS) as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #823](https://leetcode.cn/problems/binary-trees-with-factors/description/) · [LeetCode #823](https://leetcode.com/problems/binary-trees-with-factors/description/)。
