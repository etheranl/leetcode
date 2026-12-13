# [3639. 变为活跃状态的最小时间 (Minimum Time to Activate String)](https://leetcode.cn/problems/minimum-time-to-activate-string/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`二分查找`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-time-to-activate-string/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-time-to-activate-string/description/) | 源码：[JavaScript](./3639%20Minimum%20Time%20to%20Activate%20String.js) · [Go](./3639%20Minimum%20Time%20to%20Activate%20String.go) · [Rust](./3639%20Minimum%20Time%20to%20Activate%20String.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的字符串 <code>s</code> 和一个整数数组 <code>order</code>，其中 <code>order</code> 是范围 <code>[0, n - 1]</code> 内数字的一个 <strong><span data-keyword="permutation">排列</span></strong>。</p>

<p>从时间 <code>t = 0</code> 开始，在每个时间点，将字符串 <code>s</code> 中下标为 <code>order[t]</code> 的字符替换为 <code>'*'</code>。</p>

<p>如果 <strong><span data-keyword="substring-nonempty">子字符串</span></strong> 包含&nbsp;<strong>至少&nbsp;</strong>一个 <code>'*'</code>&nbsp;，则认为该子字符串有效。</p>

<p>如果字符串中&nbsp;<strong>有效子字符串&nbsp;</strong>的总数大于或等于 <code>k</code>，则称该字符串为 <b>活跃 </b>字符串。</p>

<p>返回字符串 <code>s</code> 变为 <strong>活跃&nbsp;</strong>状态的最小时间 <code>t</code>。如果无法变为活跃状态，返回 -1。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "abc", order = [1,0,2], k = 2</span></p>

<p><strong>输出:</strong> <span class="example-io">0</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>t</code></th>
			<th style="border: 1px solid black;"><code>order[t]</code></th>
			<th style="border: 1px solid black;">修改后的 <code>s</code></th>
			<th style="border: 1px solid black;">有效子字符串</th>
			<th style="border: 1px solid black;">计数</th>
			<th style="border: 1px solid black;">激活状态<br />
			(计数 &gt;= k)</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>"a*c"</code></td>
			<td style="border: 1px solid black;"><code>"*"</code>, <code>"a*"</code>, <code>"*c"</code>, <code>"a*c"</code></td>
			<td style="border: 1px solid black;">4</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
	</tbody>
</table>

<p>字符串 <code>s</code> 在 <code>t = 0</code> 时变为激活状态。因此，答案是 0。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "cat", order = [0,2,1], k = 6</span></p>

<p><strong>输出:</strong> <span class="example-io">2</span></p>

<p><strong>解释:</strong></p>

<table style="border: 1px solid black;">
	<thead>
		<tr>
			<th style="border: 1px solid black;"><code>t</code></th>
			<th style="border: 1px solid black;"><code>order[t]</code></th>
			<th style="border: 1px solid black;">修改后的 <code>s</code></th>
			<th style="border: 1px solid black;">有效子字符串</th>
			<th style="border: 1px solid black;">计数</th>
			<th style="border: 1px solid black;">激活状态<br />
			(计数 &gt;= k)</th>
		</tr>
	</thead>
	<tbody>
		<tr>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;">0</td>
			<td style="border: 1px solid black;"><code>"*at"</code></td>
			<td style="border: 1px solid black;"><code>"*"</code>, <code>"*a"</code>, <code>"*at"</code></td>
			<td style="border: 1px solid black;">3</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;"><code>"*a*"</code></td>
			<td style="border: 1px solid black;"><code>"*"</code>, <code>"*a"</code>, <code>"*a*"</code>, <code>"a*"</code>, <code>"*"</code></td>
			<td style="border: 1px solid black;">5</td>
			<td style="border: 1px solid black;">否</td>
		</tr>
		<tr>
			<td style="border: 1px solid black;">2</td>
			<td style="border: 1px solid black;">1</td>
			<td style="border: 1px solid black;"><code>"***"</code></td>
			<td style="border: 1px solid black;">所有子字符串(包含 <code>'*'</code>)</td>
			<td style="border: 1px solid black;">6</td>
			<td style="border: 1px solid black;">是</td>
		</tr>
	</tbody>
</table>

<p>字符串 <code>s</code> 在 <code>t = 2</code> 时变为激活状态。因此，答案是 2。</p>
</div>

<p><strong class="example">示例 3:</strong></p>

<div class="example-block">
<p><strong>输入:</strong> <span class="example-io">s = "xy", order = [0,1], k = 4</span></p>

<p><strong>输出:</strong> <span class="example-io">-1</span></p>

<p><strong>解释:</strong></p>

<p>即使完成所有替换，也无法得到 <code>k = 4</code> 个有效子字符串。因此，答案是 -1。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示:</strong></p>

<ul>
	<li><code>1 &lt;= n == s.length &lt;= 10<sup>5</sup></code></li>
	<li><code>order.length == n</code></li>
	<li><code>0 &lt;= order[i] &lt;= n - 1</code></li>
	<li><code>s</code> 由小写英文字母组成。</li>
	<li><code>order</code> 是从 0 到 <code>n - 1</code> 的整数排列。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 按给定顺序把字符变成星号，当「被星号分割后，长度不少于 $k$ 的星号段」的某种激活条件首次满足时停止。时间 $t$ 越大星号越多，可行性单调，可以二分 $t$。
>
> 判定时将前 $t+1$ 个位置视为星号，统计这些星号作为子串端点能覆盖多少合法子串，或等价地用相邻星号间距计算贡献。
>
> 若贡献达到阈值则缩小时间。也可以按时间顺序插入星号并用有序集合维护间隔，增量更新贡献，首次达标即答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Characters turn into stars in a given order. Feasibility is monotone in time, so the first moment a length-$k$ activation condition holds can be binary-searched.
>
> For a candidate $t$, treat the first $t+1$ positions as stars and count covered substrings from the gaps between consecutive stars.
>
> If the count meets the threshold, search a smaller time. Equivalently, insert stars in order, maintain gaps in an ordered set, and stop at the first success.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入串 s、操作序 order 与阈值 k"]) --> A["计算总子串数 cnt = n * (n + 1) / 2"]
    A --> B{"cnt 小于 k?"}
    B -->|"是"| Z(["总子串不足 返回 -1"])
    B -->|"否"| C["用双向链表维护星号邻接下标 left 与 right"]
    C --> D["按时间逆序移除 order[t] 的星号并扣除减少的合法子串"]
    D --> E{"剩余含星号子串数 小于 k?"}
    E -->|"是"| F(["当前时间 t 即为最小活跃时间"])
    E -->|"否"| D
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3639 Minimum Time to Activate String.js](./3639%20Minimum%20Time%20to%20Activate%20String.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-time-to-activate-string/description/
 */

/**
 * @param {string} s
 * @param {number[]} order
 * @param {number} k
 * @return {number}
 */
var minTime = function(s, order, k) {
  const n = s.length;
  let cnt = (n * (n + 1)) / 2;
  if (cnt < k) return -1;

  const left = new Int32Array(n);
  const right = new Int32Array(n);
  for (let i = 0; i < n; i++) {
    left[i] = i - 1;
    right[i] = i + 1;
  }

  for (let t = n - 1; t >= 0; t--) {
    const i = order[t];
    const l = left[i];
    const r = right[i];
    cnt -= (i - l) * (r - i);
    if (cnt < k) return t;
    if (l >= 0) right[l] = r;
    if (r < n) left[r] = l;
  }
  return 0;
};
```

### Go

> 源码：[3639 Minimum Time to Activate String.go](./3639%20Minimum%20Time%20to%20Activate%20String.go)

```go
// @desc see:https://leetcode.com/problems/minimum-time-to-activate-string/description/

func minTime(s string, order []int, k int) int {
	n := len(s)
	cnt := int64(n) * int64(n+1) / 2
	target := int64(k)
	if cnt < target {
		return -1
	}

	left := make([]int, n)
	right := make([]int, n)
	for i := 0; i < n; i++ {
		left[i] = i - 1
		right[i] = i + 1
	}

	for t := n - 1; t >= 0; t-- {
		i := order[t]
		l, r := left[i], right[i]
		cnt -= int64(i-l) * int64(r-i)
		if cnt < target {
			return t
		}
		if l >= 0 {
			right[l] = r
		}
		if r < n {
			left[r] = l
		}
	}
	return 0
}
```

### Rust

> 源码：[3639 Minimum Time to Activate String.rs](./3639%20Minimum%20Time%20to%20Activate%20String.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-time-to-activate-string/description/

use std::mem;

impl Solution {
    fn check(s: &[u8], k: u32) -> bool {
        let mut prev = 0;

        (1..)
            .zip(s)
            .try_fold(0_u32, |result, (i, &c)| {
                if c == 0 {
                    prev = i;
                }

                result.checked_add(prev)
            })
            .is_some_and(|result| result < k)
    }

    pub fn min_time(s: String, order: Vec<i32>, k: i32) -> i32 {
        let mut s = s.into_bytes();
        let k = k.cast_unsigned();
        let mut buffer = Vec::new();
        let n = s.len();

        if n * (n + 1) / 2 < k as usize {
            return -1;
        }

        let mut left = 1;
        let mut right = s.len();

        while left < right {
            let middle = left.midpoint(right);
            let indices = &order[..middle];

            buffer.extend(
                indices
                    .iter()
                    .map(|index| mem::take(&mut s[index.cast_unsigned() as usize])),
            );

            let check_result = Self::check(&s, k);

            buffer
                .iter()
                .zip(&order)
                .for_each(|(&c, index)| s[index.cast_unsigned() as usize] = c);

            buffer.clear();

            if check_result {
                left = middle + 1;
            } else {
                right = middle;
            }
        }

        left as i32 - 1
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #3639](https://leetcode.cn/problems/minimum-time-to-activate-string/description/) · [LeetCode #3639](https://leetcode.com/problems/minimum-time-to-activate-string/description/)。
