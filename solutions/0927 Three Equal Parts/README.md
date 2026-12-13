# [927. 三等分 (Three Equal Parts)](https://leetcode.cn/problems/three-equal-parts/description/)

> **难度**：困难 (`Hard`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`
>
> [力扣中文题面](https://leetcode.cn/problems/three-equal-parts/description/) · [LeetCode 英文题面](https://leetcode.com/problems/three-equal-parts/description/) | 源码：[JavaScript](./927%20Three%20Equal%20Parts.js) · [Go](./927%20Three%20Equal%20Parts.go) · [Rust](./927%20Three%20Equal%20Parts.rs)

## 题目描述

<p>给定一个由 <code>0</code> 和 <code>1</code> 组成的数组<meta charset="UTF-8" />&nbsp;<code>arr</code>&nbsp;，将数组分成 &nbsp;<strong>3&nbsp;个非空的部分</strong> ，使得所有这些部分表示相同的二进制值。</p>

<p>如果可以做到，请返回<strong>任何</strong>&nbsp;<code>[i, j]</code>，其中 <code>i+1 &lt; j</code>，这样一来：</p>

<ul>
	<li><code>arr[0], arr[1], ..., arr[i]</code>&nbsp;为第一部分；</li>
	<li><code>arr[i + 1], arr[i + 2], ..., arr[j - 1]</code>&nbsp;为第二部分；</li>
	<li><code>arr[j], arr[j + 1], ..., arr[arr.length - 1]</code>&nbsp;为第三部分。</li>
	<li>这三个部分所表示的二进制值相等。</li>
</ul>

<p>如果无法做到，就返回&nbsp;<code>[-1, -1]</code>。</p>

<p>注意，在考虑每个部分所表示的二进制时，应当将其看作一个整体。例如，<code>[1,1,0]</code>&nbsp;表示十进制中的&nbsp;<code>6</code>，而不会是&nbsp;<code>3</code>。此外，前导零也是<strong>被允许</strong>的，所以&nbsp;<code>[0,1,1]</code> 和&nbsp;<code>[1,1]</code>&nbsp;表示相同的值。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,0,1,0,1]
<strong>输出：</strong>[0,3]
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,0,1,1]
<strong>输出：</strong>[-1,-1]</pre>

<p><strong>示例 3:</strong></p>

<pre>
<strong>输入：</strong>arr = [1,1,0,0,1]
<strong>输出：</strong>[0,2]
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>
<meta charset="UTF-8" />

<ul>
	<li><code>3 &lt;= arr.length &lt;= 3 * 10<sup>4</sup></code></li>
	<li><code>arr[i]</code>&nbsp;是&nbsp;<code>0</code>&nbsp;或&nbsp;<code>1</code></li>
</ul>

## 解题思路（中文）

### 方法一：计数 + 三指针

> **思考**
>
> 把二进制数组切成三段，使其表示的数值相等。前导零不影响数值，真正对齐的是 $1$ 的个数与其后的比特。若 $1$ 的总数不能被 $3$ 整除则无解；全零则任意切。
>
> 每份应含 $\textit{cnt}/3$ 个 $1$，定位三段第一个 $1$ 后同步后移，直到第三段走到末尾。比特全程相等则切分合法。

我们记数组的长度为 $n$，数组中 $1$ 的数量为 $\textit{cnt}$。

显然 $\textit{cnt}$ 必须是 $3$ 的倍数，否则无法将数组三等分，可以提前返回 $[-1, -1]$。如果 $\textit{cnt}$ 为 $0$，那么意味着数组中所有元素都为 $0$，直接返回 $[0, n - 1]$ 即可。

我们将 $\textit{cnt}$ 除以 $3$，得到每一份中 $1$ 的数量，然后找到每一份的第一个 $1$ 在数组 $\textit{arr}$ 中的位置（参考以下代码中的 $\textit{find}(x)$ 函数），分别记为 $i$, $j$, $k$。

```bash
0 1 1 0 0 0 1 1 0 0 0 0 0 1 1 0 0
  ^         ^             ^
  i         j             k
```

接着我们从 $i$, $j$, $k$ 开始往后同时遍历每一部分，判断三部分对应的值是否相等，是则继续遍历，直至 $k$ 到达 $\textit{arr}$ 末尾。

```bash
0 1 1 0 0 0 1 1 0 0 0 0 0 1 1 0 0
          ^         ^             ^
          i         j             k
```

遍历结束时，若 $k=n$，说明满足三等分，返回此时的 $[i - 1, j]$ 作为答案，否则返回 $[-1, -1]$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 表示 $\textit{arr}$ 的长度。

相似题目：

- [1573. 分割字符串的方案数](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1573.Number%20of%20Ways%20to%20Split%20a%20String/README.md)

## Solution Explanation (English)

### Solution 1: Counting + Three Pointers

> **Thinking**
>
> Split the binary array into three parts with the same numeric value. Leading zeros do not change the value; what must match is the count of ones and the bits that follow. If the total number of ones is not divisible by $3$, there is no answer; an all-zero array may be cut anywhere.
>
> Each part should contain $\textit{cnt}/3$ ones. Locate the first $1$ of each third and advance the three pointers together until the last part ends. The split is valid only if every corresponding bit matches.

We denote the length of the array as $n$, and the number of '1's in the array as $\textit{cnt}$.

Obviously, $\textit{cnt}$ must be a multiple of $3$, otherwise the array cannot be divided into three equal parts, and we can return $[-1, -1]$ in advance. If $\textit{cnt}$ is $0$, it means that all elements in the array are '0', and we can directly return $[0, n - 1]$.

We divide $\textit{cnt}$ by $3$ to get the number of '1's in each part, and then find the position of the first '1' in each part in the array `arr` (refer to the $\textit{find}(x)$ function in the following code), denoted as $i$, $j$, $k$ respectively.

```bash
0 1 1 0 0 0 1 1 0 0 0 0 0 1 1 0 0
  ^         ^             ^
  i         j             k
```

Then we start from $i$, $j$, $k$ and traverse each part at the same time, check whether the corresponding values of the three parts are equal. If they are, continue to traverse until $k$ reaches the end of `arr`.

```bash
0 1 1 0 0 0 1 1 0 0 0 0 0 1 1 0 0
          ^         ^             ^
          i         j             k
```

At the end of the traversal, if $k=n$, it means that it satisfies the three equal parts, and we return $[i - 1, j]$ as the answer, otherwise return $[-1, -1]$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of $\textit{arr}$.

Similar problems:

- [1573. Number of Ways to Split a String](https://github.com/doocs/leetcode/blob/main/solution/1500-1599/1573.Number%20of%20Ways%20to%20Split%20a%20String/README_EN.md)

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入二进制数组 arr"]) --> A["统计 1 的总数 cnt"]
    A --> B{"cnt 能否被 3 整除?"}
    B -->|"否"| F(["返回 [-1, -1]"])
    B -->|"是"| C{"cnt == 0?"}
    C -->|"是"| G(["全零直接返回 [0, n-1]"])
    C -->|"否"| D["找三段第 1 个 1 的起始位置 i, j, k"]
    D --> E["三指针同步后移直到 k 达末尾, 检查比特全相等"]
    E --> Z(["合法返回 [i-1, j], 否则 [-1, -1]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[927 Three Equal Parts.js](./927%20Three%20Equal%20Parts.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/three-equal-parts/description/
 */

/**
 * @param {number[]} arr
 * @return {number[]}
 */
var threeEqualParts = function (arr) {
    function find(x) {
        let s = 0;
        for (let i = 0; i < n; ++i) {
            s += arr[i];
            if (s == x) {
                return i;
            }
        }
        return 0;
    }
    const n = arr.length;
    let cnt = 0;
    for (const v of arr) {
        cnt += v;
    }
    if (cnt % 3) {
        return [-1, -1];
    }
    if (cnt == 0) {
        return [0, n - 1];
    }
    cnt = Math.floor(cnt / 3);
    let [i, j, k] = [find(1), find(cnt + 1), find(cnt * 2 + 1)];
    for (; k < n && arr[i] == arr[j] && arr[j] == arr[k]; ++i, ++j, ++k) {}
    return k == n ? [i - 1, j] : [-1, -1];
};
```

### Go

> 源码：[927 Three Equal Parts.go](./927%20Three%20Equal%20Parts.go)

```go
// @desc see:https://leetcode.com/problems/three-equal-parts/description/

func threeEqualParts(arr []int) []int {
	find := func(x int) int {
		s := 0
		for i, v := range arr {
			s += v
			if s == x {
				return i
			}
		}
		return 0
	}
	n := len(arr)
	cnt := 0
	for _, v := range arr {
		cnt += v
	}
	if cnt%3 != 0 {
		return []int{-1, -1}
	}
	if cnt == 0 {
		return []int{0, n - 1}
	}
	cnt /= 3
	i, j, k := find(1), find(cnt+1), find(cnt*2+1)
	for ; k < n && arr[i] == arr[j] && arr[j] == arr[k]; i, j, k = i+1, j+1, k+1 {
	}
	if k == n {
		return []int{i - 1, j}
	}
	return []int{-1, -1}
}
```

### Rust

> 源码：[927 Three Equal Parts.rs](./927%20Three%20Equal%20Parts.rs)

```rust
// @desc see:https://leetcode.com/problems/three-equal-parts/description/

impl Solution {
    fn helper(total_length: u32, ones: &[u32]) -> [i32; 2] {
        if ones.len().is_multiple_of(3) {
            if let Some(&last_one) = ones.last() {
                let trailing_zeros = total_length - 1 - last_one;
                let expected_ones = ones.len() / 3;

                if ones[expected_ones] - ones[expected_ones - 1] > trailing_zeros
                    && ones[expected_ones * 2] - ones[expected_ones * 2 - 1] > trailing_zeros
                {
                    let mut iter = ones[..expected_ones]
                        .iter()
                        .copied()
                        .zip(ones[expected_ones..expected_ones * 2].iter().copied())
                        .zip(ones[expected_ones * 2..].iter().copied());

                    let ((mut prev_1, mut prev_2), mut prev_3) = iter.next().unwrap();

                    for ((i, j), k) in iter {
                        let diff = i - prev_1;

                        if (j - prev_2) != diff || (k - prev_3) != diff {
                            return [-1, -1];
                        }

                        prev_1 = i;
                        prev_2 = j;
                        prev_3 = k;
                    }

                    [
                        (ones[expected_ones - 1] + trailing_zeros) as _,
                        (ones[expected_ones * 2 - 1] + trailing_zeros + 1) as _,
                    ]
                } else {
                    [-1, -1]
                }
            } else {
                [0, 2]
            }
        } else {
            [-1, -1]
        }
    }

    pub fn three_equal_parts(arr: Vec<i32>) -> Vec<i32> {
        let mut arr = arr;

        let ones = (0..)
            .zip(&arr)
            .filter_map(|(i, &num)| if num == 0 { None } else { Some(i) })
            .collect::<Vec<_>>();

        let result = Self::helper(arr.len() as _, &ones);

        arr.splice(.., result.iter().copied());

        arr
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #927](https://leetcode.cn/problems/three-equal-parts/description/) · [LeetCode #927](https://leetcode.com/problems/three-equal-parts/description/)。
