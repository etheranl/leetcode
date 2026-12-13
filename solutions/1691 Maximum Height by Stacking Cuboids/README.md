# [1691. 堆叠长方体的最大高度 (Maximum Height by Stacking Cuboids )](https://leetcode.cn/problems/maximum-height-by-stacking-cuboids/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`动态规划`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-height-by-stacking-cuboids/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/description/) | 源码：[JavaScript](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.js) · [Go](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.go) · [Rust](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.rs)

## 题目描述

<p>给你 <code>n</code> 个长方体 <code>cuboids</code> ，其中第 <code>i</code> 个长方体的长宽高表示为 <code>cuboids[i] = [width<sub>i</sub>, length<sub>i</sub>, height<sub>i</sub>]</code>（<strong>下标从 0 开始</strong>）。请你从 <code>cuboids</code> 选出一个 <strong>子集</strong> ，并将它们堆叠起来。</p>

<p>如果 <code>width<sub>i</sub> <= width<sub>j</sub></code> 且 <code>length<sub>i</sub> <= length<sub>j</sub></code> 且 <code>height<sub>i</sub> <= height<sub>j</sub></code> ，你就可以将长方体 <code>i</code> 堆叠在长方体 <code>j</code> 上。你可以通过旋转把长方体的长宽高重新排列，以将它放在另一个长方体上。</p>

<p>返回 <strong>堆叠长方体</strong> <code>cuboids</code> 可以得到的 <strong>最大高度</strong> 。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<p><strong><img alt="" src="./images/image.jpg" style="width: 420px; height: 299px;" /></strong></p>

<pre>
<strong>输入：</strong>cuboids = [[50,45,20],[95,37,53],[45,23,12]]
<strong>输出：</strong>190
<strong>解释：</strong>
第 1 个长方体放在底部，53x37 的一面朝下，高度为 95 。
第 0 个长方体放在中间，45x20 的一面朝下，高度为 50 。
第 2 个长方体放在上面，23x12 的一面朝下，高度为 45 。
总高度是 95 + 50 + 45 = 190 。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>cuboids = [[38,25,45],[76,35,3]]
<strong>输出：</strong>76
<strong>解释：</strong>
无法将任何长方体放在另一个上面。
选择第 1 个长方体然后旋转它，使 35x3 的一面朝下，其高度为 76 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>cuboids = [[7,11,17],[7,17,11],[11,7,17],[11,17,7],[17,7,11],[17,11,7]]
<strong>输出：</strong>102
<strong>解释：</strong>
重新排列长方体后，可以看到所有长方体的尺寸都相同。
你可以把 11x7 的一面朝下，这样它们的高度就是 17 。
堆叠长方体的最大高度为 6 * 17 = 102 。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>n == cuboids.length</code></li>
	<li><code>1 <= n <= 100</code></li>
	<li><code>1 <= width<sub>i</sub>, length<sub>i</sub>, height<sub>i</sub> <= 100</code></li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 动态规划

> **思考**
>
> 可旋转长方体，堆叠要求三维都不超过下方。把每条棱排序成「长 $\le$ 宽 $\le$ 高」后，合法堆叠高度最大，再对长方体整体排序。
>
> $n$ 很小，用 $f[i]$ 表示以 $i$ 为底的最大高度，枚举可放在其上的 $j$（宽、高也不超过），转移 $f[i]=\max f[j]+h_i$。

根据题目描述，长方体 $j$ 能够放在长方体 $i$ 上，当且仅当长方体 $j$ 的“长、宽、高”分别小于等于长方体 $i$ 的“长、宽、高”。

本题允许我们旋转长方体，意味着我们可以选择长方体的任意一边作为长方体的“高”。对于任意一种合法的堆叠，如果我们把里面每个长方体都旋转至“长 <= 宽 <= 高”，堆叠仍然是合法的，并且能够保证堆叠的高度最大化。

因此，我们可以把所有长方体的边长进行排序，使得每个长方体满足“长 <= 宽 <= 高”。然后将每个长方体升序排列。

接下来，我们可以使用动态规划的方法求解本题。

我们定义 $f[i]$ 表示以长方体 $i$ 为最底部长方体时的最大高度。我们可以枚举每个长方体 $i$ 的上方的长方体 $j$，其中 $0 \leq j < i$。如果 $j$ 可以放在 $i$ 的上方，那么我们可以得到状态转移方程：

$$
f[i] = \max_{0 \leq j < i} \{f[j] + h[i]\}
$$

其中 $h[i]$ 表示长方体 $i$ 的高度。

最终的答案即为 $f[i]$ 的最大值。

时间复杂度 $O(n^2)$，空间复杂度 $O(n)$。其中 $n$ 为长方体的数量。

## Solution Explanation (English)

### Solution 1: Sorting + Dynamic Programming

> **Thinking**
>
> Cuboids may be rotated and must be componentwise no larger than the one below. Sorting each triple into length $\le$ width $\le$ height preserves legality and maximizes height; then sort the cuboids.
>
> $n$ is small. $f[i]$ is the best height with $i$ at the bottom; try every $j$ whose width and height also fit, and set $f[i]=\max f[j]+h_i$.

According to the problem description, box $j$ can be placed on box $i$ if and only if the "length, width, and height" of box $j$ are less than or equal to the "length, width, and height" of box $i$.

This problem allows us to rotate the boxes, which means we can choose any side of the box as the "height". For any legal stacking, if we rotate each box in it to "length <= width <= height", the stacking is still legal and can ensure the maximum height of the stacking.

Therefore, we can sort all the sides of the boxes so that each box satisfies "length <= width <= height". Then we sort each box in ascending order.

Next, we can use dynamic programming to solve this problem.

We define $f[i]$ as the maximum height when box $i$ is at the bottom. We can enumerate each box $j$ above box $i$, where $0 \leq j < i$. If $j$ can be placed on top of $i$, then we can get the state transition equation:

$$
f[i] = \max_{0 \leq j < i} \{f[j] + h[i]\}
$$

where $h[i]$ represents the height of box $i$.

The final answer is the maximum value of $f[i]$.

The time complexity is $O(n^2)$, and the space complexity is $O(n)$, where $n$ is the number of boxes.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 cuboids 数组"]) --> A["将每个长方体三边升序排为 长 ≤ 宽 ≤ 高"]
    A --> B["对所有长方体按三元组字典序升序排列"]
    B --> C["初始化 f[i] = cuboids[i][2]"]
    C --> D["枚举 j ∈ [0, i - 1]，判断宽和高是否均 ≤ i"]
    D -->|"是"| E["更新 f[i] = max(f[i], f[j] + cuboids[i][2])"]
    D -->|"否"| D
    E --> Z(["返回 f 数组的最大值"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1691 Maximum Height by Stacking Cuboids.js](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-height-by-stacking-cuboids/description/
 */

/**
 * @param {number[][]} cuboids
 * @return {number}
 */
var maxHeight = function (cuboids) {
    for (const c of cuboids) {
        c.sort((a, b) => a - b);
    }
    cuboids.sort((a, b) => {
        if (a[0] !== b[0]) {
            return a[0] - b[0];
        }
        if (a[1] !== b[1]) {
            return a[1] - b[1];
        }
        return a[2] - b[2];
    });
    const n = cuboids.length;
    const f = Array(n).fill(0);
    for (let i = 0; i < n; ++i) {
        for (let j = 0; j < i; ++j) {
            const ok = cuboids[j][1] <= cuboids[i][1] && cuboids[j][2] <= cuboids[i][2];
            if (ok) f[i] = Math.max(f[i], f[j]);
        }
        f[i] += cuboids[i][2];
    }
    return Math.max(...f);
};
```

### Go

> 源码：[1691 Maximum Height by Stacking Cuboids.go](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.go)

```go
// @desc see:https://leetcode.com/problems/maximum-height-by-stacking-cuboids/description/

func maxHeight(cuboids [][]int) int {
	for _, c := range cuboids {
		sort.Ints(c)
	}
	sort.Slice(cuboids, func(i, j int) bool {
		a, b := cuboids[i], cuboids[j]
		return a[0] < b[0] || a[0] == b[0] && (a[1] < b[1] || a[1] == b[1] && a[2] < b[2])
	})
	n := len(cuboids)
	f := make([]int, n)
	for i := range f {
		for j := 0; j < i; j++ {
			if cuboids[j][1] <= cuboids[i][1] && cuboids[j][2] <= cuboids[i][2] {
				f[i] = max(f[i], f[j])
			}
		}
		f[i] += cuboids[i][2]
	}
	return slices.Max(f)
}
```

### Rust

> 源码：[1691 Maximum Height by Stacking Cuboids.rs](./1691%20Maximum%20Height%20by%20Stacking%20Cuboids.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-height-by-stacking-cuboids/description/

use std::cmp::Reverse;
use std::mem;

impl Solution {
    pub fn max_height(cuboids: Vec<Vec<i32>>) -> i32 {
        let mut cuboids = cuboids
            .into_iter()
            .map(|cuboids| {
                let [width, length, height] = cuboids.try_into().ok().unwrap();
                let mut result = (width as u8, length as u8, height as u8, 0_u16);

                if result.1 < result.0 {
                    mem::swap(&mut result.0, &mut result.1);
                }

                if result.2 < result.1 {
                    mem::swap(&mut result.1, &mut result.2);
                }

                if result.1 < result.0 {
                    mem::swap(&mut result.0, &mut result.1);
                }

                result
            })
            .collect::<Box<_>>();

        cuboids.sort_unstable_by_key(|&(x, y, z, _)| Reverse((x, y, z)));

        let mut result = 0;

        for i in 0..cuboids.len() {
            let (current, left_cache) = cuboids[..=i].split_last_mut().unwrap();
            let mut max_height = 0;

            for left in left_cache {
                if current.1 <= left.1 && current.2 <= left.2 {
                    max_height = max_height.max(left.3);
                }
            }

            current.3 = max_height + u16::from(current.2);
            result = result.max(current.3);
        }

        i32::from(result)
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1691](https://leetcode.cn/problems/maximum-height-by-stacking-cuboids/description/) · [LeetCode #1691](https://leetcode.com/problems/maximum-height-by-stacking-cuboids/description/)。
