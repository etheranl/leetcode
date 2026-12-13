# [870. 优势洗牌 (Advantage Shuffle)](https://leetcode.cn/problems/advantage-shuffle/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/advantage-shuffle/description/) · [LeetCode 英文题面](https://leetcode.com/problems/advantage-shuffle/description/) | 源码：[JavaScript](./870%20Advantage%20Shuffle.js) · [Go](./870%20Advantage%20Shuffle.go) · [Rust](./870%20Advantage%20Shuffle.rs)

## 题目描述

<p>给定两个长度相等的数组&nbsp;<code>nums1</code>&nbsp;和&nbsp;<code>nums2</code>，<code>nums1</code>&nbsp;相对于 <code>nums2</code> 的<em>优势</em>可以用满足&nbsp;<code>nums1[i] &gt; nums2[i]</code>&nbsp;的索引 <code>i</code>&nbsp;的数目来描述。</p>

<p>返回 <code>nums1</code> 的&nbsp;<strong>任意&nbsp;</strong>排列，使其相对于 <code>nums2</code>&nbsp;的优势最大化。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [2,7,11,15], nums2 = [1,10,4,11]
<strong>输出：</strong>[2,11,7,15]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums1 = [12,24,8,32], nums2 = [13,25,32,11]
<strong>输出：</strong>[24,32,8,12]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums1.length &lt;= 10<sup>5</sup></code></li>
	<li><code>nums2.length == nums1.length</code></li>
	<li><code>0 &lt;= nums1[i], nums2[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心 + 排序

> **思考**
>
> 重排 $\textit{nums1}$ 使严格大于 $\textit{nums2}$ 对应位的个数最多。田忌赛马： $n\le 10^5$，应对 $\textit{nums2}$ 从大到小，能赢就用最小能赢的，否则用全局最小去填。
>
> 将 $\textit{nums1}$ 排序、 $\textit{nums2}$ 按下标排序后双指针：当前最小值打得过则打最弱对手，否则送给当前最强对手。

类似田忌赛马。将 $\textit{nums1}$, $\textit{nums2}$ 按照升序排列。然后遍历 $\textit{nums1}$ 中的每个元素 $v$，若在 $\textit{nums2}[i..j]$ 中找不到比 $v$ 小的，则将 $v$ 与当前 $\textit{nums2}[i..j]$ 中的最大元素匹配。

时间复杂度 $O(n \log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Permute $\textit{nums1}$ to maximize positions strictly larger than $\textit{nums2}$. This is Tian Ji’s horse race: $n\le 10^5$, so against $\textit{nums2}$ from weak to strong, win with the smallest sufficient value, otherwise dump the global minimum.
>
> Sort $\textit{nums1}$ and $\textit{nums2}$ (keeping indices). A two-pointer pass assigns the current minimum to the weakest winnable foe, or to the current strongest foe if it cannot win.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 nums1 与 nums2"]) --> A["升序排序 nums1，按值升序排列 nums2 下标 idx"]
    A --> B["设左右指针 left = 0, right = n - 1，遍历 nums1 中 v"]
    B --> C{"v 大于 nums2[idx[left]]?"}
    C -->|"是"| D["胜过最弱对手：填入 ans[idx[left++]] = v"]
    C -->|"否"| E["垫底消耗最强对手：填入 ans[idx[right--]] = v"]
    D --> F{"还有剩余元素?"}
    E --> F
    F -->|"是"| B
    F -->|"否"| Z(["返回优势重排数组 ans"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[870 Advantage Shuffle.js](./870%20Advantage%20Shuffle.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/advantage-shuffle/description/
 */

/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number[]}
 */
function advantageCount(nums1, nums2) {
    const n = nums1.length;
    const idx = Array.from({
        length: n
    }, (_, i)=>i);
    idx.sort((i, j)=>nums2[i] - nums2[j]);
    nums1.sort((a, b)=>a - b);
    const ans = new Array(n).fill(0);
    let left = 0;
    let right = n - 1;
    for(let i = 0; i < n; i++){
        if (nums1[i] > nums2[idx[left]]) {
            ans[idx[left]] = nums1[i];
            left++;
        } else {
            ans[idx[right]] = nums1[i];
            right--;
        }
    }
    return ans;
}
```

### Go

> 源码：[870 Advantage Shuffle.go](./870%20Advantage%20Shuffle.go)

```go
// @desc see:https://leetcode.com/problems/advantage-shuffle/description/

func advantageCount(nums1 []int, nums2 []int) []int {
	n := len(nums1)
	t := make([][]int, n)
	for i, v := range nums2 {
		t[i] = []int{v, i}
	}
	sort.Slice(t, func(i, j int) bool {
		return t[i][0] < t[j][0]
	})
	sort.Ints(nums1)
	ans := make([]int, n)
	i, j := 0, n-1
	for _, v := range nums1 {
		if v <= t[i][0] {
			ans[t[j][1]] = v
			j--
		} else {
			ans[t[i][1]] = v
			i++
		}
	}
	return ans
}
```

### Rust

> 源码：[870 Advantage Shuffle.rs](./870%20Advantage%20Shuffle.rs)

```rust
// @desc see:https://leetcode.com/problems/advantage-shuffle/description/

impl Solution {
    pub fn advantage_count(mut nums1: Vec<i32>, nums2: Vec<i32>) -> Vec<i32> {
        let n = nums1.len();
        let mut idx = (0..n).collect::<Vec<usize>>();
        idx.sort_by(|&i, &j| nums2[i].cmp(&nums2[j]));
        nums1.sort();
        let mut res = vec![0; n];
        let mut left = 0;
        let mut right = n - 1;
        for &num in nums1.iter() {
            if num > nums2[idx[left]] {
                res[idx[left]] = num;
                left += 1;
            } else {
                res[idx[right]] = num;
                right -= 1;
            }
        }
        res
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #870](https://leetcode.cn/problems/advantage-shuffle/description/) · [LeetCode #870](https://leetcode.com/problems/advantage-shuffle/description/)。
