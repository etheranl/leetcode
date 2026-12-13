# [179. 最大数 (Largest Number)](https://leetcode.cn/problems/largest-number/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`贪心`、`数组`、`字符串`、`排序`
>
> [力扣中文题面](https://leetcode.cn/problems/largest-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/largest-number/description/) | 源码：[JavaScript](./179%20Largest%20Number.js) · [Go](./179%20Largest%20Number.go) · [Rust](./179%20Largest%20Number.rs)

## 题目描述

<p>给定一组非负整数 <code>nums</code>，重新排列每个数的顺序（每个数不可拆分）使之组成一个最大的整数。</p>

<p><strong>注意：</strong>输出结果可能非常大，所以你需要返回一个字符串而不是整数。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入<code>：</code></strong><code>nums = [10,2]</code>
<strong>输出：</strong><code>"210"</code></pre>

<p><strong>示例&nbsp;2：</strong></p>

<pre>
<strong>输入<code>：</code></strong><code>nums = [3,30,34,5,9]</code>
<strong>输出：</strong><code>"9534330"</code>
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 100</code></li>
	<li><code>0 &lt;= nums[i] &lt;= 10<sup>9</sup></code></li>
</ul>

## 解题思路（中文）

### 方法一：自定义排序

> **思考**
>
> 拼接出一个最大整数。按数值或普通字典序排序都不对： $9$ 应排在 $98$ 前面，因为 $998>989$。 $n\le 100$。比较 $a+b$ 与 $b+a$ 即可决定两串的先后，整体按这个比较排序再拼接；若最高位是 $0$，说明全是 $0$，返回 $\texttt{"0"}$。

先转成字符串列表，再对字符串列表进行字典序降序排列。最后将列表所有字符串拼接即可。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Form the largest number by concatenation. Numeric order and plain lexicographic order both fail: $9$ should precede $98$ because $998>989$. $n\le 100$. Compare $a+b$ with $b+a$ to order two strings, sort by that, and join. If the first character is $0$, every value was zero, so return $\texttt{"0"}$.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入非负整数数组 nums"]) --> A["全部转为字符串数组 strs"]
    A --> B["按自定义规则比较 b + a 与 a + b 降序排序"]
    B --> C{"排序后首位 strs[0] 是否为字符 0?"}
    C -->|"是"| D(["全零情况直接返回 0"])
    C -->|"否"| E(["拼接 strs 所有串返回最大数"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[179 Largest Number.js](./179%20Largest%20Number.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/largest-number/description/
 */

/**
 * @param {number[]} nums
 * @return {string}
 */
var largestNumber = function (nums) {
  const strs = nums.map(String).sort((a, b) => (b + a > a + b ? 1 : b + a < a + b ? -1 : 0));
  return strs[0] === '0' ? '0' : strs.join('');
};
```

### Go

> 源码：[179 Largest Number.go](./179%20Largest%20Number.go)

```go
// @desc see:https://leetcode.com/problems/largest-number/description/

func largestNumber(nums []int) string {
	vs := make([]string, len(nums))
	for i, v := range nums {
		vs[i] = strconv.Itoa(v)
	}
	sort.Slice(vs, func(i, j int) bool {
		return vs[i]+vs[j] > vs[j]+vs[i]
	})
	if vs[0] == "0" {
		return "0"
	}
	return strings.Join(vs, "")
}
```

### Rust

> 源码：[179 Largest Number.rs](./179%20Largest%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/largest-number/description/

use std::cmp::Ordering;

impl Solution {
    pub fn largest_number(nums: Vec<i32>) -> String {
        let mut nums_string = nums.iter().map(i32::to_string).collect::<Vec<_>>();

        nums_string.sort_unstable_by(|lhs_str, rhs_str| {
            let mut lhs_iter = lhs_str.bytes();
            let mut lhs = lhs_iter.next().unwrap();
            let mut rhs_iter = rhs_str.bytes();
            let mut rhs = rhs_iter.next().unwrap();

            loop {
                let mut c_1 = lhs;
                let mut it_1 = lhs_iter.clone();
                let mut c_2 = rhs;
                let mut it_2 = rhs_iter.clone();

                loop {
                    match c_2.cmp(&c_1) {
                        Ordering::Less => return Ordering::Less,
                        Ordering::Equal => match (it_1.next(), it_2.next()) {
                            (None, None) => return Ordering::Equal,
                            (None, Some(new_c_2)) => {
                                rhs = new_c_2;
                                rhs_iter = it_2;

                                break;
                            }
                            (Some(new_c_1), None) => {
                                lhs = new_c_1;
                                lhs_iter = it_1;

                                break;
                            }
                            (Some(new_c_1), Some(new_c_2)) => {
                                c_1 = new_c_1;
                                c_2 = new_c_2;
                            }
                        },
                        Ordering::Greater => return Ordering::Greater,
                    }
                }
            }
        });

        if nums_string.first().map(String::as_str) == Some("0") {
            "0".to_string()
        } else {
            nums_string.join("")
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- Rust 题解实现参考自 [EFanZh/LeetCode](https://github.com/EFanZh/LeetCode)（MIT）。
- 题目来源：[力扣中文 #179](https://leetcode.cn/problems/largest-number/description/) · [LeetCode #179](https://leetcode.com/problems/largest-number/description/)。
