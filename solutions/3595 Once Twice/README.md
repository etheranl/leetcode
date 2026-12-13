# [3595. 一次或两次 (Once Twice) 🔒](https://leetcode.cn/problems/once-twice/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`位运算`、`数组`
>
> [力扣中文题面](https://leetcode.cn/problems/once-twice/description/) · [LeetCode 英文题面](https://leetcode.com/problems/once-twice/description/) | 源码：[JavaScript](./3595%20Once%20Twice.js) · [Go](./3595%20Once%20Twice.go) · [Rust](./3595%20Once%20Twice.rs)

## 题目描述

<p>给定一个整数数组&nbsp;<code>nums</code>。在这个数组中：</p>

<ul>
	<li>
	<p>有一个元素出现了 <strong>恰好 1&nbsp;</strong><strong>次</strong>。</p>
	</li>
	<li>
	<p>有一个元素出现了 <strong>恰好 2&nbsp;</strong><strong>次</strong>。</p>
	</li>
	<li>
	<p>其它所有元素都出现了 <strong>恰好 3 次</strong>。</p>
	</li>
</ul>

<p>返回一个长度为 2 的整数数组，其中第一个元素是只出现 <strong>1 次</strong>&nbsp;的那个元素，第二个元素是只出现 <strong>2 次</strong>&nbsp;的那个元素。</p>

<p>你的解决方案必须在 <strong>O(n) 时间</strong>&nbsp;与 <strong>O(1)</strong>&nbsp;空间中运行。</p>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<div class="example-block">
<p><strong>输入：</strong><span class="example-io">nums = [2,2,3,2,5,5,5,7,7]</span></p>

<p><span class="example-io"><b>输出：</b>[3,7]</span></p>

<p><strong>解释：</strong></p>

<p>元素 3&nbsp;出现了 <strong>1 次</strong>，元素 7&nbsp;出现了 <strong>2 次</strong>。其余所有元素都出现了 <strong>3 次</strong>。</p>
</div>

<p><strong class="example">示例 2：</strong></p>

<div class="example-block">
<p><span class="example-io"><b>输入：</b>nums = [4,4,6,4,9,9,9,6,8]</span></p>

<p><span class="example-io"><b>输出：</b>[8,6]</span></p>

<p><strong>解释：</strong></p>

<p>元素 8 出现了 <strong>1 次</strong>，元素 6 出现了 <strong>2 次</strong>。其余所有元素都出现了 <strong>3 次</strong>。</p>
</div>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= nums.length &lt;= 10<sup>5</sup></code></li>
	<li><code>-2<sup>31</sup> &lt;= nums[i] &lt;= 2<sup>31</sup> - 1</code></li>
	<li><code>nums.length</code>&nbsp;是 3 的倍数。</li>
	<li>恰好有一个元素出现 1 次，一个元素出现 2 次，其余所有元素都出现了 3 次。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 除一个出现一次、一个出现两次外，其余均出现三次，且要求线性时间、常数空间，不能用哈希表。按位统计模 $3$ 的余数可分离出出现 $1$ 次与 $2$ 次的数。
>
> 用两个位掩码分别收集「模 $3$ 余 $1$」与「模 $3$ 余 $2$」的比特，扫描后得到这两个目标。注意负数按补码位运算处理。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> All values appear three times except one singleton and one double, and the solution must be linear time and constant extra space — no hash map. Bits modulo $3$ separate the two special values.
>
> Two masks accumulate bits that occur $1 \bmod 3$ and $2 \bmod 3$. After the scan they are the two answers. Two’s-complement handles negatives.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入整数数组 nums"]) --> A["第一遍按位模 3 状态机 (dp0, dp1, dp2) 扫描"]
    A --> B["提取出现 1 mod 3 位 dp1 与 2 mod 3 位 dp2"]
    B --> C["第二遍筛出在特定位能区分两个目标的元素"]
    C --> D["对筛选元素再跑模 3 状态机分离出两目标之一"]
    D --> E["结合位异或或余数恢复另一个目标数"]
    E --> Z(["返回 [出现一次的数, 出现两次的数]"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[3595 Once Twice.js](./3595%20Once%20Twice.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/once-twice/description/
 */

var onceTwice = function(nums) {
  let dp0 = ~0;
  let dp1 = 0;
  let dp2 = 0;
  for (const x of nums) {
    const n0 = (x & dp2) | (~x & dp0);
    const n1 = (x & dp0) | (~x & dp1);
    const n2 = (x & dp1) | (~x & dp2);
    dp0 = n0;
    dp1 = n1;
    dp2 = n2;
  }

  let b0 = ~0;
  let b1 = 0;
  let b2 = 0;
  for (const x of nums) {
    if ((~x & dp1) || (x & dp2)) continue;
    const n0 = (x & b2) | (~x & b0);
    const n1 = (x & b0) | (~x & b1);
    const n2 = (x & b1) | (~x & b2);
    b0 = n0;
    b1 = n1;
    b2 = n2;
  }

  return [b1, (b1 ^ dp1) | dp2];
};
```

### Go

> 源码：[3595 Once Twice.go](./3595%20Once%20Twice.go)

```go
// @desc see:https://leetcode.com/problems/once-twice/description/

func onceTwice(nums []int) []int {
	var dp0 int32 = -1
	var dp1, dp2 int32
	for _, num := range nums {
		x := int32(num)
		n0 := (x & dp2) | (^x & dp0)
		n1 := (x & dp0) | (^x & dp1)
		n2 := (x & dp1) | (^x & dp2)
		dp0, dp1, dp2 = n0, n1, n2
	}

	var b0 int32 = -1
	var b1, b2 int32
	for _, num := range nums {
		x := int32(num)
		if (^x&dp1) != 0 || (x&dp2) != 0 {
			continue
		}
		n0 := (x & b2) | (^x & b0)
		n1 := (x & b0) | (^x & b1)
		n2 := (x & b1) | (^x & b2)
		b0, b1, b2 = n0, n1, n2
	}

	return []int{int(b1), int((b1 ^ dp1) | dp2)}
}
```

### Rust

> 源码：[3595 Once Twice.rs](./3595%20Once%20Twice.rs)

```rust
// @desc see:https://leetcode.com/problems/once-twice/description/

impl Solution {
    pub fn once_twice(nums: Vec<i32>) -> Vec<i32> {
        let mut dp0 = !0i32;
        let mut dp1 = 0i32;
        let mut dp2 = 0i32;
        for &x in &nums {
            let n0 = (x & dp2) | (!x & dp0);
            let n1 = (x & dp0) | (!x & dp1);
            let n2 = (x & dp1) | (!x & dp2);
            dp0 = n0;
            dp1 = n1;
            dp2 = n2;
        }

        let mut b0 = !0i32;
        let mut b1 = 0i32;
        let mut b2 = 0i32;
        for &x in &nums {
            if (!x & dp1) != 0 || (x & dp2) != 0 {
                continue;
            }
            let n0 = (x & b2) | (!x & b0);
            let n1 = (x & b0) | (!x & b1);
            let n2 = (x & b1) | (!x & b2);
            b0 = n0;
            b1 = n1;
            b2 = n2;
        }

        vec![b1, (b1 ^ dp1) | dp2]
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 算法思路参考自 [kamyu104/LeetCode-Solutions](https://github.com/kamyu104/LeetCode-Solutions)。
- 题目来源：[力扣中文 #3595](https://leetcode.cn/problems/once-twice/description/) · [LeetCode #3595](https://leetcode.com/problems/once-twice/description/)。
