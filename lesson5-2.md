# ステージ5-2 そとから うちがわへ

### @explicitHints true

## ぎゃくの うずまき @showdialog

こんどは うずまきの **そと** から スタートして、**まんなか** の ゴールを めざすよ。

すすむ マスは **5、4、3、2、1** と へっていくね。

がめんには 5-1 の プログラムが 入っているよ。**3か所** だけ かえて、とけるかな？

## そのまま うごかす

まずは ▶ で そのまま うごかしてみよう。

ロボくんが **ひだり** を むいて スタートするから、5-1 の ままでは うまく いかないね。

```blocks
let ながさ: number = null
robot.onRun(function () {
    ながさ = 1
    for (let index = 0; index < 5; index++) {
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnRight()
        ながさ += 1
    }
})
```

## 3か所 かえる

1. さいしょの ながさ を **1** から **5** に
2. ``||robot:みぎを むく||`` を ``||robot:ひだりを むく||`` に
3. ``||variables:変数 ながさ を 1 だけ増やす||`` の **1** を **-1** に

```blocks
let ながさ: number = null
robot.onRun(function () {
    ながさ = 5
    for (let index = 0; index < 5; index++) {
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnLeft()
        ながさ += -1
    }
})
```

~hint -1 だけ 増やす って？

-1 だけ 増やすと、1 へる よ。5 → 4 → 3 … と へっていくね。

hint~

## できたね！ @showdialog

へんすうは **ふやす** ことも、**へらす** ことも できるんだ。

```template
let ながさ: number = null
robot.onRun(function () {
    ながさ = 1
    for (let index = 0; index < 5; index++) {
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnRight()
        ながさ += 1
    }
})
```

```customts
robot.setStage(52)
```
