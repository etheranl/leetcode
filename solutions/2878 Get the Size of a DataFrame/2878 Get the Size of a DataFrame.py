# @desc see:https://leetcode.com/problems/get-the-size-of-a-dataframe/description/

import pandas as pd


def getDataframeSize(players: pd.DataFrame) -> list[int]:
    return list(players.shape)
