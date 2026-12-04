# ステージ5-1 うずまき

### @explicitHints true

## ステージ5 へんすう @showdialog

ステージ5では、かずを 入れて おける はこ、**へんすう** を おぼえるよ。

こんどの みちは **うずまき**。すすむ マスが **1、2、3、4、5** と、1つずつ ふえていくね。

## へんすうを つくる

``||variables:変数||`` の なかまに ある **「変数を追加する...」** を おして、なまえを **ながさ** に して OK を おそう。

できた ``||variables:変数 ながさ を 0 にする||`` を ``||robot:ロボットを うごかす||`` の 中に 入れて、**0** を **1** に かえよう。

```blocks
let ながさ: number = null
robot.onRun(function () {
    ながさ = 1
})
```

## ながさ だけ すすむ

その 下に ``||loops:くりかえし 4 回||`` を つなげて、**4** の ところに ``||variables:ながさ||`` を はめこもう。

中には ``||robot:まえに すすむ||``。くりかえしの **下** には ``||robot:みぎを むく||`` を つなげてね。

```blocks
let ながさ: number = null
robot.onRun(function () {
    ながさ = 1
    for (let index = 0; index < ながさ; index++) {
        robot.forward()
    }
    robot.turnRight()
})
```

## ながさを ふやして くりかえす

``||robot:みぎを むく||`` の 下に ``||variables:変数 ながさ を 1 だけ増やす||`` を つなげよう。

そして、``||variables:変数 ながさ を 1 にする||`` より 下の ブロックを **ぜんぶ**、もう 1つの ``||loops:くりかえし 4 回||`` の 中に 入れて、かずを **5** に しよう。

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

~hint ながさ は どう かわる？

1かいめは ながさ が 1 だから 1マス。まがった あと 1 ふえて、2かいめは 2マス……と、まわる たびに 1マスずつ ながく なるよ。

hint~

## できたね！ @showdialog

**へんすう** の 中の かずは、とちゅうで **かえられる** んだ。

だから、おなじ ブロックでも まわる たびに すすむ マスが かわったね。

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(51)
```
