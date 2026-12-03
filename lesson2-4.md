# ステージ2-4 くりかえしの 中に くりかえし

### @explicitHints true

## コの字の みち @showdialog

こんどの みちは **コ** の かたち。

「3マス すすんで、みぎを むく」を 3回 すれば ゴールできるよ。

くりかえしの **中に くりかえし** を 入れてみよう。

## 1つの へん

まずは 「3マス すすんで、みぎを むく」 を つくろう。

``||loops:くりかえし 4 回||`` の 中に ``||robot:まえに すすむ||`` を 入れて、かずを **3** に。その **下** に ``||robot:みぎを むく||`` を つなげよう。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 3; index++) {
        robot.forward()
    }
    robot.turnRight()
})
```

## まるごと くりかえす

もう 1つ ``||loops:くりかえし 4 回||`` を 出して、``||robot:ロボットを うごかす||`` の いちばん 上に 入れよう。

そして、さっき つくった ブロックを **まるごと** その 中に 入れて、かずを **3** に かえよう。

```blocks
robot.onRun(function () {
    for (let index = 0; index < 3; index++) {
        for (let index2 = 0; index2 < 3; index2++) {
            robot.forward()
        }
        robot.turnRight()
    }
})
```

~hint どう ならんで いれば いい？

そとの くりかえしの 中に、
「中の くりかえし（まえに すすむ）」と「みぎを むく」が 2つ とも 入って いれば OK だよ。

hint~

## できたね！ @showdialog

くりかえしの 中に くりかえしを 入れると、**大きな くりかえし** が つくれるんだ。

ブロックは たった 4こ。ならべると 11こ ぶんの うごき だよ！

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(24)
```
