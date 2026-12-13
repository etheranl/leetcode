# [246. 中心对称数 (Strobogrammatic Number) 🔒](https://leetcode.cn/problems/strobogrammatic-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`双指针`、`字符串`
>
> [力扣中文题面](https://leetcode.cn/problems/strobogrammatic-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/strobogrammatic-number/description/) | 源码：[JavaScript](./246%20Strobogrammatic%20Number.js) · [Go](./246%20Strobogrammatic%20Number.go) · [Rust](./246%20Strobogrammatic%20Number.rs)

## 题目描述

<p>中心对称数是指一个数字在旋转了&nbsp;180 度之后看起来依旧相同的数字（或者上下颠倒地看）。</p>

<p>请写一个函数来判断该数字是否是中心对称数，其输入将会以一个字符串的形式来表达数字。</p>

<p>&nbsp;</p>

<p><strong>示例 1:</strong></p>

<pre><strong>输入:</strong> num = &quot;69&quot;
<strong>输出:</strong> true
</pre>

<p><strong>示例 2:</strong></p>

<pre><strong>输入:</strong> num = &quot;88&quot;
<strong>输出:</strong> true</pre>

<p><strong>示例 3:</strong></p>

<pre><strong>输入:</strong> num = &quot;962&quot;
<strong>输出:</strong> false</pre>

<p><strong>示例 4：</strong></p>

<pre><strong>输入：</strong>num = &quot;1&quot;
<strong>输出：</strong>true
</pre>

## 解题思路（中文）

### 方法一：双指针模拟

> **思考**
>
> 中心对称要求旋转 $180^\circ$ 后仍是原数，只有 $0,1,8$ 不变， $6$ 与 $9$ 互换。从两端向中间检查映射是否匹配。

我们定义一个数组 $d$，其中 $d[i]$ 表示数字 $i$ 旋转 180° 之后的数字。如果 $d[i]$ 为 $-1$，表示数字 $i$ 不能旋转 180° 得到一个数字。

定义两个指针 $i$ 和 $j$，分别指向字符串的左右两端，然后不断向中间移动指针，判断 $d[\textit{num}[i]]$ 和 $\textit{num}[j]$ 是否相等，如果不相等，说明该字符串不是中心对称数，直接返回 $\textit{false}$ 即可。如果 $i \gt j$，说明遍历完了字符串，返回 $\textit{true}$。

时间复杂度 $O(n)$，空间复杂度 $O(1)$。其中 $n$ 为字符串的长度。

## Solution Explanation (English)

### Solution 1: Two Pointers Simulation

> **Thinking**
>
> A strobogrammatic number reads the same after a $180^\circ$ turn: $0,1,8$ stay, and $6$ swaps with $9$. Two pointers check that each pair matches this map.

We define an array $d$, where $d[i]$ represents the number after rotating the digit $i$ by 180°. If $d[i]$ is $-1$, it means that the digit $i$ cannot be rotated 180° to get a valid digit.

We define two pointers $i$ and $j$, pointing to the left and right ends of the string, respectively. Then we continuously move the pointers towards the center, checking whether $d[\textit{num}[i]]$ and $\textit{num}[j]$ are equal. If they are not equal, it means that the string is not a strobogrammatic number, and we can directly return $\textit{false}$. If $i > j$, it means that we have traversed the entire string, and we return $\textit{true}$.

The time complexity is $O(n)$, and the space complexity is $O(1)$, where $n$ is the length of the string.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入数字字符串 num"]) --> A["建立对称映射 0→0, 1→1, 6→9, 8→8, 9→6"]
    A --> B["初始化双指针 l = 0, r = n - 1"]
    B --> C{"l ≤ r ?"}
    C -->|"否"| Z(["全部匹配, 返回 true"])
    C -->|"是"| D{"num[l] 在映射中且 map[num[l]] == num[r] ?"}
    D -->|"否"| E(["返回 false"])
    D -->|"是"| F["l 右移, r 左移继续检查"]
    F --> C
```

## 代码实现 / Implementation

### JavaScript

> 源码：[246 Strobogrammatic Number.js](./246%20Strobogrammatic%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/strobogrammatic-number/description/
 */

/**
 * @param {string} num
 * @return {boolean}
 */
var isStrobogrammatic = function(num) {
  const validPairs = new Map([
    ['0', '0'],
    ['1', '1'],
    ['6', '9'],
    ['8', '8'],
    ['9', '6']
  ]);
  let left = 0;
  let right = num.length - 1;

  while (left <= right) {
    const leftDigit = num[left];
    const rightDigit = num[right];

    if (!validPairs.has(leftDigit) || validPairs.get(leftDigit) !== rightDigit) {
      return false;
    }

    left++;
    right--;
  }

  return true;
};
```

### Go

> 源码：[246 Strobogrammatic Number.go](./246%20Strobogrammatic%20Number.go)

```go
// @desc see:https://leetcode.com/problems/strobogrammatic-number/description/

func isStrobogrammatic(num string) bool {
	d := []int{0, 1, -1, -1, -1, -1, 9, -1, 8, 6}
	for i, j := 0, len(num)-1; i <= j; i, j = i+1, j-1 {
		a, b := int(num[i]-'0'), int(num[j]-'0')
		if d[a] != b {
			return false
		}
	}
	return true
}
```

### Rust

> 源码：[246 Strobogrammatic Number.rs](./246%20Strobogrammatic%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/strobogrammatic-number/description/

use std::collections::HashMap;

impl Solution {
    pub fn is_strobogrammatic(nums: String) -> bool {
        let map: HashMap<char, char> =
            vec![('0', '0'), ('1', '1'), ('6', '9'), ('8', '8'), ('9', '6')]
                .into_iter()
                .collect();
        let nums: Vec<char> = nums.chars().collect();
        let n = nums.len();
        for i in 0..nums.len() {
            if let Some(&x) = map.get(&nums[n - 1 - i]) {
                if nums[i] != x {
                    return false;
                }
            } else {
                return false;
            }
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [warycat/rustgym](https://github.com/warycat/rustgym)（MIT）。
- 题目来源：[力扣中文 #246](https://leetcode.cn/problems/strobogrammatic-number/description/) · [LeetCode #246](https://leetcode.com/problems/strobogrammatic-number/description/)。
