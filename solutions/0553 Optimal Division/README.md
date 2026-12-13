# [553. 最优除法 (Optimal Division)](https://leetcode.cn/problems/optimal-division/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`数组`、`数学`、`动态规划`
>
> [力扣中文题面](https://leetcode.cn/problems/optimal-division/description/) · [LeetCode 英文题面](https://leetcode.com/problems/optimal-division/description/) | 源码：[JavaScript](./553%20Optimal%20Division.js) · [Go](./553%20Optimal%20Division.go) · [Rust](./553%20Optimal%20Division.rs)

## 题目描述

<p>给定一正整数数组<strong> </strong><code>nums</code><strong>，</strong><code>nums</code> 中的相邻整数将进行浮点除法。</p>

<ul>
	<li>例如，<code>nums = [2,3,4]</code>，我们将求表达式的值&nbsp;<code>"2/3/4"</code>。</li>
</ul>

<p>但是，你可以在任意位置添加任意数目的括号，来改变算数的优先级。你需要找出怎么添加括号，以便计算后的表达式的值为最大值。</p>

<p>以字符串格式返回具有最大值的对应表达式。</p>

<p><strong>注意：</strong>你的表达式不应该包含多余的括号。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre>
<strong>输入:</strong> [1000,100,10,2]
<strong>输出:</strong> "1000/(100/10/2)"
<strong>解释: </strong>1000/(100/10/2) = 1000/((100/10)/2) = 200
但是，以下加粗的括号 "1000/(<strong>(</strong>100/10<strong>)</strong>/2)" 是冗余的，
因为他们并不影响操作的优先级，所以你需要返回 "1000/(100/10/2)"。

其他用例:
1000/(100/10)/2 = 50
1000/(100/(10/2)) = 50
1000/100/10/2 = 0.5
1000/100/(10/2) = 2
</pre>

<p>&nbsp;</p>

<p><strong>示例 2:</strong></p>

<pre>
<strong>输入:</strong> nums = [2,3,4]
<strong>输出:</strong> "2/(3/4)"
<strong>解释:</strong> (2/(3/4)) = 8/3 = 2.667
可以看出，在尝试了所有的可能性之后，我们无法得到一个结果大于 2.667 的表达式。
</pre>

<p>&nbsp;</p>

<p><strong>说明:</strong></p>

<ul>
	<li><code>1 &lt;= nums.length &lt;= 10</code></li>
	<li><code>2 &lt;= nums[i] &lt;= 1000</code></li>
	<li>对于给定的输入只有一种最优除法。</li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 表达式只有除法，加括号改变的是结合顺序。实数除法下，要让结果尽量大，应尽量减小分母。
>
> 长度为 $1$、 $2$ 没有括号可选。更长时，把第一个数当分子、其余全部括成连除，等价于 $a_0 / (a_1/a_2/\cdots)$，分母被除得最小。无需搜索全部加括号方案。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Only division is used, so parentheses change association. To maximize the value we want the denominator as small as possible.
>
> Length $1$ or $2$ has no useful parentheses. For longer arrays, take the first number as the numerator and parenthesize the rest as a chain of divisions: $a_0 / (a_1/a_2/\cdots)$. That shrinks the denominator; there is no need to search every bracketing.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入正整数数组 nums"]) --> A{"数组长度 ≤ 2?"}
    A -->|"是"| B(["直接用 / 拼接返回无需括号"])
    A -->|"否"| C["将首项作分子, 其余全部括起为连除令分母最小"]
    C --> D(["返回格式 nums[0]/(nums[1]/.../nums[n-1])"])
```

## 代码实现 / Implementation

### JavaScript

> 源码：[553 Optimal Division.js](./553%20Optimal%20Division.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/optimal-division/description/
 */

/**
 * @param {number[]} nums
 * @return {string}
 */
var optimalDivision = function (nums) {
  if (nums.length <= 2) return nums.join('/');
  return nums[0] + '/(' + nums.slice(1).join('/') + ')';
};
```

### Go

> 源码：[553 Optimal Division.go](./553%20Optimal%20Division.go)

```go
// @desc see:https://leetcode.com/problems/optimal-division/description/

func optimalDivision(nums []int) string {
	n := len(nums)
	if n == 1 {
		return strconv.Itoa(nums[0])
	}
	if n == 2 {
		return fmt.Sprintf("%d/%d", nums[0], nums[1])
	}
	ans := &strings.Builder{}
	ans.WriteString(fmt.Sprintf("%d/(", nums[0]))
	for _, num := range nums[1 : n-1] {
		ans.WriteString(strconv.Itoa(num))
		ans.WriteByte('/')
	}
	ans.WriteString(fmt.Sprintf("%d)", nums[n-1]))
	return ans.String()
}
```

### Rust

> 源码：[553 Optimal Division.rs](./553%20Optimal%20Division.rs)

```rust
// @desc see:https://leetcode.com/problems/optimal-division/description/

impl Solution {
    pub fn optimal_division(nums: Vec<i32>) -> String {
        let n = nums.len();
        match n {
            1 => nums[0].to_string(),
            2 => nums[0].to_string() + "/" + &nums[1].to_string(),
            _ => {
                let mut res = nums[0].to_string();
                res.push_str("/(");
                for i in 1..n {
                    res.push_str(&nums[i].to_string());
                    res.push('/');
                }
                res.pop();
                res.push(')');
                res
            }
        }
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #553](https://leetcode.cn/problems/optimal-division/description/) · [LeetCode #553](https://leetcode.com/problems/optimal-division/description/)。
