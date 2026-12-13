# [2232. 向表达式添加括号后的最小结果 (Minimize Result by Adding Parentheses to Expression)](https://leetcode.cn/problems/minimize-result-by-adding-parentheses-to-expression/description/)

> **难度**：中等 (`Medium`) | **分类**：`Algorithms` | **标签**：`字符串`、`枚举`
>
> [力扣中文题面](https://leetcode.cn/problems/minimize-result-by-adding-parentheses-to-expression/description/) · [LeetCode 英文题面](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/description/) · [源码文件](./2232%20Minimize%20Result%20by%20Adding%20Parentheses%20to%20Expression.js)

## 题目描述

<p>给你一个下标从 <strong>0</strong> 开始的字符串 <code>expression</code> ，格式为 <code>"&lt;num1&gt;+&lt;num2&gt;"</code> ，其中 <code>&lt;num1&gt;</code> 和 <code>&lt;num2&gt;</code> 表示正整数。</p>

<p>请你向 <code>expression</code> 中添加一对括号，使得在添加之后， <code>expression</code> 仍然是一个有效的数学表达式，并且计算后可以得到 <strong>最小</strong> 可能值。左括号 <strong>必须</strong> 添加在 <code>'+'</code> 的左侧，而右括号必须添加在 <code>'+'</code> 的右侧。</p>

<p>返回添加一对括号后形成的表达式&nbsp;<code>expression</code> ，且满足<em> </em><code>expression</code><em> </em>计算得到 <strong>最小</strong> 可能值<em>。</em>如果存在多个答案都能产生相同结果，返回任意一个答案。</p>

<p>生成的输入满足：<code>expression</code> 的原始值和添加满足要求的任一对括号之后 <code>expression</code> 的值，都符合 32-bit 带符号整数范围。</p>

<p>&nbsp;</p>

<p><strong>示例 1：</strong></p>

<pre><strong>输入：</strong>expression = "247+38"
<strong>输出：</strong>"2(47+38)"
<strong>解释：</strong>表达式计算得到 2 * (47 + 38) = 2 * 85 = 170 。
注意 "2(4)7+38" 不是有效的结果，因为右括号必须添加在 <code>'+' 的右侧。</code>
可以证明 170 是最小可能值。
</pre>

<p><strong>示例 2：</strong></p>

<pre><strong>输入：</strong>expression = "12+34"
<strong>输出：</strong>"1(2+3)4"
<strong>解释：</strong>表达式计算得到 1 * (2 + 3) * 4 = 1 * 5 * 4 = 20 。
</pre>

<p><strong>示例 3：</strong></p>

<pre><strong>输入：</strong>expression = "999+999"
<strong>输出：</strong>"(999+999)"
<strong>解释：</strong>表达式计算得到 999 + 999 = 1998 。
</pre>

<p>&nbsp;</p>

<p><strong>提示：</strong></p>

<ul>
	<li><code>3 &lt;= expression.length &lt;= 10</code></li>
	<li><code>expression</code> 仅由数字 <code>'1'</code> 到 <code>'9'</code> 和 <code>'+'</code> 组成</li>
	<li><code>expression</code> 由数字开始和结束</li>
	<li><code>expression</code> 恰好仅含有一个 <code>'+'</code>.</li>
	<li><code>expression</code> 的原始值和添加满足要求的任一对括号之后 <code>expression</code> 的值，都符合 32-bit 带符号整数范围</li>
</ul>

## 解题思路（中文）

### 方法一：枚举左右括号的插入位置

> **思考**
>
> 表达式形如 $A{+}B$，要加一对括号使 $a(c)b$ 的值最小，其中 $c$ 是括号内的加法。串长不超过 $10$，括号位置只有 $O(|A||B|)$ 种，全部枚举即可。
>
> 左括号插在加号左侧第 $i$ 位之前，右括号插在加号右侧第 $j$ 位之后。括号内是 $l[i:]+r[:j+1]$，两侧空段视为乘数 $1$。记下乘积最小的那种拼法。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> The expression is $A{+}B$. We insert one pair of parentheses to minimize $a(c)b$, where $c$ is the inner sum. The string has length at most $10$, so there are only $O(|A||B|)$ placements.
>
> The left parenthesis sits before index $i$ of $A$, the right after index $j$ of $B$. The inside is $l[i:]+r[:j+1]$; an empty side contributes a factor of $1$. Keep the placement with the smallest product.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["输入加法表达式 expression"]) --> A["按加号拆分为左段 n1 与右段 n2"]
    A --> B["枚举左括号插入位置与右括号插入位置"]
    B --> C["空外段乘数置 1，计算 左乘 × (左内 + 右内) × 右乘"]
    C --> D{"当前结果小于最小值 minSum?"}
    D -->|"是"| E["更新 minSum 与最优表达式串 ans"]
    D -->|"否"| B
    E --> B
    B -->|"枚举结束"| Z(["返回最优表达式 ans"])
```

## 代码实现 / Implementation

> 源码：[2232 Minimize Result by Adding Parentheses to Expression.js](./2232%20Minimize%20Result%20by%20Adding%20Parentheses%20to%20Expression.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/description/
 */

/**
 * @param {string} expression
 * @return {string}
 */
function minimizeResult(expression) {
    const [n1, n2] = expression.split('+');
    let minSum = Number.MAX_SAFE_INTEGER;
    let ans = '';
    let arr1 = [], arr2 = n1.split(''), arr3 = n2.split(''), arr4 = [];
    while(arr2.length){
        arr3 = n2.split(''), arr4 = [];
        while(arr3.length){
            let cur = (getNum(arr2) + getNum(arr3)) * getNum(arr1) * getNum(arr4);
            if (cur < minSum) {
                minSum = cur;
                ans = `${arr1.join('')}(${arr2.join('')}+${arr3.join('')})${arr4.join('')}`;
            }
            arr4.unshift(arr3.pop());
        }
        arr1.push(arr2.shift());
    }
    return ans;
}
function getNum(arr) {
    return arr.length ? Number(arr.join('')) : 1;
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分参考解法参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2232](https://leetcode.cn/problems/minimize-result-by-adding-parentheses-to-expression/description/) · [LeetCode #2232](https://leetcode.com/problems/minimize-result-by-adding-parentheses-to-expression/description/)。
