# [4067. 数对和受限的最长子数组 (Longest Subarray With Restricted Pair Sums)](https://leetcode.cn/problems/longest-subarray-with-restricted-pair-sums/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`滑动窗口`
>
> [力扣中文题面](https://leetcode.cn/problems/longest-subarray-with-restricted-pair-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/) | 源码：[JavaScript](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.js) · [Go](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.go) · [Rust](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.rs)

## 题目描述

<p>给你一个整数数组 <code>nums</code>。</p>

<p>如果不存在三个<strong>&nbsp;互不相同</strong>&nbsp;的下标 <code>i</code>、<code>j</code> 和 <code>k</code>，满足 <code>l &lt;= i, j, k &lt;= r</code> 且：</p>

<ul>
	<li><code>nums[i] + nums[j] == nums[k]</code></li>
</ul>

<p>则 <span data-keyword="subarray-nonempty">子数组</span> <code>nums[l..r]</code> 是<strong>&nbsp;有效</strong> 子数组。</p>

<p>返回 <code>nums</code> 中有效子数组的&nbsp;<strong>最大&nbsp;</strong>长度。</p>

<p><strong>子数组&nbsp;</strong>是数组中一个连续<strong>&nbsp;非空</strong>&nbsp;元素序列。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [2,3,5,3,2,1]</span></p>

<p><strong>输出：</strong> <span class="example-io">3</span></p>

<p><strong>解释：</strong></p>

<p>考虑子数组 <code>[3, 5, 3]</code>。由不同下标处的元素组成的数对，其元素和如下：</p>

<ul>
	<li><code>3 + 5 = 8</code></li>
	<li><code>3 + 3 = 6</code>，这里使用的是两个不同位置上的 3</li>
	<li><code>5 + 3 = 8</code></li>
</ul>

<p>这些和都不等于剩余下标处的元素，因此该子数组是有效的。</p>

<p>每个长度为 4 的子数组都包含位于不同下标处的 2、3 和 5，并且 <code>2 + 3 = 5</code>。因此，不存在更长的有效子数组，答案为 3。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><strong>输入：</strong> <span class="example-io">nums = [3,4,5,6]</span></p>

<p><strong>输出：</strong> <span class="example-io">4</span></p>

<p><strong>解释：</strong></p>

<p>由不同下标处的任意两个元素相加，得到的和分别为 7、8、9、9、10 和 11。这些值都不等于剩余下标处的元素，因此整个数组都是有效的。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>1 &lt;= nums[i] &lt;= 500</code></li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> $n\le 1000$。对每个区间再枚举三个下标检查两数之和，端点已经是两层，里面再花平方时间就过不了。
>
> 一段里已经有 $a+b=c$，包含它的更长区间同样不合法，所以右端点右移时左端点只往右走。新进来的 $x$ 破坏当前窗口，只有它等于窗口内某两数之和，或者等于某两数之差。
>
> 于是为窗口里每一对数维护和与绝对差的出现次数。 $x$ 命中其中之一，就从左端删掉元素，并撤掉它参与的数对。每个数对只加入一次、删除一次。

窗口 $\textit{nums}[l..r]$ 合法，当且仅当其中不存在三个互异下标，使两个位置上的元素之和等于第三个位置上的元素。一段不合法时，包含它的更长区间也不合法，因此右端点增大时左端点只增不减。

令 $m=\max(\textit{nums})$。 $\textit{cntS}[s]$ 是当前窗口内元素和为 $s$ 的数对个数， $\textit{cntD}[d]$ 是绝对差为 $d$ 的数对个数。和最大为 $2m$，差最大为 $m$。

右端点的值是 $x$，加入前窗口为 $[l,r)$。 $x$ 使窗口不合法，当且仅当其中已有两数之和为 $x$，或已有两数之差为 $x$。前者表示 $x$ 是和，后者表示 $x$ 是加数、另外两个元素都还在窗口里。元素都是正数，差用绝对值即可。

条件成立时取出左端元素 $y$，把 $y$ 与仍留在 $[l,r)$ 中的每个元素组成的和、差从计数里减掉，直到窗口重新合法。然后再把 $x$ 与 $[l,r)$ 中每个元素组成的和、差加进去，用 $r-l+1$ 更新答案。

每个数对在较晚的端点进入时加入，在较早的端点离开时删除。时间复杂度 $O(n^2)$，空间复杂度 $O(m)$。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> $n\le 1000$. Checking three indices inside every subarray adds another quadratic factor on top of the two endpoints and does not finish in time.
>
> Once $a+b=c$ occurs, every longer interval that contains it is also invalid, so the left end only moves right as the right end moves right. A newly added $x$ breaks the window only when it equals the sum of two values already inside, or the difference of two such values.
>
> Keep the number of pair sums and absolute differences in the window. If $x$ hits either count, delete elements from the left and remove the pairs they belong to. Each pair is inserted once and deleted once.

The window $\textit{nums}[l..r]$ is valid exactly when no three distinct indices have two elements summing to the third. An invalid segment stays invalid in every longer interval that contains it, so the left end only increases as the right end grows.

Let $m=\max(\textit{nums})$. $\textit{cntS}[s]$ is the number of pairs in the current window whose values sum to $s$, and $\textit{cntD}[d]$ is the number of pairs whose absolute difference is $d$. Sums are at most $2m$ and differences are at most $m$.

The value at the right end is $x$, and the window before it is added is $[l,r)$. Adding $x$ makes the window invalid exactly when some pair already sums to $x$, or some pair already differs by $x$. The first case means $x$ is the sum. The second means $x$ is an addend and the other two elements are still in the window. Every value is positive, so the absolute difference is enough.

While that happens, remove the left element $y$ and subtract the sums and differences of $y$ with each element that remains in $[l,r)$. After the window is valid again, add the sums and differences of $x$ with each element of $[l,r)$, and update the answer with $r-l+1$.

Each pair is inserted when the later end enters and deleted when the earlier end leaves. The time complexity is $O(n^2)$ and the space complexity is $O(m)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["初始化窗口内数对和频次 cntS 与差频次 cntD"]
    A --> B["右指针 r 读入新元素 x"]
    B --> C{"cntS[x] 大于 0 或 cntD[x] 大于 0?"}
    C -->|"是"| D["左移指针 l 并撤销移出元素参与的和差计数"]
    D --> C
    C -->|"否"| E["加入 x 与窗内元素的和差计数并更新最大窗长"]
    E --> F{"右指针到达末尾?"}
    F -->|"否"| B
    F -->|"是"| Z(["返回最长合法子数组长度"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[4067 Longest Subarray With Restricted Pair Sums.js](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
function maxSubarray(nums) {
    let mx = 0;
    for (const x of nums){
        mx = Math.max(mx, x);
    }
    const cntS = new Array(mx << 1 | 1).fill(0);
    const cntD = new Array(mx + 1).fill(0);
    let ans = 0;
    let l = 0;
    for(let r = 0; r < nums.length; r++){
        const x = nums[r];
        while(cntS[x] > 0 || cntD[x] > 0){
            const y = nums[l++];
            for(let i = l; i < r; i++){
                const z = nums[i];
                cntS[y + z]--;
                cntD[Math.abs(y - z)]--;
            }
        }
        for(let i = l; i < r; i++){
            const y = nums[i];
            cntS[x + y]++;
            cntD[Math.abs(x - y)]++;
        }
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}
```

### Go

> 源码：[4067 Longest Subarray With Restricted Pair Sums.go](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/

func maxSubarray(nums []int) int {
	mx := slices.Max(nums)

	cntS := make([]int, (mx<<1)|1)
	cntD := make([]int, mx+1)

	ans := 0
	l := 0

	for r, x := range nums {
		for cntS[x] > 0 || cntD[x] > 0 {
			y := nums[l]
			l++

			for i := l; i < r; i++ {
				z := nums[i]
				cntS[y+z]--

				d := y - z
				if d < 0 {
					d = -d
				}
				cntD[d]--
			}
		}

		for i := l; i < r; i++ {
			y := nums[i]
			cntS[x+y]++

			d := x - y
			if d < 0 {
				d = -d
			}
			cntD[d]++
		}

		ans = max(ans, r-l+1)
	}

	return ans
}
```

### Rust

> 源码：[4067 Longest Subarray With Restricted Pair Sums.rs](./4067%20Longest%20Subarray%20With%20Restricted%20Pair%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/

impl Solution {
    pub fn max_subarray(nums: Vec<i32>) -> i32 {
        let mx = *nums.iter().max().unwrap_or(&0) as usize;
        let mut cnt_s = vec![0i32; (mx << 1) | 1];
        let mut cnt_d = vec![0i32; mx + 1];

        let mut ans = 0usize;
        let mut l = 0usize;

        for (r, &x) in nums.iter().enumerate() {
            let xu = x as usize;
            while cnt_s[xu] > 0 || cnt_d[xu] > 0 {
                let y = nums[l] as usize;
                l += 1;
                for i in l..r {
                    let z = nums[i] as usize;
                    cnt_s[y + z] -= 1;
                    cnt_d[y.abs_diff(z)] -= 1;
                }
            }

            for i in l..r {
                let y = nums[i] as usize;
                cnt_s[xu + y] += 1;
                cnt_d[xu.abs_diff(y)] += 1;
            }

            ans = ans.max(r - l + 1);
        }

        ans as i32
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #4067](https://leetcode.cn/problems/longest-subarray-with-restricted-pair-sums/description/) · [LeetCode #4067](https://leetcode.com/problems/longest-subarray-with-restricted-pair-sums/description/)。
