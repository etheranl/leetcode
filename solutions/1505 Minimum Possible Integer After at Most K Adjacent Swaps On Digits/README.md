# [1505. 最多 K 次交换相邻数位后得到的最小整数 (Minimum Possible Integer After at Most K Adjacent Swaps On Digits)](https://leetcode.cn/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`贪心`、`树状数组`、`线段树`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/) | 源码：[JavaScript](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.js) · [Go](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.go) · [Rust](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.rs)

## 题目描述

<p>给定一个字符串&nbsp;<code>num</code> 表示非常大的整数和一个整数 <code>k</code>。你可以交换这个整数相邻数位的数字 <strong>最多</strong>&nbsp;<code>k</code>&nbsp;次。</p>

<p>请你返回你能得到的最小整数，并以字符串形式返回。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<p><img alt="" src="./images/q4_1.jpg" style="height:40px; width:500px" /></p>

<pre>
<strong>输入：</strong>num = "4321", k = 4
<strong>输出：</strong>"1342"
<strong>解释：</strong>4321 通过 4 次交换相邻数位得到最小整数的步骤如上图所示。
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>num = "100", k = 1
<strong>输出：</strong>"010"
<strong>解释：</strong>输出可以包含前导 0 ，但输入保证不会有前导 0 。
</pre>

<p><strong>示例 3：</strong></p>

<pre>
<strong>输入：</strong>num = "36789", k = 1000
<strong>输出：</strong>"36789"
<strong>解释：</strong>不需要做任何交换。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= num.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>num</code>&nbsp;只包含&nbsp;<strong>数字</strong>&nbsp;且不含有<strong>&nbsp;前导 0&nbsp;</strong>。</li>
	<li><code>1 &lt;= k &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：贪心算法 + 树状数组

> **思考**
>
> 相邻交换至多 $k$ 次后要得到字典序最小的数字串。 $k$ 可达 $10^9$，而 $n\le 3\times 10^4$，逐次模拟交换既不可能按 $k$ 计步，也不能对每个位置暴力搬移。
>
> 从左到右构造答案时，当前位应换成能够在剩余次数内到达该位的最小数字。将某一尚未使用的数位 $j$ 搬到位置 $i$，代价等于它与 $i$ 之间尚未被取走的数位个数。
>
> 为此按数字 $0$– $9$ 分别记下原始下标队列；树状数组维护「哪些原位置已被取走」。枚举候选数字时，用树状数组在 $O(\log n)$ 内算出真实距离，若不超过剩余 $k$ 则选用并更新。这样每位只检查常数个数字，总时间 $O(n \log n)$。

树状数组，也称作“二叉索引树”（Binary Indexed Tree）或 Fenwick 树。 它可以高效地实现如下两个操作：

1. **单点更新** `update(x, delta)`： 把序列 x 位置的数加上一个值 delta；
1. **前缀和查询** `query(x)`：查询序列 `[1,...x]` 区间的区间和，即位置 x 的前缀和。

这两个操作的时间复杂度均为 $O(\log n)$。

对于本题，要想得到在 k 次交换内字典序最小整数，我们可以「贪心」地从 num 的最高位开始考虑，即希望 num 的最高位尽可能小。我们可以依次枚举 `0~9`，对于当前枚举到的数位 x，判断是否可以将某个位置上的 x 通过最多 k 次交换移动到最高位。由于每一次交换只能交换相邻位置的两个数字，因此将一个距离最高位为 s 的数位移动到最高位，需要 s 次交换操作。例如当 `num = 97620` 时，0 与最高位的距离为 4，我们可以通过 4 次交换操作把 0 移动到最高位。

这样的交换操作相当于把 0 移动到最高位，同时将 0 之前的所有数位向后移动了一位。

我们接下来考虑次高位。与最高位类似，我们选择最小的数位 x，使得它与次高位的距离不超过 k'，其中 k' 是 k 扣除最高位交换后的剩余次数。

考虑上面 `num = 97620` 的例子，此时我们应当选择 x=2 交换至次高位。然而我们发现，经过第一次的交换操作，2 所在的位置发生了变化！在 num 中，2 与次高位的距离为 2，而将 0 交换至最高位后，2 与次高位的距离增加了 1，变为 3。这是因为 0 从 2 的后面「转移」到了 2 的前面，使得 2 向后移动了一位。因此，x 实际所在的位置，等于 x 初始时在 num 中的位置，加上 x 后面发生交换的数位个数。这里的「x 后面发生交换的数位个数」，就可以使用**树状数组**进行维护。

解题思路如下：

1. 用 `pos[x]` 按照高位到低位的顺序，存放所有 x 在 num 中出现的位置；
1. 从高到低遍历每一个位置。对于位置 i，我们从小到大枚举交换的数位 x。`pos[x]` 中的首个元素即为与当前位置距离最近的 x 的位置：
    - 记 j 为 `pos[x]` 中的首元素，那么 `num[j]`（也即是 x）当前实际所在的位置，等于 j 加上 j 后面发现交换的数位个数。我们使用树状数组查询区间 `[j + 1, n]`，那么 num[j] 与位置 i 的实际距离 dist 为：`tree.query(n) - tree.query(j) + j - i`。
    - 如果 dist 小于等于 k，那么我们可以将 x 交换至位置 i。我们使用树状数组更新单点 j，将对应的值增加 1，表示该位置的数位发生了变换。随后更新 k 值，以及将 j 从 `pos[x]` 中移除。
1. 遍历结束后，我们就得到了答案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> We may perform at most $k$ adjacent swaps and want the lexicographically smallest number. $k$ can be $10^9$ while $n\le 3\times 10^4$, so we cannot simulate swaps one by one, nor move a digit with a linear scan at every position.
>
> Building the answer from the left, the current place should become the smallest digit that can still reach it with the remaining budget. Moving an unused original index $j$ to position $i$ costs the number of not-yet-taken digits between them.
>
> Store original indices of digits $0$– $9$ in deques, and let a Fenwick tree mark which original positions have already been taken. For each candidate digit the tree evaluates the true distance in $O(\log n)$; if it fits the remaining $k$, we take it and update the tree. Each position inspects a constant number of digits, so the total time is $O(n \log n)$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字串 num 与交换次数 k"]) --> A["建 0~9 下标队列与树状数组记录已移走位置"]
    A --> B["逐位贪心从数字 0 到 9 试探队首"]
    B --> C["算该下标前未移走元素数 cost = idx - query(idx)"]
    C --> D{"cost ≤ 剩余 k?"}
    D -->|"是"| E["扣减 k，在树状数组标记 idx 并出队拼入结果"]
    D -->|"否"| B
    E --> Z(["构造完成返回最小整数串"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[1505 Minimum Possible Integer After at Most K Adjacent Swaps On Digits.js](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/
 */

/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
var minInteger = function(num, k) {
  const digits = num.split('');
  const n = digits.length;
  const fenwick = new Array(n + 1).fill(0);
  const digitQueues = Array.from({ length: 10 }, () => []);
  const result = [];

  for (let i = 0; i < n; i++) {
    digitQueues[digits[i]].push(i);
  }

  for (let i = 0; i < n; i++) {
    for (let digit = 0; digit <= 9; digit++) {
      if (digitQueues[digit].length === 0) continue;
      const pos = digitQueues[digit][0];
      const swapsNeeded = pos - fetchValue(pos);
      if (swapsNeeded <= k) {
        k -= swapsNeeded;
        result.push(digit);
        update(pos);
        digitQueues[digit].shift();
        break;
      }
    }
  }

  return result.join('');

  function update(index) {
    for (let i = index + 1; i <= n; i += i & -i) {
      fenwick[i]++;
    }
  }

  function fetchValue(index) {
    let sum = 0;
    for (let i = index + 1; i > 0; i -= i & -i) {
      sum += fenwick[i];
    }
    return sum;
  }
};
```

### Go

> 源码：[1505 Minimum Possible Integer After at Most K Adjacent Swaps On Digits.go](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.go)

```go
// @desc see:https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/

type BinaryIndexedTree struct {
	n int
	c []int
}

func newBinaryIndexedTree(n int) *BinaryIndexedTree {
	c := make([]int, n+1)
	return &BinaryIndexedTree{n, c}
}

func (this *BinaryIndexedTree) lowbit(x int) int {
	return x & -x
}

func (this *BinaryIndexedTree) update(x, delta int) {
	for x <= this.n {
		this.c[x] += delta
		x += this.lowbit(x)
	}
}

func (this *BinaryIndexedTree) query(x int) int {
	s := 0
	for x > 0 {
		s += this.c[x]
		x -= this.lowbit(x)
	}
	return s
}

func minInteger(num string, k int) string {
	pos := make([][]int, 10)
	for i, c := range num {
		pos[c-'0'] = append(pos[c-'0'], i+1)
	}
	n := len(num)
	tree := newBinaryIndexedTree(n)
	var ans strings.Builder
	for i := 1; i <= n; i++ {
		for v := 0; v < 10; v++ {
			if len(pos[v]) > 0 {
				j := pos[v][0]
				dist := tree.query(n) - tree.query(j) + j - i
				if dist <= k {
					k -= dist
					pos[v] = pos[v][1:]
					ans.WriteByte(byte(v + '0'))
					tree.update(j, 1)
					break
				}
			}
		}
	}
	return ans.String()
}
```

### Rust

> 源码：[1505 Minimum Possible Integer After at Most K Adjacent Swaps On Digits.rs](./1505%20Minimum%20Possible%20Integer%20After%20at%20Most%20K%20Adjacent%20Swaps%20On%20Digits.rs)

```rust
// @desc see:https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/

use std::collections::VecDeque;

impl Solution {
    fn fenwick_tree_add(tree: &mut [u16], mut index: usize, diff: u16) {
        while let Some(value) = tree.get_mut(index) {
            *value = value.wrapping_add(diff);
            index |= index + 1;
        }
    }

    fn fenwick_tree_sum_less_than(tree: &[u16], mut x: usize) -> u16 {
        let mut result = 0;

        while let Some(&value) = tree.get(x.wrapping_sub(1)) {
            result += value;
            x &= x - 1;
        }

        result
    }

    fn helper(num: &mut [u8], mut k: usize) -> Vec<u8> {
        let n = num.len();
        let mut digit_indices = [(); 10].map(|()| VecDeque::<u16>::new());
        let mut non_empty_digits = 0_u16;
        let mut fenwick_tree = vec![0; n].into_boxed_slice();
        let mut end = 0;
        let mut result = Vec::with_capacity(n);

        while k != 0 {
            // Extend `end` to at least `result.len() + k + 1`.

            let new_end = (result.len() + k + 1).min(n);

            if end < new_end {
                for (index, &digit) in (end..).zip(&num[end..new_end]) {
                    let digit = usize::from(digit) - usize::from(b'0');

                    digit_indices[digit].push_back(index as _);
                    non_empty_digits |= 1 << digit;
                    Self::fenwick_tree_add(&mut fenwick_tree, index, 1);
                }

                end = new_end;
            }

            // Find the smallest digit in window.

            let mut digits_iter = non_empty_digits;

            loop {
                let digit = digits_iter.trailing_zeros() as u8;
                let indices = &mut digit_indices[usize::from(digit)];
                let front_index = usize::from(*indices.front().unwrap());

                let position_in_window =
                    usize::from(Self::fenwick_tree_sum_less_than(&fenwick_tree, front_index + 1) - 1);

                // If we have enough moves left to use this digit.

                if position_in_window <= k {
                    // Swap the digit at `front_index` at cost of `position_in_window`;

                    k -= position_in_window;

                    indices.pop_front();

                    if indices.is_empty() {
                        non_empty_digits ^= 1 << digit;
                    }

                    // Remove the digit used from the Fenwick tree.

                    Self::fenwick_tree_add(&mut fenwick_tree, front_index + 1, u16::MAX);

                    // Mark the selected digit as used.

                    num[front_index] = 0;

                    // Append the selected digit to `result`.

                    result.push(b'0' + digit);

                    break;
                }

                digits_iter &= digits_iter - 1;
            }

            if result.len() == n {
                return result;
            }
        }

        // Add remaining digits to result.

        let (left, right) = num.split_at(end);

        for &c in left {
            if c != 0 {
                result.push(c);
            }
        }

        result.extend(right);

        result
    }

    pub fn min_integer(num: String, k: i32) -> String {
        String::from_utf8(Self::helper(&mut num.into_bytes(), k.cast_unsigned() as usize)).unwrap()
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- JavaScript 题解实现参考自 [JoshCrozier/leetcode-javascript](https://github.com/JoshCrozier/leetcode-javascript)（MIT）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #1505](https://leetcode.cn/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/) · [LeetCode #1505](https://leetcode.com/problems/minimum-possible-integer-after-at-most-k-adjacent-swaps-on-digits/description/)。
