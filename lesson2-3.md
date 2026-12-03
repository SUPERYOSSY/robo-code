# ステージ2-3 くりかえしを ならべよう

### @explicitHints true

## ながい かど @showdialog

こんどは、ながい ろうかを すすんで、かどを まがって、また すすむ みち だよ。

くりかえしは **いくつでも ならべて** つかえるんだ。

## さいしょの ろうか

かどまでは **6マス**。

``||loops:くりかえし 4 回||`` を 入れて、中に ``||robot:まえに すすむ||`` を 入れよう。かずは いくつに すれば いいかな？

```blocks
robot.onRun(function () {
    for (let index = 0; index < 6; index++) {
        robot.forward()
    }
})
```

## かどを まがる

``||robot:みぎを むく||`` を、くりかえしの **中ではなく下** に つなげよう。

中に 入れると、まがるのも くりかえして しまうよ。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 6; index++) {
        robot.forward()
    }
    robot.turnRight()
})
```

## つぎの ろうか

さいごに、もう 1つ ``||loops:くりかえし 4 回||`` を つなげて、ゴールまで すすもう。

ゴールまでは なんマス あるかな？

```blocks
robot.onRun(function () {
    for (let index = 0; index < 6; index++) {
        robot.forward()
    }
    robot.turnRight()
    for (let index = 0; index < 3; index++) {
        robot.forward()
    }
})
```

## できたね！ @showdialog

くりかえしの **中** に 入れるか、**下** に つなげるかで、うごきが かわるんだね。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(23)
```
