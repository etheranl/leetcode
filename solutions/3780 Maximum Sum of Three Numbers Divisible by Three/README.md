# [3780. 能被 3 整除的三元组最大和 (Maximum Sum of Three Numbers Divisible by Three)](https://leetcode.cn/problems/maximum-sum-of-three-numbers-divisible-by-three/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`、`堆（优先队列）`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-sum-of-three-numbers-divisible-by-three/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/) | 源码：[JavaScript](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.js) · [Go](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.go) · [Rust](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>你的任务是从 <code>nums</code> 中选择 <strong>恰好三个</strong> 整数，使得它们的和能被 3 整除。</p>

<p>返回这类三元组可能产生的 <strong>最大</strong> 和。如果不存在这样的三元组，返回 0。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [4,2,3,1]</span></p>

<p><strong>输出:</strong> <span class="example-io">9</span></p>

<p><strong>解释:</strong></p>

<p>总和能被 3 整除的有效三元组为：</p>

<ul>
	<li><code>(4, 2, 3)</code>，和为 <code>4 + 2 + 3 = 9</code>。</li>
	<li><code>(2, 3, 1)</code>，和为 <code>2 + 3 + 1 = 6</code>。</li>
</ul>

<p>因此，答案是 9。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">nums = [2,1,5]</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<p>没有三元组的和能被 3 整除，所以答案是 0。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 分组 + 枚举

> **思考**
>
> 三数之和能被 $3$ 整除，当且仅当它们模 $3$ 为 $(0,0,0)$、 $(1,1,1)$、 $(2,2,2)$ 或 $(0,1,2)$。按模分组并从大到小排列后，枚举前两个组再在第三组取最大可用者。

我们首先对数组 $\textit{nums}$ 进行排序，然后将数组中的元素根据对 $3$ 取模的结果分为三组，分别记为 $g[0]$, $g[1]$ 和 $g[2]$。其中 $g[i]$ 存储所有满足 $\textit{nums}[j] \bmod 3 = i$ 的元素。

接下来，我们枚举从 $g[a]$ 和 $g[b]$ 中各选取一个元素的情况，其中 $a, b \in \{0, 1, 2\}$。根据选取的两个元素的模 $3$ 结果，我们可以确定第三个元素应该从哪一组中选取，以保证三元组的和能被 $3$ 整除。具体地，第三个元素应该从 $g[c]$ 中选取，其中 $c = (3 - (a + b) \bmod 3) \bmod 3$。

对于每一种 $(a, b)$ 的组合，我们尝试从 $g[a]$ 和 $g[b]$ 中各取出一个最大的元素，然后从 $g[c]$ 中取出一个最大的元素，计算这三个元素的和，并更新答案。

时间复杂度 $O(n \log n)$，空间复杂度 $O(n)$。其中 $n$ 是数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Grouping + Enumeration

> **Thinking**
>
> Three numbers sum to a multiple of $3$ iff their residues are $(0,0,0)$, $(1,1,1)$, $(2,2,2)$, or $(0,1,2)$. After grouping by residue and sorting each group descending, we try pairs of groups and take the best available value from the third.

We first sort the array $\textit{nums}$, then divide the elements in the array into three groups based on their modulo $3$ results, denoted as $g[0]$, $g[1]$, and $g[2]$. Where $g[i]$ stores all elements that satisfy $\textit{nums}[j] \bmod 3 = i$.

Next, we enumerate the cases of selecting one element each from $g[a]$ and $g[b]$, where $a, b \in \{0, 1, 2\}$. Based on the modulo $3$ results of the two selected elements, we can determine which group the third element should be selected from to ensure that the sum of the triplet is divisible by $3$. Specifically, the third element should be selected from $g[c]$, where $c = (3 - (a + b) \bmod 3) \bmod 3$.

For each combination of $(a, b)$, we try to take out the largest element from both $g[a]$ and $g[b]$, then take out the largest element from $g[c]$, calculate the sum of these three elements, and update the answer.

The time complexity is $O(n \log n)$, and the space complexity is $O(n)$, where $n$ is the length of the array $\textit{nums}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对 nums 升序排序"]
    A --> B["按模 3 余数分入 3 个栈 g[0], g[1], g[2]"]
    B --> C["枚举前两个元素所在组 a, b（若栈非空弹出最大值）"]
    C --> D["由 (3 - (a + b) % 3) % 3 确定第三组 c 并取其最大值"]
    D --> E["用三数之和更新答案 ans，结束后放回弹出元素"]
    E --> Z(["返回能被 3 整除的最大三元组和 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3780 Maximum Sum of Three Numbers Divisible by Three.js](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maximumSum(nums) {
    nums.sort((a, b)=>a - b);
    const g = Array.from({
        length: 3
    }, ()=>[]);
    for (const x of nums){
        g[x % 3].push(x);
    }
    let ans = 0;
    for(let a = 0; a < 3; a++){
        if (g[a].length > 0) {
            const x = g[a].pop();
            for(let b = 0; b < 3; b++){
                if (g[b].length > 0) {
                    const y = g[b].pop();
                    const c = (3 - (a + b) % 3) % 3;
                    if (g[c].length > 0) {
                        const z = g[c][g[c].length - 1];
                        ans = Math.max(ans, x + y + z);
                    }
                    g[b].push(y);
                }
            }
            g[a].push(x);
        }
    }
    return ans;
}
```

### Go

> 源码：[3780 Maximum Sum of Three Numbers Divisible by Three.go](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.go)

```go
// @desc see:https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/

func maximumSum(nums []int) int {
	sort.Ints(nums)
	g := make([][]int, 3)
	for _, x := range nums {
		g[x%3] = append(g[x%3], x)
	}
	ans := 0
	for a := 0; a < 3; a++ {
		if len(g[a]) > 0 {
			x := g[a][len(g[a])-1]
			g[a] = g[a][:len(g[a])-1]
			for b := 0; b < 3; b++ {
				if len(g[b]) > 0 {
					y := g[b][len(g[b])-1]
					g[b] = g[b][:len(g[b])-1]
					c := (3 - (a+b)%3) % 3
					if len(g[c]) > 0 {
						z := g[c][len(g[c])-1]
						ans = max(ans, x+y+z)
					}
					g[b] = append(g[b], y)
				}
			}
			g[a] = append(g[a], x)
		}
	}
	return ans
}
```

### Rust

> 源码：[3780 Maximum Sum of Three Numbers Divisible by Three.rs](./3780%20Maximum%20Sum%20of%20Three%20Numbers%20Divisible%20by%20Three.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/

impl Solution {
    pub fn maximum_sum(mut nums: Vec<i32>) -> i32 {
        nums.sort_unstable();
        let mut g: [Vec<i32>; 3] = Default::default();
        for x in nums {
            g[x.rem_euclid(3) as usize].push(x);
        }
        let mut ans = 0;
        for a in 0..3 {
            if let Some(x) = g[a].pop() {
                for b in 0..3 {
                    if let Some(y) = g[b].pop() {
                        let c = (3 - (a + b) % 3) % 3;
                        if let Some(&z) = g[c].last() {
                            ans = ans.max(x + y + z);
                        }
                        g[b].push(y);
                    }
                }
                g[a].push(x);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3780](https://leetcode.cn/problems/maximum-sum-of-three-numbers-divisible-by-three/description/) · [LeetCode #3780](https://leetcode.com/problems/maximum-sum-of-three-numbers-divisible-by-three/description/)。
