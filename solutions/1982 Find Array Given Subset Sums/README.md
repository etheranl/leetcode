# [1982. 从子集的和还原数组 (Find Array Given Subset Sums)](https://leetcode.cn/problems/find-array-given-subset-sums/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`哈希表`、`计数`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/find-array-given-subset-sums/description/) · [LeetCode 英文题面](https://leetcode.com/problems/find-array-given-subset-sums/description/) | 源码：[JavaScript](./1982%20Find%20Array%20Given%20Subset%20Sums.js) · [Go](./1982%20Find%20Array%20Given%20Subset%20Sums.go) · [Rust](./1982%20Find%20Array%20Given%20Subset%20Sums.rs)

## 题目描述

<p>存在一个未知数组需要你进行还原，给你一个整数 <code>n</code> 表示该数组的长度。另给你一个数组 <code>sums</code> ，由未知数组中全部 <code>2<sup>n</sup></code> 个 <strong>子集的和</strong> 组成（子集中的元素没有特定的顺序）。</p>

<p>返回一个长度为 <code>n</code> 的数组<em> </em><code>ans</code><em> </em>表示还原得到的未知数组。如果存在 <strong>多种</strong> 答案，只需返回其中 <strong>任意一个</strong> 。</p>

<p>如果可以由数组 <code>arr</code> 删除部分元素（也可能不删除或全删除）得到数组 <code>sub</code> ，那么数组 <code>sub</code> 就是数组 <code>arr</code> 的一个<strong> 子集</strong> 。<code>sub</code> 的元素之和就是 <code>arr</code> 的一个 <strong>子集的和</strong> 。一个空数组的元素之和为 <code>0</code> 。</p>

<p><strong>注意：</strong>生成的测试用例将保证至少存在一个正确答案。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 3, sums = [-3,-2,-1,0,0,1,2,3]
<strong>输出：</strong>[1,2,-3]
<strong>解释：</strong>[1,2,-3] 能够满足给出的子集的和：
- []：和是 0
- [1]：和是 1
- [2]：和是 2
- [1,2]：和是 3
- [-3]：和是 -3
- [1,-3]：和是 -2
- [2,-3]：和是 -1
- [1,2,-3]：和是 0
注意，[1,2,-3] 的任何排列和 [-1,-2,3] 的任何排列都会被视作正确答案。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2, sums = [0,0,0,0]
<strong>输出：</strong>[0,0]
<strong>解释：</strong>唯一的正确答案是 [0,0] 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>n = 4, sums = [0,0,5,5,4,-1,4,9,9,-1,4,3,4,8,3,8]
<strong>输出：</strong>[0,-1,4,5]
<strong>解释：</strong>[0,-1,4,5] 能够满足给出的子集的和。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 15</code></li>
	<li><code>sums.length == 2<sup>n</sup></code></li>
	<li><code>-10<sup>4</sup> &lt;= sums[i] &lt;= 10<sup>4</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：有序集合

> **思考**
>
> 给定 $2^n$ 个子集和，要还原原数组。和可能为负，先整体平移使最小者为 $0$，有序集合中下一个最小元必是数组中尚未确定的正元素。
>
> 每确定一个数，就从多重集中删去「旧子集和加上该数」的那些和。最后若平移量本身是某子集和，则把对应元素取负还原。

把子集和平移到非负，用有序集合反复取出当前最小元素作为数组下一项。

## Solution Explanation (English)

### Solution 1: Ordered Set

> **Thinking**
>
> We are given all $2^n$ subset sums and must recover the array. Shift so the smallest sum is $0$; the next smallest in a sorted multiset is a still-unknown positive element.
>
> Each new value deletes every old sum plus that value. If the shift itself is a subset sum, negate those elements to undo the translation.

Shift subset sums to be non-negative, then repeatedly take the smallest remaining sum as the next value.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入 n 与子集和数组 sums"]) --> A["将 sums 升序排序，循环直至还原出 n 个数"]
    A --> B["取候选元素 d = sums[1] - sums[0]，按频次表配对"]
    B --> C["拆分 sums 为不含 d 的 s0 与含 d 的 s1"]
    C --> D{"0 是否存在于不含 d 的子集 s0 中?"}
    D -->|"是"| E["确认元素 +d，令 sums = s0"]
    D -->|"否"| F["确认元素 -d，令 sums = s1"]
    E --> G{"已还原满 n 个数?"}
    F --> G
    G -->|"否"| B
    G -->|"是"| Z(["返回原数组 result"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1982 Find Array Given Subset Sums.js](./1982%20Find%20Array%20Given%20Subset%20Sums.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/find-array-given-subset-sums/description/
 */

/**
* @param {number} n
* @param {number[]} sums
* @return {number[]}
*/
var recoverArray = function(n, sums) {
  sums.sort((a, b) => a - b);

  const result = [];
  while (result.length < n) {
    const diff = sums[1] - sums[0];

    const withNum = [];
    const withoutNum = [];
    const freq = new Map();
    for (const sum of sums) {
      freq.set(sum, (freq.get(sum) || 0) + 1);
    }

    for (const sum of sums) {
      if (freq.get(sum) > 0) {
        freq.set(sum, freq.get(sum) - 1);

        if (freq.get(sum + diff) > 0) {
          freq.set(sum + diff, freq.get(sum + diff) - 1);
          withoutNum.push(sum);
          withNum.push(sum + diff);
        } else {
          return [];
        }
      }
    }

    if (withoutNum.includes(0)) {
      result.push(diff);
      sums = withoutNum;
    } else {
      result.push(-diff);
      sums = withNum;
    }
  }

  return result;
};
```

### Go

> 源码：[1982 Find Array Given Subset Sums.go](./1982%20Find%20Array%20Given%20Subset%20Sums.go)

```go
// @desc see:https://leetcode.com/problems/find-array-given-subset-sums/description/

func recoverArray(n int, sums []int) []int {
	m := -slices.Min(sums)
	rbt := redblacktree.NewWithIntComparator()
	merge := func(key int, value int) {
		if v, ok := rbt.Get(key); ok {
			nxt := v.(int) + value
			if nxt == 0 {
				rbt.Remove(key)
			} else {
				rbt.Put(key, nxt)
			}
		} else {
			rbt.Put(key, value)
		}
	}
	for _, x := range sums {
		merge(x+m, 1)
	}
	ans := make([]int, n)
	merge(ans[0], -1)
	ans[0] = rbt.Left().Key.(int)
	for i := 1; i < n; i++ {
		for j := 0; j < 1<<i; j++ {
			if j>>(i-1)&1 == 1 {
				s := 0
				for k := 0; k < i; k++ {
					if j>>k&1 == 1 {
						s += ans[k]
					}
				}
				merge(s, -1)
			}
		}
		ans[i] = rbt.Left().Key.(int)
	}
	for i := 0; i < 1<<n; i++ {
		s := 0
		for j := 0; j < n; j++ {
			if i>>j&1 == 1 {
				s += ans[j]
			}
		}
		if s == m {
			for j := 0; j < n; j++ {
				if i>>j&1 == 1 {
					ans[j] = -ans[j]
				}
			}
			break
		}
	}
	return ans

}
```

### Rust

> 源码：[1982 Find Array Given Subset Sums.rs](./1982%20Find%20Array%20Given%20Subset%20Sums.rs)

```rust
// @desc see:https://leetcode.com/problems/find-array-given-subset-sums/description/

impl Solution {
    pub fn recover_array(n: i32, sums: Vec<i32>) -> Vec<i32> {
        let n = n as u8;
        let mut sums = sums;

        sums.sort_unstable();

        let mut zero = 0;

        (0..n)
            .map(|_| {
                let [min_1, min_2] = sums[..2].try_into().ok().unwrap();
                let mut diff = min_2 - min_1;

                // +---------------+-------------------+---------+-----------+
                // | fully matched | partially matched | checked | unchecked |
                // +---------------+-------------------+---------+-----------+

                let half = sums.len() / 2;
                let mut fully_matched = 1;
                let mut i = 2;

                for all_matched in 1..half {
                    while fully_matched < all_matched && sums[i] - sums[fully_matched] == diff {
                        fully_matched += 1;
                        i += 1;
                    }

                    sums[all_matched] = sums[i];
                    i += 1;
                }

                sums.truncate(half);

                if sums.binary_search(&zero).is_err() {
                    zero -= diff;
                    diff = -diff;
                }

                diff
            })
            .collect()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1982](https://leetcode.cn/problems/find-array-given-subset-sums/description/) · [LeetCode #1982](https://leetcode.com/problems/find-array-given-subset-sums/description/)。
