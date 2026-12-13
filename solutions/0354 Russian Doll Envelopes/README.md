# [354. 俄罗斯套娃信封问题 (Russian Doll Envelopes)](https://leetcode.cn/problems/russian-doll-envelopes/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`、`动态规划`、`排序`、`最长上升子序列`
>
> [力扣中文题面](https://leetcode.cn/problems/russian-doll-envelopes/description/) · [LeetCode 英文题面](https://leetcode.com/problems/russian-doll-envelopes/description/) | 源码：[JavaScript](./354%20Russian%20Doll%20Envelopes.js) · [Go](./354%20Russian%20Doll%20Envelopes.go) · [Rust](./354%20Russian%20Doll%20Envelopes.rs)

## 题目描述

<p>给你一个二维整数数组 <code>envelopes</code> ，其中 <code>envelopes[i] = [w<sub>i</sub>, h<sub>i</sub>]</code> ，表示第 <code>i</code> 个信封的宽度和高度。</p>

<p>当另一个信封的宽度和高度都比这个信封大的时候，这个信封就可以放进另一个信封里，如同俄罗斯套娃一样。</p>

<p>请计算 <strong>最多能有多少个</strong> 信封能组成一组“俄罗斯套娃”信封（即可以把一个信封放到另一个信封里面）。</p>

<p><strong>注意</strong>：不允许旋转信封。</p>
&nbsp;

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>envelopes = [[5,4],[6,4],[6,7],[2,3]]
<strong>输出：</strong>3
<strong>解释：</strong>最多信封的个数为 <code>3, 组合为: </code>[2,3] =&gt; [5,4] =&gt; [6,7]。</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>envelopes = [[1,1],[1,1],[1,1]]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= envelopes.length &lt;= 10<sup>5</sup></code></li>
	<li><code>envelopes[i].length == 2</code></li>
	<li><code>1 &lt;= w<sub>i</sub>, h<sub>i</sub> &lt;= 10<sup>5</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 二分查找

> **思考**
>
> 套娃信封须宽高都严格更大，求最多层数。二维 LIS 若 $O(n^2)$， $n$ 达 $10^5$ 不可行。宽递增后，高上的 LIS 即答案；同宽须避免套自己。
>
> 按宽升序、同宽按高降序排序，再对高做贪心 LIS：大于末尾则追加，否则二分替换。同宽的高降序保证至多选一个。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> An envelope nests only if both width and height increase; we want the longest chain. A 2D $O(n^2)$ LIS fails for $n\le 10^5$. After sorting by width, LIS on height is the answer; equal widths must not nest.
>
> Sort by width ascending and height descending, then greedy LIS on heights: append if larger than the tail, else binary-replace. Descending heights keep at most one envelope per width.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入信封数组 envelopes"]) --> A["按宽度升序、同宽按高度降序排序"]
    A --> B["初始化递增序列数组 tails"]
    B --> C["遍历每个信封的高度 h"]
    C --> D["在 tails 中二分查找首个 ≥ h 的下标 lo"]
    D --> E{"lo 等于 tails 长度?"}
    E -->|"是"| F["将 h 追加到 tails 末尾"]
    E -->|"否"| G["用 h 替换 tails[lo]"]
    F --> C
    G --> C
    C --> Z(["返回 tails 长度作为最大层数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[354 Russian Doll Envelopes.js](./354%20Russian%20Doll%20Envelopes.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/russian-doll-envelopes/description/
 */

/**
 * @param {number[][]} envelopes
 * @return {number}
 */
var maxEnvelopes = function (envelopes) {
  envelopes.sort((a, b) => a[0] - b[0] || b[1] - a[1]);
  const tails = [];
  for (const [, h] of envelopes) {
    let lo = 0, hi = tails.length;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (tails[mid] < h) lo = mid + 1; else hi = mid;
    }
    tails[lo] = h;
  }
  return tails.length;
};
```

### Go

> 源码：[354 Russian Doll Envelopes.go](./354%20Russian%20Doll%20Envelopes.go)

```go
// @desc see:https://leetcode.com/problems/russian-doll-envelopes/description/

func maxEnvelopes(envelopes [][]int) int {
	sort.Slice(envelopes, func(i, j int) bool {
		if envelopes[i][0] != envelopes[j][0] {
			return envelopes[i][0] < envelopes[j][0]
		}
		return envelopes[j][1] < envelopes[i][1]
	})
	n := len(envelopes)
	d := make([]int, n+1)
	d[1] = envelopes[0][1]
	size := 1
	for _, e := range envelopes[1:] {
		x := e[1]
		if x > d[size] {
			size++
			d[size] = x
		} else {
			left, right := 1, size
			for left < right {
				mid := (left + right) >> 1
				if d[mid] >= x {
					right = mid
				} else {
					left = mid + 1
				}
			}
			if d[left] < x {
				left = 1
			}
			d[left] = x
		}
	}
	return size
}
```

### Rust

> 源码：[354 Russian Doll Envelopes.rs](./354%20Russian%20Doll%20Envelopes.rs)

```rust
// @desc see:https://leetcode.com/problems/russian-doll-envelopes/description/

use std::cmp::Reverse;

impl Solution {
    pub fn max_envelopes(envelopes: Vec<Vec<i32>>) -> i32 {
        let mut envelopes = envelopes;

        envelopes.sort_unstable_by_key(|envelope| {
            let [w, h] = envelope.as_slice().try_into().unwrap();

            (w, Reverse(h))
        });

        let mut cache = Vec::with_capacity(envelopes.len());

        for height in envelopes.into_iter().map(|envelope| envelope[1]) {
            if let Err(index) = cache.binary_search(&height) {
                if let Some(value) = cache.get_mut(index) {
                    *value = height;
                } else {
                    cache.push(height);
                }
            }
        }

        cache.len() as _
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #354](https://leetcode.cn/problems/russian-doll-envelopes/description/) · [LeetCode #354](https://leetcode.com/problems/russian-doll-envelopes/description/)。
