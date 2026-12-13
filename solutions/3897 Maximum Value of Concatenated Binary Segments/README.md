# [3897. 连接二进制片段得到的最大值 (Maximum Value of Concatenated Binary Segments)](https://leetcode.cn/problems/maximum-value-of-concatenated-binary-segments/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-value-of-concatenated-binary-segments/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/) | 源码：[JavaScript](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.js) · [Go](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.go) · [Rust](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums0</code>，每个数组的大小均为 <code>n</code>。</p>

<ul>
	<li><code>nums1[i]</code> 表示第 <code>i</code> 个片段中 <code>'1'</code> 的数量。</li>
	<li><code>nums0[i]</code> 表示第 <code>i</code> 个片段中 <code>'0'</code> 的数量。</li>
</ul>

<p>对于每个下标 <code>i</code>，构造一个由以下组成的二进制片段：</p>

<ul>
	<li><code>nums1[i]</code> 个 <code>'1'</code>，后跟</li>
	<li><code>nums0[i]</code> 个 <code>'0'</code>。</li>
</ul>

<p>你可以以任何方式 <strong>重新排列</strong> 这些 <strong>片段</strong> 的先后顺序。重新排列后，将所有片段 <strong>连接</strong> 起来形成一个单一的二进制字符串。</p>

<p>返回连接后的二进制字符串可能表示的 <strong>最大</strong> 整数值。</p>

<p>由于结果可能非常大，请返回对 <code>10<sup>9</sup> + 7</code> <strong>取余</strong> 后的结果。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [1,2], nums0 = [1,0]</span></p>

<p><strong>输出：</strong> <span class="example-io">14</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标 0 处，<code>nums1[0] = 1</code> 且 <code>nums0[0] = 1</code>，因此形成的片段为 <code>"10"</code>。</li>
	<li>在下标 1 处，<code>nums1[1] = 2</code> 且 <code>nums0[1] = 0</code>，因此形成的片段为 <code>"11"</code>。</li>
	<li>将片段重新排序为 <code>"11"</code> 后跟 <code>"10"</code>，生成二进制字符串 <code>"1110"</code>。</li>
	<li>二进制数 <code>"1110"</code> 的值为 14，这是可能的最大值。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums1 = [3,1], nums0 = [0,3]</span></p>

<p><strong>输出：</strong> <span class="example-io">120</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>在下标 0 处，<code>nums1[0] = 3</code> 且 <code>nums0[0] = 0</code>，因此形成的片段为 <code>"111"</code>。</li>
	<li>在下标 1 处，<code>nums1[1] = 1</code> 且 <code>nums0[1] = 3</code>，因此形成的片段为 <code>"1000"</code>。</li>
	<li>将片段重新排序为 <code>"111"</code> 后跟 <code>"1000"</code>，生成二进制字符串 <code>"1111000"</code>。</li>
	<li>二进制数 <code>"1111000"</code> 的值为 120，这是可能的最大值。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n == nums1.length == nums0.length &lt;= 10<sup>5</sup></code></li>
	<li><code>0 &lt;= nums1[i], nums0[i] &lt;= 10<sup>4</sup></code></li>
	<li><code>nums1[i] + nums0[i] &gt; 0</code></li>
	<li><code>nums1</code> 和 <code>nums0</code> 中所有元素的总和不超过 2 * 10<sup>5</sup>。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 贪心

> **思考**
>
> 每段为若干 $1$ 后接若干 $0$，可重排列段，使拼接二进制最大。总位数 $\le 2 \times 10^5$。
>
> 二进制比大小即字典序。两段 $A,B$ 的相对顺序由 $\textit{AB}$ 与 $\textit{BA}$ 的字典序决定。
>
> 全 $1$ 段应最前且 $1$ 越多越前；既有 $1$ 又有 $0$ 的按 $1$ 降序、 $0$ 升序；全 $0$ 段垫后。
>
> 排序后用预计算的 $2$ 的幂累加每位 $1$ 的权值，不必真正构造字符串。

设第 $i$ 个片段对应的二进制串为 $1^{x_i}0^{y_i}$，其中 $x_i = \textit{nums1}[i]$，而 $y_i = \textit{nums0}[i]$。

题目允许我们任意重排这些片段，目标是让最终拼接得到的二进制串表示的整数最大。由于二进制串的大小比较本质上就是字典序比较，因此我们希望尽可能让更靠前的位置出现更多的 `1`。

我们考虑两个片段 $A = 1^\textit{a0}^b$ 和 $B = 1^\textit{c0}^d$ 的相对顺序。若将它们拼成 $\textit{AB}$ 和 $\textit{BA}$，显然我们应该选择字典序更大的那一种。

根据这一规则，可以得到如下排序策略：

- 如果某个片段满足 $y = 0$，说明它只包含若干个 `1`，这种片段一定应该尽量靠前，因为它不会提前引入 `0`。这类片段之间，`1` 的个数越多越靠前。
- 如果两个片段都满足 $x > 0$ 且 $y > 0$，那么应当优先让前导 `1` 更多的片段排在前面，即按 $x$ 降序排序；如果 $x$ 相同，则让 `0` 更少的片段排在前面，即按 $y$ 升序排序。
- 如果某个片段满足 $x = 0$，说明它只包含若干个 `0`，这种片段一定应该放在最后。

这样排序后，拼接得到的二进制串就是最大的。

接下来我们不需要真的构造整个二进制串。设所有片段拼接后的总长度为 $m$，预处理出 $2^0, 2^1, \dots, 2^{m-1}$ 对 $10^9 + 7$ 取模后的结果。然后按照排序后的顺序遍历每个片段：

- 遇到一个 `1`，就把当前最高位对应的权值加入答案；
- 遇到一个 `0`，只需要把当前位置向后移动即可。

最终得到答案。

时间复杂度 $O(n \log n + m)$，空间复杂度 $O(n + m)$。其中 $n$ 是片段个数，而 $m = \sum \textit{nums1}[i] + \sum \textit{nums0}[i]$，题目保证 $m \le 2 \times 10^5$。

## Solution Explanation (English)

### Solution 1: Sorting + Greedy

> **Thinking**
>
> Each piece is some $1$s followed by $0$s. We may reorder pieces to maximize the concatenated binary integer. Total length $\le 2 \times 10^5$.
>
> Binary comparison is lexicographic. The order of $A$ and $B$ is the better of $\textit{AB}$ and $\textit{BA}$.
>
> All-$1$ pieces come first (more $1$s earlier); mixed pieces sort by $1$s descending then $0$s ascending; all-$0$ pieces go last.
>
> After sorting, add precomputed powers of two for each $1$; the bit string need not be built.

Let the binary string corresponding to the $i$-th segment be $1^{x_i}0^{y_i}$, where $x_i = \textit{nums1}[i]$ and $y_i = \textit{nums0}[i]$.

The problem allows us to rearrange these segments arbitrarily, and the goal is to maximize the integer value represented by the final concatenated binary string. Since comparing binary strings by value is essentially equivalent to comparing them lexicographically, we want as many `1`s as possible to appear earlier.

Consider the relative order of two segments $A = 1^\textit{a0}^b$ and $B = 1^\textit{c0}^d$. If we concatenate them as $\textit{AB}$ or $\textit{BA}$, we should clearly choose the one with the larger lexicographical order.

Based on this rule, we can derive the following sorting strategy:

- If a segment satisfies $y = 0$, it consists only of some `1`s. Such segments should be placed as early as possible because they do not introduce any `0` prematurely. Among these segments, the one with more `1`s should come first.
- If two segments both satisfy $x > 0$ and $y > 0$, then the segment with more leading `1`s should come first, so we sort by $x$ in descending order. If $x$ is the same, then the segment with fewer `0`s should come first, so we sort by $y$ in ascending order.
- If a segment satisfies $x = 0$, it consists only of some `0`s. Such segments should be placed at the end.

After sorting in this way, the concatenated binary string is maximized.

Next, we do not need to actually construct the whole binary string. Let the total length of all concatenated segments be $m$. We preprocess $2^0, 2^1, \dots, 2^{m-1}$ modulo $10^9 + 7$. Then we traverse the segments in sorted order:

- When we encounter a `1`, we add the weight of the current highest bit to the answer.
- When we encounter a `0`, we only need to move the current position backward.

Finally, we obtain the answer.

The time complexity is $O(n \log n + m)$, and the space complexity is $O(n + m)$, where $n$ is the number of segments, and $m = \sum \textit{nums1}[i] + \sum \textit{nums0}[i]$. The problem guarantees that $m \le 2 \times 10^5$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入片段数组 nums1 与 nums0"]) --> A["将各片段按全 1、混合、全 0 分三组"]
    A --> B["排序: 全 1 组靠前按 1 降序，混合组按 1 降序再按 0 升序，全 0 垫后"]
    B --> C["预处理 2 的幂次数组 pow2 mod 10^9+7，计算总位数 b"]
    C --> D["顺序遍历排好序的片段，按剩余位权累加连续 1 的数值贡献"]
    D --> Z(["返回模 10^9+7 后的最大拼接值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3897 Maximum Value of Concatenated Binary Segments.js](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums0
 * @return {number}
 */
function maxValue(nums1, nums0) {
    const MOD = 1_000_000_007;
    const pairs = [];
    let b = 0;
    for(let i = 0; i < nums1.length; ++i){
        pairs.push([
            nums1[i],
            nums0[i]
        ]);
        b += nums1[i] + nums0[i];
    }
    const group = ([x, y])=>{
        if (y === 0) {
            return 0;
        }
        if (x > 0) {
            return 1;
        }
        return 2;
    };
    pairs.sort((a, c)=>{
        const g1 = group(a);
        const g2 = group(c);
        if (g1 !== g2) {
            return g1 - g2;
        }
        if (g1 === 0) {
            return c[0] - a[0];
        }
        if (g1 === 1) {
            if (a[0] !== c[0]) {
                return c[0] - a[0];
            }
            return a[1] - c[1];
        }
        return a[1] - c[1];
    });
    const p = Array(b).fill(1);
    for(let i = 1; i < b; ++i){
        p[i] = p[i - 1] * 2 % MOD;
    }
    let ans = 0;
    --b;
    for (let [cnt1, cnt0] of pairs){
        while(cnt1 > 0){
            ans = (ans + p[b]) % MOD;
            --b;
            --cnt1;
        }
        b -= cnt0;
    }
    return ans;
}
```

### Go

> 源码：[3897 Maximum Value of Concatenated Binary Segments.go](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.go)

```go
// @desc see:https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/

const MOD int = 1_000_000_007

func maxValue(nums1 []int, nums0 []int) int {
	type pair struct{ x, y int }

	pairs := make([]pair, len(nums1))
	b := 0
	for i := range nums1 {
		pairs[i] = pair{nums1[i], nums0[i]}
		b += nums1[i] + nums0[i]
	}

	group := func(p pair) int {
		if p.y == 0 {
			return 0
		}
		if p.x > 0 {
			return 1
		}
		return 2
	}

	sort.Slice(pairs, func(i, j int) bool {
		a, b := pairs[i], pairs[j]
		g1, g2 := group(a), group(b)
		if g1 != g2 {
			return g1 < g2
		}
		if g1 == 0 {
			return a.x > b.x
		}
		if g1 == 1 {
			if a.x != b.x {
				return a.x > b.x
			}
			return a.y < b.y
		}
		return a.y < b.y
	})

	p := make([]int, b)
	p[0] = 1
	for i := 1; i < b; i++ {
		p[i] = p[i-1] * 2 % MOD
	}

	ans := 0
	b--
	for _, pr := range pairs {
		cnt1, cnt0 := pr.x, pr.y
		for cnt1 > 0 {
			ans = (ans + p[b]) % MOD
			b--
			cnt1--
		}
		b -= cnt0
	}
	return ans
}
```

### Rust

> 源码：[3897 Maximum Value of Concatenated Binary Segments.rs](./3897%20Maximum%20Value%20of%20Concatenated%20Binary%20Segments.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/

impl Solution {
    pub fn max_value(nums1: Vec<i32>, nums0: Vec<i32>) -> i32 {
        const MOD: i64 = 1_000_000_007;
        let mut pairs: Vec<(i32, i32)> = nums1.into_iter().zip(nums0).collect();
        let b: usize = pairs.iter().map(|&(x, y)| (x + y) as usize).sum();
        if b == 0 {
            return 0;
        }

        let group = |p: (i32, i32)| -> u8 {
            if p.1 == 0 {
                0
            } else if p.0 > 0 {
                1
            } else {
                2
            }
        };

        pairs.sort_unstable_by(|&a, &b| {
            let g1 = group(a);
            let g2 = group(b);
            g1.cmp(&g2).then_with(|| match g1 {
                0 => b.0.cmp(&a.0),
                1 => b.0.cmp(&a.0).then(a.1.cmp(&b.1)),
                _ => a.1.cmp(&b.1),
            })
        });

        let mut pow2 = vec![1_i64; b];
        for i in 1..b {
            pow2[i] = (pow2[i - 1] * 2) % MOD;
        }

        let mut ans = 0_i64;
        let mut idx = b;
        for (cnt1, cnt0) in pairs {
            for _ in 0..cnt1 {
                idx -= 1;
                ans = (ans + pow2[idx]) % MOD;
            }
            idx -= cnt0 as usize;
        }
        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3897](https://leetcode.cn/problems/maximum-value-of-concatenated-binary-segments/description/) · [LeetCode #3897](https://leetcode.com/problems/maximum-value-of-concatenated-binary-segments/description/)。
