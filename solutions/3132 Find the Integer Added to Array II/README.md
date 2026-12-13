# [3132. 找出与数组相加的整数 II (Find the Integer Added to Array II)](https://leetcode.cn/problems/find-the-integer-added-to-array-ii/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`双指针`、`枚举`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-the-integer-added-to-array-ii/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/) | 源码：[JavaScript](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.js) · [Go](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.go) · [Rust](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.rs)

## 题目描述

<p>给你两个整数数组 <code>nums1</code> 和 <code>nums2</code>。</p>

<p>如果 <code>nums1</code> 中存在两个元素，移除这两个元素并将 <code>x</code> 加到 <code>nums1</code> 剩余的所有元素上（如果 <code>x</code> 是负数，则减去 <code>x</code>），得到的数组与 <code>nums2</code> 相等，则称&nbsp;<code>nums2</code> 可以从 <code>nums1</code> 通过一个整数 <code>x</code> 到达。当两个数组包含相同的整数且频率相同时，它们被认为是 <strong>相等</strong> 的。</p>

<p>返回能够实现数组相等的 <strong>最小 </strong>整数<em> </em><code>x</code><em> </em>。</p>

<p>保证&nbsp;<code>nums1</code> 至少可以通过一个 <code>x</code> 到达 <code>nums2</code>。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1:</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums1 = [4,20,16,12,8], nums2 = [14,18,10]</p>

<p><strong>输出：</strong>-2</p>

<p><strong>解释：</strong></p>

<p>移除 <code>nums1</code> 中下标为 <code>[0,4]</code> 的两个元素，并且每个元素与 <code>-2</code> 相加后，<code>nums1</code> 变为 <code>[18,14,10]</code> ，与 <code>nums2</code> 相等。</p>
</div>

<p><strong class="example">示例 2:</strong></p>

<div class="example-block">
<p><strong>输入：</strong>nums1 = [3,5,5,3], nums2 = [7,7]</p>

<p><strong>输出：</strong>2</p>

<p><strong>解释：</strong></p>

<p>移除 <code>nums1</code> 中下标为 <code>[0,3]</code> 的两个元素，并且每个元素与 <code>2</code> 相加后，<code>nums1</code> 变为 <code>[7,7]</code> ，与 <code>nums2</code> 相等。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums1.length &lt;= 200</code></li>
	<li><code>nums2.length == nums1.length - 2</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 1000</code></li>
	<li>保证&nbsp;<code>nums1</code> 至少可以通过一个 <code>x</code> 到达 <code>nums2</code>。</li>
</ul>

## 解题思路（中文）

### 方法一：排序 + 枚举 + 双指针

> **思考**
>
> 从 $\textit{nums1}$ 删两个元素后再整体加 $x$ 得到 $\textit{nums2}$。枚举删除哪一对是 $O(n^2)$，再验证匹配。
>
> 排序后， $x$ 只能是 $\textit{nums2}[0]$ 减去 $\textit{nums1}$ 的前三个候选之一：被删的两个数若都大于最小保留值，才可能跳过前两项。
>
> 对每个候选 $x$ 用双指针扫描，统计无法对齐的个数，不超过 $2$ 则可行。取可行 $x$ 的最小值。

我们首先对数组 $\textit{nums1}$ 和 $\textit{nums2}$ 进行排序，由于我们需要从 $\textit{nums1}$ 中移除两个元素，因此我们只需要考虑 $\textit{nums1}$ 的前三个元素，分别记为 $a_1, a_2, a_3$，我们可以枚举 $\textit{nums2}$ 的第一个元素 $b_1$，那么我们可以得到 $x = b_1 - a_i$，其中 $i \in \{1, 2, 3\}$。然后我们可以通过双指针的方法来判断是否存在一个整数 $x$，使得 $\textit{nums1}$ 和 $\textit{nums2}$ 相等，取满足条件的最小的 $x$ 即可。

时间复杂度 $O(n \log n)$，空间复杂度 $O(\log n)$。其中 $n$ 为数组的长度。

## Solution Explanation (English)

### Solution 1: Sorting + Enumeration + Two Pointers

> **Thinking**
>
> Two elements are dropped from $\textit{nums1}$, then every remaining value is shifted by $x$ to match $\textit{nums2}$. Trying every deletion pair is $O(n^2)$.
>
> After sorting, $x$ must be $\textit{nums2}[0]$ minus one of the first three values of $\textit{nums1}$, because at most two leading extras can be removed.
>
> For each candidate, two pointers count mismatches; at most two are allowed. The smallest feasible $x$ is the answer.

First, we sort the arrays $\textit{nums1}$ and $\textit{nums2}$. Since we need to remove two elements from $\textit{nums1}$, we only need to consider the first three elements of $\textit{nums1}$, denoted as $a_1, a_2, a_3$. We can enumerate the first element $b_1$ of $\textit{nums2}$, then we can get $x = b_1 - a_i$, where $i \in \{1, 2, 3\}$. Then we can use the two pointers method to determine whether there exists an integer $x$ that makes $\textit{nums1}$ and $\textit{nums2}$ equal, and take the smallest $x$ that satisfies the condition.

The time complexity is $O(n \log n)$, and the space complexity is $O(\log n)$, where $n$ is the length of the array.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["升序排序两个数组"]
    A --> B["倒序枚举前三个差值候选 x = nums2[0] - nums1[2..0]"]
    B --> C["用双指针比对 nums1 与 nums2 并统计失配数 cnt"]
    C --> D{"遍历结束且失配数 cnt ≤ 2?"}
    D -->|"是"| Z(["返回首个合法的最小差值 x"])
    D -->|"否"| B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3132 Find the Integer Added to Array II.js](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
function minimumAddedInteger(nums1, nums2) {
    nums1.sort((a, b)=>a - b);
    nums2.sort((a, b)=>a - b);
    const f = (x)=>{
        let [i, j, cnt] = [
            0,
            0,
            0
        ];
        while(i < nums1.length && j < nums2.length){
            if (nums2[j] - nums1[i] !== x) {
                ++cnt;
            } else {
                ++j;
            }
            ++i;
        }
        return cnt <= 2;
    };
    let ans = Infinity;
    for(let i = 0; i < 3; ++i){
        const x = nums2[0] - nums1[i];
        if (f(x)) {
            ans = Math.min(ans, x);
        }
    }
    return ans;
}
```

### Go

> 源码：[3132 Find the Integer Added to Array II.go](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.go)

```go
// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/

func minimumAddedInteger(nums1 []int, nums2 []int) int {
	sort.Ints(nums1)
	sort.Ints(nums2)
	ans := 1 << 30
	f := func(x int) bool {
		i, j, cnt := 0, 0, 0
		for i < len(nums1) && j < len(nums2) {
			if nums2[j]-nums1[i] != x {
				cnt++
			} else {
				j++
			}
			i++
		}
		return cnt <= 2
	}
	for _, a := range nums1[:3] {
		x := nums2[0] - a
		if f(x) {
			ans = min(ans, x)
		}
	}
	return ans
}
```

### Rust

> 源码：[3132 Find the Integer Added to Array II.rs](./3132%20Find%20the%20Integer%20Added%20to%20Array%20II.rs)

```rust
// @desc see:https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/

impl Solution {
    pub fn minimum_added_integer(mut nums1: Vec<i32>, mut nums2: Vec<i32>) -> i32 {
        nums1.sort_unstable();
        nums2.sort_unstable();

        let check = |x: i32| -> bool {
            let (mut i, mut j, mut cnt) = (0usize, 0usize, 0);
            while i < nums1.len() && j < nums2.len() {
                if nums2[j] - nums1[i] != x {
                    cnt += 1;
                } else {
                    j += 1;
                }
                i += 1;
            }
            cnt <= 2
        };

        let mut ans = i32::MAX;
        for &a in &nums1[..3] {
            let x = nums2[0] - a;
            if check(x) {
                ans = ans.min(x);
            }
        }
        ans
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #3132](https://leetcode.cn/problems/find-the-integer-added-to-array-ii/description/) · [LeetCode #3132](https://leetcode.com/problems/find-the-integer-added-to-array-ii/description/)。
