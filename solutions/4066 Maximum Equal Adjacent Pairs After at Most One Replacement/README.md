# [4066. 至多一次替换后的最大相邻相等元素对数 (Maximum Equal Adjacent Pairs After at Most One Replacement)](https://leetcode.cn/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`
>
> [力扣中文题面](https://leetcode.cn/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/) · [LeetCode 英文题面](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/) | 源码：[JavaScript](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.js) · [Go](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.go) · [Rust](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.rs)

## 题目描述

<p>给你一个<strong>&nbsp;下标从 1 开始&nbsp;</strong>的整数数组 <code>nums</code>。</p>

<p>你可以选择两个&nbsp;<strong>不同&nbsp;</strong>的值 <code>x</code> 和 <code>y</code>，并<strong>&nbsp;最多&nbsp;</strong>执行一次以下操作：</p>

<ul>
	<li>将 <code>nums</code> 中所有值为 <code>x</code> 的元素替换为 <code>y</code>。</li>
</ul>

<p>返回执行操作后，相邻且相等的元素对数量的&nbsp;<strong>最大值&nbsp;</strong>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,3,2]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一种最优方案是选择 <code>x = 3</code> 和 <code>y = 2</code>。</li>
	<li>得到的数组为 <code>[1, 2, 2, 2]</code>。</li>
	<li>有 2 对相邻且相等的元素：<code>(nums[2], nums[3])</code> 和 <code>(nums[3], nums[4])</code>。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,2,1,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一种最优方案是选择 <code>x = 1</code> 和 <code>y = 2</code>。</li>
	<li>得到的数组为 <code>[2, 2, 2, 2, 2]</code>。</li>
	<li>有 4 对相邻且相等的元素：<code>(nums[1], nums[2])</code>、<code>(nums[2], nums[3])</code>、<code>(nums[3], nums[4])</code> 和 <code>(nums[4], nums[5])</code>。</li>
	<li>因此，答案为 4。</li>
</ul>
</div>

<p><strong class="example">示例 3：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [1,1,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">2</span></p>

<p><strong>解释：</strong></p>

<ul>
	<li>一种最优方案是不执行任何操作。</li>
	<li>因此，得到的数组仍为 <code>[1, 1, 1]</code>。</li>
	<li>有 2 对相邻且相等的元素：<code>(nums[1], nums[2])</code> 和 <code>(nums[2], nums[3])</code>。</li>
	<li>因此，答案为 2。</li>
</ul>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>2 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>1 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表

> **思考**
>
> $n$ 可以到 $10^5$，元素可以到 $10^9$。把每一对不同的 $x,y$ 都替换一遍再重数相邻对，候选太多。
>
> 已经相邻且相等的两个位置，无论把哪个值整体换成另一个值，都会继续相等。一次替换只会让原先取值恰好是这对 $x,y$ 的相邻位置变成相等，别的无序对对应的是另一次操作。
>
> 因此先数出原本相等的相邻位置，再按无序对统计不相等的相邻位置，把出现次数的最大值加回去。不操作时这个最大值是 $0$。

相邻并且已经相等的位置，在任意一次替换之后仍然相等：两个位置同为 $x$ 时会一起变成 $y$，其余值保持不变。把这样的位置对个数记为 $\textit{ans}$。

一次操作选定两个不同的值，把其中一个全部换成另一个。新变成相等的相邻位置，原先两个值只能就是被选中的这一对。对相邻且不相等的 $x,y$，把较小值放在前面，编码成

$$
\textit{key}=(x\ll 30)\mid y.
$$

$x,y\le 10^9$，这个键落在 $64$ 位整数里。 $\textit{cnt}[\textit{key}]$ 是同一对值作为相邻位置出现的次数。选中这一对时，新增的相等相邻对个数就是 $\textit{cnt}[\textit{key}]$。取所有计数的最大值 $mx$；一次都不操作时 $mx=0$。答案是 $\textit{ans}+mx$。

时间复杂度 $O(n)$，空间复杂度 $O(n)$。

## Solution Explanation (English)

### Solution 1: Hash Map

> **Thinking**
>
> $n$ can be $10^5$ and values can be $10^9$. Trying every distinct pair $x,y$, replacing, and recounting adjacent equals is too many candidates.
>
> An adjacent pair that is already equal stays equal no matter which value is replaced by another. One replacement only equalizes adjacent positions whose values are exactly that pair $x,y$. A different unordered pair is a different operation.
>
> Count the adjacent positions that are already equal, then count unequal adjacent positions by unordered pair, and add the largest of those counts. Doing nothing corresponds to a maximum of $0$.

Adjacent positions that are already equal stay equal after any replacement: if both hold $x$, both become $y$, and every other value is unchanged. Let $\textit{ans}$ be the number of such pairs.

One operation picks two distinct values and replaces every occurrence of one with the other. An adjacent pair that newly becomes equal must already have been exactly those two values. For an unequal adjacent pair $x,y$, place the smaller value first and encode

$$
\textit{key}=(x\ll 30)\mid y.
$$

Since $x,y\le 10^9$, the key fits in a $64$-bit integer. $\textit{cnt}[\textit{key}]$ is how often that pair occurs in adjacent positions. Over every candidate operation, the number of newly equal adjacent pairs is the maximum of these counts, $mx$. Skipping the operation leaves $mx=0$. The answer is $\textit{ans}+mx$.

The time complexity is $O(n)$, and the space complexity is $O(n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化相邻相等数 ans=0 与异值对最大频次 mx=0"]
    A --> B["顺序遍历相邻数对 (nums[i], nums[i+1])"]
    B --> C{"两数是否相等?"}
    C -->|"是"| D["相等对不受全局替换影响, ans 加 1"]
    C -->|"否"| E["规范有序对 (min, max) 存入哈希表累加并更新 mx"]
    D --> F{"遍历结束?"}
    E --> F
    F -->|"否"| B
    F -->|"是"| Z(["返回 ans + mx"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4066 Maximum Equal Adjacent Pairs After at Most One Replacement.js](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxEqualAdjacentPairs(nums) {
    const cnt = new Map();
    let ans = 0;
    let mx = 0;
    for(let i = 0; i + 1 < nums.length; i++){
        let x = nums[i];
        let y = nums[i + 1];
        if (x === y) {
            ans++;
        } else {
            if (x > y) {
                [x, y] = [
                    y,
                    x
                ];
            }
            const key = BigInt(x) << 30n | BigInt(y);
            cnt.set(key, (cnt.get(key) || 0) + 1);
            mx = Math.max(mx, cnt.get(key));
        }
    }
    ans += mx;
    return ans;
}
```

### Go

> 源码：[4066 Maximum Equal Adjacent Pairs After at Most One Replacement.go](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.go)

```go
// @desc see:https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/

func maxEqualAdjacentPairs(nums []int) int {
	cnt := map[int64]int{}
	ans, mx := 0, 0

	for i := 0; i+1 < len(nums); i++ {
		x, y := nums[i], nums[i+1]
		if x == y {
			ans++
		} else {
			if x > y {
				x, y = y, x
			}
			key := int64(x)<<30 | int64(y)
			cnt[key]++
			if cnt[key] > mx {
				mx = cnt[key]
			}
		}
	}
	ans += mx
	return ans
}
```

### Rust

> 源码：[4066 Maximum Equal Adjacent Pairs After at Most One Replacement.rs](./4066%20Maximum%20Equal%20Adjacent%20Pairs%20After%20at%20Most%20One%20Replacement.rs)

```rust
// @desc see:https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/

use std::cmp::Ordering;
use std::collections::HashMap;

impl Solution {
    pub fn max_equal_adjacent_pairs(nums: Vec<i32>) -> i32 {
        let nums = nums.into_iter().map(i32::cast_unsigned).collect::<Vec<_>>();
        let mut counts = HashMap::<_, u32>::new();
        let mut equal_pairs = 0;
        let mut max_diff_pairs = 0;

        for &[x, y] in nums.array_windows::<2>() {
            let pair = match x.cmp(&y) {
                Ordering::Less => (x, y),
                Ordering::Equal => {
                    equal_pairs += 1;

                    continue;
                }
                Ordering::Greater => (y, x),
            };

            max_diff_pairs = max_diff_pairs.max(*counts.entry(pair).and_modify(|count| *count += 1).or_insert(1));
        }

        (equal_pairs + max_diff_pairs).cast_signed()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #4066](https://leetcode.cn/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/) · [LeetCode #4066](https://leetcode.com/problems/maximum-equal-adjacent-pairs-after-at-most-one-replacement/description/)。
