// @desc see:https://leetcode.com/problems/design-an-expression-tree-with-evaluate-function/description/

import "strconv"

type Node interface {
	Evaluate() int
}

type numberNode struct {
	value int
}

func (n *numberNode) Evaluate() int {
	return n.value
}

type operatorNode struct {
	op    string
	left  Node
	right Node
}

func (n *operatorNode) Evaluate() int {
	leftVal := n.left.Evaluate()
	rightVal := n.right.Evaluate()
	switch n.op {
	case "+":
		return leftVal + rightVal
	case "-":
		return leftVal - rightVal
	case "*":
		return leftVal * rightVal
	case "/":
		return leftVal / rightVal
	default:
		return 0
	}
}

type TreeBuilder struct{}

func Constructor() TreeBuilder {
	return TreeBuilder{}
}

func (this *TreeBuilder) BuildTree(postfix []string) Node {
	var stack []Node
	for _, token := range postfix {
		if token == "+" || token == "-" || token == "*" || token == "/" {
			right := stack[len(stack)-1]
			left := stack[len(stack)-2]
			stack = stack[:len(stack)-2]
			stack = append(stack, &operatorNode{op: token, left: left, right: right})
		} else {
			val, _ := strconv.Atoi(token)
			stack = append(stack, &numberNode{value: val})
		}
	}
	return stack[0]
}
