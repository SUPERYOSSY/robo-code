# ステージ1-1 はじめの いっぽ

### @explicitHints true

## はじめよう @showdialog

ロボットの **ロボくん** を、ゴールの **はた** まで つれていこう！

ロボくんは、きみが ならべた **ブロックの とおりに** うごくよ。

## まえに すすむ

がめんに ある ``||robot:ロボットを うごかす||`` の 中に 入れた ブロックが、ロボくんへの 「めいれい」に なるよ。

``||robot:まえに すすむ||`` を ドラッグして、``||robot:ロボットを うごかす||`` の 中に 入れよう。

ひだりの がめんで、ロボくんが 1マス すすむのを 見てね。

```blocks
robot.onRun(function () {
    robot.forward()
})
```

## ゴールまで すすもう

ゴールまでは ぜんぶで **3マス** だよ。

``||robot:まえに すすむ||`` を あと 2こ、下に つなげよう。

ほしが 3こ 出たら クリア！

```blocks
robot.onRun(function () {
    robot.forward()
    robot.forward()
    robot.forward()
})
```

## できたね！ @showdialog

ブロックは **上から じゅんばんに** うごくんだ。

これが プログラムの いちばん だいじな きまり、**「じゅんばん」** だよ。

これで ステージ1-1 は おしまい！

```template
robot.onRun(function () {
})
```

```customts
robot.setStage(1)
```
