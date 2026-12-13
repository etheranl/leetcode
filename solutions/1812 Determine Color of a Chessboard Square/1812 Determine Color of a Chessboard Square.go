// @desc see:https://leetcode.com/problems/determine-color-of-a-chessboard-square/description/

func squareIsWhite(coordinates string) bool {
	return (coordinates[0]+coordinates[1])%2 == 1
}
