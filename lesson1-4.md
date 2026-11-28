# ステージ1-4 ジグザグみち

### @explicitHints true

## ひだりも あるよ @showdialog

こんどは ``||robot:ひだりを むく||`` も つかうよ。

みちが 上に まがって、また みぎに まがっているね。

## まずは かどまで

かどまで すすもう。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
})
```

## ひだりを むく

ロボくんは いま みぎを むいているよ。上に いきたいときは、ロボくんから 見て どっちかな？

~hint こたえ

みぎを むいている ロボくんから 見ると、上は **ひだり** だよ。

hint~

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnLeft()
})
```

## さいごまで いこう

あとは じぶんで かんがえて ゴールまで つれていこう！

すすむ → まがる → すすむ の じゅんばんを おもいだしてね。

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.turnLeft()
    robot.forward()
    robot.forward()
    robot.turnRight()
    robot.forward()
    robot.forward()
})
```

## すごい！ @showdialog

みぎと ひだりを つかいわけられたね。

ロボくんの むきで 「みぎ」と 「ひだり」が かわるのが ポイントだよ。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(4)
```
