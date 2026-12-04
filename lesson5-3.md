# ステージ5-3 チャレンジ！ ひろがる うずまき

### @explicitHints true

## チャレンジ！ @showdialog

なぞときラボコード さいごの もんだいだよ。

こんどの うずまきは、すすむ マスが **2、2、4、4、6** と ふえていくよ。

へんすうと くりかえしを つかって、ゴールまで いけるかな？

## うずまきを ぬけよう

``||variables:変数||`` ``||loops:くりかえし 4 回||`` ``||robot:まえに すすむ||`` ``||robot:みぎを むく||`` を つかおう。

~hint こまったら

1. おなじ ながさで **2かい** すすんでから、ながさが ふえているね
2. 1かい ふえる たびに、ながさは いくつ ふえている？
3. くりかえしの 中に「ながさ だけ すすんで みぎを むく」を 2かい ならべてみよう

hint~

```ghost
let ながさ: number = null
robot.onRun(function () {
    ながさ = 2
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnRight()
        ながさ += 2
    }
})
```

```blocks
let ながさ: number = null
robot.onRun(function () {
    ながさ = 2
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnRight()
        for (let index2 = 0; index2 < ながさ; index2++) {
            robot.forward()
        }
        robot.turnRight()
        ながさ += 2
    }
})
```

## ぜんぶ クリア！ @showdialog

おめでとう！ なぞときラボコードを ぜんぶ クリアしたよ！

**じゅんばん・くりかえし・もし・関数・へんすう**。きみは プログラムの きほんを ぜんぶ つかえるように なったんだ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(53)
```
