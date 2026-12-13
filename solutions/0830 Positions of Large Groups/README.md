# [830. 较大分组的位置 (Positions of Large Groups)](https://leetcode.cn/problems/positions-of-large-groups/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/positions-of-large-groups/description/) · [LeetCode 英文题面](https://leetcode.com/problems/positions-of-large-groups/description/) | 源码：[JavaScript](./830%20Positions%20of%20Large%20Groups.js) · [Go](./830%20Positions%20of%20Large%20Groups.go) · [Rust](./830%20Positions%20of%20Large%20Groups.rs)

## 题目描述

<p>在一个由小写字母构成的字符串 <code>s</code> 中，包含由一些连续的相同字符所构成的分组。</p>

<p>例如，在字符串 <code>s = "abbxxxxzyy"</code> 中，就含有 <code>"a"</code>, <code>"bb"</code>, <code>"xxxx"</code>, <code>"z"</code> 和 <code>"yy"</code> 这样的一些分组。</p>

<p>分组可以用区间 <code>[start, end]</code> 表示，其中 <code>start</code> 和 <code>end</code> 分别表示该分组的起始和终止位置的下标。上例中的 <code>"xxxx"</code> 分组用区间表示为 <code>[3,6]</code> 。</p>

<p>我们称所有包含大于或等于三个连续字符的分组为 <strong>较大分组</strong> 。</p>

<p>找到每一个 <strong>较大分组</strong> 的区间，<strong>按起始位置下标递增顺序排序后</strong>，返回结果。</p>

<p> </p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>s = "abbxxxxzzy"
<strong>输出：</strong>[[3,6]]
<strong>解释</strong><strong>：</strong><code>"xxxx" 是一个起始于 3 且终止于 6 的较大分组</code>。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>s = "abc"
<strong>输出：</strong>[]
<strong>解释：</strong>"a","b" 和 "c" 均不是符合要求的较大分组。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>s = "abcdddeeeeaabbbcd"
<strong>输出：</strong>[[3,5],[6,9],[12,14]]
<strong>解释：</strong>较大分组为 "ddd", "eeee" 和 "bbb"</pre>

<p><strong>示例 4：</strong></p>

<pre>
<strong>输入：</strong>s = "aba"
<strong>输出：</strong>[]
</pre>

 

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 <= s.length <= 1000</code></li>
	<li><code>s</code> 仅含小写英文字母</li>
</ul>

## 解题思路（中文）

### 方法一：双指针

> **思考**
>
> 大分组是长度至少为 $3$ 的连续相同字母段。串由小写字母组成，一次扫描找出所有这样的区间即可。
>
> 双指针圈定每一段，长度达到 $3$ 则记下起止下标，然后跳到下一段。

我们用双指针 $i$ 和 $j$ 找到每个分组的起始位置和终止位置，然后判断分组长度是否大于等于 $3$，若是则将其加入结果数组。

时间复杂度 $O(n)$。其中 $n$ 为字符串 $s$ 的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers

> **Thinking**
>
> A large group is a run of the same letter with length at least $3$. One scan of the lowercase string finds every such interval.
>
> Two pointers mark each run; if its length is at least $3$, record the endpoints and jump to the next run.

We use two pointers $i$ and $j$ to find the start and end positions of each group, then check if the group length is greater than or equal to $3$. If so, we add it to the result array.

The time complexity is $O(n)$, where $n$ is the length of the string $s$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入字符串 s"]) --> A["初始化分组起点指针 i = 0"]
    A --> B["右移指针 j 直到 s[j] ≠ s[i] 或到达串尾"]
    B --> C{"连续相同段长度 j - i ≥ 3?"}
    C -->|"是"| D["将区间 [i, j - 1] 收入结果"]
    C -->|"否"| E["跳过非较大分组"]
    D --> F["令 i = j，若 i 小于 n 继续下一段"]
    E --> F
    F --> Z(["遍历完成后返回区间列表"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[830 Positions of Large Groups.js](./830%20Positions%20of%20Large%20Groups.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/positions-of-large-groups/description/
 */

/**
 * @param {string} s
 * @return {number[][]}
 */
function largeGroupPositions(s) {
    const n = s.length;
    const ans = [];
    for(let i = 0; i < n;){
        let j = i;
        while(j < n && s[j] === s[i]){
            ++j;
        }
        if (j - i >= 3) {
            ans.push([
                i,
                j - 1
            ]);
        }
        i = j;
    }
    return ans;
}
```

### Go

> 源码：[830 Positions of Large Groups.go](./830%20Positions%20of%20Large%20Groups.go)

```go
// @desc see:https://leetcode.com/problems/positions-of-large-groups/description/

func largeGroupPositions(s string) [][]int {
	i, n := 0, len(s)
	ans := [][]int{}
	for i < n {
		j := i
		for j < n && s[j] == s[i] {
			j++
		}
		if j-i >= 3 {
			ans = append(ans, []int{i, j - 1})
		}
		i = j
	}
	return ans
}
```

### Rust

> 源码：[830 Positions of Large Groups.rs](./830%20Positions%20of%20Large%20Groups.rs)

```rust
// @desc see:https://leetcode.com/problems/positions-of-large-groups/description/

impl Solution {
    fn iter_chunks(values: &[u8], mut f: impl FnMut(usize, usize)) {
        let mut prev = values[0];
        let mut start = 0;
        let mut i = 1;

        while let Some(&value) = values.get(i) {
            if value != prev {
                f(start, i);

                prev = value;
                start = i;
            }

            i += 1;
        }

        f(start, i);
    }

    pub fn large_group_positions(s: String) -> Vec<Vec<i32>> {
        let mut result = Vec::new();

        Self::iter_chunks(s.as_bytes(), |start, end| {
            if end - start > 2 {
                result.push(vec![start as _, end as i32 - 1]);
            }
        });

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #830](https://leetcode.cn/problems/positions-of-large-groups/description/) · [LeetCode #830](https://leetcode.com/problems/positions-of-large-groups/description/)。
