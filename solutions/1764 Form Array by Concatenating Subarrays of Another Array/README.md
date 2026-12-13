# [1764. 通过连接另一个数组的子数组得到一个数组 (Form Array by Concatenating Subarrays of Another Array)](https://leetcode.cn/problems/form-array-by-concatenating-subarrays-of-another-array/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`双指针`、`字符串匹配`、`KMP 算法`
>
> [力扣中文题面](https://leetcode.cn/problems/form-array-by-concatenating-subarrays-of-another-array/description/) · [LeetCode 英文题面](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/description/) | 源码：[JavaScript](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.js) · [Go](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.go) · [Rust](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.rs)

## 题目描述

<p>给你一个长度为 <code>n</code> 的二维整数数组 <code>groups</code> ，同时给你一个整数数组 <code>nums</code> 。</p>

<p>你是否可以从 <code>nums</code> 中选出 <code>n</code> 个 <strong>不相交</strong> 的子数组，使得第 <code>i</code> 个子数组与 <code>groups[i]</code> （下标从 <strong>0</strong> 开始）完全相同，且如果 <code>i > 0</code> ，那么第 <code>(i-1)</code> 个子数组在 <code>nums</code> 中出现的位置在第 <code>i</code> 个子数组前面。（也就是说，这些子数组在 <code>nums</code> 中出现的顺序需要与 <code>groups</code> 顺序相同）</p>

<p>如果你可以找出这样的 <code>n</code> 个子数组，请你返回 <code>true</code> ，否则返回 <code>false</code> 。</p>

<p>如果不存在下标为 <code>k</code> 的元素 <code>nums[k]</code> 属于不止一个子数组，就称这些子数组是 <strong>不相交</strong> 的。子数组指的是原数组中连续元素组成的一个序列。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<b>输入：</b>groups = [[1,-1,-1],[3,-2,0]], nums = [1,-1,0,1,-1,-1,3,-2,0]
<b>输出：</b>true
<b>解释：</b>你可以分别在 nums 中选出第 0 个子数组 [1,-1,0,<strong>1,</strong><strong>-1,</strong><strong>-1</strong>,3,-2,0] 和第 1 个子数组 [1,-1,0,1,-1,-1,<strong>3,</strong><strong>-2,0</strong>] 。
这两个子数组是不相交的，因为它们没有任何共同的元素。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<b>输入：</b>groups = [[10,-2],[1,2,3,4]], nums = [1,2,3,4,10,-2]
<b>输出：</b>false
<strong>解释：</strong>选择子数组 [<strong>1,2,3,4</strong>,10,-2] 和 [1,2,3,4,<strong>10,-2</strong>] 是不正确的，因为它们出现的顺序与 groups 中顺序不同。
[10,-2] 必须出现在 [1,2,3,4] 之前。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<b>输入：</b>groups = [[1,2,3],[3,4]], nums = [7,7,1,2,3,4,7,7]
<b>输出：</b>false
<strong>解释：</strong>选择子数组 [7,7,<strong>1,2,3</strong>,4,7,7] 和 [7,7,1,2,<strong>3,4</strong>,7,7] 是不正确的，因为它们不是不相交子数组。
它们有一个共同的元素 nums[4] （下标从 0 开始）。
</pre>

<p> </p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>groups.length == n</code></li>
	<li><code>1 <= n <= 10<sup>3</sup></code></li>
	<li><code>1 <= groups[i].length, sum(groups[i].length) <= 10<sup><span style="">3</span></sup></code></li>
	<li><code>1 <= nums.length <= 10<sup>3</sup></code></li>
	<li><code>-10<sup>7</sup> <= groups[i][j], nums[k] <= 10<sup>7</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心枚举

> **思考**
>
> 要在 $\textit{nums}$ 中按顺序找到互不重叠的子数组依次匹配 $\textit{groups}$。组数与长度都很小，从左到右贪心匹配即可：能匹配当前组就消耗它，否则起点右移一格。
>
> 指针 $i$ 指向当前组、 $j$ 指向 $\textit{nums}$。切片相等则 $j$ 跳过该组长度且 $i$ 加一，否则 $j$ 加一。 $i$ 走到组数则成功。

我们贪心地枚举 $\textit{nums}$ 中每一个数 $\textit{nums}[j]$ 作为子数组的开始，判断其是否与当前 $\textit{groups}[i]$ 匹配，是则将指针 $i$ 往后移一位，将指针 $j$ 往后移动 $\textit{groups}[i].\textit{length}$ 位，否则将指针 $j$ 往后移动一位。

如果 $i$ 走到了 $\textit{groups}.\textit{length}$，说明所有的子数组都匹配上了，返回 `true`，否则返回 `false`。

时间复杂度 $O(nm)$，空间复杂度 $O(1)$。其中 $n$ 和 $m$ 分别为 $\textit{groups}$ 和 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We must match the groups in order as disjoint contiguous blocks of $\textit{nums}$. Sizes are tiny, so a left-to-right greedy scan works: consume a group when it matches, otherwise shift the start by one.
>
> Pointer $i$ is the current group and $j$ walks $\textit{nums}$. On a slice match, advance $j$ by the group length and increment $i$; otherwise increment $j$. Success is $i$ reaching the group count.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 groups 与 nums"]) --> A["初始化组指针 i = 0，数组指针 j = 0"]
    A --> B{"i 小于 groups.length 且 j ≤ nums.length?"}
    B -->|"是"| C{"nums 从 j 起的子数组等于 groups[i]?"}
    C -->|"是"| D["匹配成功: j += groups[i].length，i 加 1"]
    C -->|"否"| E["未匹配: j 加 1 后继续尝试"]
    D --> B
    E --> B
    B -->|"否"| Z(["返回 i == groups.length"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1764 Form Array by Concatenating Subarrays of Another Array.js](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/description/
 */

/**
 * @param {number[][]} groups
 * @param {number[]} nums
 * @return {boolean}
 */
var canChoose = function(groups, nums) {
  const rows = groups.map(row => ',' + row.join(',') + ',');
  const joined = `,${nums.join(',')},`;

  for (let i = 0, offset = 0; i < rows.length; i++) {
    offset = joined.indexOf(rows[i], offset);
    if (offset === -1) {
      return false;
    }
    offset += rows[i].length - 1;
  }

  return true;
};
```

### Go

> 源码：[1764 Form Array by Concatenating Subarrays of Another Array.go](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.go)

```go
// @desc see:https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/description/

func canChoose(groups [][]int, nums []int) bool {
	check := func(a, b []int, j int) bool {
		m, n := len(a), len(b)
		i := 0
		for ; i < m && j < n; i, j = i+1, j+1 {
			if a[i] != b[j] {
				return false
			}
		}
		return i == m
	}
	n, m := len(groups), len(nums)
	i := 0
	for j := 0; i < n && j < m; {
		if check(groups[i], nums, j) {
			j += len(groups[i])
			i++
		} else {
			j++
		}
	}
	return i == n
}
```

### Rust

> 源码：[1764 Form Array by Concatenating Subarrays of Another Array.rs](./1764%20Form%20Array%20by%20Concatenating%20Subarrays%20of%20Another%20Array.rs)

```rust
// @desc see:https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/description/

impl Solution {
    fn build_kmp_table(values: &[i32], target: &mut [usize]) {
        target[0] = 0;

        let mut matched = 0;
        let mut i = 1;

        while let Some(&value) = values.get(i) {
            loop {
                if value == values[matched] {
                    matched += 1;

                    break;
                } else if let Some(&next_matched) = target.get(matched.wrapping_sub(1)) {
                    matched = next_matched;
                } else {
                    break;
                }
            }

            target[i] = matched;
            i += 1;
        }
    }

    pub fn can_choose(groups: Vec<Vec<i32>>, nums: Vec<i32>) -> bool {
        let mut iter = nums.iter().copied();
        let mut kmp_table = Vec::new();

        for group in groups {
            kmp_table.resize(group.len(), 0);

            Self::build_kmp_table(&group, &mut kmp_table);

            let mut matched = 0;

            'outer: while let Some(&expected) = group.get(matched) {
                let mut expected = expected;

                loop {
                    if let Some(value) = iter.next() {
                        loop {
                            if value == expected {
                                matched += 1;

                                continue 'outer;
                            } else if let Some(&next_matched) = kmp_table.get(matched.wrapping_sub(1)) {
                                matched = next_matched;
                                expected = group[matched];
                            } else {
                                break;
                            }
                        }
                    } else {
                        return false;
                    }
                }
            }
        }

        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1764](https://leetcode.cn/problems/form-array-by-concatenating-subarrays-of-another-array/description/) · [LeetCode #1764](https://leetcode.com/problems/form-array-by-concatenating-subarrays-of-another-array/description/)。
