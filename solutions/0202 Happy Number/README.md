# [202. 快乐数 (Happy Number)](https://leetcode.cn/problems/happy-number/description/)

> **难度**：简单 (`Easy`) | **分类**：`Algorithms` | **标签**：`哈希表`、`数学`、`双指针`、`Floyd 判圈算法`
>
> [力扣中文题面](https://leetcode.cn/problems/happy-number/description/) · [LeetCode 英文题面](https://leetcode.com/problems/happy-number/description/) | 源码：[JavaScript](./202%20Happy%20Number.js) · [Go](./202%20Happy%20Number.go) · [Rust](./202%20Happy%20Number.rs)

## 题目描述

<p>编写一个算法来判断一个数 <code>n</code> 是不是快乐数。</p>

<p><strong>「快乐数」</strong>&nbsp;定义为：</p>

<ul>
	<li>对于一个正整数，每一次将该数替换为它每个位置上的数字的平方和。</li>
	<li>然后重复这个过程直到这个数变为 1，也可能是 <strong>无限循环</strong> 但始终变不到 1。</li>
	<li>如果这个过程 <strong>结果为</strong>&nbsp;1，那么这个数就是快乐数。</li>
</ul>

<p>如果 <code>n</code> 是 <em>快乐数</em> 就返回 <code>true</code> ；不是，则返回 <code>false</code> 。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入：</strong>n = 19
<strong>输出：</strong>true
<strong>解释：
</strong>1<sup>2</sup> + 9<sup>2</sup> = 82
8<sup>2</sup> + 2<sup>2</sup> = 68
6<sup>2</sup> + 8<sup>2</sup> = 100
1<sup>2</sup> + 0<sup>2</sup> + 0<sup>2</sup> = 1
</pre>

<p><strong>示例 2：</strong></p>

<pre>
<strong>输入：</strong>n = 2
<strong>输出：</strong>false
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>1 &lt;= n &lt;= 2<sup>31</sup> - 1</code></li>
</ul>

## 解题思路（中文）

### 方法一：哈希表 + 模拟

> **思考**
>
> 按定义反复取各位平方和即可判定，但序列既可能到达 $1$，也可能陷入循环。平方和会迅速落入有限范围，因此可用哈希表记录出现过的数。
>
> 若再现则存在环、不是快乐数；若变为 $1$ 则是。模拟与判重同步进行，空间与值域规模相当。

将每次转换后的数字存入哈希表，如果出现重复数字，说明进入了循环，不是快乐数。否则，如果转换后的数字为 $1$，说明是快乐数。

时间复杂度 $O(\log n)$，空间复杂度 $O(\log n)$。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Repeatedly replacing a number by the sum of squares of its digits follows the definition, but the sequence may cycle instead of reaching $1$. The values quickly fall into a bounded range, so a hash set can record numbers already seen.
>
> A repeat means a cycle (not happy); reaching $1$ means it is happy. Simulation and cycle checks run together.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数 n"]) --> A["初始化判重集合 seen"]
    A --> B{"n 是否等于 1?"}
    B -->|"是"| Z(["返回 true 是快乐数"])
    B -->|"否"| C{"seen 中是否已存在 n?"}
    C -->|"是"| D(["陷入循环返回 false"])
    C -->|"否"| E["将 n 存入 seen, 计算各位平方和赋给 n"]
    E --> B
```

## 代码实现 / Implementation

### JavaScript

> 源码：[202 Happy Number.js](./202%20Happy%20Number.js)

```javascript
/**
 * @author etheranl-haoran
 * @email imhaoran.wang@foxmail.com
 * @desc see:https://leetcode.com/problems/happy-number/description/
*/

/**
 * @param {number} n
 * @return {boolean}
 */
var isHappy = function (n) {
  let number = n
  let map = {}
  while (!map[number]) {
    let arr = (number + '').split('')
    if (number == 1) return true
    map[number] = true
    number = 0;
    arr.forEach((num) => {
      number += num * num
    })
  }
  return false
};

console.log(isHappy(19));
```

### Go

> 源码：[202 Happy Number.go](./202%20Happy%20Number.go)

```go
// @desc see:https://leetcode.com/problems/happy-number/description/

func isHappy(n int) bool {
	vis := map[int]bool{}
	for n != 1 && !vis[n] {
		vis[n] = true
		x := 0
		for ; n > 0; n /= 10 {
			x += (n % 10) * (n % 10)
		}
		n = x
	}
	return n == 1
}
```

### Rust

> 源码：[202 Happy Number.rs](./202%20Happy%20Number.rs)

```rust
// @desc see:https://leetcode.com/problems/happy-number/description/

use std::collections::HashSet;
impl Solution {
    fn get_next(mut n: i32) -> i32 {
        let mut res = 0;
        while n != 0 {
            res += (n % 10).pow(2);
            n /= 10;
        }
        res
    }

    pub fn is_happy(mut n: i32) -> bool {
        let mut set = HashSet::new();
        while n != 1 {
            let next = Self::get_next(n);
            if set.contains(&next) {
                return false;
            }
            set.insert(next);
            n = next;
        }
        true
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #202](https://leetcode.cn/problems/happy-number/description/) · [LeetCode #202](https://leetcode.com/problems/happy-number/description/)。
