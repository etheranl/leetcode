# [996. 平方数组的数目 (Number of Squareful Arrays)](https://leetcode.cn/problems/number-of-squareful-arrays/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`、`哈希表`、`数学`、`动态规划`、`回溯`、`位掩码`
>
> [力扣中文题面](https://leetcode.cn/problems/number-of-squareful-arrays/description/) · [LeetCode 英文题面](https://leetcode.com/problems/number-of-squareful-arrays/description/) | 源码：[JavaScript](./996%20Number%20of%20Squareful%20Arrays.js) · [Go](./996%20Number%20of%20Squareful%20Arrays.go) · [Rust](./996%20Number%20of%20Squareful%20Arrays.rs)

## 题目描述

<p>如果一个数组的任意两个相邻元素之和都是 <strong>完全平方数 </strong>，则该数组称为 <strong>平方数组 </strong>。</p>

<p>给定一个整数数组 <code>nums</code>，返回所有属于 <strong>平方数组 </strong>的 <code>nums</code> 的排列数量。</p>

<p>如果存在某个索引 <code>i</code> 使得 <code>perm1[i] != perm2[i]</code>，则认为两个排列 <code>perm1</code> 和 <code>perm2</code> 不同。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<strong>输入：</strong>nums = [1,17,8]
<strong>输出：</strong>2
<strong>解释：</strong>[1,8,17] 和 [17,8,1] 是有效的排列。
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<strong>输入：</strong>nums = [2,2,2]
<strong>输出：</strong>1
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 12</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：二进制状态压缩 + 动态规划

> **思考**
>
> 排列使每对相邻和为完全平方。 $n\le 12$，可用子集 DP。 $f[S][j]$ 表示用完集合 $S$、止于 $j$ 的方案；仅当 $\textit{nums}[j]+\textit{nums}[k]$ 为平方时从 $k$ 转移。相同数字会被不同下标重复计数，最后除以各值频数的阶乘。

注意到，数组 $\textit{nums}$ 的长度 $n$ 不超过 $12$，因此我们可以用一个二进制数表示当前所选的数字的状态，若第 $i$ 位为 $1$，则表示当前选择了第 $i$ 个数字，否则表示当前没有选择第 $i$ 个数字。

我们定义 $f[i][j]$ 表示当前所选的数字的状态为 $i$，且最后一个数字为 $\textit{nums}[j]$ 的方案数。那么答案就是 $\sum_{j=0}^{n-1} f[2^n-1][j]$。由于最后求解的是排列数，因此还需要除以每个数字出现的次数的阶乘。

接下来，我们考虑如何进行状态转移。

假设当前所选的数字的状态为 $i$，最后一个数字为 $\textit{nums}[j]$，那么我们可以枚举 $i$ 的每一位为 $1$ 的数字作为倒数第二个数，不妨设为 $\textit{nums}[k]$，那么我们只需要判断 $\textit{nums}[j]+\textit{nums}[k]$ 是否为完全平方数即可，若是，方案数 $f[i][j]$ 就可以加上 $f[i \oplus 2^j][k]$，其中 $i \oplus 2^j$ 表示将 $i$ 的第 $j$ 位取反，即表示将 $\textit{nums}[j]$ 从当前所选的数字中去除。

最后，我们还需要除以每个数字出现的次数的阶乘，因为我们在枚举 $i$ 的每一位为 $1$ 的数字时，可能会重复计算某些排列，因此需要除以每个数字出现的次数的阶乘。

时间复杂度 $O(2^n n^2))$，空间复杂度 $O(2^n n)$。其中 $n$ 为数组 $\textit{nums}$ 的长度。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Count permutations where every adjacent sum is a perfect square. $n\le 12$, so subset DP fits. $f[S][j]$ is the number of ways to use $S$ and end at $j$; transfer from $k$ only when $\textit{nums}[j]+\textit{nums}[k]$ is square. Identical values are over-counted by index, so divide by the factorial of each frequency.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数组 nums"]) --> A["对 nums 升序排序以去重"]
    A --> B["回溯枚举排列位置 idx, 维护 used 数组"]
    B --> C{"跳过同层重复元素: used[i-1] 未用且相等?"}
    C -->|"是"| B
    C -->|"否"| D{"前一项与当前项之和为完全平方数?"}
    D -->|"否"| B
    D -->|"是"| E["标记 used[i] 并递归 idx + 1, 到终点计数加 1"]
    E --> Z(["返回合法排列总数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[996 Number of Squareful Arrays.js](./996%20Number%20of%20Squareful%20Arrays.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/number-of-squareful-arrays/description/
 */

/**
 * @param {number[]} nums
 * @return {number}
 */
var numSquarefulPerms = function(nums) {
  nums.sort((a, b) => a - b);
  const length = nums.length;
  const used = new Array(length).fill(false);
  let result = 0;

  generatePermutations(0, length);
  return result;

  function isPerfectSquare(num) {
    const sqrt = Math.sqrt(num);
    return Number.isInteger(sqrt);
  }

  function generatePermutations(prevNum, remaining) {
    if (remaining === 0) {
      result++;
      return;
    }

    for (let i = 0; i < length; i++) {
      if (!used[i] && (i === 0 || nums[i] !== nums[i-1] || used[i-1])
          && (remaining === length || isPerfectSquare(prevNum + nums[i]))) {
        used[i] = true;
        generatePermutations(nums[i], remaining - 1);
        used[i] = false;
      }
    }
  }
};
```

### Go

> 源码：[996 Number of Squareful Arrays.go](./996%20Number%20of%20Squareful%20Arrays.go)

```go
// @desc see:https://leetcode.com/problems/number-of-squareful-arrays/description/

func numSquarefulPerms(nums []int) (ans int) {
	n := len(nums)
	f := make([][]int, 1<<n)
	for i := range f {
		f[i] = make([]int, n)
	}
	for j := range nums {
		f[1<<j][j] = 1
	}
	for i := 0; i < 1<<n; i++ {
		for j := 0; j < n; j++ {
			if i>>j&1 == 1 {
				for k := 0; k < n; k++ {
					if i>>k&1 == 1 && k != j {
						s := nums[j] + nums[k]
						t := int(math.Sqrt(float64(s)))
						if t*t == s {
							f[i][j] += f[i^(1<<j)][k]
						}
					}
				}
			}
		}
	}
	for j := 0; j < n; j++ {
		ans += f[(1<<n)-1][j]
	}
	g := [13]int{1}
	for i := 1; i < 13; i++ {
		g[i] = g[i-1] * i
	}
	cnt := map[int]int{}
	for _, x := range nums {
		cnt[x]++
	}
	for _, v := range cnt {
		ans /= g[v]
	}
	return
}
```

### Rust

> 源码：[996 Number of Squareful Arrays.rs](./996%20Number%20of%20Squareful%20Arrays.rs)

```rust
// @desc see:https://leetcode.com/problems/number-of-squareful-arrays/description/

use std::mem;

impl Solution {
    fn is_perfect_square(value: u32) -> bool {
        value.isqrt().pow(2) == value
    }

    fn shift_left(first: &mut i32, rest: &mut [i32]) {
        let saved_first = *first;
        let mut prev = first;

        for value in rest {
            *prev = *value;
            prev = value;
        }

        *prev = saved_first;
    }

    fn dfs(first: i32, rest: &mut [i32], result: &mut i32) {
        if let Some((second, rest)) = rest.split_first_mut() {
            if Self::is_perfect_square((first + *second).cast_unsigned()) {
                Self::dfs(*second, rest, result);
            }

            for i in 0..rest.len() {
                let candidate = &mut rest[i];

                if *candidate != *second {
                    mem::swap(second, candidate);

                    if Self::is_perfect_square((first + *second).cast_unsigned()) {
                        Self::dfs(*second, rest, result);
                    }
                }
            }

            Self::shift_left(second, rest);
        } else {
            *result += 1;
        }
    }

    pub fn num_squareful_perms(nums: Vec<i32>) -> i32 {
        let mut nums = nums;

        nums.sort_unstable();

        let mut result = 0;
        let (first, rest) = nums.split_first_mut().unwrap();
        let mut first = *first;

        Self::dfs(first, rest, &mut result);

        for i in 0..rest.len() {
            let candidate = &mut rest[i];

            if *candidate != first {
                mem::swap(&mut first, candidate);
                Self::dfs(first, rest, &mut result);
            }
        }

        result
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #996](https://leetcode.cn/problems/number-of-squareful-arrays/description/) · [LeetCode #996](https://leetcode.com/problems/number-of-squareful-arrays/description/)。
