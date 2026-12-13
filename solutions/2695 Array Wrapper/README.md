# [2695. 包装数组 (Array Wrapper)](https://leetcode.cn/problems/array-wrapper/description/)

> **难度**：简单 (`Easy`) | **分类**：`JavaScript` | **标签**：`JavaScript`
>
> [力扣中文题面](https://leetcode.cn/problems/array-wrapper/description/) · [LeetCode 英文题面](https://leetcode.com/problems/array-wrapper/description/) | 源码：[JavaScript](./2695%20Array%20Wrapper.js)

## 题目描述

<p>创建一个名为 <code>ArrayWrapper</code> 的类，它在其构造函数中接受一个整数数组作为参数。该类应具有以下两个特性：</p>

<ul>
	<li>当使用 <code>+</code> 运算符将两个该类的实例相加时，结果值为两个数组中所有元素的总和。</li>
	<li>当在实例上调用 <code>String()</code> 函数时，它将返回一个由逗号分隔的括在方括号中的字符串。例如，<code>[1,2,3]</code> 。</li>
</ul>

<p>&nbsp;</p>

<p><strong class="example">示例 1：</strong></p>

<pre>
<b>输入：</b>nums = [[1,2],[3,4]], operation = "Add"
<b>输出：</b>10
<b>解释：</b>
const obj1 = new ArrayWrapper([1,2]);
const obj2 = new ArrayWrapper([3,4]);
obj1 + obj2; // 10
</pre>

<p><strong class="example">示例 2：</strong></p>

<pre>
<b>输入：</b>nums = [[23,98,42,70]], operation = "String"
<b>输出：</b>"[23,98,42,70]"
<strong>解释：</strong>
const obj = new ArrayWrapper([23,98,42,70]);
String(obj); // "[23,98,42,70]"
</pre>

<p><strong class="example">示例 3：</strong></p>

<pre>
<b>输入：</b>nums = [[],[]], operation = "Add"
<b>输出：</b>0
<strong>解释：</strong>
const obj1 = new ArrayWrapper([]);
const obj2 = new ArrayWrapper([]);
obj1 + obj2; // 0
</pre>

<p>&nbsp;</p>

<p><b>提示：</b></p>

<ul>
	<li><code>0 &lt;= nums.length &lt;= 1000</code></li>
	<li><code>0 &lt;= nums[i]&nbsp;&lt;= 1000</code></li>
	<li><code>注意：nums 是传递给构造函数的数组。</code></li>
</ul>

## 解题思路（中文）

### 方法一

> **思考**
>
> 加法应得到元素和，字符串化应得到 `[a,b,...]`。默认对象加法不能用数组和。重写 `valueOf` 返回预先算好的和，`toString` 套方括号拼接，运算符即可走这两条路径。

## Solution Explanation (English)

### Solution 1

> **Thinking**
>
> Addition should yield the element sum and stringification the form `[a,b,...]`. Default object addition does not sum the array. `valueOf` returns a precomputed sum and `toString` joins inside brackets, so the operators take those two paths.

## 解法图示 / Diagram

```mermaid
flowchart TD
    S(["构造 ArrayWrapper(nums)"]) --> A["保存 nums 并预计算元素和 s"]
    A --> B{"触发隐式转换方法?"}
    B -->|"valueOf()"| C["返回数值和 s 以支持实例相加"]
    B -->|"toString()"| D["拼接并返回 '[a,b,...]' 格式字符串"]
```

## 代码实现 / Implementation

### JavaScript

> 源码：[2695 Array Wrapper.js](./2695%20Array%20Wrapper.js)

```javascript
/**
 * @desc see:https://leetcode.com/problems/array-wrapper/description/
 */

/**
 * @param {number[]} nums
 * @return {void}
 */
class ArrayWrapper {
    nums;
    s;
    constructor(nums){
        this.nums = nums;
        this.s = nums.reduce((a, b)=>a + b, 0);
    }
    valueOf() {
        return this.s;
    }
    toString() {
        return `[${this.nums}]`;
    }
}
```

---

## 参考与致谢 / References & Acknowledgements

- 题目描述、原题配图、中英文解题思路及部分多语言题解参考自 [doocs/leetcode](https://github.com/doocs/leetcode)（CC-BY-SA-4.0 / Apache-2.0）。
- 题目来源：[力扣中文 #2695](https://leetcode.cn/problems/array-wrapper/description/) · [LeetCode #2695](https://leetcode.com/problems/array-wrapper/description/)。
